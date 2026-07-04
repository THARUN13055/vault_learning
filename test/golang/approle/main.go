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
	// Load .env file
	err := godotenv.Load()
	if err != nil {
		log.Fatalln("Env is not loading")
	}

	vaultAddr := os.Getenv("VAULT_ADDR")
	roleID := os.Getenv("VAULT_ROLE_ID")
	secretID := os.Getenv("VAULT_SECRET_ID")

	// Configure Vault client
	config := vault.DefaultConfig()
	config.Address = vaultAddr

	client, err := vault.NewClient(config)
	if err != nil {
		log.Fatalf("Client is not connected: %v", err)
	}

	// Step 1: Login with AppRole (custom mount path)
	loginData := map[string]interface{}{
		"role_id":   roleID,
		"secret_id": secretID,
	}

	secret, err := client.Logical().Write("auth/convohub/login", loginData)
	if err != nil {
		log.Fatalf("AppRole login failed: %v", err)
	}

	// Set the short-lived token
	client.SetToken(secret.Auth.ClientToken)

	// Step 2: Fetch secret from KV v2 (engine: rentAdesk, path: development)
	kv := client.KVv2("convohub")
	data, err := kv.Get(context.Background(), "development")
	if err != nil {
		log.Fatalf("Secret is not fetching: %v", err)
	}

	// Extract values (example keys)
	for key, value := range data.Data {
		fmt.Printf("%s = %v\n", key, value)
	}
}
