# Run the config file for production 
vault server -config=config.hcl
# if you need to run in background you use service files

# export the vault addr as local
export VAULT_ADDR='http://127.0.0.1:8200'

# Initialize vault for get token for login

vault operator init