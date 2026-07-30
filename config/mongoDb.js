import { MongoClient } from "mongodb";
import 'dotenv/config'

const client = new MongoClient(process.env.MONGO_URL)

try {
  await client.connect();
  console.log("DB connected.");
  
} catch (e) {
  console.log("Failed connect to DB", e);
  process.exit(1)
}
const db = client.db("exemple");
export { db };
