// runner de migrations

import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { openDB } from "./connections";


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

function applyMigrationFile(db: Database.Database, file: string): void
{
	const fPath = path.resolve("src/db/migrations", file);
	const sql 	= fs.readFileSync(fPath, "utf8");

	db.exec("BEGIN");
	try {
		db.exec(sql);
		markApplied(db, file);
		db.exec("COMMIT");
		console.log("[migrate] file ", file, " applied");
	}
	catch (err) {
		db.exec("ROLLBACK");
		console.error("[migrate] failed", file, err);
		throw err;
	}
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
		applyMigrationFile(db, file);		
	}
	console.log("[migrate] Migrations OK at", dbPath);
	db.close();
}

main();