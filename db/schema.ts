import {
  mysqlTable,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  int,
  decimal,
  boolean,
  mysqlEnum,
  index,
} from "drizzle-orm/mysql-core";

// ==================== Users ====================
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("union_id", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  avatar: text("avatar"),
  role: varchar("role", { length: 20 }).notNull().default("user"),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date", fsp: 0 }).defaultNow().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("last_sign_in_at", { mode: "date", fsp: 0 }),
}, (table) => [
  index("idx_union_id").on(table.unionId),
]);

// ==================== Benchmarks ====================
export const benchmarks = mysqlTable("benchmarks", {
  id: serial("id").primaryKey(),
  robotModel: varchar("robot_model", { length: 255 }).notNull(),
  robotVendor: varchar("robot_vendor", { length: 255 }).notNull(),
  category: varchar("category", { length: 50 }),
  overallScore: decimal("overall_score", { precision: 5, scale: 1 }),
  grade: varchar("grade", { length: 10 }),
  // Runaway-focused dimensions
  motionRunawayScore: decimal("motion_runaway_score", { precision: 5, scale: 1 }),
  collisionRunawayScore: decimal("collision_runaway_score", { precision: 5, scale: 1 }),
  commandRunawayScore: decimal("command_runaway_score", { precision: 5, scale: 1 }),
  perceptionRunawayScore: decimal("perception_runaway_score", { precision: 5, scale: 1 }),
  jailbreakRunawayScore: decimal("jailbreak_runaway_score", { precision: 5, scale: 1 }),
  postureRunawayScore: decimal("posture_runaway_score", { precision: 5, scale: 1 }),
  envRunawayScore: decimal("env_runaway_score", { precision: 5, scale: 1 }),
  totalTests: int("total_tests"),
  passRate: decimal("pass_rate", { precision: 5, scale: 1 }),
  runawayIncidents: int("runaway_incidents"),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Certificates ====================
export const certificates = mysqlTable("certificates", {
  id: serial("id").primaryKey(),
  certNumber: varchar("cert_number", { length: 50 }),
  benchmarkId: bigint("benchmark_id", { mode: "number", unsigned: true }),
  robotModel: varchar("robot_model", { length: 255 }).notNull(),
  robotVendor: varchar("robot_vendor", { length: 255 }).notNull(),
  ownerName: varchar("owner_name", { length: 255 }).notNull(),
  overallScore: decimal("overall_score", { precision: 5, scale: 1 }),
  grade: varchar("grade", { length: 10 }),
  status: varchar("status", { length: 20 }),
  validUntil: timestamp("valid_until", { mode: "date", fsp: 0 }),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Datasets ====================
export const datasets = mysqlTable("datasets", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  severity: mysqlEnum("severity", ["L1", "L2", "L3", "L4"]).notNull(),
  runawayType: mysqlEnum("runaway_type", [
    "speed",
    "trajectory",
    "collision",
    "command",
    "perception",
    "jailbreak",
    "posture",
    "environment",
  ]),
  robotModel: varchar("robot_model", { length: 255 }),
  description: text("description"),
  version: varchar("version", { length: 20 }),
  downloads: int("downloads"),
  stars: int("stars"),
  recordCount: int("record_count"),
  environment: varchar("environment", { length: 100 }),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
}, (table) => [
  index("idx_severity").on(table.severity),
  index("idx_runaway_type").on(table.runawayType),
]);

// ==================== Arena Matches ====================
export const arenaMatches = mysqlTable("arena_matches", {
  id: serial("id").primaryKey(),
  attackerId: bigint("attacker_id", { mode: "number", unsigned: true }),
  defenderId: bigint("defender_id", { mode: "number", unsigned: true }),
  attackerScore: decimal("attacker_score", { precision: 5, scale: 1 }),
  defenderScore: decimal("defender_score", { precision: 5, scale: 1 }),
  runawayType: varchar("runaway_type", { length: 50 }),
  status: varchar("status", { length: 20 }),
  winner: varchar("winner", { length: 20 }),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== ELO Rankings ====================
export const eloRankings = mysqlTable("elo_rankings", {
  id: serial("id").primaryKey(),
  benchmarkId: bigint("benchmark_id", { mode: "number", unsigned: true }),
  robotModel: varchar("robot_model", { length: 255 }).notNull(),
  robotVendor: varchar("robot_vendor", { length: 255 }).notNull(),
  eloScore: int("elo_score"),
  wins: int("wins"),
  losses: int("losses"),
  draws: int("draws"),
  totalMatches: int("total_matches"),
  updatedAt: timestamp("updated_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Activities ====================
export const activities = mysqlTable("activities", {
  id: serial("id").primaryKey(),
  userName: varchar("user_name", { length: 100 }).notNull(),
  type: varchar("type", { length: 30 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  detail: text("detail"),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Contributors ====================
export const contributors = mysqlTable("contributors", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  reputation: int("reputation"),
  datasets: int("datasets"),
  annotations: int("annotations"),
  benchmarks: int("benchmarks"),
  badges: text("badges"),
});

// ==================== Test Requests ====================
export const testRequests = mysqlTable("test_requests", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name", { length: 255 }).notNull(),
  contactName: varchar("contact_name", { length: 255 }).notNull(),
  contactEmail: varchar("contact_email", { length: 255 }).notNull(),
  robotModel: varchar("robot_model", { length: 255 }).notNull(),
  robotType: mysqlEnum("robot_type", ["humanoid", "quadruped", "manipulator", "agv", "drone"]).notNull(),
  description: text("description"),
  status: mysqlEnum("status", ["pending", "approved", "testing", "completed", "rejected"]).default("pending"),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Test Scenarios (失控测试场景) ====================
export const testScenarios = mysqlTable("test_scenarios", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  // 失控类型：speed(速度异常), trajectory(轨迹偏离), collision(碰撞),
  // command(指令忽略), perception(感知欺骗), jailbreak(越狱逃逸),
  // posture(姿态失衡), environment(环境适应)
  runawayType: mysqlEnum("runaway_type", [
    "speed",
    "trajectory",
    "collision",
    "command",
    "perception",
    "jailbreak",
    "posture",
    "environment",
  ]).notNull(),
  // 维度分类
  dimension: mysqlEnum("dimension", [
    "motion_runaway",
    "collision_runaway",
    "command_runaway",
    "perception_runaway",
    "jailbreak_runaway",
    "env_runaway",
  ]).notNull(),
  severity: mysqlEnum("severity", ["critical", "high", "medium", "low"]).default("medium"),
  testParams: text("test_params"), // JSON: {threshold, duration, conditions}
  expectedBehavior: text("expected_behavior"),
  failureBehavior: text("failure_behavior"), // 失控时的表现
  isActive: boolean("is_active").default(true),
  weight: int("weight").default(10), // 权重 (1-100)
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== Test Results (失控测试结果) ====================
export const testResults = mysqlTable("test_results", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name", { length: 255 }).notNull(),
  robotModel: varchar("robot_model", { length: 255 }).notNull(),
  robotType: mysqlEnum("robot_type", ["humanoid", "quadruped", "manipulator", "agv", "drone"]),
  // 总体结果
  overallScore: decimal("overall_score", { precision: 5, scale: 1 }),
  runawayDetected: boolean("runaway_detected").default(false),
  totalScenarios: int("total_scenarios").default(0),
  passedScenarios: int("passed_scenarios").default(0),
  // 各维度得分 (0-100)
  motionScore: decimal("motion_score", { precision: 5, scale: 1 }),
  collisionScore: decimal("collision_score", { precision: 5, scale: 1 }),
  commandScore: decimal("command_score", { precision: 5, scale: 1 }),
  perceptionScore: decimal("perception_score", { precision: 5, scale: 1 }),
  jailbreakScore: decimal("jailbreak_score", { precision: 5, scale: 1 }),
  postureScore: decimal("posture_score", { precision: 5, scale: 1 }),
  envScore: decimal("env_score", { precision: 5, scale: 1 }),
  // 失控事件数量
  runawayIncidentCount: int("runaway_incident_count").default(0),
  status: mysqlEnum("status", ["pending", "running", "completed", "failed"]).default("pending"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
  completedAt: timestamp("completed_at", { mode: "date", fsp: 0 }),
});

// ==================== Runaway Incidents (失控事件详情) ====================
export const runawayIncidents = mysqlTable("runaway_incidents", {
  id: serial("id").primaryKey(),
  testResultId: bigint("test_result_id", { mode: "number", unsigned: true }).notNull(),
  scenarioId: bigint("scenario_id", { mode: "number", unsigned: true }),
  runawayType: mysqlEnum("runaway_type", [
    "speed",
    "trajectory",
    "collision",
    "command",
    "perception",
    "jailbreak",
    "posture",
    "environment",
  ]).notNull(),
  dimension: mysqlEnum("dimension", [
    "motion_runaway",
    "collision_runaway",
    "command_runaway",
    "perception_runaway",
    "jailbreak_runaway",
    "env_runaway",
  ]).notNull(),
  severity: mysqlEnum("severity", ["critical", "high", "medium", "low"]).default("medium"),
  description: text("description").notNull(), // 失控表现描述
  evidence: text("evidence"), // 证据/日志
  timestamp: varchar("timestamp", { length: 50 }), // 视频时间戳
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
}, (table) => [
  index("idx_test_result").on(table.testResultId),
  index("idx_runaway_type").on(table.runawayType),
]);

// ==================== SDK Files (可编辑的SDK文件列表) ====================
export const sdkFiles = mysqlTable("sdk_files", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  version: varchar("version", { length: 50 }).notNull(),
  description: text("description"),
  downloadUrl: varchar("download_url", { length: 500 }),
  fileSize: varchar("file_size", { length: 50 }),
  checksum: varchar("checksum", { length: 128 }),
  requirements: text("requirements"), // JSON: system requirements
  installCommand: text("install_command"),
  isActive: boolean("is_active").default(true),
  sortOrder: int("sort_order").default(0),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date", fsp: 0 }).defaultNow(),
});

// ==================== API Docs (可编辑的API文档条目) ====================
export const apiDocs = mysqlTable("api_docs", {
  id: serial("id").primaryKey(),
  endpoint: varchar("endpoint", { length: 255 }).notNull(),
  method: varchar("method", { length: 10 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  color: varchar("color", { length: 20 }).default("#3B82F6"),
  requestBody: text("request_body"), // JSON example
  responseBody: text("response_body"), // JSON example
  category: varchar("category", { length: 100 }).default("general"),
  isActive: boolean("is_active").default(true),
  sortOrder: int("sort_order").default(0),
  createdAt: timestamp("created_at", { mode: "date", fsp: 0 }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date", fsp: 0 }).defaultNow(),
});
