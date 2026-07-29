import { ObjectId } from "mongodb";
import { connectDb } from "../config/mongoDb.js";



export async function createBenefits(benefite) {
    const database = await connectDb();
    const newBenefite = { ...benefite, history: [] };
    const resoult = await database.collection('benefits').insertOne(newBenefite);
    return resoult.insertId.toString();
};

export async function updateBenefiteHistory(benefitePeriod, benefiteId) {
    const database = await connectDb();
    const resoult = await database
        .collection('benefits')
        .updateOne(
            { _id: new ObjectId(benefiteId) },
            { $addToSet: { history:  {...benefitePeriod, details: {}} } }
        );
}
export async function updateBenefiteHistoryType(benefitePeriod, benefiteId) {
    const database = await connectDb();
    const resoult = await database
        .collection('benefits')
        .updateOne(
            { _id: new ObjectId(benefiteId) },
            { history: { ...benefitePeriod, details: {} } }
        );
}


export async function getBenefiteById(id) {
    const database = await connectDb();
    if (!ObjectId.isValid(id)) {
        return null;
    }
    const sbenefits = await database.collection('benefite').findOne({ _id: new ObjectId(id) });
    if (!benefite) return null;

    return {
        id: benefite._id.toString(),
        soldierId: benefite.soldierId,
        unit: benefite.unit,
        currentBenefiteType: benefite.currentBenefiteType,
        history: benefite.benefitePeriod || []
    };
}
