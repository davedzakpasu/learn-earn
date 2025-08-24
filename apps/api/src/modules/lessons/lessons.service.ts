import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Lesson } from "../../entities/lesson.entity";
import { Question } from "../../entities/question.entity";

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson) private readonly lessons: Repository<Lesson>,
    @InjectRepository(Question) private readonly questions: Repository<Question>
  ) {}

  async list(lang?: string, category?: string) {
    const rows = await this.lessons.find({
      where: {
        published: true,
        ...(lang ? { lang } : {}),
        ...(category ? { category } : {}),
      },
    });

    // Return only the fields we care about (safe projection)
    return rows.map((l) => ({
      id: l.id,
      title: l.title,
      category: l.category,
      difficulty: l.difficulty,
      lang: l.lang,
      published: l.published,
    }));
  }

  async get(id: string) {
    // include questions for authoring/admin, but never send correctIndex to client
    const lesson = await this.lessons.findOne({
      where: { id },
      relations: ["questions"],
    });
    if (!lesson) return null;

    // strip correct answers before returning
    const safeQuestions = (lesson.questions || []).map((q) => ({
      id: q.id,
      stem: q.stem,
      choices: q.choices,
      // DO NOT expose correctIndex
    }));

    return {
      id: lesson.id,
      title: lesson.title,
      category: lesson.category,
      difficulty: lesson.difficulty,
      lang: lesson.lang,
      published: lesson.published,
      questions: safeQuestions,
    };
  }
}
