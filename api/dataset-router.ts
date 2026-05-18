import { and, desc, sql } from "drizzle-orm";
import { z } from "zod";
import { createRouter, adminQuery, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { datasets } from "@db/schema";

export const datasetRouter = createRouter({
  // 管理员专用：数据集列表查询
  list: adminQuery
    .input(z.object({ search: z.string().optional(), severity: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions: any[] = [];
      if (input?.search) conditions.push(sql`${datasets.name} LIKE ${"%" + input.search + "%"}`);
      if (input?.severity && input.severity !== "all") conditions.push(sql`${datasets.severity} = ${input.severity}`);
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      return db.select().from(datasets).where(where).orderBy(desc(datasets.createdAt));
    }),

  // 管理员专用：统计数据
  stats: adminQuery.query(async () => {
    const db = getDb();
    const result = await db.select({ total: sql<number>`COUNT(*)`, totalDownloads: sql<number>`COALESCE(SUM(downloads),0)`, totalRecords: sql<number>`COALESCE(SUM(recordCount),0)` }).from(datasets);
    return result[0] ?? { total: 0, totalDownloads: 0, totalRecords: 0 };
  }),

  // 公开接口：首页展示用统计数据
  publicStats: publicQuery.query(async () => {
    const db = getDb();
    const result = await db.select({
      total: sql<number>`COUNT(*)`,
      totalDownloads: sql<number>`COALESCE(SUM(downloads),0)`,
      totalRecords: sql<number>`COALESCE(SUM(recordCount),0)`,
    }).from(datasets);
    return result[0] ?? { total: 0, totalDownloads: 0, totalRecords: 0 };
  }),
});
