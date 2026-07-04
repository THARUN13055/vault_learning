https://developer.hashicorp.com/vault/docs/secrets/transit

# first you need to enable it
vault secret enable transit

# Here we need to create the encripted key to store.
vault write -f transit/keys/my-key

# if you need to sepcific type of key
vault write -f transist/key/my-key type="rsa-4096"

# pass the clear text data to vault specific the action and desired encryption key to use

vault write transist/key/my-key plaintext=$(base64 <<< "Getting Started with HashiCorp Vault")

# if you need to see the value of the plain text 

vault write transit/key/my-key ciphertext="<the return vault of the previous command>"

# for rotate the key

vault write -f transit/keys/my-key/rotate

vault read transit/keys/my-key 