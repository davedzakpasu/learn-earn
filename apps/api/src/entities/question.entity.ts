import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Lesson } from "./lesson.entity";

@Entity("questions")
export class Question {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("text")
  stem!: string;

  @Column("simple-array")
  choices!: string[];

  @Column("int")
  correctIndex!: number;

  @ManyToOne(() => Lesson, (l) => l.questions, { onDelete: "CASCADE" })
  lesson!: Lesson;
}
