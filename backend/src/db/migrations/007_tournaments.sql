PRAGMA foreign_keys = ON;

-- CREATE TABLE IF NOT EXISTS `tournaments` (
-- 	tournament_id 		INTEGER PRIMARY KEY AUTOINCREMENT,
-- 	tournament_name		TEXT NOT NULL,
-- 	created_at    		INTEGER NOT NULL DEFAULT (strftime('%s','now')),
-- 	tournament_status	TEXT NOT NULL DEFAULT 'pending' CHECK (tournament_status IN ('pending','running','finished','canceled'))
-- );

-- CREATE TABLE IF NOT EXISTS `tournament_players` (
-- 	tournament_id 		INTEGER NOT NULL REFERENCES tournaments(tournament_id) ON DELETE CASCADE,
-- 	user_id       		INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
-- 	joined_at     		INTEGER NOT NULL DEFAULT (strftime('%s','now')),
-- 	PRIMARY KEY (tournament_id, user_id)
-- );

-- CREATE TABLE IF NOT EXISTS `tournament_matches` (
-- 	tournament_id 		INTEGER NOT NULL REFERENCES tournaments(tournament_id) ON DELETE CASCADE,
-- 	match_id      		INTEGER NOT NULL REFERENCES matches(match_id) ON DELETE CASCADE,
-- 	round         		INTEGER NOT NULL,
-- 	PRIMARY KEY (tournament_id, match_id)
-- );
