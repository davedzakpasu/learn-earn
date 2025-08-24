import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { verifyJwt } from "./jwt.util";

@Injectable()
export class JwtGuard implements CanActivate {
  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const header = req.headers["authorization"] as string | undefined;
    const token = header?.startsWith("Bearer ")
      ? header.substring(7)
      : undefined;
    if (!token) throw new UnauthorizedException("Missing Authorization");
    try {
      const payload = await verifyJwt<{ sub: string }>(token);
      req.user = { id: payload.sub };
      return true;
    } catch {
      throw new UnauthorizedException("Invalid token");
    }
  }
}
