import { Router } from "express";
import { createBenefits } from "../mongoDb/benefitsRepo.js";

const soldiersRout = Router();


soldiersRout.post("/:soldierId/benefits", async (req, res) => {
    try {
        const newBenefite = await createBenefits(req.body);
        res.status(200).json(req.body)
    } catch (e) {
        res.status(404).json({error: e.message});
    }
});


soldiersRout.get("/:soldierId/benefite", async (req, res) => {
    try {
        
    } catch (e) {
        res.status(404).json({error: e. message});
        
    }
})
export default soldiersRout;