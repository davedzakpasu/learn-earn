import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth/pi")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("verify")
  async verify(@Body() body: { token: string }) {
    const { piUserId } = await this.auth.verifyPiToken(body.token);
    const jwt = await this.auth.issueAppJwt(piUserId);
    return { piUserId, jwt };
  }
}
