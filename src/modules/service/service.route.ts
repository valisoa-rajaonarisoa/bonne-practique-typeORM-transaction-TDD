import { Router } from "express";
import { serviceController } from "./service.controller";

const serviceRoute = Router();

const serviceController = new serviceController();
serviceRoute.get("/", serviceController.findAll);
serviceRoute.get("/:id", serviceController.findOne);
serviceRoute.post("/", serviceController.create);

export default serviceRoute;
