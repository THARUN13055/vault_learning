# Vault
Vault policy and commands

vault kv put kv/app/db passworddb=123

# multiple kv pair means

vault kv put kv/app/db passworddb=123 api=http://localhost:8080 user=tharun

# if you upload the json as a file

vault kv put kv/app/db @secret.json

# to see the secrets

vault kv get kv/app/db

# if you need to read the formate as json

vault kv get -format=json kv/app/db

# if you need to get the prevision or specific version you need to give as 

vault kv get -version=3 kv/app/db

