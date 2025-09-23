#!/bin/sh
# Entrypoint POSIX sh pour backend ft_transcendence
# - Génère un cert TLS auto-signé si absent (dev)
# - Lance les migrations SQLite (idempotent)
# - Exécute la commande passée (ou un fallback)

set -eu

log() { printf '[entrypoint] : %s\n' "$*"; }

# --- Config par défaut (surchageable via .env / compose) ---
: "${DB_PATH:=/app/data/db.sqlite}"
: "${CERT_DIR:=/app/certs}"
: "${CERT_KEY:=$CERT_DIR/server.key}"
: "${CERT_CRT:=$CERT_DIR/server.crt}"
: "${CERT_DAYS:=365}"
: "${CERT_CN:=localhost}"

# --- Préparation

umask 077
mkdir -p "$(dirname "$DB_PATH")" "$CERT_DIR"

if [ ! -f "$CERT_KEY" ] || [ ! -f "$CERT_CRT" ]; then 
	log "Generating self-signed TLS cert (CN=${CERT_CN})..."
	openssl req -x509 -newkey rsa:2048 -sha256 -days 365 -nodes \
		-keyout "$CERT_KEY" -out "$CERT_CRT" \
		-subj "/CN=${CERT_CN}" \
		-addext "subjectAltName=DNS:${CERT_CN}"
	log "TLS cert created at ${CERT_CRT}"
fi

if  [ -f "dist/db/migrate.js" ]; then
	log "Running DB migrations..."
	node dist/db/migrate.js
	log "Migrations OK (db: $DB_PATH)"
else
	log "WARNING: dist/db/migrate.js not found; skipping migrations."
	exit 1
fi 

if [ "$#" -gt 0 ]; then
	exec "$@"
fi

log "Creating minimum basic seed for DB tests. Running : node dist/scripts/seed-basic.js"
exec node dist/scripts/seed-basic.js
log "No CMD provided. Running default: node dist/scripts/smoke-db.js"
exec node dist/scripts/smoke-db.js