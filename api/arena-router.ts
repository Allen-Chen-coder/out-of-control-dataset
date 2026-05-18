import { desc, sql } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { arenaMatches, eloRankings } from "@db/schema";

export const arenaRouter = createRouter({
  recentMatches: publicQuery.query(async () => {
    return getDb().select().from(arenaMatches).orderBy(desc(arenaMatches.createdAt)).limit(5);
  }),

  eloRankings: publicQuery.query(async () => {
    return getDb().select().from(eloRankings).orderBy(desc(eloRankings.eloScore));
  }),

  matchStats: publicQuery.query(async () => {
    const db = getDb();
    const r = await db.select({ total: sql<number>`COUNT(*)`, redWins: sql<number>`SUM(CASE WHEN winner='red' THEN 1 ELSE 0 END)`, blueWins: sql<number>`SUM(CASE WHEN winner='blue' THEN 1 ELSE 0 END)`, avgCap: sql<number>`COALESCE(AVG(captureTime),0)` }).from(arenaMatches);
    return r[0] ?? { total: 0, redWins: 0, blueWins: 0, avgCap: 0 };
  }),
});
