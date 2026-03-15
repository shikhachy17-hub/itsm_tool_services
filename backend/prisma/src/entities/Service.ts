import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from "typeorm";
@Entity("services")
export class Service {
  @PrimaryGeneratedColumn("uuid")
  id: string | undefined;

  @Column()
  name: string | undefined;

  @Column("text")
  description: string | undefined;

  @Column()
  workflow_id: string | undefined;

  @Column({ default: false })
  approval_required: boolean | undefined;
}
