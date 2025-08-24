import { Controller, Get, Param, Query } from "@nestjs/common";
import { LessonsService } from "./lessons.service";

@Controller("lessons")
export class LessonsController {
  constructor(private readonly svc: LessonsService) {}

  @Get()
  list(@Query("lang") lang?: string, @Query("category") category?: string) {
    return this.svc.list(lang, category);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.svc.get(id);
  }
}
