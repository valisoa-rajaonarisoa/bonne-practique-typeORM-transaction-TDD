import { Router } from "express";
import { userUserServiceController } from "./userUserService.controller";

const userUserServiceRoute = Router();

const userUserServiceController = new userUserServiceController();
userUserServiceRoute.get("/", userUserServiceController.findAll);
userUserServiceRoute.get("/:id", userUserServiceController.findOne);
userUserServiceRoute.post("/", userUserServiceController.create);

export default userUserServiceRoute;
