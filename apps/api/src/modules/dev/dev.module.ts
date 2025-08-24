import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Lesson } from "../../entities/lesson.entity";
import { Question } from "../../entities/question.entity";
import { DevController } from "./dev.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, Question])],
  controllers: [DevController],
})
export class DevModule {}
