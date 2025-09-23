PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `friends` (
    user_id     SMALLINT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    friend_id   SMALLINT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    created_at  INTEGER NOT NULL DEFAULT (strftime('%s','now')),
    PRIMARY KEY (user_id, friend_id),
    CHECK (user_id <> friend_id)
);

-- Pour accélérer les recherches d’amis
CREATE INDEX IF NOT EXISTS idx_friends_user_id ON friends(user_id);
CREATE INDEX IF NOT EXISTS idx_friends_friend_id ON friends(friend_id);
