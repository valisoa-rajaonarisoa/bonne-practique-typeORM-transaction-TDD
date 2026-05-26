import { IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class DepartementDTO {
  id!: string;
  nom!: string;
  createdAt!: Date;
  updatedAt!: Date;
}

export class CreateDepartementDTO {
  @IsNotEmpty({ message: "le nom est obligatoire" })
  @MinLength(2, { message: "au moins 2 caracetere" })
  @MaxLength(100, { message: "au plus 100 caracetere" })
  nom!: string;
}

export class UpdateDepartementDTO {
  @IsNotEmpty({ message: "le nom est obligatoire" })
  @MinLength(2, { message: "au moins 2 caracetere" })
  @MaxLength(100, { message: "au plus 100 caracetere" })
  nom!: string;
}
