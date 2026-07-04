storage "raft" {
  path    = "/opt/vault/data"
  node_id = "node1"
}

listener "tcp" {
  address     = "127.0.0.1:8200"
  tls_disable = 1
}

disable_cache = true
disable_mlock = true

api_addr     = "https://vault.nexagames.in"
cluster_addr = "https://vault.nexagames.in"

ui = true
