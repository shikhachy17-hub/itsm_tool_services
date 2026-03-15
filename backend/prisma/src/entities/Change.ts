@Entity("changes")
export class Change {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  title: string;

  @Column()
  change_type: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner: User;

  @Column()
  risk_level: string;

  @Column()
  status: string;

  @Column({ type: "timestamp" })
  scheduled_for: Date;
}
