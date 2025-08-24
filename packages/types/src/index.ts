export type RewardStatus = "pending" | "paid" | "held" | "denied";
export interface JwtUser {
  sub: string;
  iat: number;
}
