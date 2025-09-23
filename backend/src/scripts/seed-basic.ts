import { openDB } from "../db/connections.js";
const { db } = openDB();
const now = Math.floor(Date.now() / 1000);

// Types
type UpsertUserParams = {
  provider_name: string;
  provider_user_id: string;
  email: string;
  username: string;
  avatar_url: string | null;
  now: number;
};
type UpsertUserRow = { user_id: number };

// Statements (avec types generics better-sqlite3)
const upsertUser = db.prepare<UpsertUserParams, UpsertUserRow>(`
  INSERT INTO users (provider_name, provider_user_id, email, username, avatar_url, created_at, updated_at)
  VALUES (@provider_name, @provider_user_id, @email, @username, @avatar_url, @now, @now)
  ON CONFLICT(email) DO UPDATE SET updated_at=@now
  RETURNING user_id
`);

const insertFriend = db.prepare<[number, number, number]>(
  `INSERT OR IGNORE INTO friends(user_id, friend_id, created_at) VALUES (?,?,?)`
);
const insertBlock = db.prepare<[number, number, string, number]>(
  `INSERT OR IGNORE INTO blocks(blocker_id, blocked_id, reason, created_at) VALUES (?,?,?,?)`
);
const insertMsg = db.prepare<[number, number, string, number]>(
  `INSERT INTO messages(sender_id, receiver_id, content, created_at) VALUES (?,?,?,?)`
);
const insertMatch = db.prepare<[number, number, number]>(
  `INSERT INTO matches(player1_id, player2_id, match_status, started_at) VALUES (?,?, 'finished', ?)`
);
const finishMatch = db.prepare<[number, number, number]>(
  `UPDATE matches SET winner_id=?, ended_at=? WHERE match_id=?`
);
const insertScore = db.prepare<[number, number, number, number]>(
  `INSERT OR REPLACE INTO scores(match_id, user_id, points, created_at) VALUES (?,?,?,?)`
);

// Helper pour récupérer le user_id de manière typée
function upsertUserId(p: UpsertUserParams): number {
  const row = upsertUser.get(p)!;          // row: UpsertUserRow
  return row.user_id;
}

// Transaction (il faut l'appeler !)
const seed = db.transaction(() => {
  const u1 = upsertUserId({ provider_name: '42',   provider_user_id: '42.1',   email: 'arthur@42.fr', username: 'Arthur', avatar_url: null, now });
  const u2 = upsertUserId({ provider_name: 'local',provider_user_id: 'local.2',email: 'bob@42.fr',    username: 'Bob',    avatar_url: null, now });
  const u3 = upsertUserId({ provider_name: 'local',provider_user_id: 'local.3',email: 'eve@42.fr',    username: 'Eve',    avatar_url: null, now });

  insertFriend.run(u1, u2, now);
  insertFriend.run(u2, u1, now);

  insertBlock.run(u1, u3, 'seed block', now);

  insertMsg.run(u1, u2, 'hello Bob (seed)', now);

  const m = insertMatch.run(u1, u2, now);
  const matchId = Number(m.lastInsertRowid);

  finishMatch.run(u1, now + 300, matchId);
  insertScore.run(matchId, u1, 11, now + 300);
  insertScore.run(matchId, u2, 7,  now + 300);
});

seed(); // <= exécute réellement la transaction

console.log("[seed] ok");
