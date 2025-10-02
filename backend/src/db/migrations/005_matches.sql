PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `matches` (
	player2_id  	TEXT 	NOT NULL REFERENCES users(username) ON DELETE CASCADE ON UPDATE CASCADE,
	player1_id  	TEXT 	NOT NULL REFERENCES users(username) ON DELETE CASCADE ON UPDATE CASCADE,
	winner_id   	TEXT    	NULL REFERENCES users(username) ON DELETE SET NULL ON UPDATE CASCADE,
	score1			INTEGER DEFAULT (0),
	score2			INTEGER DEFAULT (0),
	started_at  	INTEGER 	NOT NULL DEFAULT (strftime('%s','now')),
	CHECK (player1_id <> player2_id)
);

-- Requêtes fréquentes : par joueur + tri récent
CREATE INDEX IF NOT EXISTS idx_matches_p1 ON matches(player1_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_matches_p2 ON matches(player2_id, started_at DESC);
-- CREATE INDEX IF NOT EXISTS idx_matches_status ON matches();
