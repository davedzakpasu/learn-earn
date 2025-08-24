import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Lesson } from "./lesson.entity";
import { User } from "./user.entity";

@Entity("rewards")
export class Reward {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User, (u) => u.rewards, { onDelete: "CASCADE" })
  user!: User;

  @ManyToOne(() => Lesson, { onDelete: "CASCADE" })
  lesson!: Lesson;

  @Column("numeric", { precision: 12, scale: 6 })
  amountPi!: string;

  @Column({ default: "pending" })
  status!: string;

  @Column({ nullable: true }) reason?: string;

  @Column({ nullable: true }) txId?: string;

  @CreateDateColumn()
  createdAt!: Date;
}
