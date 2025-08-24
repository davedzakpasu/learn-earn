import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  const port = parseInt(process.env.API_PORT ?? process.env.PORT ?? "8080", 10);
  await app.listen(port, "0.0.0.0");

  console.log(`API listening on http://localhost:${port}`);
}
bootstrap();
