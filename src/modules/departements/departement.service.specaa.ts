import { DepartementRepository, IDepartementRepository } from "./departement.repository";
import { DepartementService } from "./departement.service";
import { CreateDepartementDTO } from "./departement.dto";
import { Departement } from "./departement.entity";

const mockRepository: jest.Mocked<IDepartementRepository> = {
  findAll: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe("DepartementService - Tests Unitaires ", () => {
  let service: DepartementService;

  beforeEach(() => {
    console.log("avant toute chose");

    jest.clearAllMocks();

    service = new DepartementService(mockRepository);
  });

  describe("create ", () => {
    it("devrait créer un nouveau département avec succès", async () => {
      // 🎯 ARRANGE - Préparation des données
      const input: CreateDepartementDTO = {
        nom: "Informatique",
      };

      const expectedOutput: Partial<Departement> = {
        id: "dept-uuid-123",
        nom: "Informatique",
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      };

      // Mock du repository : simuler le retour de create()
      mockRepository.create //( c'est le fameux repo.create(dto) => ici on simule la response que ca retounre exe)
      .mockResolvedValue(expectedOutput as Departement);

      // 🎯 ACT - Exécution de la méthode testée
      const result = await service.create(input);

      // 🎯 ASSERT - Vérification du résultat (OUTPUT)
      expect(result).toMatchObject({
        nom: "Informatique",
      });
      expect(result.id).toBe("dept-uuid-123");
      expect(result.createdAt).toBeInstanceOf(Date);
      expect(result.updatedAt).toBeInstanceOf(Date);

      // 🎯 ASSERT - Vérification des interactions avec le repository
      expect(mockRepository.create).toHaveBeenCalledTimes(1);
      expect(mockRepository.create).toHaveBeenCalledWith("Informatique");
    });
  });
});
