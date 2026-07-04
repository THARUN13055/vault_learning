vault operator raft snapshot save /opt/vault/backups/vault-$(date +%F).snap

vault operator raft snapshot restore /opt/vault/backups/vault-2025-08-25.snap
