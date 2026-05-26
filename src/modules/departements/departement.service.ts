import { AppDataSource } from "../../config/Data";
import { CreateDepartementDTO } from "./departement.dto";
import {
  DepartementRepository,
  IDepartementRepository,
} from "./departement.repository";

export class DepartementService {
  //creation du repository
  private departementRepository: IDepartementRepository;

  //lorsqu'on cree DepartementSerive new donc la repository se cree
  constructor(repository?: IDepartementRepository) {
    this.departementRepository = repository ?? new DepartementRepository();
  }

  //findAll
  async findAll() {
    try {
      return await this.departementRepository.findAll();
    } catch (error) {
      console.log("une error s'est produite lors du findall srvice ", error);
      throw error;
    }
  }

  //create
  async create(dto: CreateDepartementDTO) {
    console.log("Téntative de création d'un departement ...");
    // C R E A T I O N du queryRunne
    const queryRunner = AppDataSource.createQueryRunner();
    //connextion
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const create = await this.departementRepository.create(dto, queryRunner);
      await queryRunner.commitTransaction();
      console.log("create avec sucess");
      return create;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log("une error s'est produite lors du create srvice ", error);
      throw error;
    } finally {
      //netoyyage
      await queryRunner.release();
    }
  }

  async findOne(id: string) {
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const departement = await this.departementRepository.findOne(id, queryRunner);
      await queryRunner.commitTransaction();
      return departement;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log("une error ", error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
