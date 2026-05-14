import { faker } from "@faker-js/faker";
import { Dog } from "../models/Dog";

export const seedDogs = async () => {
  try {
    const dogsData = [];

    for (let i = 0; i < 20; i++) {
      dogsData.push({
        breed: faker.animal.dog(), // raza realista
        birth_date: faker.date.birthdate({ min: 2018, max: 2024, mode: "year" }),
        color: faker.color.human(), // color natural
        vaccinated: faker.datatype.boolean(),
        status: "ACTIVE",
      });
    }

    await Dog.bulkCreate(dogsData);
    console.log("✅ Se generaron 20 perros correctamente.");
  } catch (error) {
    console.error("❌ Error al generar perros:", error);
  }
};
