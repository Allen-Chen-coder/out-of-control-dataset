import { desc, sql } from "drizzle-orm";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { testRequests } from "@db/schema";

export const enterpriseRouter = createRouter({
  submit: publicQuery
    .input(z.object({
      companyName: z.string().min(1),
      contactName: z.string().min(1),
      contactEmail: z.string().email(),
      robotModel: z.string().min(1),
      robotType: z.enum(["humanoid", "quadruped", "manipulator", "agv", "drone"]),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(testRequests).values(input);
      return { id: result[0].insertId };
    }),

  list: publicQuery.query(async () => {
    return getDb().select().from(testRequests).orderBy(desc(testRequests.createdAt));
  }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const r = await db.select({
      total: sql<number>`COUNT(*)`,
      completed: sql<number>`SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END)`,
      pending: sql<number>`SUM(CASE WHEN status='pending' THEN 1 ELSE 0 END)`,
      testing: sql<number>`SUM(CASE WHEN status='testing' THEN 1 ELSE 0 END)`,
    }).from(testRequests);
    return r[0] ?? { total: 0, completed: 0, pending: 0, testing: 0 };
  }),
});
