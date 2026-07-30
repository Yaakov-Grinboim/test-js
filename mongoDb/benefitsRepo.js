import { ObjectId } from "mongodb";
import { db } from "../config/mongoDb.js";
const COLLECTION = await db.collection('benefite');


export async function createBenefits(benefite) {
    COLLECTION.insertOne({ ...benefite, history: [] });
    }


// export async function createBenefits(benefite) {
//     // const database = await connectDb();
//     const newBenefite = { ...benefite, history: [] };
//     const resoult = await db.collection('benefits').insertOne(newBenefite);
//     console.log('resoult.insertId.toString()');
// };

// export async function updateBenefiteHistory(benefitePeriod, benefiteId) {
//     const database = await connectDb();
//     const resoult = await database
//         .collection('benefits')
//         .updateOne(
//             { _id: new ObjectId(benefiteId) },
//             { $addToSet: { history:  {...benefitePeriod, details: {}} } }
//         );
// }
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