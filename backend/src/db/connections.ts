// ouverture DB + PRAGMA

import Database from "better-sqlite3";

export function openDB(): {db : Database.Database , dbPath : string}
{
	const dbPath = process.env.DB_PATH || './dev.sqlite';
	const db = new Database(dbPath);

	// PRAGMA = réglages de SQLite (qualité/perf/conformité)
	db.pragma('journal_mode = WAL');   // journal WAL -> perf & robustesse
	db.pragma('synchronous = NORMAL'); // compromis perf/sécurité
	db.pragma('foreign_keys = ON');    // activer FK (off par défaut)
	db.pragma('busy_timeout = 5000');  // évite "database is locked" en légère contention

	return { db, dbPath };
}
