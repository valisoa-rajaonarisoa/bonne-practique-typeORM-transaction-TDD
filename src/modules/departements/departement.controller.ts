import { Request, Response } from "express";
import { DepartementService } from "./departement.service";
import { CreateDepartementDTO } from "./departement.dto";
import { isUUID, validate } from "class-validator";
import { error } from "node:console";

export class DepartementController {
  private departementService: DepartementService;

  constructor() {
    this.departementService = new DepartementService();
  }

  create = async (req: Request, res: Response) => {
    try {
      const dto = new CreateDepartementDTO();

      Object.assign(dto, req.body);

      const errors = await validate(dto);

      console.log(" voila le errors ", errors);
      console.log(" voila le errors taille ", errors.length);

      if (errors.length > 0) {
        //affichage des errors
        res.status(400).json({ errors });
      } else {
        //create
        const create = await this.departementService.create(dto);

        res.status(201).json(create);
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
      const departements = await this.departementService.findAll();
      res.status(200).json(departements);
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

      if(!isUUID(id)){
        return res.status(400).json({error:"pas un uuid"})
      }
      const departement = await this.departementService.findOne(id as string);
      if (!departement) {
        res.status(404).json({ error: "departement non trouvé ", id });
      } else {
        res.status(200).json(departement);
      }
    } catch (error) {
      console.log("une error find one ", error);
      res.status(500).json({ error: "une erreur" });
    }
  };
}
