export function is_sid_valid(app, req) {
  const cookieName = process.env.COOKIE_NAME || "session_id";
  const sid = (req.cookies?.[cookieName] ?? "").toString();
  if (!sid) {
    return { ok: false, code: 401, reason: "missing session" };
  }

  const now = Math.floor(Date.now() / 1000);
  const row = app.db
    .prepare(
      "SELECT session_id, user_id FROM sessions WHERE session_id=? AND expires_at > ?"
    )
    .get(sid, now);

  if (!row) {
    return { ok: false, code: 401, reason: "invalid or expired session" };
  }
  return { ok: true, user_id: row.user_id, session_id: row.session_id };
}

export function setupApiRoutes(app) {
  app.get("/api/home", async (req, reply) => {
    try {
      const check_sid = is_sid_valid(app, req);
      if (!check_sid.ok) {
        return reply.code(check_sid.code).send({ error: check_sid.reason });
      }
      const row = app.db
        .prepare("SELECT username FROM users WHERE user_id=?")
        .get(check_sid.user_id);
      if (!row) return reply.code(404).send({ error: "user not found" });
      reply.send({ username: row.username });
    } catch (err) {
      req.log.error(err);
      reply.code(500).send({ error: "Internal Server Error" });
    }
  });

app.get("/api/users/:username/profile", async (req, reply) => {
  try {
    const usernameParam = String(req.params.username || "").trim();
    if (!usernameParam) {
      return reply.code(400).send({ error: "invalid username" });
    }

    const check_sid = is_sid_valid(app, req);
	
    if (!check_sid.ok) {
      return reply.code(check_sid.code).send({ error: check_sid.reason });
    }

    // 1) Trouver l'user_id correspondant au username
    const user = app.db
      .prepare("SELECT user_id, username FROM users WHERE username = ?")
      .get(usernameParam);

    if (!user) return reply.code(404).send({ error: "user not found" });

    const uid = user.username;

    // 2) Calculer les stats à partir de l'username
    const row = app.db.prepare(`
      WITH my_matches AS (
        SELECT winner_id
        FROM matches
        WHERE (player1_id = ? OR player2_id = ?)
      ),
      tally AS (
        SELECT
          SUM(CASE WHEN winner_id = ? THEN 1 ELSE 0 END) AS wins,
          SUM(CASE WHEN winner_id <> ? THEN 1 ELSE 0 END) AS losses
        FROM my_matches
      )
      SELECT u.username, u.avatar_url,
             COALESCE(t.wins,0)   AS wins,
             COALESCE(t.losses,0) AS losses,
             CASE WHEN (COALESCE(t.wins,0)+COALESCE(t.losses,0))=0 THEN 0.0
                  ELSE 1.0*COALESCE(t.wins,0)/(COALESCE(t.wins,0)+COALESCE(t.losses,0))
             END AS win_rate,
	  CASE WHEN EXISTS (
      	SELECT 1
		FROM sessions s
		WHERE s.user_id = ?
			AND s.expires_at > strftime('%s','now')
		) THEN 1 ELSE 0 END AS online
      FROM users u, tally t
      WHERE u.username = ?;
    `).get(uid, uid, uid, uid, user.user_id, uid);

	console.log(row);
    if (!row) return reply.code(404).send({ error: "user not found" });

    reply.send(row);
  } catch (err) {
	console.log(err);
    req.log.error(err);
    reply.code(500).send({ error: "Internal Server Error" });
  }
});

  // POST /api/friends/:peerId
app.post("/api/friends/:username", async (req, reply) => {
  try {
    // 1) Auth
    const check = is_sid_valid(app, req);
    if (!check.ok) return reply.code(check.code).send({ error: check.reason });
    const me = check.user_id;

    // 2) Paramètre
    const peerName = String(req.params.username || "").trim();
    if (!peerName) {
      return reply.code(400).send({ error: "invalid username" });
    }

    // 3) Existence du peer
    const peer = app.db
      .prepare("SELECT user_id, username, avatar_url FROM users WHERE username = ?")
      .get(peerName);

    if (!peer) return reply.code(404).send({ error: "user not found" });
    if (peer.user_id === me) {
      return reply.code(400).send({ error: "cannot add yourself" });
    }

    // 4) Vérif blocage bilatéral
    const meStr = String(me);
    const peerStr = String(peer.user_id);
    const blocked = app.db.prepare(`
      SELECT 1
      FROM BLOCKED_USERS
      WHERE (owner = ? AND blocked_users = ?)
         OR (owner = ? AND blocked_users = ?)
      LIMIT 1;
    `).get(me, peerStr, peer.user_id, meStr);

    if (blocked) {
      return reply.code(403).send({ error: "friendship not allowed: blocked" });
    }

    // 5) Déjà amis ?
    const already = app.db
      .prepare("SELECT 1 FROM friends WHERE user_id=? AND friend_id=?")
      .get(me, peer.user_id);
    if (already) return reply.send({ success: true, message: "already friends" });

    // 6) Ajout symétrique
    const insert = app.db.prepare("INSERT OR IGNORE INTO friends(user_id, friend_id) VALUES (?, ?)");
    const tx = app.db.transaction((a, b) => {
      insert.run(a, b);
      insert.run(b, a);
    });
    tx(me, peer.user_id);


    // 7) Retour
    reply.code(201).send({ success: true, friend: peer});
  } catch (err) {
    req.log.error(err);
    reply.code(500).send({ error: "Internal Server Error" });
  }
});

//   app.post("/api/friends/add", async (req, reply) => {
//     try {
//       // 1) Auth
//       const check_sid = is_sid_valid(app, req);
//       if (!check_sid.ok) {
//         return reply.code(check_sid.code).send({ error: check_sid.reason });
//       }

//       // 2) Param id
//       const idParam = String(req.params.id || "").trim();
//       const uid = Number(idParam);
//       if (!Number.isInteger(uid) || uid <= 0) {
//         return reply.code(400).send({ error: "invalid user id" });
//       }

//       // restreindre à soi-même
//       if (check_sid.user_id !== uid)
//         return reply.code(403).send({ error: "forbidden" });

//       // 4) Query
// 	  const rows = app.prepare("")
      

//       reply.send();
//     } catch (err) {
//       req.log.error(err);
//       reply.code(500).send({ error: "Internal Server Error" });
//     }
//   });

app.get("/api/users/:id/friends", async (req, reply) => {
        try {
        const check_sid = is_sid_valid(app, req);
        if (!check_sid.ok) {
            return reply.code(check_sid.code).send({ error: check_sid.reason });
        }

        const idParam = String(req.params.id || "").trim();
        const uid = Number(idParam);
        if (!Number.isInteger(uid) || uid <= 0) {
            return reply.code(400).send({ error: "invalid user id" });
        }

        // restreindre à “voir seulement ses propres amis”
        if (check_sid.user_id !== uid) {
            return reply.code(403).send({ error: "forbidden" });
        }

        // Query: friends -> users
        const rows = app.db
            .prepare(
            `
                SELECT u.user_id, u.username, u.avatar_url,
				CASE WHEN EXISTS (
				SELECT 1
				FROM sessions s
				WHERE s.user_id = u.user_id
					AND s.expires_at > strftime('%s','now')
				) THEN 1 ELSE 0 END AS online
                FROM friends f
                JOIN users  u ON u.user_id = f.friend_id
                WHERE f.user_id = ?
                ORDER BY u.username ASC;
                `
            )
            .all(uid);
			console.log(rows);
		
        reply.send(rows); // ex: [{user_id:7, username:"morty", avatar_url:"..."}, ...]
    } catch (err) {
		console.log(err);
        req.log.error(err);
        reply.code(500).send({ error: "Internal Server Error" });
    }
  });

  app.get("/api/users/:username/history", async (req, reply) => {
    try {
		const usernameParam = String(req.params.username || "").trim();
		if (!usernameParam) {
		return reply.code(400).send({ error: "invalid username" });
		}

		const check_sid = is_sid_valid(app, req);
		if (!check_sid.ok) {
		return reply.code(check_sid.code).send({ error: check_sid.reason });
		}

		// 1) Trouver l'user_id correspondant au username
		const user = app.db
		.prepare("SELECT user_id, username FROM users WHERE username = ?")
		.get(usernameParam);

		if (!user) return reply.code(404).send({ error: "user not found" });
		const uid = user.user_id;
		// restreindre à soi-même
		if (check_sid.user_id !== uid)
			return reply.code(403).send({ error: "forbidden" });

		// 4) Query
		const rows = app.db.prepare(`
			SELECT
				m.*,
				strftime('%m/%d/%Y', m.started_at, 'unixepoch') AS started_at_fmt
			FROM matches m
			WHERE m.player1_id = ? OR m.player2_id = ?
			ORDER BY m.started_at DESC
		`).all(user.username, user.username);
		console.log(rows);
		if (!rows)
			return reply.code(403).send({ error: "no matcches found" });
		reply.send(rows);
    } catch (err) {
		console.log(err);
      req.log.error(err);
      reply.code(500).send({ error: "Internal Server Error" });
    }
  });
}
