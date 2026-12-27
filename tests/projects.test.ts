import test from "node:test";
import assert from "node:assert/strict";
import {
  ADDITIONAL_PROJECTS,
  FLAGSHIP_PROJECTS,
  PROJECT_FILTER_CATEGORIES,
  buildTechCategoryMatrix,
  collectTechStackIndex,
  computeCategoryCounts,
  computeTechStackCounts,
  summarizeCategoryEndpointDistribution,
  summarizeProjectVisibilitySplit,
  extractProjectApiEndpoints,
  filterFlagshipProjects,
  findFlagshipProjectById,
  findProjectsByTech,
  findRelatedProjects,
  groupFlagshipProjectsByCategory,
  rankTechStackAdoption,
  stepProjectIndex,
  summarizeCategoryMetrics,
  summarizePortfolioApiCoverage,
  validateContactInput,
} from "../src/data/projects.ts";

test("computeCategoryCounts tallies all flagship categories accurately", () => {
  const counts = computeCategoryCounts(FLAGSHIP_PROJECTS);
  assert.equal(counts.All, FLAGSHIP_PROJECTS.length);
  assert.equal(counts.All, 10);
  assert.equal(counts["AI & ML"], 4);
  assert.equal(counts["C++ Systems"], 2);
  assert.equal(counts["Full-Stack Web"], 4);
  assert.equal(
    counts["AI & ML"] + counts["C++ Systems"] + counts["Full-Stack Web"],
    counts.All,
  );
  assert.equal(PROJECT_FILTER_CATEGORIES.length, 4);
});

test("filterFlagshipProjects filters by category, keyword, and tech stack", () => {
  assert.equal(filterFlagshipProjects(FLAGSHIP_PROJECTS, "All").length, 10);

  const pytorchMatches = filterFlagshipProjects(FLAGSHIP_PROJECTS, "All", "  pytorch ");
  assert.deepEqual(
    pytorchMatches.map((p) => p.id),
    ["deep-health-ai"],
  );

  assert.deepEqual(
    filterFlagshipProjects(FLAGSHIP_PROJECTS, "C++ Systems", "Gorgon").map((p) => p.id),
    ["moire-lab"],
  );

  assert.deepEqual(
    filterFlagshipProjects(FLAGSHIP_PROJECTS, "AI & ML", "PTB-XL").map((p) => p.id),
    ["cordaiq"],
  );

  assert.deepEqual(
    filterFlagshipProjects(FLAGSHIP_PROJECTS, "Full-Stack Web", "Drizzle").map((p) => p.id),
    ["cysocial"],
  );

  assert.deepEqual(
    filterFlagshipProjects(FLAGSHIP_PROJECTS, "Full-Stack Web", "KKTC").map((p) => p.id),
    ["drive-kktc"],
  );

  const webPythonMatches = filterFlagshipProjects(FLAGSHIP_PROJECTS, "Full-Stack Web", "Flask");
  assert.deepEqual(
    webPythonMatches.map((p) => p.id),
    ["smart-student-planner"],
  );

  const emptyMatches = filterFlagshipProjects(FLAGSHIP_PROJECTS, "C++ Systems", "PyTorch");
  assert.deepEqual(emptyMatches, []);
});

test("stepProjectIndex wraps circularly in both directions and guards empty/out-of-range inputs", () => {
  assert.equal(stepProjectIndex(0, -1, 6), 5);
  assert.equal(stepProjectIndex(5, 1, 6), 0);
  assert.equal(stepProjectIndex(2, 1, 6), 3);
  assert.equal(stepProjectIndex(99, 1, 4), 0);
  assert.equal(stepProjectIndex(0, 1, 0), 0);
});

test("validateContactInput enforces required fields and email format", () => {
  assert.equal(
    validateContactInput({ name: " ", email: "a@b.com", message: "Hi" }),
    "All fields are required.",
  );
  assert.equal(
    validateContactInput({ name: "Ola", email: "not-an-email", message: "Hello" }),
    "Please enter a valid email address.",
  );
  assert.equal(
    validateContactInput({ name: "Ola", email: "saivitimm8@gmail.com", message: "Hello!" }),
    null,
  );
});

test("collectTechStackIndex returns sorted unique technologies across projects", () => {
  const tech = collectTechStackIndex(FLAGSHIP_PROJECTS);
  assert.ok(tech.includes("Python"));
  assert.ok(tech.includes("C++20"));
  assert.ok(tech.includes("TypeScript"));
  assert.equal(tech.length, new Set(tech).size);
  assert.deepEqual(tech, [...tech].sort((a, b) => a.localeCompare(b)));
});

test("findFlagshipProjectById matches case-insensitively and returns undefined when absent", () => {
  const found = findFlagshipProjectById(FLAGSHIP_PROJECTS, "  CORTEX-CPP ");
  assert.equal(found?.id, "cortex-cpp");
  assert.equal(findFlagshipProjectById(FLAGSHIP_PROJECTS, ""), undefined);
  assert.equal(findFlagshipProjectById(FLAGSHIP_PROJECTS, "non-existent"), undefined);
});

test("computeTechStackCounts tallies technology occurrences across all flagship projects", () => {
  const counts = computeTechStackCounts(FLAGSHIP_PROJECTS);
  assert.equal(counts.Python, 5);
  assert.equal(counts.TypeScript, 5);
  assert.equal(counts["C++20"], 1);
  assert.equal(counts["C++17"], 1);
  assert.equal(counts.CMake, 2);
});

test("extractProjectApiEndpoints extracts synced REST endpoints without duplicates", () => {
  const deepHealth = findFlagshipProjectById(FLAGSHIP_PROJECTS, "deep-health-ai");
  const studentPredictor = findFlagshipProjectById(
    FLAGSHIP_PROJECTS,
    "student-performance-predictor",
  );
  const planner = findFlagshipProjectById(FLAGSHIP_PROJECTS, "smart-student-planner");
  const cortex = findFlagshipProjectById(FLAGSHIP_PROJECTS, "cortex-cpp");
  const cysocial = findFlagshipProjectById(FLAGSHIP_PROJECTS, "cysocial");

  assert.ok(deepHealth && studentPredictor && planner && cortex && cysocial);
  assert.ok(extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/microvascular-resistance"));
  assert.ok(
    extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/myocardial-oxygen-efficiency"),
  );
  assert.ok(
    extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/coronary-collateral-reserve"),
  );
  assert.ok(
    extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/baroreflex-sensitivity"),
  );
  assert.ok(
    extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/endothelial-shear-stress"),
  );
  assert.ok(
    extractProjectApiEndpoints(deepHealth).includes("/v1/clinical/left-ventricular-strain"),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes(
      "/v1/predict/extracurricular-wellness-balance",
    ),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes(
      "/v1/predict/support-ecosystem-readiness",
    ),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes("/v1/predict/stress-burnout-risk"),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes(
      "/v1/predict/assignment-pacing-discipline",
    ),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes(
      "/v1/predict/learning-modality-alignment",
    ),
  );
  assert.ok(
    extractProjectApiEndpoints(studentPredictor).includes(
      "/v1/predict/exam-readiness-trajectory",
    ),
  );
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/academic/readiness-scorecard"));
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/tasks/study-allocation-plan"));
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/tasks/deadline-congestion"));
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/grades/safety-buffer"));
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/grades/honors-eligibility"));
  assert.ok(extractProjectApiEndpoints(planner).includes("/api/grades/credit-load-audit"));
  assert.ok(
    extractProjectApiEndpoints(cortex).includes("/api/symbol-complexity-distribution"),
  );
  assert.ok(
    extractProjectApiEndpoints(cortex).includes("/api/maintainability-distribution"),
  );
  assert.ok(extractProjectApiEndpoints(cysocial).includes("/api/packages/bundle"));
  assert.ok(extractProjectApiEndpoints(cysocial).includes("/api/packages/campaign-budget"));
});

test("findProjectsByTech matches exact technology names case-insensitively", () => {
  const fastapiProjects = findProjectsByTech(FLAGSHIP_PROJECTS, "  fastapi ");
  assert.deepEqual(
    fastapiProjects.map((project) => project.id),
    ["deep-health-ai", "student-performance-predictor"],
  );
  assert.deepEqual(findProjectsByTech(FLAGSHIP_PROJECTS, ""), []);
  assert.deepEqual(findProjectsByTech(FLAGSHIP_PROJECTS, "Rust"), []);
});

test("groupFlagshipProjectsByCategory partitions projects cleanly across all categories", () => {
  const grouped = groupFlagshipProjectsByCategory(FLAGSHIP_PROJECTS);
  assert.equal(grouped["AI & ML"].length, 4);
  assert.equal(grouped["C++ Systems"].length, 2);
  assert.equal(grouped["Full-Stack Web"].length, 4);
  assert.deepEqual(
    grouped["C++ Systems"].map((project) => project.id),
    ["moire-lab", "cortex-cpp"],
  );
});

test("summarizePortfolioApiCoverage aggregates endpoint totals across projects", () => {
  const summary = summarizePortfolioApiCoverage(FLAGSHIP_PROJECTS);
  assert.equal(summary.projectsWithEndpoints, 5);
  assert.equal(
    summary.totalEndpoints,
    Object.values(summary.endpointsByProject).reduce((acc, list) => acc + list.length, 0),
  );
  assert.ok(
    summary.endpointsByProject["deep-health-ai"]?.includes("/v1/clinical/endothelial-shear-stress"),
  );
  assert.ok(
    summary.endpointsByProject["student-performance-predictor"]?.includes(
      "/v1/predict/learning-modality-alignment",
    ),
  );
  assert.ok(
    summary.endpointsByProject["cortex-cpp"]?.includes("/api/symbol-complexity-distribution"),
  );
  assert.ok(summary.endpointsByProject["cysocial"]?.includes("/api/packages/bundle"));
  assert.ok(
    summary.endpointsByProject["smart-student-planner"]?.includes("/api/grades/honors-eligibility"),
  );
});

test("flagship project visibility and repository URLs are consistent", () => {
  for (const project of FLAGSHIP_PROJECTS) {
    if (project.visibility === "public") {
      assert.ok(
        project.repoUrl?.startsWith("https://github.com/Saivi-9/"),
        `Public project ${project.id} must have a valid GitHub repoUrl`,
      );
    } else {
      assert.ok(project.statusBadge, `Private project ${project.id} must have a statusBadge`);
      assert.equal(project.repoUrl, undefined, `Private project ${project.id} must omit repoUrl`);
    }
  }
});

test("additional projects are unique, disjoint from flagships, and well-formed", () => {
  const flagshipIds = new Set(FLAGSHIP_PROJECTS.map((project) => project.id));
  const seenAdditionalIds = new Set<string>();

  assert.ok(ADDITIONAL_PROJECTS.length >= 4);
  for (const repo of ADDITIONAL_PROJECTS) {
    assert.ok(!flagshipIds.has(repo.id), `Duplicate id with flagship projects: ${repo.id}`);
    assert.ok(!seenAdditionalIds.has(repo.id), `Duplicate additional project id: ${repo.id}`);
    seenAdditionalIds.add(repo.id);
    assert.ok(repo.techStack.length > 0, `Project ${repo.id} must list at least one technology`);
    assert.ok(repo.repoUrl.startsWith("https://github.com/Saivi-9/"));
  }
});

test("findRelatedProjects ranks related case studies by shared tech stack and category", () => {
  const related = findRelatedProjects(FLAGSHIP_PROJECTS, "deep-health-ai", 2);
  assert.equal(related.length, 2);
  assert.equal(related[0].project.id, "student-performance-predictor");
  assert.ok(related[0].sharedTech.includes("Python"));
  assert.ok(related[0].sharedTech.includes("FastAPI"));
  assert.equal(related[0].sameCategory, true);

  assert.deepEqual(findRelatedProjects(FLAGSHIP_PROJECTS, "missing-project"), []);
  assert.deepEqual(findRelatedProjects(FLAGSHIP_PROJECTS, "deep-health-ai", 0), []);
});

test("rankTechStackAdoption orders technologies by adoption count and share", () => {
  const ranked = rankTechStackAdoption(FLAGSHIP_PROJECTS, 3);
  assert.equal(ranked.length, 3);
  assert.equal(ranked[0].tech, "Python");
  assert.equal(ranked[0].count, 5);
  assert.equal(ranked[0].sharePct, 50);
  assert.ok(ranked[0].count >= ranked[1].count);

  assert.deepEqual(rankTechStackAdoption([], 5), []);
  assert.deepEqual(rankTechStackAdoption(FLAGSHIP_PROJECTS, 0), []);
});

test("summarizeCategoryMetrics reports visibility splits and documented endpoints per category", () => {
  const metrics = summarizeCategoryMetrics(FLAGSHIP_PROJECTS);
  assert.equal(metrics.length, 3);
  const ai = metrics.find((m) => m.category === "AI & ML");
  assert.ok(ai);
  assert.equal(ai.projectCount, 4);
  assert.equal(ai.publicCount, 3);
  assert.equal(ai.privateCount, 1);
  assert.ok(ai.documentedEndpointCount >= 40);

  const summary = summarizePortfolioApiCoverage(FLAGSHIP_PROJECTS);
  assert.ok(summary.endpointsByProject["deep-health-ai"]?.includes("/v1/clinical/diastolic-torsion-recoil"));
  assert.ok(
    summary.endpointsByProject["student-performance-predictor"]?.includes(
      "/v1/predict/cognitive-load-balance",
    ),
  );
  assert.ok(summary.endpointsByProject["cortex-cpp"]?.includes("/api/symbol-density-distribution"));
  assert.ok(summary.endpointsByProject["cysocial"]?.includes("/api/packages/annual-comparison"));
  assert.ok(summary.endpointsByProject["smart-student-planner"]?.includes("/api/grades/term-projection"));
});

test("buildTechCategoryMatrix maps technology adoption across categories and syncs 2026-12-25 endpoints", () => {
  const matrix = buildTechCategoryMatrix(FLAGSHIP_PROJECTS);
  const pythonRow = matrix.find((entry) => entry.tech === "Python");
  assert.ok(pythonRow);
  assert.equal(pythonRow.totalCount, 5);
  assert.equal(pythonRow.categoryCounts["AI & ML"], 4);
  assert.equal(pythonRow.categoryCounts["Full-Stack Web"], 1);
  assert.equal(pythonRow.categoryCounts["C++ Systems"], 0);
  assert.deepEqual(buildTechCategoryMatrix([]), []);

  const summary = summarizePortfolioApiCoverage(FLAGSHIP_PROJECTS);
  assert.ok(
    summary.endpointsByProject["deep-health-ai"]?.includes("/v1/clinical/pulmonary-arterial-stiffness"),
  );
  assert.ok(
    summary.endpointsByProject["student-performance-predictor"]?.includes(
      "/v1/predict/retention-consolidation-index",
    ),
  );
  assert.ok(summary.endpointsByProject["cortex-cpp"]?.includes("/api/nesting-complexity-matrix"));
  assert.ok(summary.endpointsByProject["cysocial"]?.includes("/api/packages/post-efficiency"));
  assert.ok(summary.endpointsByProject["smart-student-planner"]?.includes("/api/grades/stability"));
});

test("summarizeCategoryEndpointDistribution aggregates endpoints per category and syncs 2026-12-26 endpoints", () => {
  const dist = summarizeCategoryEndpointDistribution(FLAGSHIP_PROJECTS);
  assert.equal(dist.length, 3);
  const aiRow = dist.find((entry) => entry.category === "AI & ML");
  assert.ok(aiRow && aiRow.endpointCount > 0 && aiRow.sharePct > 0);
  assert.deepEqual(
    summarizeCategoryEndpointDistribution([]).map((d) => d.endpointCount),
    [0, 0, 0],
  );

  const summary = summarizePortfolioApiCoverage(FLAGSHIP_PROJECTS);
  assert.ok(summary.endpointsByProject["deep-health-ai"]?.includes("/v1/clinical/cardiac-power-output"));
  assert.ok(
    summary.endpointsByProject["student-performance-predictor"]?.includes(
      "/v1/predict/test-anxiety-resilience",
    ),
  );
  assert.ok(summary.endpointsByProject["cortex-cpp"]?.includes("/api/coupling-cohesion-ratio"));
  assert.ok(summary.endpointsByProject["cysocial"]?.includes("/api/packages/account-capacity"));
  assert.ok(summary.endpointsByProject["smart-student-planner"]?.includes("/api/grades/credit-efficiency"));
});

test("summarizeProjectVisibilitySplit tallies public vs private projects and syncs 2026-12-27 endpoints", () => {
  const visibility = summarizeProjectVisibilitySplit(FLAGSHIP_PROJECTS);
  assert.equal(visibility.totalProjects, 10);
  assert.equal(visibility.publicCount, 8);
  assert.equal(visibility.privateCount, 2);
  assert.equal(visibility.publicSharePct, 80);

  assert.deepEqual(summarizeProjectVisibilitySplit([]), {
    totalProjects: 0,
    publicCount: 0,
    privateCount: 0,
    publicSharePct: 0,
  });

  const summary = summarizePortfolioApiCoverage(FLAGSHIP_PROJECTS);
  assert.ok(summary.endpointsByProject["deep-health-ai"]?.includes("/v1/clinical/right-ventricular-strain"));
  assert.ok(
    summary.endpointsByProject["student-performance-predictor"]?.includes(
      "/v1/predict/metacognitive-study-calibration",
    ),
  );
  assert.ok(summary.endpointsByProject["cortex-cpp"]?.includes("/api/comment-complexity-balance"));
  assert.ok(summary.endpointsByProject["cysocial"]?.includes("/api/packages/overage-projection"));
  assert.ok(summary.endpointsByProject["smart-student-planner"]?.includes("/api/grades/gpa-leverage"));
});
