import { Column, Entity } from "typeorm";
import { BaseEntity } from "./base.entity";

@Entity("budgets")
export class Budget extends BaseEntity {
  @Column({ type: "text" }) kind!: "global_daily" | "user_daily";
  @Column({ type: "date", name: "window_start" }) windowStart!: string;
  @Column({ type: "date", name: "window_end" }) windowEnd!: string;
  @Column({ type: "numeric", name: "amount_pi", precision: 12, scale: 2 })
  amountPi!: string;
  @Column({ type: "numeric", name: "remaining_pi", precision: 12, scale: 2 })
  remainingPi!: string;
}
