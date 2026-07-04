require("dotenv").config();
const vault = require("node-vault");

// Load env variables
const VAULT_ADDR = process.env.VAULT_ADDR;
const VAULT_ROLE_ID = process.env.VAULT_ROLE_ID;
const VAULT_SECRET_ID = process.env.VAULT_SECRET_ID;

// Initialize Vault client
const vaultClient = vault({
  apiVersion: "v1",
  endpoint: VAULT_ADDR,
});

async function main() {
  try {
    console.log("🔑 Logging into Vault...");

    // Step 1: Login with AppRole (custom mount path)
    const loginResult = await vaultClient.write("auth/cloudnexgen/login", {
      role_id: VAULT_ROLE_ID,
      secret_id: VAULT_SECRET_ID,
    });

    vaultClient.token = loginResult.auth.client_token;
    console.log("✅ Vault login successful!");

    // Step 2: Fetch secret from KV v2 (cloudnexgen/data/development)
    console.log("📥 Fetching secret from Vault...");
    const result = await vaultClient.read("cloudnexgen/data/development");

    const secretData = result.data.data; // KV v2 structure
    console.log("✅ Secret fetched successfully!\n");

    // Print all keys and values (like Go code)
    console.log("=== Vault Secret Values ===");
    Object.entries(secretData).forEach(([key, value]) => {
      console.log(`${key} = ${value}`);
    });
    console.log("===========================");
  } catch (err) {
    console.error("❌ Vault error:", err.response?.data || err.message);
    process.exit(1);
  }
}

main();
