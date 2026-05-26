import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Departement } from "../departements/departement.entity";
import { UserServices } from "../userService/userService.entity";
@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ nullable: false, type: "varchar", length: "50" })
  nom!: string;

  @ManyToOne(() => Departement, (departement) => departement.users, {
    onDelete: "CASCADE",
    nullable: true,
  })
  @JoinColumn({ name: "departement_id" })
  departement!: Departement;

  @OneToMany(() => UserServices, (userServices) => userServices.user)
  userServices!: UserServices[];

  @CreateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  updatedAt!: Date;
}
