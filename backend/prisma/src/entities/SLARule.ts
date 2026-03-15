import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from "typeorm";
@Entity("sla_rules")
export class SLARule {
  @PrimaryGeneratedColumn("uuid")
  id: string | undefined;

  @Column()
  name: string | undefined;
}
