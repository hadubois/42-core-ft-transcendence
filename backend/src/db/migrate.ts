// runner de migrations

import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

function openDB()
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

function listMigrationFiles(): string[]
{
	const dir = path.resolve("src/db/migrations");
	if (!fs.existsSync(dir)) return [];
	
	return fs.readdirSync(dir).filter(file => file.endsWith(".sql")).sort();
}

function wasApplied(db: Database.Database, name: string): boolean {
	const row = db.prepare("SELECT 1 FROM __migrations__ WHERE name = ?").get(name);
	return !!row; // true si trouvé, false sinon
}

function markApplied(db: Database.Database, name: string)
{
	db.prepare("INSERT INTO __migrations__(name, applied_at) VALUES (?, strftime('%s','now'))").run(name);
}

function main()
{
	const { db, dbPath } = openDB();
	db.exec(`
		CREATE TABLE IF NOT EXISTS __migrations__ (
			id 			INTEGER 	PRIMARY KEY,
			name 		TEXT 		UNIQUE NOT NULL,
			applied_at	INTEGER 	NOT NULL DEFAULT (strftime('%s','now'))
		);
	`);

	console.log('[migrate] DB open at', dbPath);
	
	const files = listMigrationFiles();
	console.log("[migrate] found", files.length, "file(s):", files);
	for (const file of files)
	{
		if (wasApplied(db, file))
		{
			console.log("[migrate] file ", file, " skipped");
			continue;
		}
		// applieFile()
		markApplied(db, file);
		console.log("[migrate] file ", file, " applied");
	}
	
	db.close();
}

main();