@Entity("tickets")
export class Ticket {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  title: string;

  @Column("text")
  description: string;

  @Column()
  category: string;

  @Column()
  subcategory: string;

  @Column()
  priority: string;

  @Column()
  status: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "requester_id" })
  requester: User;

  @OneToMany(() => TicketComment, c => c.ticket)
  comments: TicketComment[];

  @CreateDateColumn()
  created_at: Date;
}
