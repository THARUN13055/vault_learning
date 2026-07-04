vault auth approle

vault write auth/approle/role/tharun policies=tharun-policy token_ttl=20m

vault list auth/approle/role

vault read auth/approle/role/tharun/role-id

it will return the id

vault write -force auth/approle/role/tharun/secret-id

vault write auth/approle/login role_id=<> secret_id=<>  