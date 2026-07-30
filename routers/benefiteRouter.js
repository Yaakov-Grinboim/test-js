import { Router } from "express";
import { createBenefits, getBenefiteById } from "../mongoDb/benefitsRepo.js";

const soldiersRout = Router();


soldiersRout.post("/", async (req, res) => {
    try {
        const newBenefite = await createBenefits(req.body);
        res.status(200).json(req.body)
    } catch (e) {
        res.status(404).json({error: e.message});
    }
});


soldiersRout.get("/", async (req, res) => {
    try {
        const { soldierId, benefite } = req.params;
        const benefiteById = getBenefiteById();
    } catch (e) {
        res.status(404).json({error: e. message});
    }
})

soldiersRout.patch("/", async (req, res) => {
    try {
        
    } catch (e) {
        res.status(404).json({error: e. message});
    }
})
export default soldiersRout;