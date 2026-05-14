import { Router } from "express";
import { getAdoptions, getAdoptionById, createAdoption, updateAdoption, deleteAdoption } from "../controllers/adoption.controller";

const router = Router();

router.get("/adoptions", getAdoptions);
router.get("/adoptions/:id", getAdoptionById);
router.post("/adoptions", createAdoption);
router.put("/adoptions/:id", updateAdoption);
router.delete("/adoptions/:id", deleteAdoption);

export default router;
