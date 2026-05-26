// jest.fn() permet de créer une fonction simulée (mock function).

import { CreateServiceDTO } from "./service.dto";
import { Service } from "./service.entity";
import { IServiceRepository } from "./service.repository";
import { ServiceService } from "./service.service";

// On l’utilise pour :

// simuler une fonction

// contrôler ce qu’elle retourne

// vérifier si elle a été appelée

// 👉 Donc on remplace une vraie fonction par une fausse fonction contrôlée.

const serviceRepositoryMock: jest.Mocked<IServiceRepository> = {
  create: jest.fn(),
  delete: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
};

describe("Test du service service ", () => {
  let service: ServiceService;

  beforeEach(() => {
    console.log("initialisation ");

    //nettoyage des mock
    jest.clearAllMocks();

    //create service
    service = new ServiceService(serviceRepositoryMock);
  });
  //
  it("test le create ", async () => {
    console.log(" testons le create ");

    //ARRANGE
    const input: CreateServiceDTO = {
      nom: "service de récrutement",
    };

    const output: Partial<Service> = {
      id: "uuidfgg124-fds",
      nom: "service de récrutement",
      createdAt: expect.any(Date) as Date,
      updatedAt: expect.any(Date) as Date,
    };

    //ACTION
    //simuler la response du repository
    serviceRepositoryMock.create.mockResolvedValue(output as Service);

    //create
    const result = await service.create(input);

    //ASSERTION
    expect(result).toBe(output);
  });

  it("test le findAll ", async () => {
    console.log("******************  find All *********** ");

    //ARRANGE
    const outputs = [
      {
        id: "uuid123",
        nom: "service de récrutement",
        createdAt: expect.any(Date) as Date,
        updatedAt: expect.any(Date) as Date,
      },
      {
        id: "uuid123",
        nom: "service de récrutement",
        createdAt: expect.any(Date) as Date,
        updatedAt: expect.any(Date) as Date,
      },
    ];

    //simulation respose du repository
    serviceRepositoryMock.findAll.mockResolvedValue(outputs as Service[]);

    //ACTION
    const result = await service.findAll();

    //ASSERTION
    expect(result).toBe(outputs);
  });
});
