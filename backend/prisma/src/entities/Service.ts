@Entity("services")
export class Service {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column("text")
  description: string;

  @Column()
  workflow_id: string;

  @Column({ default: false })
  approval_required: boolean;
}
