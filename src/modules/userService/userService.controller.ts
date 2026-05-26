import { Request, Response } from "express";
import { userUserServiceUserService } from "./userUserService.userUserService";
import { CreateuserUserServiceDTO } from "./userUserService.dto";
import { isUUID, validate } from "class-validator";
import { error } from "node:console";
import { DepartementUserService } from "../departements/departement.userUserService";

export class userUserServiceController {
  private userUserServiceUserService: userUserServiceUserService;

  private departementUserService: DepartementUserService;

  constructor() {
    this.userUserServiceUserService = new userUserServiceUserService();
    this.departementUserService = new DepartementUserService();
  }

  create = async (req: Request, res: Response) => {
    try {
      const dto = new CreateuserUserServiceDTO();

      Object.assign(dto, req.body);

      const errors = await validate(dto);

      console.log(" voila le errors ", errors);
      console.log(" voila le errors taille ", errors.length);

      if (errors.length > 0) {
        //affichage des errors
        res.status(400).json({ errors });
      } else {
        //recherche du departement_id
        const departement = await this.departementUserService.findOne(
          dto.departement_id,
        );

        if (!departement) {
          console.log(" departement non trouvé " + dto.departement_id);
          return res.status(400).json({
            error: "le departement n'existe pas " + dto.departement_id,
          });
        } else {
          //create
          const create = await this.userUserServiceUserService.create(dto);

          res.status(201).json(create);
        }
      }
    } catch (error) {
      console.log("une error s'est produite lors du create ", error);
      res
        .status(500)
        .json({ error: "une error s'est produite lors du create" });
    }
  };

  findAll = async (req: Request, res: Response) => {
    try {
      const userUserServices = await this.userUserServiceUserService.findAll();
      res.status(200).json(userUserServices);
    } catch (error) {
      console.log("une error lors du findall ", error);
      res
        .status(500)
        .json({ error: "une error s'est produite lors du findAll" });
    }
  };

  findOne = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;

      if (!isUUID(id)) {
        return res.status(400).json({ error: "pas un uuid" });
      }
      const userUserService = await this.userUserServiceUserService.findOne(
        id as string,
      );
      if (!userUserService) {
        res.status(404).json({ error: "userUserService non trouvé ", id });
      } else {
        res.status(200).json(userUserService);
      }
    } catch (error) {
      console.log("une error find one ", error);
      res.status(500).json({ error: "une erreur" });
    }
  };
}
