import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Attempt } from "../../entities/attempt.entity";
import { Lesson } from "../../entities/lesson.entity";
import { Question } from "../../entities/question.entity";
import { RewardsModule } from "../rewards/rewards.module";
import { AttemptsController } from "./attempts.controller";
import { AttemptsService } from "./attempts.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([Attempt, Lesson, Question]),
    RewardsModule,
  ],
  providers: [AttemptsService],
  controllers: [AttemptsController],
})
export class AttemptsModule {}
