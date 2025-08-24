import { Column, Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "./base.entity";
import { User } from "./user.entity";

@Entity("flags")
export class Flag extends BaseEntity {
  @ManyToOne(() => User, { onDelete: "CASCADE" }) user!: User;
  @Column({ type: "text" }) type!: string;
  @Column({ type: "jsonb", name: "evidence_json", nullable: true })
  evidenceJson!: Record<string, unknown> | null;
  @Column({ type: "text", default: "open" }) status!:
    | "open"
    | "approved"
    | "rejected";
}
