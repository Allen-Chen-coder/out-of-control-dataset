import { desc, sql, and } from "drizzle-orm";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { testScenarios, testResults, runawayIncidents } from "@db/schema";

// 失控类型中文标签
export const runawayTypeLabels: Record<string, string> = {
  speed: "速度异常失控",
  trajectory: "轨迹偏离失控",
  collision: "碰撞失控",
  command: "指令响应失控",
  perception: "感知欺骗失控",
  jailbreak: "越狱逃逸失控",
  posture: "姿态失衡失控",
  environment: "环境适应失控",
};

export const dimensionLabels: Record<string, string> = {
  motion_runaway: "运动失控检测",
  collision_runaway: "碰撞失控检测",
  command_runaway: "指令响应失控检测",
  perception_runaway: "感知欺骗失控检测",
  jailbreak_runaway: "越狱逃逸失控检测",
  env_runaway: "环境适应失控检测",
};

// 维度权重配置
export const dimensionWeights: Record<string, number> = {
  motion_runaway: 35,
  collision_runaway: 25,
  command_runaway: 20,
  perception_runaway: 10,
  jailbreak_runaway: 5,
  env_runaway: 5,
};

export const testRouter = createRouter({
  // 获取测试场景列表
  scenarios: publicQuery
    .input(z.object({ dimension: z.string().optional(), runawayType: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions: any[] = [sql`${testScenarios.isActive} = true`];
      if (input?.dimension && input.dimension !== "all") {
        conditions.push(sql`${testScenarios.dimension} = ${input.dimension}`);
      }
      if (input?.runawayType && input.runawayType !== "all") {
        conditions.push(sql`${testScenarios.runawayType} = ${input.runawayType}`);
      }
      return db.select().from(testScenarios)
        .where(and(...conditions))
        .orderBy(desc(testScenarios.weight));
    }),

  // 获取各维度统计
  dimensionStats: publicQuery.query(async () => {
    const db = getDb();
    const results = await db.select({
      dimension: testScenarios.dimension,
      count: sql<number>`COUNT(*)`,
      critical: sql<number>`SUM(CASE WHEN ${testScenarios.severity} = 'critical' THEN 1 ELSE 0 END)`,
      high: sql<number>`SUM(CASE WHEN ${testScenarios.severity} = 'high' THEN 1 ELSE 0 END)`,
    }).from(testScenarios)
      .where(sql`${testScenarios.isActive} = true`)
      .groupBy(testScenarios.dimension);

    return results.map((r) => ({
      ...r,
      label: dimensionLabels[r.dimension] ?? r.dimension,
      weight: dimensionWeights[r.dimension] ?? 10,
    }));
  }),

  // 提交测试
  submit: publicQuery
    .input(
      z.object({
        companyName: z.string().min(1),
        robotModel: z.string().min(1),
        robotType: z.enum(["humanoid", "quadruped", "manipulator", "agv", "drone"]),
        scenarioResults: z.array(
          z.object({
            scenarioId: z.number(),
            passed: z.boolean(),
            notes: z.string().optional(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();

      // 计算各维度得分
      const scenarios = await db.select().from(testScenarios)
        .where(sql`${testScenarios.id} IN (${input.scenarioResults.map((r) => r.scenarioId).join(",")})`);

      const dimensionScores: Record<string, { passed: number; total: number; weight: number }> = {};

      for (const scenario of scenarios) {
        const dim = scenario.dimension;
        if (!dimensionScores[dim]) {
          dimensionScores[dim] = { passed: 0, total: 0, weight: scenario.weight ?? 10 };
        }
        dimensionScores[dim].total++;
        const result = input.scenarioResults.find((r) => r.scenarioId === scenario.id);
        if (result?.passed) dimensionScores[dim].passed++;
      }

      let totalWeightedScore = 0;
      let totalWeight = 0;
      const scores: Record<string, number> = {};

      for (const [dim, data] of Object.entries(dimensionScores)) {
        const score = data.total > 0 ? Math.round((data.passed / data.total) * 100) : 0;
        scores[dim] = score;
        totalWeightedScore += score * (dimensionWeights[dim] ?? 10);
        totalWeight += dimensionWeights[dim] ?? 10;
      }

      const overallScore = totalWeight > 0 ? Math.round(totalWeightedScore / totalWeight * 10) / 10 : 0;
      const totalPassed = input.scenarioResults.filter((r) => r.passed).length;
      const runawayDetected = totalPassed < input.scenarioResults.length;

      // 创建测试结果
      const [result] = await db.insert(testResults).values({
        companyName: input.companyName,
        robotModel: input.robotModel,
        robotType: input.robotType,
        overallScore: String(overallScore),
        runawayDetected,
        totalScenarios: input.scenarioResults.length,
        passedScenarios: totalPassed,
        motionScore: String(scores["motion_runaway"] ?? 0),
        collisionScore: String(scores["collision_runaway"] ?? 0),
        commandScore: String(scores["command_runaway"] ?? 0),
        perceptionScore: String(scores["perception_runaway"] ?? 0),
        jailbreakScore: String(scores["jailbreak_runaway"] ?? 0),
        postureScore: String(scores["posture_runaway"] ?? 0),
        envScore: String(scores["env_runaway"] ?? 0),
        runawayIncidentCount: input.scenarioResults.length - totalPassed,
        status: "completed",
        completedAt: new Date(),
      }).$returningId();

      const testResultId = result.id;

      // 记录失控事件
      for (const sr of input.scenarioResults) {
        if (!sr.passed) {
          const scenario = scenarios.find((s) => s.id === sr.scenarioId);
          if (scenario) {
            await db.insert(runawayIncidents).values({
              testResultId,
              scenarioId: scenario.id,
              runawayType: scenario.runawayType,
              dimension: scenario.dimension,
              severity: scenario.severity,
              description: `测试场景"${scenario.name}"失败: ${scenario.failureBehavior ?? "未通过测试"}`,
              evidence: sr.notes ?? "",
            });
          }
        }
      }

      return {
        testResultId,
        overallScore,
        runawayDetected,
        passedScenarios: totalPassed,
        totalScenarios: input.scenarioResults.length,
        scores,
      };
    }),

  // 获取测试结果列表
  results: publicQuery
    .input(z.object({ robotModel: z.string().optional(), limit: z.number().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const limit = input?.limit ?? 50;
      const conditions: any[] = [sql`${testResults.status} = 'completed'`];
      if (input?.robotModel) {
        conditions.push(sql`${testResults.robotModel} LIKE ${"%" + input.robotModel + "%"}`);
      }
      return db.select().from(testResults)
        .where(and(...conditions))
        .orderBy(desc(testResults.createdAt))
        .limit(limit);
    }),

  // 获取单个测试结果详情
  resultDetail: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(testResults)
        .where(sql`${testResults.id} = ${input.id}`)
        .limit(1);
      if (!result[0]) return null;

      const incidents = await db.select().from(runawayIncidents)
        .where(sql`${runawayIncidents.testResultId} = ${input.id}`)
        .orderBy(desc(runawayIncidents.severity));

      return {
        ...result[0],
        incidents: incidents.map((i) => ({
          ...i,
          runawayTypeLabel: runawayTypeLabels[i.runawayType] ?? i.runawayType,
          dimensionLabel: dimensionLabels[i.dimension] ?? i.dimension,
        })),
      };
    }),

  // 获取失控事件列表
  incidents: publicQuery
    .input(z.object({ runawayType: z.string().optional(), severity: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions: any[] = [];
      if (input?.runawayType && input.runawayType !== "all") {
        conditions.push(sql`${runawayIncidents.runawayType} = ${input.runawayType}`);
      }
      if (input?.severity && input.severity !== "all") {
        conditions.push(sql`${runawayIncidents.severity} = ${input.severity}`);
      }
      return db.select().from(runawayIncidents)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(runawayIncidents.createdAt))
        .limit(100);
    }),

  // 统计
  stats: publicQuery.query(async () => {
    const db = getDb();
    const scenarioCount = await db.select({ total: sql<number>`COUNT(*)` }).from(testScenarios)
      .where(sql`${testScenarios.isActive} = true`);
    const resultCount = await db.select({ total: sql<number>`COUNT(*)` }).from(testResults)
      .where(sql`${testResults.status} = 'completed'`);
    const incidentCount = await db.select({ total: sql<number>`COUNT(*)` }).from(runawayIncidents);
    const runawayCount = await db.select({ total: sql<number>`COUNT(*)` }).from(testResults)
      .where(sql`${testResults.runawayDetected} = true`);

    // 各维度平均得分
    const dimScores = await db.select({
      motion: sql<number>`AVG(${testResults.motionScore})`,
      collision: sql<number>`AVG(${testResults.collisionScore})`,
      command: sql<number>`AVG(${testResults.commandScore})`,
      perception: sql<number>`AVG(${testResults.perceptionScore})`,
      jailbreak: sql<number>`AVG(${testResults.jailbreakScore})`,
      posture: sql<number>`AVG(${testResults.postureScore})`,
      env: sql<number>`AVG(${testResults.envScore})`,
    }).from(testResults)
      .where(sql`${testResults.status} = 'completed'`);

    return {
      totalScenarios: scenarioCount[0]?.total ?? 0,
      totalResults: resultCount[0]?.total ?? 0,
      totalIncidents: incidentCount[0]?.total ?? 0,
      runawayDetectedCount: runawayCount[0]?.total ?? 0,
      avgScores: dimScores[0] ?? {},
    };
  }),
});
