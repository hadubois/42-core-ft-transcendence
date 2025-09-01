// test sans serveur: insert/select

import { openDB } from "../db/connections";

function main() {
	const { db, dbPath } = openDB();

	try {
		const row: any = db.prepare("SELECT COUNT(*) as c FROM users").get();
		console.log("[smoke-db] users.count =", row.c, "in", dbPath);
	}
	catch (err) {
		console.error("[smoke-db] failed to query DB:", err);
		process.exit(1);
	}

  db.close();
}

main();
