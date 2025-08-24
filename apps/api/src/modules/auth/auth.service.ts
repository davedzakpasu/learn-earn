import { Injectable } from "@nestjs/common";
import { signJwt } from "../../common/auth/jwt.util";

@Injectable()
export class AuthService {
  // NOTE: integrate real Pi verification later.
  async verifyPiToken(piToken: string): Promise<{ piUserId: string }> {
    if (!piToken) throw new Error("Missing token");
    return { piUserId: `pi_${piToken}` };
  }

  async issueAppJwt(piUserId: string): Promise<string> {
    return await signJwt({ sub: piUserId });
  }
}
