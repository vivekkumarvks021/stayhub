import "dotenv/config";
import pg from "pg";

const { Client } = pg;

async function testConnection(name) {
  const connectionString = process.env[name];

  if (!connectionString) {
    throw new Error(`${name} is not configured`);
  }

  const client = new Client({
    connectionString,
    connectionTimeoutMillis: 10000,
  });

  try {
    await client.connect();

    const result = await client.query("SELECT current_database() AS database");

    console.log(`${name}: Connected successfully`);
    console.log("Database:", result.rows[0].database);
  } finally {
    await client.end();
  }
}

async function main() {
  await testConnection("DATABASE_URL");
  await testConnection("DIRECT_URL");
}

main().catch((error) => {
  console.error("Database connection failed:", error.message);
  process.exitCode = 1;
});
