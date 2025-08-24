import { ConfigService } from "@nestjs/config";
import { DataSourceOptions } from "typeorm";
import { Attempt } from "./entities/attempt.entity";
import { Budget } from "./entities/budget.entity";
import { Device } from "./entities/device.entity";
import { Flag } from "./entities/flag.entity";
import { Lesson } from "./entities/lesson.entity";
import { Question } from "./entities/question.entity";
import { Reward } from "./entities/reward.entity";
import { User } from "./entities/user.entity";

export const getTypeOrmConfig = async (): Promise<DataSourceOptions> => {
  const cs = new ConfigService();
  const urlStr = cs.get<string>("DATABASE_URL");

  if (urlStr) {
    const u = new URL(urlStr);
    const host = u.hostname;
    const port = Number(u.port || "5432");
    const username = decodeURIComponent(u.username || "postgres");
    const password = String(decodeURIComponent(u.password || "")); // <-- FORCE string
    const database = u.pathname.replace(/^\//, "") || "postgres";

    return {
      type: "postgres",
      host,
      port,
      username,
      password,
      database,
      entities: [User, Device, Lesson, Question, Attempt, Reward, Budget, Flag],
      synchronize: process.env.NODE_ENV !== "production",
      ssl: /amazonaws\.com|neon\.tech/.test(host)
        ? { rejectUnauthorized: false }
        : undefined,
    };
  }

  // Fallback to discrete vars if URL not set
  const host = cs.get<string>("DB_HOST") ?? "localhost";
  const port = Number(cs.get<string>("DB_PORT") ?? "5432");
  const username = String(cs.get<string>("DB_USER") ?? "postgres");
  const password = String(cs.get<string>("DB_PASS") ?? "");
  const database = cs.get<string>("DB_NAME") ?? "postgres";

  return {
    type: "postgres",
    host,
    port,
    username,
    password,
    database,
    entities: [User, Device, Lesson, Question, Attempt, Reward, Budget, Flag],
    synchronize: process.env.NODE_ENV !== "production",
  };
};
