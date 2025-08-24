import { SignJWT, jwtVerify } from "jose";

const getKey = () =>
  new TextEncoder().encode(
    (process.env.JWT_SECRET ?? "dev_secret").padEnd(32, "x")
  );

export async function signJwt(payload: Record<string, unknown>) {
  return await new SignJWT(payload as any)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getKey());
}

export async function verifyJwt<T = any>(token: string): Promise<T> {
  const { payload } = await jwtVerify(token, getKey(), {
    algorithms: ["HS256"],
  });
  return payload as any as T;
}
