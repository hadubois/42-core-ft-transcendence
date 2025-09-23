PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `messages`(
	msg_id       	INTEGER PRIMARY KEY AUTOINCREMENT,
	sender_id    	INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	receiver_id 	INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	content      	TEXT    NOT NULL,
	created_at   	INTEGER NOT NULL DEFAULT (strftime('%s','now')),
	CHECK (sender_id <> receiver_id)
);

-- Index utiles : requêtes par interlocuteurs + ordre chronologique
CREATE INDEX IF NOT EXISTS idx_messages_pair    ON messages(sender_id, receiver_id, created_at);
CREATE INDEX IF NOT EXISTS idx_messages_sender  ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_rcpt    ON messages(receiver_id);
