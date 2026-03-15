@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  department: string;

  @Column()
  role: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "manager_id" })
  manager: User;

  @Column({ nullable: true })
  sso_id: string;

  @OneToMany(() => Ticket, ticket => ticket.requester)
  tickets: Ticket[];
}
