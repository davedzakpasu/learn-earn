import { Injectable, Logger } from "@nestjs/common";
import { setTimeout as delay } from "timers/promises";

interface EnqueueItem {
  userId: string;
  lessonId: string;
  amountPi: number;
}

@Injectable()
export class RewardQueueService {
  private readonly log = new Logger(RewardQueueService.name);
  private q: EnqueueItem[] = [];
  private working = false;

  enqueue(item: EnqueueItem) {
    this.q.push(item);
    this.work();
  }

  private async work() {
    if (this.working) return;
    this.working = true;
    while (this.q.length) {
      const job = this.q.shift()!;
      // TODO: call Pi payment API; for now simulate network + success
      await delay(200);
      this.log.log(
        `Paid ${job.amountPi.toFixed(6)} Pi to ${job.userId} for lesson ${
          job.lessonId
        }`
      );
    }
    this.working = false;
  }
}
