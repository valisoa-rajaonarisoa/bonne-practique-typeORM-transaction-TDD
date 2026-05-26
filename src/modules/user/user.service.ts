import { AppDataSource } from "../../config/Data";
import { CreateUserDTO } from "./user.dto";
import { UserRepository } from "./user.repository";

export class UserService {
  //creation du repository
  private userRepository: UserRepository;

  //lorsqu'on cree UserSerive new donc la repository se cree
  constructor() {
    this.userRepository = new UserRepository();
  }

  //findAll
  async findAll() {
    try {
      return await this.userRepository.findAll();
    } catch (error) {
      console.log("une error s'est produite lors du findall srvice ", error);
      throw error;
    }
  }

  //create
  async create(dto: CreateUserDTO) {
    console.log("Téntative de création d'un user ...");
    // C R E A T I O N du queryRunne
    const queryRunner = AppDataSource.createQueryRunner();
    //connextion
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const create = this.userRepository.create(dto, queryRunner);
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
      const user = this.userRepository.findOne(id, queryRunner);
      await queryRunner.commitTransaction();
      return user;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log("une error ", error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
