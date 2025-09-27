PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `BLOCKED_USERS`(
	owner 		INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	blocked_users 	TEXT,
	reason		VARCHAR(255),
	created_at	INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
	PRIMARY KEY 	(owner, blocked_users),
	CHECK		(owner <> blocked_users)
);

-- Pour accélérer les recherches d’utilisateurs bloqués