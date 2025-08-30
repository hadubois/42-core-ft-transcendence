-- tables users + sessions

CREATE TABLE users (
	id INTEGER PRIMARY KEY AUTOINCREMENT ,
	provider TEXT NOT NULL ,
	provider_user_id TEXT NOT NULL ,
	username TEXT UNIQUE ,
	email TEXT ,
	created_at INTEGER NOT NULL ,
	updated_at INTEGER NOT NULL ,
	UNIQUE(provider, provider_user_id)
);

CREATE TABLE sessions (
	id TEXT PRIMARY KEY ,
	user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE ,
	created_at INTEGER NOT NULL ,
	last_ip TEXT ,
	last_ua TEXT ,
	expires_at INTEGER NOT NULL 
);