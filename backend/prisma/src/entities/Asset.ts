import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from "typeorm";
import { User } from "./User.js";

@Entity("assets")
export class Asset {
  @PrimaryGeneratedColumn("uuid")
  id: string | undefined;

  @Column()
  name: string | undefined;

  @Column()
  type: string | undefined;

  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner: User | undefined;

  @Column()
  serial: string | undefined;

  @Column()
  location: string | undefined;

  @Column()
  status: string | undefined;

  @Column({ type: "date" })
  warranty_end: Date | undefined;
}
