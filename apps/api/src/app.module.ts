import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { HealthController } from "./health.controller";
import { AttemptsModule } from "./modules/attempts/attempts.module";
import { AuthModule } from "./modules/auth/auth.module";
import { DevModule } from "./modules/dev/dev.module";
import { LessonsModule } from "./modules/lessons/lessons.module";
import { RewardsModule } from "./modules/rewards/rewards.module";
import { getTypeOrmConfig } from "./typeorm.config";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: getTypeOrmConfig }),
    AuthModule,
    LessonsModule,
    AttemptsModule,
    RewardsModule,
    DevModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
