@Entity("knowledge_base")
export class KnowledgeBase {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  title: string;

  @Column("text")
  content: string;

  @Column("text", { array: true })
  tags: string[];

  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner: User;

  @Column({ default: false })
  published: boolean;
}
