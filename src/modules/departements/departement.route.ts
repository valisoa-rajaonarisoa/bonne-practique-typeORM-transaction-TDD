import { Router } from "express";
import { DepartementController } from "./departement.controller";

const DepartementRoute = Router();

const departementController = new DepartementController();
DepartementRoute.get("/", departementController.findAll);
DepartementRoute.get("/:id", departementController.findOne);
DepartementRoute.post("/", departementController.create);

export default DepartementRoute
