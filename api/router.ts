import { authRouter } from "./auth-router";
import { adminAuthRouter } from "./admin-auth-router";
import { adminRouter } from "./admin-router";
import { datasetRouter } from "./dataset-router";
import { benchmarkRouter } from "./benchmark-router";
import { certRouter } from "./cert-router";
import { arenaRouter } from "./arena-router";
import { communityRouter } from "./community-router";
import { enterpriseRouter } from "./enterprise-router";
import { testRouter } from "./test-router";
import { sdkRouter } from "./sdk-router";
import { apiDocRouter } from "./api-doc-router";
import { createRouter } from "./middleware";

export const appRouter = createRouter({
  auth: authRouter,
  adminAuth: adminAuthRouter,
  admin: adminRouter,
  dataset: datasetRouter,
  benchmark: benchmarkRouter,
  certificate: certRouter,
  arena: arenaRouter,
  community: communityRouter,
  enterprise: enterpriseRouter,
  test: testRouter,
  sdk: sdkRouter,
  apiDoc: apiDocRouter,
});

export type AppRouter = typeof appRouter;
