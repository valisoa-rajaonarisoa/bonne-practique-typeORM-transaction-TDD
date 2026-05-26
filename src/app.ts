import express from "express";
import DepartementRoute from "./modules/departements/departement.route";
import UserRoute from "./modules/user/user.route";

const App = express();

App.use(express.json());

App.use("/departements", DepartementRoute);
App.use("/users", UserRoute);

export default App;
