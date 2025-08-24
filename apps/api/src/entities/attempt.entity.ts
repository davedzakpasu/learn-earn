import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Lesson } from "./lesson.entity";
import { User } from "./user.entity";

@Entity("attempts")
export class Attempt {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User, (u) => u.attempts, { onDelete: "CASCADE" })
  user!: User;

  @ManyToOne(() => Lesson, (l) => l.attempts, { onDelete: "CASCADE" })
  lesson!: Lesson;

  @Column("int")
  score!: number;

  @Column("boolean")
  passed!: boolean;

  @Column({ type: "timestamptz" })
  startedAt!: Date;

  @Column({ type: "timestamptz" })
  completedAt!: Date;
}
