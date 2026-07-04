vault auth enable database

vault write database/config/dev-db plugin_name=postgres-database-plugin allowed_roles="development-db-role" connection_url="postgresql://{{username}}:{{password}}@localhost:5432" username=admin password=password123

# steps
1. first we need to enable database
2. we need to create the config for this db
3. we need to search the plugin name for postgres this is the name if we use mongo we need to search the plugin
4. we need to define the role and add the name here
5. we need to impliment the string here of db connections