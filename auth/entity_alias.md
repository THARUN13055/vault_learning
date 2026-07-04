vault write identity/entity name="tharun" policy=manager

# it will return the aliases as empty beasues now only we have created and id and name it will return

# now we attach the alias

vault write identity/entity-alias name="tharunmanager" canonical_id="<add the id>" mount_accessor="this you will get in <vault auth list>"