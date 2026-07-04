# List the Policy

vault policy list

# Read the Policy

vault policy read tharunpolicy

# Delete the Policy

vault policy delete tharunpolicy

# How to attach token to Policy

export VAULT_TOKEN="$(vault token create -field token -policy=tharunpolicy)"

# add the kv in the path like "secret/data/creds"

vault kv put -mount=secret creds password="tharunnewpassword"

# Access denied

if you see that in template.hcl we have mension the path "secret/data/foo" as only read so we cant able to upload

# Enabling app role

vault auth enable approle
