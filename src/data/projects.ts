export type ProjectCategory = "AI & ML" | "C++ Systems" | "Full-Stack Web";
export type ProjectFilterCategory = "All" | ProjectCategory;
export type ProjectVisibility = "public" | "private";

export const PROJECT_FILTER_CATEGORIES: readonly ProjectFilterCategory[] = [
  "All",
  "AI & ML",
  "C++ Systems",
  "Full-Stack Web",
];

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: ProjectCategory;
  domainBadge: string;
  visibility: ProjectVisibility;
  statusBadge?: string;
  summary: string;
  problemStatement: string;
  architectureHighlights: string[];
  metrics: Array<{ label: string; value: string }>;
  techStack: string[];
  repoUrl?: string;
}

export interface AdditionalProject {
  id: string;
  title: string;
  summary: string;
  techStack: string[];
  repoUrl: string;
}

export const FLAGSHIP_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "deep-health-ai",
    title: "Deep Health AI v2.0",
    category: "AI & ML",
    domainBadge: "CLINICAL AI / PYTORCH & REACT PACS",
    visibility: "public",
    summary:
      "Enterprise multi-modal clinical decision support suite across Thoracic Radiology (Grad-CAM CNNs), 1D ECG Electrophysiology (Autoencoder & ResNet1D), 20-Biomarker Cardiology EHR Triage, and a real-time PACS Workstation.",
    problemStatement:
      "Clinical diagnostic pipelines often isolate imaging, biosignals, and tabular EHR data without calibrated uncertainty or visual explainability for clinicians.",
    architectureHighlights: [
      "2D ResidualChestCNN + ResNet-18 & MobileNetV2 transfer learning with Spatial Attention, Grad-CAM localization overlays, and Monte Carlo Dropout epistemic uncertainty.",
      "1D Convolutional Autoencoder & ResNet1D trained on MIT-BIH & synthetic arrhythmia cohorts with automated QRS/PR/QTc/ST telemetry extraction.",
      "20-biomarker Stacking Ensemble Cardiology EHR triage engine with multi-modal CXR + ECG risk fusion.",
      "FastAPI microservice with `/v1/system/diagnostics`, `/v1/clinical/biomarker-audit`, `/v1/clinical/cardiovascular-profile`, `/v1/clinical/ischemic-burden`, `/v1/clinical/cardiometabolic-index`, `/v1/clinical/chronotropic-reserve`, `/v1/clinical/vascular-stiffness`, `/v1/clinical/myocardial-supply-demand`, `/v1/clinical/coronary-perfusion-pressure`, `/v1/clinical/autonomic-recovery`, `/v1/clinical/ventricular-workload-reserve`, `/v1/clinical/coronary-plaque-risk`, `/v1/clinical/diastolic-stiffness`, `/v1/clinical/ventricular-arterial-coupling`, `/v1/clinical/aortic-wave-reflection`, `/v1/clinical/microvascular-resistance`, `/v1/clinical/myocardial-oxygen-efficiency`, `/v1/clinical/coronary-collateral-reserve`, `/v1/clinical/baroreflex-sensitivity`, `/v1/clinical/endothelial-shear-stress`, `/v1/clinical/left-ventricular-strain`, `/v1/clinical/diastolic-torsion-recoil`, `/v1/clinical/pulmonary-arterial-stiffness`, `/v1/clinical/cardiac-power-output`, `/v1/clinical/right-ventricular-strain`, `/v1/ecg/clinical-summary`, and an interactive React 19 medical PACS workstation.",
    ],
    metrics: [
      { label: "CXR Test Accuracy", value: "100% (1.00 AUC)" },
      { label: "ECG Anomaly ROC-AUC", value: "0.9714" },
      { label: "EHR Biomarkers", value: "20 Engineered" },
      { label: "Trained Checkpoints", value: "9 Models" },
    ],
    techStack: ["Python", "PyTorch", "FastAPI", "React 19", "TypeScript", "Tailwind CSS", "Docker"],
    repoUrl: "https://github.com/Saivi-9/deep-health-ai",
  },
  {
    id: "cordaiq",
    title: "CordaIQ",
    category: "AI & ML",
    domainBadge: "CAPSTONE / RELIABILITY-AWARE CLINICAL AI",
    visibility: "private",
    statusBadge: "Capstone · Private",
    summary:
      "Individual final-year Software Engineering capstone at European University of Lefke: a reliability-aware AI platform for multi-label 12-lead ECG analysis and medical report consistency verification.",
    problemStatement:
      "Automated ECG models often produce overconfident predictions without signal-quality gating, patient-disjoint evaluation, or consistency checks against written clinical reports.",
    architectureHighlights: [
      "Modular 6-stage Python 3.11 + uv architecture separating ECG signal loading/filtering, signal-quality assessment, multi-label ML classification, uncertainty calibration/abstention, report extraction/consistency verification, and safety-bounded explanations.",
      "Reproducible PTB-XL v1.0.3 exploratory data analysis enforcing multi-label formulation and strict patient-level train/validation/test split disjointness (ADR-0002).",
      "Web-framework-independent core ECG and research pipeline (ADR-0003) designed for clean FastAPI and React/TypeScript integration.",
      "Strict educational decision-support safety invariants (ADR-0004): calibrated abstention with no autonomous diagnoses or model-derived urgency labels, verified with pytest, ruff, and mypy.",
    ],
    metrics: [
      { label: "Program", value: "Final-Year Capstone" },
      { label: "Dataset Target", value: "PTB-XL v1.0.3" },
      { label: "Core Modules", value: "6 Decoupled Stages" },
      { label: "Safety Posture", value: "Calibrated Abstention" },
    ],
    techStack: ["Python", "uv", "Pytest", "Mypy", "Ruff", "Calibrated ML", "PTB-XL"],
  },
  {
    id: "student-performance-predictor",
    title: "Student Performance Predictor v2.0",
    category: "AI & ML",
    domainBadge: "ML STUDIO / SCIKIT-LEARN & LIGHTGBM",
    visibility: "public",
    summary:
      "20,000-row academic performance forecasting studio featuring 28 engineered behavioral features, a 9-model cross-validation tournament, per-student feature attribution, and a What-If sensitivity simulator.",
    problemStatement:
      "Static grade calculators fail to capture nonlinear interactions between sleep deficit, formative quiz momentum, study efficiency, and digital distraction.",
    architectureHighlights: [
      "Automated feature engineering pipeline deriving study efficiency, academic momentum, cognitive sleep deficit, engagement score, and wellbeing index.",
      "9-model 5-fold cross-validation tournament benchmarking LightGBM, HistGradientBoosting, Stacking Ensemble, MLP Neural Network, Random Forest, Extra Trees, Ridge, and ElasticNet.",
      "Interactive React Coaching Studio with `/v1/predict/model-consensus`, `/v1/predict/cohort-benchmark`, `/v1/predict/study-efficiency-audit`, `/v1/predict/grade-tier-readiness`, `/v1/predict/attendance-coursework-synergy`, `/v1/predict/sleep-cognitive-recovery`, `/v1/predict/practice-mastery-roi`, `/v1/predict/time-budget-allocation`, `/v1/predict/exam-readiness-velocity`, `/v1/predict/academic-resilience`, `/v1/predict/consistency-momentum`, `/v1/predict/digital-wellness-focus`, `/v1/predict/tutoring-intervention-lift`, `/v1/predict/attendance-recovery-sensitivity`, `/v1/predict/commute-fatigue-impact`, `/v1/predict/extracurricular-wellness-balance`, `/v1/predict/support-ecosystem-readiness`, `/v1/predict/stress-burnout-risk`, `/v1/predict/assignment-pacing-discipline`, `/v1/predict/learning-modality-alignment`, `/v1/predict/exam-readiness-trajectory`, `/v1/predict/cognitive-load-balance`, `/v1/predict/retention-consolidation-index`, `/v1/predict/test-anxiety-resilience`, `/v1/predict/metacognitive-study-calibration`, What-If intervention trajectory simulations, and live Hugging Face Hub benchmark integration.",
    ],
    metrics: [
      { label: "Cohort Size", value: "20,000 Students" },
      { label: "Pipeline Features", value: "28 Features" },
      { label: "Test R² Score", value: "0.8385" },
      { label: "Model Registry", value: "9 Pipelines" },
    ],
    techStack: ["Python", "Scikit-Learn", "LightGBM", "FastAPI", "React 19", "TypeScript", "Hugging Face Hub"],
    repoUrl: "https://github.com/Saivi-9/student-performance-predictor",
  },
  {
    id: "moire-lab",
    title: "Moiré Lab",
    category: "C++ Systems",
    domainBadge: "COMPUTER GRAPHICS / C++17 & GORGON 4.2",
    visibility: "public",
    summary:
      "Interactive C++17 computer graphics visualizer built with the Gorgon 4.2 SDK exploring optical Moiré interference, 2D inverse affine transforms, digital Nyquist aliasing, and 1× point vs. 4×4 SSAA comparison.",
    problemStatement:
      "Static diagrams make it difficult to observe how continuous geometric patterns, spatial sampling resolutions, Nyquist frequency limits, and supersampled anti-aliasing interact in real time.",
    architectureHighlights: [
      "Analytic continuous world-space ([-300, +300]) evaluation of parallel lines, square grids, and concentric circles mapped via 2D inverse affine transforms (translation, rotation, scaling).",
      "Three optical interference blend modes (Optical Multiply, Distinct Color Layers, Difference/XOR) and 7 curated presets demonstrating small-angle Moiré, frequency beats, concentric rings, and Nyquist violations.",
      "Live resolution switching across 6 discrete grids (600×600 down to 100×100) with real-time split-screen comparison of 1× center-point sampling against 4×4 Supersampled Anti-Aliasing (SSAA).",
      "Real-time BeforeFrameEvent + Time::DeltaTime() animation loop (Rotate Overlay, Translate Drift, Scale Pulse), live Nyquist minimum-period and beat-wavelength telemetry, canvas drag, and PNG export.",
    ],
    metrics: [
      { label: "Anti-Aliasing", value: "1× vs. 4×4 SSAA Split" },
      { label: "Resolutions", value: "600×600 → 100×100" },
      { label: "Demo Presets", value: "7 Curated Modes" },
      { label: "Graphics SDK", value: "C++17 & Gorgon 4.2" },
    ],
    techStack: ["C++17", "Gorgon 4.2", "CMake", "Computer Graphics", "2D Affine Math", "SSAA"],
    repoUrl: "https://github.com/Saivi-9/moire-pattern-project",
  },
  {
    id: "cortex-cpp",
    title: "CortexCPP v2.0",
    category: "C++ Systems",
    domainBadge: "NATIVE C++20 / SEMANTIC SEARCH & GRAPH",
    visibility: "private",
    statusBadge: "Private · In Progress",
    summary:
      "Zero-dependency native C++20 developer intelligence engine providing sub-millisecond hybrid BM25F + 128-D vector search, PageRank + Tarjan SCC dependency graphs, MinHash LSH clone detection, and an embedded WinSock2 Web Studio.",
    problemStatement:
      "Auditing and navigating large polyglot repositories typically requires heavy Node/JVM/Python runtimes or external cloud indexing services.",
    architectureHighlights: [
      "Parallel `std::jthread` polyglot lexer & AST-lite symbol extractor computing McCabe Cyclomatic Complexity across 12+ languages.",
      "Hybrid Reciprocal Rank Fusion combining field-weighted BM25F with 128-D Signed Random Projection dense embeddings.",
      "20-iteration PageRank architectural hub ranking and Tarjan's Strongly Connected Components (O(V + E)) circular dependency detector.",
      "64-hash MinHash LSH clone detection, FNV-1a checksummed binary snapshots (`CTXI`), and overlapped Win32 `ReadDirectoryChangesW` live file watching.",
      "Embedded WinSock2 HTTP/1.1 Web Studio exposing analytics endpoints including `/api/file-size-distribution`, `/api/comment-density-distribution`, `/api/dependency-fanout-distribution`, `/api/symbol-complexity-distribution`, `/api/maintainability-distribution`, `/api/symbol-density-distribution`, `/api/nesting-complexity-matrix`, and `/api/coupling-cohesion-ratio`, `/api/comment-complexity-balance`.",
    ],
    metrics: [
      { label: "Indexing Throughput", value: "908,810 tok/s" },
      { label: "Hybrid Query Latency", value: "0.38 – 0.71 ms" },
      { label: "External Dependencies", value: "Zero (Pure C++20)" },
      { label: "CTest Verification", value: "5/5 Suites" },
    ],
    techStack: ["C++20", "CMake", "Win32 API", "WinSock2", "HTML5 Canvas", "CTest"],
  },
  {
    id: "oluwarotimi-specialist-clinic",
    title: "Oluwarotimi Specialist Clinic",
    category: "Full-Stack Web",
    domainBadge: "HEALTHCARE WEB / NEXT.JS & CLOUDFLARE",
    visibility: "public",
    summary:
      "Production cardiology clinic and diagnostic centre platform featuring patient-friendly heart-health guidance, WhatsApp visit scheduling, and fail-closed idempotent appointment email delivery.",
    problemStatement:
      "Medical clinic websites need zero-PII-leakage appointment request delivery with strict protection against cross-origin spam, replay attacks, and provider outages.",
    architectureHighlights: [
      "Fail-closed appointment request handler enforcing strict Origin verification, honeypot fields, 15-minute per-client rate limiting, and UUIDv4 idempotency keys.",
      "Dual-channel patient scheduling supporting instant structured WhatsApp requests, Nigerian E.164 phone normalization, redacted plain-text intake receipts, and optional Resend transactional email delivery.",
      "Sunday consultation schedule advisory, clinic service triage detection, custom SVG crest restoration, and dual Next.js + Cloudflare Workers deployment configuration.",
    ],
    metrics: [
      { label: "Rate Limiter Window", value: "5 req / 15 min" },
      { label: "Delivery Guarantee", value: "UUID Idempotent" },
      { label: "Database PII Stored", value: "Zero (Stateless)" },
      { label: "Security Test Suite", value: "31/31 Passing" },
    ],
    techStack: ["TypeScript", "Next.js", "React", "Cloudflare Workers", "Node Test Runner"],
    repoUrl: "https://github.com/Saivi-9/oluwarotimi-specialist-clinic",
  },
  {
    id: "cysocial",
    title: "CySocial",
    category: "Full-Stack Web",
    domainBadge: "MONOREPO / MULTILINGUAL AGENCY PLATFORM",
    visibility: "public",
    summary:
      "Full-stack pnpm workspace monorepo powering a Cyprus digital & social media agency platform with type-safe 4-language localization (TR/EN/RU/AR + RTL), OpenAPI 3.1 + Orval codegen, and Express 5 + Drizzle ORM.",
    problemStatement:
      "Multilingual regional agencies need synchronized RTL/LTR web experiences, contract-first API type safety, and transparent multi-tier pricing estimators without frontend-backend drift.",
    architectureHighlights: [
      "Type-safe 4-language (TR, EN, RU, AR) localization layer with full Arabic RTL layout support, accessible dialogs, and dark/light theme persistence.",
      "Contract-first pnpm monorepo pairing OpenAPI 3.1 specifications with Orval-generated React Query hooks, Zod v4 validators, and Drizzle ORM + PostgreSQL persistence.",
      "Express 5 agency & pricing API exposing `/api/healthz`, `/api/meta`, `/api/services`, `/api/packages`, `/api/packages/compare`, `/api/packages/recommend`, `/api/packages/upgrade`, `/api/packages/bundle`, `/api/packages/campaign-budget`, `/api/packages/annual-comparison`, `/api/packages/post-efficiency`, and `/api/packages/account-capacity`, `/api/packages/overage-projection` verified by automated unit tests.",
    ],
    metrics: [
      { label: "Localization", value: "4 Languages + RTL" },
      { label: "API Contract", value: "OpenAPI 3.1 + Orval" },
      { label: "Backend Stack", value: "Express 5 + Drizzle" },
      { label: "Verification", value: "Node Test + TSC" },
    ],
    techStack: ["TypeScript", "React", "Express 5", "Zod", "Drizzle ORM", "PostgreSQL", "OpenAPI", "pnpm"],
    repoUrl: "https://github.com/Saivi-9/CySocial",
  },
  {
    id: "drive-kktc",
    title: "Drive KKTC v2",
    category: "Full-Stack Web",
    domainBadge: "TRAVEL WEB / REACT & TYPESCRIPT MONOREPO",
    visibility: "public",
    summary:
      "Responsive React + TypeScript scenic driving routes, coastal trails, and cultural heritage explorer for Northern Cyprus (KKTC) with an interactive route planner, day-bucket itineraries, and shareable URLs.",
    problemStatement:
      "Travelers exploring Northern Cyprus lack an integrated itinerary tool combining scenic coastal and mountain drives, historical landmarks, entry-fee ranges, and realistic multi-day pacing.",
    architectureHighlights: [
      "Curated Northern Cyprus coastal, mountain, and heritage catalog covering Karpaz Peninsula, Soli Ancient Theatre, Lefke Aqueducts, Sadrazamköy, and Besparmak mountain passes.",
      "Interactive itinerary planner supporting shortlist reordering, entry-fee range estimation, multi-day bucket splitting, category coverage summaries, and drive-vs-walk active time breakdowns.",
      "Stateless shareable itinerary links (?routes=...) with query hydration, copyable summaries, and automated Node unit tests with Vite production builds.",
    ],
    metrics: [
      { label: "Region Focus", value: "Northern Cyprus (KKTC)" },
      { label: "Planner Engine", value: "Multi-Day & Budgets" },
      { label: "Link Sharing", value: "Query-Hydrated URLs" },
      { label: "Verification", value: "16/16 Unit Tests" },
    ],
    techStack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Node Test Runner"],
    repoUrl: "https://github.com/Saivi-9/Drive-kktc2",
  },
  {
    id: "smart-student-planner",
    title: "Smart Student Planner",
    category: "Full-Stack Web",
    domainBadge: "WEB APP / FLASK & SQLALCHEMY 2.X",
    visibility: "public",
    summary:
      "Productivity-focused academic planner built with Flask and SQLite for managing assignments, 3-day upcoming deadline alerts, credit-weighted GPA calculation, and live task statistics.",
    problemStatement:
      "Students juggle coursework across multiple courses without an integrated view tying daily task completion directly to credit-weighted GPA trajectories.",
    architectureHighlights: [
      "Authenticated multi-user Flask + Flask-Login + SQLAlchemy 2.x application backed by SQLite.",
      "Credit-weighted 4.0-scale GPA engine (`A+` through `F`) and priority-coded (`High`, `Medium`, `Low`) deadline tracker.",
      "REST JSON telemetry endpoints (`/api/health`, `/api/stats`, `/api/academic/readiness-scorecard`, `/api/tasks/study-allocation-plan`, `/api/tasks/deadline-congestion`, `/api/grades/safety-buffer`, `/api/grades/honors-eligibility`, `/api/grades/credit-load-audit`, `/api/grades/term-projection`, `/api/grades/stability`, `/api/grades/credit-efficiency`, `/api/grades/gpa-leverage`, `/calendar-events`) verified with automated in-memory SQLite pytest suites.",
    ],
    metrics: [
      { label: "GPA Precision", value: "Credit-Weighted 4.0" },
      { label: "Alert Horizon", value: "72-Hour Rolling" },
      { label: "REST Endpoints", value: "/api/stats & /calendar" },
      { label: "CI Pipeline", value: "GitHub Actions Pytest" },
    ],
    techStack: ["Python", "Flask", "SQLAlchemy", "SQLite", "Pytest", "HTML/CSS/JS"],
    repoUrl: "https://github.com/Saivi-9/smart-student-planner",
  },
  {
    id: "agrispray-management-system",
    title: "AgriSpray Management System",
    category: "AI & ML",
    domainBadge: "AGRI-TECH TELEMETRY / PYTHON",
    visibility: "public",
    summary:
      "Intelligent agricultural drone pesticide management engine for scheduling spraying missions, computing tank refill stops, enforcing wind-drift safety holds, and analyzing fleet chemical usage.",
    problemStatement:
      "Aerial pesticide application above 22 km/h wind speeds causes hazardous off-target chemical drift, while inaccurate payload planning strands drones mid-field.",
    architectureHighlights: [
      "Precision dosage planner computing total chemical liters (`L/ha * hectares`), nozzle spray duration, and automated tank refill stops.",
      "Automated meteorological and battery safety cutoffs (`HOLD_HIGH_WIND` above 22.0 km/h, `HOLD_THERMAL_EVAPORATION` above 35.0 °C or below 25% humidity, and `HOLD_LOW_BATTERY` below 30%).",
      "Fleet-wide telemetry aggregator tracking total hectares treated, chemical volume dispensed, mission readiness, battery endurance auditing (`mission_battery_endurance_audit`), refill sortie scheduling (`mission_tank_refill_schedule`), swath coverage reporting (`mission_spray_swath_coverage_report`), fleet dispatch readiness (`fleet_dispatch_readiness_scorecard`), and chemical inventory forecasting (`fleet_chemical_inventory_forecast`).",
    ],
    metrics: [
      { label: "Wind Safety Cutoff", value: "≤ 22.0 km/h" },
      { label: "Battery Reserve Hold", value: "≥ 30% Charge" },
      { label: "Refill Calculation", value: "Automated Payload" },
      { label: "Test Coverage", value: "23/23 Pytest CI" },
    ],
    techStack: ["Python", "Dataclasses", "Telemetry Analytics", "Pytest", "GitHub Actions"],
    repoUrl: "https://github.com/Saivi-9/agrispray-management-system",
  },
];

export const ADDITIONAL_PROJECTS: readonly AdditionalProject[] = [
  {
    id: "doruk-media",
    title: "Doruk Media",
    summary:
      "Responsive 4-language (TR / EN / RU / AR + RTL) digital agency website featuring modal focus trapping, inline accessible form feedback, reduced-motion CSS support, and persistent dark/light themes.",
    techStack: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Saivi-9/Doruk-media",
  },
  {
    id: "drive-kktc-classic",
    title: "Drive KKTC (Classic)",
    summary:
      "Standalone React + TypeScript Northern Cyprus route explorer with Haversine leg distances, map bounds, geo-span badges, fuel cost estimation, and season filters.",
    techStack: ["TypeScript", "React", "Vite"],
    repoUrl: "https://github.com/Saivi-9/drive-kktc",
  },
  {
    id: "python-for-ai",
    title: "Python for AI",
    summary:
      "Machine learning activation and loss functions, SaaS/sales analytics helpers, and Pandas weather/sales telemetry pipelines backed by automated pytest CI.",
    techStack: ["Python", "Pandas", "Pytest"],
    repoUrl: "https://github.com/Saivi-9/python-for-ai",
  },
  {
    id: "git-journey",
    title: "Git Journey",
    summary:
      "Practical Git and GitHub engineering handbook documenting interactive rebasing, fixup autosquashing, updateRefs stacked branches, conflict stages, refspecs, and recovery workflows.",
    techStack: ["Git", "Markdown"],
    repoUrl: "https://github.com/Saivi-9/git-journey",
  },
];

/** Filter case studies by selected category and optional keyword/tech-stack query. */
export function filterFlagshipProjects(
  projects: readonly ProjectCaseStudy[],
  category: ProjectFilterCategory,
  searchQuery = "",
): ProjectCaseStudy[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === "All" || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.domainBadge.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
  });
}

/** Count projects per filter category including the "All" aggregate key. */
export function computeCategoryCounts(
  projects: readonly ProjectCaseStudy[],
): Record<ProjectFilterCategory, number> {
  const counts: Record<ProjectFilterCategory, number> = {
    All: projects.length,
    "AI & ML": 0,
    "C++ Systems": 0,
    "Full-Stack Web": 0,
  };
  for (const project of projects) {
    counts[project.category] += 1;
  }
  return counts;
}

/** Wrap circularly to the next or previous project index within a non-empty list. */
export function stepProjectIndex(currentIndex: number, direction: -1 | 1, total: number): number {
  if (total <= 0) {
    return 0;
  }
  const safeIndex = Math.max(0, Math.min(currentIndex, total - 1));
  return (safeIndex + direction + total) % total;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validate contact form fields and return an error message or null when valid. */
export function validateContactInput(input: ContactFormInput): string | null {
  if (!input.name.trim() || !input.email.trim() || !input.message.trim()) {
    return "All fields are required.";
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    return "Please enter a valid email address.";
  }
  return null;
}

/** Collect a sorted, deduplicated technology index across all provided flagship case studies. */
export function collectTechStackIndex(projects: readonly ProjectCaseStudy[]): string[] {
  return Array.from(new Set(projects.flatMap((project) => project.techStack))).sort((a, b) =>
    a.localeCompare(b),
  );
}

/** Look up a flagship case study by case-insensitive, trimmed project id. */
export function findFlagshipProjectById(
  projects: readonly ProjectCaseStudy[],
  id: string,
): ProjectCaseStudy | undefined {
  const normalized = id.trim().toLowerCase();
  if (!normalized) return undefined;
  return projects.find((project) => project.id.toLowerCase() === normalized);
}

/** Count how many flagship projects use each technology across techStack entries. */
export function computeTechStackCounts(projects: readonly ProjectCaseStudy[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const project of projects) {
    for (const tech of project.techStack) {
      counts[tech] = (counts[tech] ?? 0) + 1;
    }
  }
  return counts;
}

const API_ENDPOINT_PATTERN = /`(\/(?:v1|api|calendar-events)[a-zA-Z0-9/_-]*)`/g;

/** Extract unique documented API endpoint paths from a project's architecture highlights. */
export function extractProjectApiEndpoints(project: ProjectCaseStudy): string[] {
  const endpoints = new Set<string>();
  for (const highlight of project.architectureHighlights) {
    for (const match of highlight.matchAll(API_ENDPOINT_PATTERN)) {
      if (match[1]) {
        endpoints.add(match[1]);
      }
    }
  }
  return Array.from(endpoints);
}

/** Return flagship case studies whose techStack contains the given technology (case-insensitive). */
export function findProjectsByTech(
  projects: readonly ProjectCaseStudy[],
  tech: string,
): ProjectCaseStudy[] {
  const normalized = tech.trim().toLowerCase();
  if (!normalized) {
    return [];
  }
  return projects.filter((project) =>
    project.techStack.some((entry) => entry.toLowerCase() === normalized),
  );
}

/** Partition flagship case studies into buckets keyed by ProjectCategory. */
export function groupFlagshipProjectsByCategory(
  projects: readonly ProjectCaseStudy[],
): Record<ProjectCategory, ProjectCaseStudy[]> {
  const grouped: Record<ProjectCategory, ProjectCaseStudy[]> = {
    "AI & ML": [],
    "C++ Systems": [],
    "Full-Stack Web": [],
  };
  for (const project of projects) {
    grouped[project.category].push(project);
  }
  return grouped;
}

export interface PortfolioApiCoverageSummary {
  totalEndpoints: number;
  projectsWithEndpoints: number;
  endpointsByProject: Record<string, string[]>;
}

/** Summarize documented API endpoint coverage across all provided flagship case studies. */
export function summarizePortfolioApiCoverage(
  projects: readonly ProjectCaseStudy[],
): PortfolioApiCoverageSummary {
  const endpointsByProject: Record<string, string[]> = {};
  let totalEndpoints = 0;
  let projectsWithEndpoints = 0;

  for (const project of projects) {
    const endpoints = extractProjectApiEndpoints(project);
    if (endpoints.length > 0) {
      endpointsByProject[project.id] = endpoints;
      totalEndpoints += endpoints.length;
      projectsWithEndpoints += 1;
    }
  }

  return { totalEndpoints, projectsWithEndpoints, endpointsByProject };
}

export interface RelatedProjectMatch {
  project: ProjectCaseStudy;
  sharedTech: string[];
  sameCategory: boolean;
  score: number;
}

/** Find related flagship case studies ranked by shared tech stack and matching category. */
export function findRelatedProjects(
  projects: readonly ProjectCaseStudy[],
  projectId: string,
  limit = 3,
): RelatedProjectMatch[] {
  const target = findFlagshipProjectById(projects, projectId);
  if (!target || limit <= 0) {
    return [];
  }

  const targetTech = new Set(target.techStack.map((tech) => tech.toLowerCase()));
  const matches: RelatedProjectMatch[] = [];

  for (const candidate of projects) {
    if (candidate.id === target.id) {
      continue;
    }
    const sharedTech = candidate.techStack.filter((tech) => targetTech.has(tech.toLowerCase()));
    const sameCategory = candidate.category === target.category;
    const score = sharedTech.length * 2 + (sameCategory ? 1 : 0);
    if (score > 0) {
      matches.push({ project: candidate, sharedTech, sameCategory, score });
    }
  }

  return matches
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.sharedTech.length - a.sharedTech.length ||
        a.project.title.localeCompare(b.project.title),
    )
    .slice(0, limit);
}

export interface TechAdoptionEntry {
  tech: string;
  count: number;
  sharePct: number;
}

/** Rank most widely adopted technologies across flagship case studies with percentage share. */
export function rankTechStackAdoption(
  projects: readonly ProjectCaseStudy[],
  limit = 10,
): TechAdoptionEntry[] {
  if (projects.length === 0 || limit <= 0) {
    return [];
  }
  const counts = computeTechStackCounts(projects);
  return Object.entries(counts)
    .map(([tech, count]) => ({
      tech,
      count,
      sharePct: Math.round((count / projects.length) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech))
    .slice(0, limit);
}

export interface CategoryMetricSummary {
  category: ProjectCategory;
  projectCount: number;
  publicCount: number;
  privateCount: number;
  documentedEndpointCount: number;
}

/** Summarize project count, visibility split, and documented API endpoint count per category. */
export function summarizeCategoryMetrics(
  projects: readonly ProjectCaseStudy[],
): CategoryMetricSummary[] {
  const categories: readonly ProjectCategory[] = ["AI & ML", "C++ Systems", "Full-Stack Web"];
  return categories.map((category) => {
    const matching = projects.filter((project) => project.category === category);
    const publicCount = matching.filter((project) => project.visibility === "public").length;
    const documentedEndpointCount = matching.reduce(
      (sum, project) => sum + extractProjectApiEndpoints(project).length,
      0,
    );
    return {
      category,
      projectCount: matching.length,
      publicCount,
      privateCount: matching.length - publicCount,
      documentedEndpointCount,
    };
  });
}

export interface TechCategoryMatrixEntry {
  tech: string;
  totalCount: number;
  categoryCounts: Record<ProjectCategory, number>;
}

/** Build a sorted technology-by-category adoption matrix across flagship case studies. */
export function buildTechCategoryMatrix(
  projects: readonly ProjectCaseStudy[],
): TechCategoryMatrixEntry[] {
  const byTech = new Map<string, Record<ProjectCategory, number>>();

  for (const project of projects) {
    for (const tech of project.techStack) {
      let counts = byTech.get(tech);
      if (!counts) {
        counts = { "AI & ML": 0, "C++ Systems": 0, "Full-Stack Web": 0 };
        byTech.set(tech, counts);
      }
      counts[project.category] += 1;
    }
  }

  return Array.from(byTech.entries())
    .map(([tech, categoryCounts]) => ({
      tech,
      totalCount:
        categoryCounts["AI & ML"] +
        categoryCounts["C++ Systems"] +
        categoryCounts["Full-Stack Web"],
      categoryCounts,
    }))
    .sort((a, b) => b.totalCount - a.totalCount || a.tech.localeCompare(b.tech));
}

export interface CategoryEndpointDistributionEntry {
  category: ProjectCategory;
  projectCount: number;
  endpointCount: number;
  sharePct: number;
}

/** Summarize documented API endpoint distribution and share percentages by project category. */
export function summarizeCategoryEndpointDistribution(
  projects: readonly ProjectCaseStudy[],
): CategoryEndpointDistributionEntry[] {
  const coverage = summarizePortfolioApiCoverage(projects);
  const categories: ProjectCategory[] = ["AI & ML", "C++ Systems", "Full-Stack Web"];

  return categories.map((category) => {
    const categoryProjects = projects.filter((p) => p.category === category);
    const endpointCount = categoryProjects.reduce(
      (sum, project) => sum + (coverage.endpointsByProject[project.id]?.length ?? 0),
      0,
    );
    return {
      category,
      projectCount: categoryProjects.length,
      endpointCount,
      sharePct:
        coverage.totalEndpoints > 0
          ? Math.round((endpointCount / coverage.totalEndpoints) * 100)
          : 0,
    };
  });
}

export interface ProjectVisibilitySummary {
  totalProjects: number;
  publicCount: number;
  privateCount: number;
  publicSharePct: number;
}

/** Summarize open-source vs. private flagship case study counts and public ratio percentage. */
export function summarizeProjectVisibilitySplit(
  projects: readonly ProjectCaseStudy[],
): ProjectVisibilitySummary {
  const totalProjects = projects.length;
  if (totalProjects === 0) {
    return {
      totalProjects: 0,
      publicCount: 0,
      privateCount: 0,
      publicSharePct: 0,
    };
  }

  const publicCount = projects.filter((project) => project.visibility === "public").length;
  const privateCount = totalProjects - publicCount;
  return {
    totalProjects,
    publicCount,
    privateCount,
    publicSharePct: Math.round((publicCount / totalProjects) * 100),
  };
}
