import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

export interface AdoptionI {
  id?: number;
  adoption_date: Date;
  identification: string;
  adopter_name: string;
  value: number;
  dog_id: number;
  status: "ACTIVE" | "INACTIVE";
}

export class Adoption extends Model {
  public id!: number;
  public adoption_date!: Date;
  public identification!: string;
  public adopter_name!: string;
  public value!: number;
  public dog_id!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

Adoption.init(
  {
    adoption_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
     validate: {
  isDate: true,
},

    },
    identification: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Identification cannot be empty" },
        len: { args: [6, 15], msg: "Identification must be between 6 and 15 characters" },
      },
    },
    adopter_name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Adopter name cannot be empty" },
      },
    },
    value: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: "Value must be a valid number" },
        min: { args: [0], msg: "Value cannot be negative" },
      },
    },
    dog_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "dogs",
        key: "id",
      },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Adoption",
    tableName: "adoptions",
    timestamps: false,
  }
);
