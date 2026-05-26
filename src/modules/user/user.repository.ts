import { QueryRunner } from "typeorm";
import { AppDataSource } from "../../config/Data";
import { User } from "./user.entity";
import { CreateUserDTO, UpdateUserDTO } from "./user.dto";

export class UserRepository {
  private repository = AppDataSource.getRepository(User);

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
      return await manager.find(User, { order: { createdAt: "DESC" } , relations:['departement']});
    } catch (error) {
      console.log("une error lors du findaLL " + error);
      throw error;
    }
  }

  //findOne
  async findOne(id: string, queryRunner?: QueryRunner): Promise<User | null> {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.findOne(User, { where: { id: id } , relations:['departement']});
    } catch (error) {
      console.log("une error lors du findOne " + id + " error " + error);
      throw error;
    }
  }

  //create
  async create(dto: CreateUserDTO, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const create = manager.create(User, {
        nom:dto.nom,
        departement:{id:dto.departement_id}
      });
      return await manager.save(create);
    } catch (error) {
      console.log("une error lors du create" + error);
      throw error;
    }
  }

  async update(id: string, dto: UpdateUserDTO, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      return await manager.update(User, id, dto);
    } catch (error) {
      console.log("une error lors de la update ", error);
      throw error;
    }
  }

  async delete(id: string, queryRunner?: QueryRunner) {
    try {
      const manager = this.getManager(queryRunner);
      const deleted = await manager.delete(User, id);
      return deleted.affected !== 0;
    } catch (error) {
      console.log("error delete ", error);
      throw error;
    }
  }
}
