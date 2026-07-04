require("dotenv").config();
const express = require("express");
const vault = require("node-vault");

const app = express();
app.use(express.json());

// Vault configs (from env)
const VAULT_ADDR = process.env.VAULT_ADDR;
const VAULT_TOKEN = process.env.VAULT_TOKEN;

const vaultClient = vault({
  apiVersion: "v1",
  endpoint: VAULT_ADDR,
  token: VAULT_TOKEN,
});

// Endpoint: get secret
app.get("/secret", async (req, res) => {
  try {
    // KV v2 path must include /data/
    const result = await vaultClient.read("secrets/data/paynpro/devops");

    // Secret stored in data.data
    const secret = result.data.data;
    res.json(secret);
  } catch (err) {
    console.error("Vault fetch error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to fetch secret" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
