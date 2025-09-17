PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `matches` (
	match_id    	INTEGER 	PRIMARY KEY AUTOINCREMENT,
	player1_id  	INTEGER 	NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	player2_id  	INTEGER 	NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
	winner_id   	INTEGER    	NULL REFERENCES users(user_id) ON DELETE SET NULL,
	match_status  	TEXT 		NOT NULL DEFAULT 'pending' CHECK (match_status IN ('pending','running','finished','canceled')),
	started_at  	INTEGER 	NOT NULL DEFAULT (strftime('%s','now')),
	ended_at    	INTEGER    	NULL,
	CHECK (player1_id <> player2_id)
);

-- Requêtes fréquentes : par joueur + tri récent
CREATE INDEX IF NOT EXISTS idx_matches_p1 ON matches(player1_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_matches_p2 ON matches(player2_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(match_status);
