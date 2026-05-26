import { CreateServiceDTO } from "./service.dto";
import { IServiceRepository, ServiceRepository } from "./service.repository";

export class ServiceService {
  private serviceRepository: IServiceRepository;

  constructor(repository?: IServiceRepository) {
    this.serviceRepository = repository ?? new ServiceRepository();
  }

  async create(dto: CreateServiceDTO) {
    try {
      const created = await this.serviceRepository.create(dto);
      console.log("service crée avec sucess ", created.id);
      return created;
    } catch (error) {
      console.log("une erreur s'est produite ", error);
      throw error;
    }
  }

  async findAll(){
    try {
      return await this.serviceRepository.findAll()
    } catch (error) {
       console.log("une erreur s'est produite ", error);
      throw error;
    }
  }
}
