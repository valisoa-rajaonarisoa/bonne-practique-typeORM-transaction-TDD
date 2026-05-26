// import { Request, Response } from "express";
// import { serviceService } from "./service.service";
// import { CreateserviceDTO } from "./service.dto";
// import { isUUID, validate } from "class-validator";
// import { error } from "node:console";
// import { DepartementService } from "../departements/departement.service";

// export class serviceController {
//   private serviceService: serviceService;

//   private departementService: DepartementService;

//   constructor() {
//     this.serviceService = new serviceService();
//     this.departementService = new DepartementService();
//   }

//   create = async (req: Request, res: Response) => {
//     try {
//       const dto = new CreateserviceDTO();

//       Object.assign(dto, req.body);

//       const errors = await validate(dto);

//       console.log(" voila le errors ", errors);
//       console.log(" voila le errors taille ", errors.length);

//       if (errors.length > 0) {
//         //affichage des errors
//         res.status(400).json({ errors });
//       } else {
//         //recherche du departement_id
//         const departement = await this.departementService.findOne(
//           dto.departement_id,
//         );

//         if (!departement) {
//           console.log(" departement non trouvé " + dto.departement_id);
//           return res.status(400).json({
//             error: "le departement n'existe pas " + dto.departement_id,
//           });
//         } else {
//           //create
//           const create = await this.serviceService.create(dto);

//           res.status(201).json(create);
//         }
//       }
//     } catch (error) {
//       console.log("une error s'est produite lors du create ", error);
//       res
//         .status(500)
//         .json({ error: "une error s'est produite lors du create" });
//     }
//   };

//   findAll = async (req: Request, res: Response) => {
//     try {
//       const services = await this.serviceService.findAll();
//       res.status(200).json(services);
//     } catch (error) {
//       console.log("une error lors du findall ", error);
//       res
//         .status(500)
//         .json({ error: "une error s'est produite lors du findAll" });
//     }
//   };

//   findOne = async (req: Request, res: Response) => {
//     try {
//       const id = req.params.id;

//       if (!isUUID(id)) {
//         return res.status(400).json({ error: "pas un uuid" });
//       }
//       const service = await this.serviceService.findOne(id as string);
//       if (!service) {
//         res.status(404).json({ error: "service non trouvé ", id });
//       } else {
//         res.status(200).json(service);
//       }
//     } catch (error) {
//       console.log("une error find one ", error);
//       res.status(500).json({ error: "une erreur" });
//     }
//   };
// }
