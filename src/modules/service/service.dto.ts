import { IsNotEmpty, IsUUID, MaxLength, MinLength } from "class-validator";

export class ServiceDTO {
  id!: string;
  nom!: string;
  departement_id!: string;
  createdAt!: Date;
  updatedAt!: Date;
}

export class CreateServiceDTO {
  @IsNotEmpty({ message: "le nom est obligatoire" })
  @MinLength(2, { message: "au moins 2 caracetere" })
  @MaxLength(100, { message: "au plus 100 caracetere" })
  nom!: string;
}

export class UpdateServiceDTO {
  @IsNotEmpty({ message: "le nom est obligatoire" })
  @MinLength(2, { message: "au moins 2 caracetere" })
  @MaxLength(100, { message: "au plus 100 caracetere" })
  nom!: string;

  @IsNotEmpty({ message: "departement id obligatoire" })
  @IsUUID()
  departement_id!: string;
}
