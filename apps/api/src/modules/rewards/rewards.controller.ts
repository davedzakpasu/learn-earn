import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { JwtGuard } from "../../common/auth/jwt.guard";
import { RewardsService } from "./rewards.service";

@Controller("rewards")
@UseGuards(JwtGuard)
export class RewardsController {
  constructor(private readonly svc: RewardsService) {}

  @Get("mine")
  mine(@Req() req: any) {
    return this.svc.mine(req.user.id);
  }
}
