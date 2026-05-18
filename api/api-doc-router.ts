import { sql } from "drizzle-orm";
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { apiDocs } from "@db/schema";

export const apiDocRouter = createRouter({
  // 公开：获取API文档列表（前端展示用）
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(apiDocs)
      .where(sql`${apiDocs.isActive} = true`)
      .orderBy(apiDocs.sortOrder);
  }),

  // 公开：按分类获取API文档
  byCategory: publicQuery
    .input(z.object({ category: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(apiDocs)
        .where(sql`${apiDocs.category} = ${input.category} AND ${apiDocs.isActive} = true`)
        .orderBy(apiDocs.sortOrder);
    }),

  // 公开：获取单个API文档详情
  detail: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(apiDocs)
        .where(sql`${apiDocs.id} = ${input.id}`)
        .limit(1);
      return rows[0] ?? null;
    }),

  // 管理员：创建API文档条目
  create: adminQuery
    .input(z.object({
      endpoint: z.string().min(1),
      method: z.string().min(1),
      title: z.string().min(1),
      description: z.string().optional(),
      color: z.string().optional(),
      requestBody: z.string().optional(),
      responseBody: z.string().optional(),
      category: z.string().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const [result] = await db.insert(apiDocs).values(input).$returningId();
      return { id: result.id, success: true };
    }),

  // 管理员：更新API文档条目
  update: adminQuery
    .input(z.object({
      id: z.number(),
      endpoint: z.string().min(1).optional(),
      method: z.string().min(1).optional(),
      title: z.string().min(1).optional(),
      description: z.string().optional(),
      color: z.string().optional(),
      requestBody: z.string().optional(),
      responseBody: z.string().optional(),
      category: z.string().optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(apiDocs).set(data).where(sql`${apiDocs.id} = ${id}`);
      return { success: true };
    }),

  // 管理员：删除API文档条目
  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(apiDocs).where(sql`${apiDocs.id} = ${input.id}`);
      return { success: true };
    }),

  // 管理员：获取全部API文档（含隐藏的）
  adminList: adminQuery.query(async () => {
    const db = getDb();
    return db.select().from(apiDocs).orderBy(apiDocs.sortOrder);
  }),
});
