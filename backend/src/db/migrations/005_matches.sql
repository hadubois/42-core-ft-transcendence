PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `matches` (
	match_id    	INTEGER 	PRIMARY KEY,
	player1_id  	TEXT 	NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	player2_id  	TEXT 	NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	winner_id   	TEXT    	NULL REFERENCES users(user_id) ON DELETE SET NULL,
	score1			INTEGER DEFAULT (0);
	score2			INTEGER DEFAULT (0);
	started_at  	INTEGER 	NOT NULL DEFAULT (strftime('%s','now')),
	CHECK (player1_id <> player2_id)
);

-- Requêtes fréquentes : par joueur + tri récent
CREATE INDEX IF NOT EXISTS idx_matches_p1 ON matches(player1_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_matches_p2 ON matches(player2_id, started_at DESC);
-- CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(match_status);
