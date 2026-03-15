@Entity("sla_rules")
export class SLARule {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;
}
