import { QueryRunner } from "typeorm";
import { AppDataSource } from "../../config/Data";
import { userUserService } from "./userUserService.entity";
import {
  CreateuserUserServiceDTO,
  UpdateuserUserServiceDTO,
} from "./userUserService.dto";

export class userUserServiceRepository {
  private repository = AppDataSource.getRepository(userUserService);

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
      return await manager.find(userUserService, {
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
  ): Promise<userUserService | null> {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.findOne(userUserService, {
        where: { id: id },
        relations: ["departement"],
      });
    } catch (error) {
      console.log("une error lors du findOne " + id + " error " + error);
      throw error;
    }
  }

  //create
  async create(dto: CreateuserUserServiceDTO, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const create = manager.create(userUserService, {
        nom: dto.nom,
        departement: { id: dto.departement_id },
      });
      return await manager.save(create);
    } catch (error) {
      console.log("une error lors du create" + error);
      throw error;
    }
  }

  async update(
    id: string,
    dto: UpdateuserUserServiceDTO,
    queryRunner?: QueryRunner,
  ) {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.update(userUserService, id, dto);
    } catch (error) {
      console.log("une error lors de la update ", error);
      throw error;
    }
  }

  async delete(id: string, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const deleted = await manager.delete(userUserService, id);
      return deleted.affected !== 0;
    } catch (error) {
      console.log("error delete ", error);
      throw error;
    }
  }
}
