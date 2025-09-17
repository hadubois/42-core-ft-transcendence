PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `blocks`(
	blocker_id 	INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	blocked_id 	INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	reason		VARCHAR(255),
	created_at	INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
	PRIMARY KEY (blocker_id, blocked_id),
	CHECK		(blocker_id <> blocked_id)
);

-- Optionnel mais utile pour lister vite qui TU bloques --
CREATE INDEX IF NOT EXISTS idx_blocks_blocker_id ON blocks(blocker_id);