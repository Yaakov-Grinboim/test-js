import { MongoClient } from "mongodb";
import 'dotenv/config'

let client;
let db;

export async function connectDb() {
    if (db) return db;
    if (!client) {
        const url = process.env.MONGO_URL;
        const dbname = process.env.MONGO_DB;
        if (!url || !dbname) {
            throw new Error("Missing MONGO_URL or MONGO_DB environment variables");
        }

        client = new MongoClient(url);
        await client.connect();
        db = client.db(dbname);
    }
    return db;
}