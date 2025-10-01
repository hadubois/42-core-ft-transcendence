-- PRAGMA foreign_keys = ON;

-- CREATE TABLE IF NOT EXISTS `scores` (
--   match_id  	INTEGER NOT NULL REFERENCES matches(match_id) ON DELETE CASCADE,
--   user_id   	INTEGER NOT NULL REFERENCES users(user_id)   ON DELETE CASCADE,
--   points   		INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
--   created_at 	INTEGER NOT NULL DEFAULT (strftime('%s','now')),
--   PRIMARY KEY (match_id, user_id)
-- );

-- -- Accès rapides --
-- CREATE INDEX IF NOT EXISTS idx_scores_user   ON scores(user_id);
-- CREATE INDEX IF NOT EXISTS idx_scores_match  ON scores(match_id);
