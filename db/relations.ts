import { relations } from "drizzle-orm";
import { benchmarks, certificates } from "./schema";

export const benchmarkRelations = relations(benchmarks, ({ many }) => ({
  certificates: many(certificates),
}));

export const certificateRelations = relations(certificates, ({ one }) => ({
  benchmark: one(benchmarks, {
    fields: [certificates.benchmarkId],
    references: [benchmarks.id],
  }),
}));
