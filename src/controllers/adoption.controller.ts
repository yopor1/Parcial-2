import { Request, Response } from "express";
import { Dog, DogI } from "../models/Dog";

export class DogController {
  public async getAllDogs(req: Request, res: Response) {
    try {
      const dogs: DogI[] = await Dog.findAll({ where: { status: "ACTIVE" } });
      res.status(200).json({ dogs });
    } catch (error) {
      res.status(500).json({ error: "Error fetching dogs" });
    }
  }

  public async getDogById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const dog = await Dog.findOne({ where: { id: pk, status: "ACTIVE" } });
      if (dog) {
        res.status(200).json({ dog });
      } else {
        res.status(404).json({ error: "Dog not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching dog" });
    }
  }

  public async createDog(req: Request, res: Response) {
    const { breed, birth_date, color, vaccinated, status } = req.body;
   try {
  const body: DogI = { breed, birth_date, color, vaccinated, status };
  const newDog = await Dog.create({ ...body });
  res.status(201).json(newDog);
} catch (error: any) {
  res.status(400).json({ error: error.message });
}
}
}
