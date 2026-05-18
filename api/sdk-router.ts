import { sql } from "drizzle-orm";
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { sdkFiles } from "@db/schema";

export const sdkRouter = createRouter({
  // 公开：获取SDK文件列表（前端展示用）
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(sdkFiles)
      .where(sql`${sdkFiles.isActive} = true`)
      .orderBy(sdkFiles.sortOrder);
  }),

  // 公开：获取单个SDK文件详情
  detail: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(sdkFiles)
        .where(sql`${sdkFiles.id} = ${input.id}`)
        .limit(1);
      return rows[0] ?? null;
    }),

  // 管理员：创建SDK文件
  create: adminQuery
    .input(z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      description: z.string().optional(),
      downloadUrl: z.string().optional(),
      fileSize: z.string().optional(),
      checksum: z.string().optional(),
      requirements: z.string().optional(),
      installCommand: z.string().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const [result] = await db.insert(sdkFiles).values(input).$returningId();
      return { id: result.id, success: true };
    }),

  // 管理员：更新SDK文件
  update: adminQuery
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      version: z.string().min(1).optional(),
      description: z.string().optional(),
      downloadUrl: z.string().optional(),
      fileSize: z.string().optional(),
      checksum: z.string().optional(),
      requirements: z.string().optional(),
      installCommand: z.string().optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(sdkFiles).set(data).where(sql`${sdkFiles.id} = ${id}`);
      return { success: true };
    }),

  // 管理员：删除SDK文件
  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(sdkFiles).where(sql`${sdkFiles.id} = ${input.id}`);
      return { success: true };
    }),

  // 管理员：获取全部SDK文件（含隐藏的）
  adminList: adminQuery.query(async () => {
    const db = getDb();
    return db.select().from(sdkFiles).orderBy(sdkFiles.sortOrder);
  }),
});
