import { Controller, Post } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Lesson } from "../../entities/lesson.entity";
import { Question } from "../../entities/question.entity";

@Controller("dev")
export class DevController {
  constructor(
    @InjectRepository(Lesson) private lessons: Repository<Lesson>,
    @InjectRepository(Question) private questions: Repository<Question>
  ) {}

  @Post("seed")
  async seed() {
    let lesson = this.lessons.create({
      title: "Intro to Pi Network",
      category: "crypto",
      difficulty: 2,
      lang: "en",
      published: true,
    });
    lesson = await this.lessons.save(lesson);

    const qs = [
      {
        stem: "What is Pi?",
        choices: ["A cryptocurrency", "A fruit", "A car"],
        correctIndex: 0,
      },
      {
        stem: "Consensus role?",
        choices: ["Security", "Color", "Sound"],
        correctIndex: 0,
      },
      {
        stem: "KYC purpose?",
        choices: ["Compliance", "Cooking", "Gaming"],
        correctIndex: 0,
      },
      {
        stem: "Wallet holds?",
        choices: ["Pi coins", "Apples", "Shoes"],
        correctIndex: 0,
      },
      {
        stem: "Mining in Pi is…",
        choices: ["Mobile-friendly", "Only ASIC", "Forbidden"],
        correctIndex: 0,
      },
    ].map((q) => this.questions.create({ lesson, ...q }));
    await this.questions.save(qs);
    return { ok: true, lessonId: lesson.id, count: qs.length };
  }
}
