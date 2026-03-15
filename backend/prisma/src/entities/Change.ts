import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from "typeorm";
// IMPORTANT: Notice the .js extension here, even if the file is User.ts
import { User } from "./User.js"; 

@Entity("changes")
export class Change {
  @PrimaryGeneratedColumn("uuid")
  id!: string; // Added '!' because TypeORM handles initialization

  @Column()
  title!: string;

  @Column()
  change_type!: string;

  // Use a string or the imported class for the relation
  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner!: User;

  @Column()
  risk_level!: string;

  @Column()
  status!: string;

  @Column({ type: "timestamp" })
  scheduled_for!: Date;
}