import { Body, Controller, Param, Post, Req, UseGuards } from "@nestjs/common";
import { JwtGuard } from "../../common/auth/jwt.guard";
import { AttemptsService } from "./attempts.service";

@Controller("attempts")
@UseGuards(JwtGuard)
export class AttemptsController {
  constructor(private readonly svc: AttemptsService) {}

  @Post(":lessonId/start")
  start(@Param("lessonId") lessonId: string, @Req() req: any) {
    return this.svc.startAttempt(req.user.id, lessonId);
  }

  @Post(":attemptId/submit")
  submit(
    @Param("attemptId") attemptId: string,
    @Body() body: { answers: Array<{ questionId: string; choice: string }> },
    @Req() req: any
  ) {
    return this.svc.submitAttempt(req.user.id, attemptId, body.answers);
  }
}
