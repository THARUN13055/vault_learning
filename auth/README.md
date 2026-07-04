vault auth enable approle

vault auth list

# custom name for this.
vault auth enable -path=apps approle

# adding the description

vault auth enable -path=apps -description=myapplication approle

# after enable use prefix to write 

vault write auth/approle/role/vault-course \
  secret_id_ttl=10m \
  token_num_uses=10 \
  token_ttl=20m \
  token_max_ttl=30m \
  sec_id_num_uses=40


# if you need to create the user

vault write auth/userpass/users/tharun password=tharun123 policies=tharun-policy

vault login -method=userpass username=tharun password=tharun13055

vault list auth/userpass/user

# if you need to read the users

vault read auth/userpass/user/tharun


# entities and alies

entities -> user
   |
   |
aliases -> ldap,github,userpass


# here we are creating multiple user for each aliases we will create one entities and for that entities we add all the aliases which we can able to add using that one entites