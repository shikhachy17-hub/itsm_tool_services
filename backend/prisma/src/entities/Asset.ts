@Entity("assets")
export class Asset {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "owner_id" })
  owner: User;

  @Column()
  serial: string;

  @Column()
  location: string;

  @Column()
  status: string;

  @Column({ type: "date" })
  warranty_end: Date;
}
