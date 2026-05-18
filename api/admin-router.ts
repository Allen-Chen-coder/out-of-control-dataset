import { desc, sql, and } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import {
  benchmarks,
  certificates,
  datasets,
  testRequests,
  arenaMatches,
  activities,
  contributors,
} from "@db/schema";
import { verifyAdminToken } from "./admin-auth-router";

// Admin验证中间件
const adminQuery = publicQuery.use(async (opts) => {
  const { ctx, next } = opts;
  const token = ctx.req?.headers?.get?.("x-admin-token") ?? "";
  if (!token) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Admin token required" });
  }
  const payload = await verifyAdminToken(token);
  if (!payload || payload.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Invalid admin token" });
  }
  return next({ ctx: { ...ctx, admin: payload } });
});

export const adminRouter = createRouter({
  // ====== 仪表盘统计 ======
  dashboardStats: adminQuery.query(async () => {
    const db = getDb();
    const bmCount = await db.select({ total: sql<number>`COUNT(*)` }).from(benchmarks);
    const dsCount = await db.select({ total: sql<number>`COUNT(*)` }).from(datasets);
    const certCount = await db.select({ total: sql<number>`COUNT(*)` }).from(certificates);
    const reqCount = await db.select({ total: sql<number>`COUNT(*)` }).from(testRequests);
    const pendingReq = await db.select({ total: sql<number>`COUNT(*)` }).from(testRequests).where(sql`${testRequests.status} = 'pending'`);
    const matchCount = await db.select({ total: sql<number>`COUNT(*)` }).from(arenaMatches);
    const contribCount = await db.select({ total: sql<number>`COUNT(*)` }).from(contributors);
    const activityCount = await db.select({ total: sql<number>`COUNT(*)` }).from(activities);

    return {
      benchmarks: bmCount[0]?.total ?? 0,
      datasets: dsCount[0]?.total ?? 0,
      certificates: certCount[0]?.total ?? 0,
      testRequests: reqCount[0]?.total ?? 0,
      pendingRequests: pendingReq[0]?.total ?? 0,
      arenaMatches: matchCount[0]?.total ?? 0,
      contributors: contribCount[0]?.total ?? 0,
      activities: activityCount[0]?.total ?? 0,
    };
  }),

  // ====== 数据集管理 ======
  datasetList: adminQuery
    .input(z.object({ search: z.string().optional(), severity: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions: any[] = [];
      if (input?.search) conditions.push(sql`${datasets.name} LIKE ${"%" + input.search + "%"}`);
      if (input?.severity && input.severity !== "all") conditions.push(sql`${datasets.severity} = ${input.severity}`);
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      return db.select().from(datasets).where(where).orderBy(desc(datasets.createdAt));
    }),

  datasetStats: adminQuery.query(async () => {
    const db = getDb();
    const result = await db.select({
      total: sql<number>`COUNT(*)`,
      totalDownloads: sql<number>`COALESCE(SUM(downloads),0)`,
      totalRecords: sql<number>`COALESCE(SUM(recordCount),0)`,
    }).from(datasets);
    return result[0] ?? { total: 0, totalDownloads: 0, totalRecords: 0 };
  }),

  datasetDelete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(datasets).where(sql`${datasets.id} = ${input.id}`);
      return { success: true };
    }),

  // ====== 企业申请管理 ======
  enterpriseList: adminQuery.query(async () => {
    return getDb().select().from(testRequests).orderBy(desc(testRequests.createdAt));
  }),

  enterpriseUpdateStatus: adminQuery
    .input(z.object({ id: z.number(), status: z.enum(["pending", "approved", "testing", "completed", "rejected"]) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(testRequests)
        .set({ status: input.status })
        .where(sql`${testRequests.id} = ${input.id}`);
      return { success: true };
    }),

  enterpriseStats: adminQuery.query(async () => {
    const db = getDb();
    const r = await db.select({
      total: sql<number>`COUNT(*)`,
      completed: sql<number>`SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END)`,
      pending: sql<number>`SUM(CASE WHEN status='pending' THEN 1 ELSE 0 END)`,
      testing: sql<number>`SUM(CASE WHEN status='testing' THEN 1 ELSE 0 END)`,
      approved: sql<number>`SUM(CASE WHEN status='approved' THEN 1 ELSE 0 END)`,
      rejected: sql<number>`SUM(CASE WHEN status='rejected' THEN 1 ELSE 0 END)`,
    }).from(testRequests);
    return r[0] ?? { total: 0, completed: 0, pending: 0, testing: 0, approved: 0, rejected: 0 };
  }),

  // ====== Benchmark管理 ======
  benchmarkList: adminQuery.query(async () => {
    return getDb().select().from(benchmarks).orderBy(desc(benchmarks.overallScore));
  }),

  // ====== 认证管理 ======
  certificateList: adminQuery.query(async () => {
    return getDb().select().from(certificates).orderBy(desc(certificates.createdAt));
  }),

  // ====== 社区管理 ======
  contributorList: adminQuery.query(async () => {
    return getDb().select().from(contributors).orderBy(desc(contributors.reputation));
  }),

  activityList: adminQuery.query(async () => {
    return getDb().select().from(activities).orderBy(desc(activities.createdAt));
  }),
});
