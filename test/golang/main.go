package main

import (
	"context"
	"fmt"
	"log"
	"os"

	vault "github.com/hashicorp/vault/api"
	"github.com/joho/godotenv"
)

func main() {
	// env load
	err := godotenv.Load()
	if err != nil {
		log.Fatalln("Env is not loading")
	}

	// verify vault is working

	config := vault.DefaultConfig()
	config.Address = os.Getenv("VAULT_ADDR")

	client, err := vault.NewClient(config)
	if err != nil {
		log.Fatalf("Client is not connected:  %v", client)
	}

	client.SetToken(os.Getenv("VAULT_TOKEN"))

	secret, err := client.KVv1("secret").Get(context.Background(), "myapp")
	if err != nil {
		log.Fatalln("Secret is not fetching")
	}

	username := secret.Data["username"].(string)
	password := secret.Data["password"].(string)

	fmt.Println(username)
	fmt.Println(password)
}
