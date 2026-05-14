import { Router } from "express";
import { DogController } from "../controllers/dog.controller";

const router = Router();
const dogController = new DogController();

// CRUD básico
router.get("/dogs", (req, res) => dogController.getAllDogs(req, res));
router.get("/dogs/:id", (req, res) => dogController.getDogById(req, res));
router.post("/dogs", (req, res) => dogController.createDog(req, res));
router.put("/dogs/:id", (req, res) => dogController.updateDog(req, res));
router.delete("/dogs/:id", (req, res) => dogController.deleteDog(req, res));

// Borrado lógico (status = INACTIVE)
router.put("/dogs/inactive/:id", (req, res) => dogController.deleteDogAdv(req, res));

export default router;
