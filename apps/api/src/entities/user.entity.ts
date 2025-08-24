import { Column, Entity, Index, OneToMany } from "typeorm";
import { Attempt } from "./attempt.entity";
import { BaseEntity } from "./base.entity";
import { Device } from "./device.entity";
import { Reward } from "./reward.entity";

@Entity("users")
export class User extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: "text", name: "pi_user_id" })
  piUserId!: string;

  @Column({ type: "text", name: "kyc_status", default: "unknown" })
  kycStatus!: "unknown" | "passed" | "failed";

  @Column({ type: "int", name: "risk_score", default: 0 })
  riskScore!: number;

  @OneToMany(() => Device, (d) => d.user)
  devices!: Device[];

  @OneToMany(() => Attempt, (a) => a.user)
  attempts!: Attempt[];

  @OneToMany(() => Reward, (r) => r.user)
  rewards!: Reward[];
}
