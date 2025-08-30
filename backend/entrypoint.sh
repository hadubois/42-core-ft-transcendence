#!/bin/sh
# Entrypoint POSIX sh pour backend ft_transcendence
# - Génère un cert TLS auto-signé si absent (dev)
# - Lance les migrations SQLite (idempotent)
# - Exécute la commande passée (ou un fallback)

set -eu

log() { printf '[entrypoint] %s\n' "$*"; }

# --- Config par défaut (surchageable via .env / compose) ---
DB_PATH="${DB_PATH:-/app/data/db.sqlite}"
CERT_DIR="${CERT_DIR:-/app/certs}"
CERT_KEY="${CERT_KEY:-$CERT_DIR/server.key}"
CERT_CRT="${CERT_CRT:-$CERT_DIR/server.crt}"
CERT_DAYS="${CERT_DAYS:-365}"
CERT_CN="${CERT_CN:-localhost}"

# --- Préparation
