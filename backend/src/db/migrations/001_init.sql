-- tables users + sessions
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
	id 					INTEGER PRIMARY KEY AUTOINCREMENT,
	provider 			TEXT 	NOT NULL,
	provider_user_id 	TEXT 	NOT NULL,
	email 				TEXT	UNIQUE,
	username 			TEXT 	UNIQUE NOT NULL,
	avatar_url			TEXT,
	created_at 			INTEGER NOT NULL DEFAULT (strftime('%s','now')),
	updated_at 			INTEGER NOT NULL DEFAULT (strftime('%s','now')),
	UNIQUE(provider, provider_user_id)
);

CREATE TABLE IF NOT EXISTS sessions (
	sid 			TEXT 		PRIMARY KEY,
	user_id 		INTEGER 	NOT NULL REFERENCES users(id) ON DELETE CASCADE,
	created_at 		INTEGER 	NOT NULL DEFAULT (strftime('%s','now')),
	expires_at 		INTEGER 	NOT NULL,
	last_ip 		TEXT,
	last_ua 		TEXT
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);