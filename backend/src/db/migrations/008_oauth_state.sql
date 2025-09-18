PRAGMA foreign_keys = ON;

-- Anti-CSRF state (TTL court ~10 min)
CREATE TABLE IF NOT EXISTS `oauth_states` (
  `state`        	TEXT PRIMARY KEY,              -- aléatoire base64url
  redirect_to 		TEXT,
  created_at   		INTEGER NOT NULL,
  expires_at   		INTEGER NOT NULL    
);
