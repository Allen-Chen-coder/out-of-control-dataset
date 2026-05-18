import { sql, desc } from "drizzle-orm";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { certificates } from "@db/schema";

export const certRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(certificates).where(sql`${certificates.status} = 'active'`).orderBy(desc(certificates.createdAt));
  }),

  lookup: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(certificates).where(
        sql`${certificates.certNumber} LIKE ${"%" + input.query + "%"} OR ${certificates.robotModel} LIKE ${"%" + input.query + "%"}`
      ).limit(1);
      return result[0] ?? null;
    }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const result = await db.select({ total: sql<number>`COUNT(*)`, rci3: sql<number>`SUM(CASE WHEN grade = 'RCI-3' THEN 1 ELSE 0 END)` }).from(certificates).where(sql`${certificates.status} = 'active'`);
    return result[0] ?? { total: 0, rci3: 0 };
  }),
});
