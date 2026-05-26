import { EntityManager, QueryRunner, Repository, UpdateResult } from "typeorm";
import { AppDataSource } from "../../config/Data";
import { Service } from "./service.entity";
import { CreateServiceDTO, UpdateServiceDTO } from "./service.dto";

//creation InterfaceRepository

export interface IServiceRepository {
  findAll(): Promise<Service[]>;
  findOne(
    id: string,
    queryRunner?: QueryRunner | undefined,
  ): Promise<Service | null>;
  create(dto: CreateServiceDTO, queryRunner?: QueryRunner): Promise<Service>;
  delete(id: string, queryRunner?: QueryRunner | undefined): Promise<boolean>;
  update(
    id: string,
    dto: UpdateServiceDTO,
    queryRunner?: QueryRunner,
  ): Promise<UpdateResult>;
}

export class ServiceRepository implements IServiceRepository {
  private repository = AppDataSource.getRepository(Service);

  // Récuperation du manager à partir queryRunner
  private getManager(queryRunner?: QueryRunner) {
    return queryRunner ? queryRunner.manager : this.repository.manager;
  }

  //findAll

  async findAll() {
    try {
      // S A N S QUERY MANAGER
      // return await this.repository.find({order:{updatedAt:'DESC'}})
      const manager = this.getManager();
      return await manager.find(Service, {
        order: { createdAt: "DESC" },
        relations: ["departement"],
      });
    } catch (error) {
      console.log("une error lors du findaLL " + error);
      throw error;
    }
  }

  //findOne
  async findOne(
    id: string,
    queryRunner?: QueryRunner,
  ): Promise<Service | null> {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.findOne(Service, {
        where: { id: id },
        relations: ["departement"],
      });
    } catch (error) {
      console.log("une error lors du findOne " + id + " error " + error);
      throw error;
    }
  }

  //create
  async create(dto: CreateServiceDTO, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const create = manager.create(Service, {
        nom: dto.nom,
      });
      return await manager.save(create);
    } catch (error) {
      console.log("une error lors du create" + error);
      throw error;
    }
  }

  async update(id: string, dto: UpdateServiceDTO, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.update(Service, id, dto);
    } catch (error) {
      console.log("une error lors de la update ", error);
      throw error;
    }
  }

  async delete(id: string, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const deleted = await manager.delete(Service, id);
      return deleted.affected !== 0;
    } catch (error) {
      console.log("error delete ", error);
      throw error;
    }
  }
}
