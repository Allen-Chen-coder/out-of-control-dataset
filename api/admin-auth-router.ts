import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { SignJWT, jwtVerify } from "jose";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin111";
const ADMIN_JWT_SECRET = new TextEncoder().encode("robocop-admin-secret-key-2026");

export async function verifyAdminToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, ADMIN_JWT_SECRET, { clockTolerance: 60 });
    return payload as { username: string; role: string };
  } catch {
    return null;
  }
}

export const adminAuthRouter = createRouter({
  login: publicQuery
    .input(
      z.object({
        username: z.string().min(1),
        password: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      if (input.username !== ADMIN_USERNAME || input.password !== ADMIN_PASSWORD) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "用户名或密码错误",
        });
      }

      const token = await new SignJWT({
        username: ADMIN_USERNAME,
        role: "admin",
      })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(ADMIN_JWT_SECRET);

      return { token, username: ADMIN_USERNAME };
    }),

  me: publicQuery.query(async ({ ctx }) => {
    const authHeader = ctx.req?.headers?.get?.("x-admin-token") ?? "";
    if (!authHeader) return null;

    const payload = await verifyAdminToken(authHeader);
    if (!payload || payload.role !== "admin") return null;

    return { username: payload.username, role: payload.role };
  }),
});
