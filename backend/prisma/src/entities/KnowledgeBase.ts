import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from "typeorm";
import { User } from "./User.js";

@Entity("knowledge_base")
export class KnowledgeBase {
  @PrimaryGeneratedColumn("uuid")
  id: string | undefined;

  @Column()
  title: string | undefined;

  @Column("text")
  content: string | undefined;

  @Column("text", { array: true })
  tags: string[] | undefined;

  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner: User | undefined;

  @Column({ default: false })
  published: boolean | undefined;
}
