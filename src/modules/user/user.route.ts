import { Router } from "express";
import { UserController } from "./user.controller";

const UserRoute = Router();

const userController = new UserController();
UserRoute.get("/", userController.findAll);
UserRoute.get("/:id", userController.findOne);
UserRoute.post("/", userController.create);

export default UserRoute;
