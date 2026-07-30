import { ObjectId } from "mongodb";
import { db } from "../config/mongoDb.js";
const COLLECTION = await db.collection('benefite');

// TODO: add vakidation and niddleware

export async function createBenefits(benefite) {
    COLLECTION.insertOne({ ...benefite, history: [] });
    }

export async function updateBenefiteHistory(benefiteId, benefitePeriod) {
    COLLECTION.updateOne(
        { benefiteId: new ObjectId(_id) },
        { $set: benefitePeriod }
    )}

export async function updateBenefiteByType(benefiteId) {
    
}
// export async function updateBenefiteHistoryType(benefitePeriod, benefiteId) {
//     const database = await connectDb();
//     const resoult = await database
//         .collection('benefits')
//         .updateOne(
//             { _id: new ObjectId(benefiteId) },
//             { history: { ...benefitePeriod, details: {} } }
//         );
// }


// export async function getBenefiteById(id) {
//     const database = await connectDb();
//     if (!ObjectId.isValid(id)) {
//         return null;
//     }
//     const sbenefits = await database.collection('benefite').findOne({ _id: new ObjectId(id) });
//     if (!benefite) return null;

//     return {
//         id: benefite._id.toString(),
//         soldierId: benefite.soldierId,
//         unit: benefite.unit,
//         currentBenefiteType: benefite.currentBenefiteType,
//         history: benefite.benefitePeriod || []
//     };
// }

const benefit1 = {
    soldiertId: 500000000,
    unit: "Golany",
    currentBenefiteType: "giptCard"
}

await createBenefits(benefit1)