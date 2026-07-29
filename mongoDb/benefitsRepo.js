import { ObjectId } from "mongodb";
import { connectDb } from "../config/mongoDb.js";

export async function createBenefits(benefite) {
    const database = await connectDb();
    const newBenefite = { ...benefite, history: [] };
    const resoult = await database.collection(benefits).insertOne(newBenefite);
    return resoult.insertId.toString();
};

export async function name(params) {
    
}