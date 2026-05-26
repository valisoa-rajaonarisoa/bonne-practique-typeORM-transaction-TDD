import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Departement } from "../modules/departements/departement.entity";
import { User } from "../modules/user/user.entity";
import { Service } from "../modules/service/service.entity";
import { UserServices } from "../modules/userService/userService.entity";

dotenv.config();
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  entities: [Departement,User,Service,UserServices],
  logging: true,
  synchronize: true,
});
