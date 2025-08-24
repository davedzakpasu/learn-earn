import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Attempt } from "../../entities/attempt.entity";
import { Lesson } from "../../entities/lesson.entity";
import { Question } from "../../entities/question.entity";
import { RewardsService } from "../rewards/rewards.service";

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

@Injectable()
export class AttemptsService {
  constructor(
    @InjectRepository(Attempt) private attempts: Repository<Attempt>,
    @InjectRepository(Lesson) private lessons: Repository<Lesson>,
    @InjectRepository(Question) private questions: Repository<Question>,
    private readonly rewards: RewardsService
  ) {}

  async startAttempt(userId: string, lessonId: string) {
    const lesson = await this.lessons.findOne({
      where: { id: lessonId },
      relations: ["questions"],
    });
    if (!lesson || !lesson.published) throw new Error("Lesson not found");
    const q = shuffle(lesson.questions)
      .slice(0, 5)
      .map((qq) => ({
        id: qq.id,
        stem: qq.stem,
        choices: shuffle(qq.choices),
      }));
    const attempt = this.attempts.create({
      user: { id: userId } as any,
      lesson: { id: lessonId } as any,
      score: 0,
      passed: false,
      startedAt: new Date(),
      completedAt: new Date(),
    });
    await this.attempts.save(attempt);
    return { attemptId: attempt.id, questions: q };
  }

  async submitAttempt(
    userId: string,
    attemptId: string,
    answers: Array<{ questionId: string; choice: string }>
  ) {
    const attempt = await this.attempts.findOne({
      where: { id: attemptId },
      relations: ["lesson"],
    });
    if (!attempt) throw new Error("Attempt not found");
    const q = await this.questions.find({
      where: { lesson: { id: attempt.lesson.id } },
    });
    let correct = 0;
    for (const ans of answers) {
      const qq = q.find((x) => x.id === ans.questionId);
      if (!qq) continue;
      if (qq.choices[qq.correctIndex] === ans.choice) correct++;
    }
    const score = Math.round((correct / Math.max(5, answers.length)) * 100);
    const passed = score >= 80;
    attempt.score = score;
    attempt.passed = passed;
    attempt.completedAt = new Date();
    await this.attempts.save(attempt);

    const lesson = await this.lessons.findOne({
      where: { id: attempt.lesson.id },
    });
    const payout = await this.rewards.decideAndEnqueue(
      userId,
      attempt.lesson.id,
      score,
      lesson?.difficulty ?? 2
    );

    return { score, passed, reward: payout };
  }
}
