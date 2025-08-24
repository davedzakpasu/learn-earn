import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Attempt } from "./attempt.entity";
import { Question } from "./question.entity";

@Entity("lessons")
export class Lesson {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  title!: string;

  @Column()
  category!: string;

  @Column({ type: "int", default: 2 })
  difficulty!: number;

  @Column({ default: "en" })
  lang!: string;

  @Column({ default: false })
  published!: boolean;

  @OneToMany(() => Question, (q) => q.lesson)
  questions!: Question[];

  @OneToMany(() => Attempt, (a) => a.lesson)
  attempts!: Attempt[];
}
