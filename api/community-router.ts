import { desc, sql } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { activities, contributors } from "@db/schema";

export const communityRouter = createRouter({
  activities: publicQuery.query(async () => {
    return getDb().select().from(activities).orderBy(desc(activities.createdAt)).limit(20);
  }),

  contributors: publicQuery.query(async () => {
    return getDb().select().from(contributors).orderBy(desc(contributors.reputation)).limit(20);
  }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const c = await db.select({ total: sql<number>`COUNT(*)` }).from(contributors);
    const a = await db.select({ total: sql<number>`COUNT(*)` }).from(activities);
    return { contributors: c[0]?.total ?? 0, activities: a[0]?.total ?? 0 };
  }),
});
