const { MongoClient } = require("mongodb");
require("dotenv").config();

async function test() {
  try {
    console.log("MONGODB_URI =", process.env.MONGODB_URI);

    const client = new MongoClient(process.env.MONGODB_URI);

    await client.connect();

    console.log("✅ Connected to MongoDB!");

    await client.close();
  } catch (err) {
    console.error("❌ Error:");
    console.error(err.message);
  }
}

test();