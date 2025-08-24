import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Reward } from "../../entities/reward.entity";
import { RewardQueueService } from "./queue.service";

function round6(n: number) {
  return Math.round(n * 1e6) / 1e6;
}

@Injectable()
export class RewardsService {
  constructor(
    @InjectRepository(Reward) private rewards: Repository<Reward>,
    private readonly queue: RewardQueueService
  ) {}

  computeAmount(score: number, difficulty: number, streakDays = 0) {
    if (score < 80) return 0;
    const base = 0.05;
    const diffMult = 1 + (difficulty - 2) * 0.25;
    const streakMult = 1 + Math.min(streakDays, 5) * 0.1;
    return round6(base * diffMult * streakMult);
  }

  async decideAndEnqueue(
    userId: string,
    lessonId: string,
    score: number,
    difficulty: number
  ) {
    const amount = this.computeAmount(score, difficulty);
    if (amount <= 0) return { amount: 0, status: "denied" as const };
    const reward = this.rewards.create({
      user: { id: userId } as any,
      lesson: { id: lessonId } as any,
      amountPi: String(amount),
      status: "pending",
    });
    await this.rewards.save(reward);
    this.queue.enqueue({ userId, lessonId, amountPi: amount });
    return { amount, status: "pending" as const, rewardId: reward.id };
  }

  async mine(userId: string) {
    return this.rewards.find({
      where: { user: { id: userId } as any },
      order: { createdAt: "DESC" },
    });
  }
}
