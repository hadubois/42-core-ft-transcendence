PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS `BLOCKED_USERS`(
    owner TEXT PRIMARY KEY,
    blocked_users TEXT NOT NULL DEFAULT '[]'
);

-- Pour accélérer les recherches d’utilisateurs bloqués