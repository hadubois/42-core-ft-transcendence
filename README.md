<!--  DEBUT DB -->
<!-- POUR VOIR TOUTES LES TABLES FAIRE COMMANDE SUIVANTE -->
docker compose run --rm -e DB_PATH=/app/data/db.sqlite backend \
  node -e "import('better-sqlite3').then(({default:DB})=>{const db=new DB(process.env.DB_PATH,{fileMustExist:true});const t=db.prepare(\"SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'\").all().map(r=>r.name);for(const name of t){console.log('\\n===',name,'===');console.table(db.prepare('PRAGMA table_info('+name+')').all());}})"
<!-- FIN DB -->