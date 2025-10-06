-- tables users + sessions
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `users` (
	user_id 			INTEGER 		PRIMARY KEY AUTOINCREMENT,
	provider_name 		TEXT 			NOT NULL,
	provider_user_id 	TEXT 			NOT NULL,
	email 				TEXT			UNIQUE,
	username 			VARCHAR(50) 	UNIQUE NOT NULL,
	avatar_url			TEXT,
	created_at 			INTEGER NOT NULL DEFAULT (strftime('%s','now')),
	updated_at 			INTEGER NOT NULL DEFAULT (strftime('%s','now')),
	UNIQUE(provider_name, provider_user_id)
);

CREATE TABLE IF NOT EXISTS `sessions` (
	session_id 		TEXT 		PRIMARY KEY,
	user_id 		INTEGER 	NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	created_at 		INTEGER 	NOT NULL DEFAULT (strftime('%s','now')),
	expires_at 		INTEGER 	NOT NULL,
	last_ip 		TEXT,
	last_ua 		TEXT
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);