import { Column, Entity, Index, ManyToOne } from "typeorm";
import { BaseEntity } from "./base.entity";
import { User } from "./user.entity";

@Entity("devices")
export class Device extends BaseEntity {
  @ManyToOne(() => User, (u) => u.devices, { onDelete: "CASCADE" }) user!: User;
  @Index() @Column({ type: "text", nullable: true }) fingerprint!:
    | string
    | null;
  @Column({ type: "inet", name: "last_ip", nullable: true }) lastIp!:
    | string
    | null;
}
