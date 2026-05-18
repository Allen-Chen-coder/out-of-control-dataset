import { desc, sql } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { benchmarks } from "@db/schema";

export const benchmarkRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(benchmarks).orderBy(desc(benchmarks.overallScore));
  }),

  top5: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(benchmarks).orderBy(desc(benchmarks.overallScore)).limit(5);
  }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const result = await db.select({
      total: sql<number>`COUNT(*)`,
      avgScore: sql<number>`COALESCE(AVG(${benchmarks.overallScore}), 0)`,
    }).from(benchmarks);
    return result[0] ?? { total: 0, avgScore: 0 };
  }),
});
