export type ProjectCategory = "AI & ML" | "C++ Systems" | "Full-Stack Web";
export type ProjectFilterCategory = "All" | ProjectCategory;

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
  summary: string;
  problemStatement: string;
  architectureHighlights: string[];
  metrics: Array<{ label: string; value: string }>;
  techStack: string[];
  repoUrl: string;
}

export const FLAGSHIP_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "deep-health-ai",
    title: "Deep Health AI v2.0",
    category: "AI & ML",
    domainBadge: "CLINICAL AI / PYTORCH & REACT PACS",
    summary:
      "Enterprise multi-modal clinical decision support suite across Thoracic Radiology (Grad-CAM CNNs), 1D ECG Electrophysiology (Autoencoder & ResNet1D), 20-Biomarker Cardiology EHR Triage, and a real-time PACS Workstation.",
    problemStatement:
      "Clinical diagnostic pipelines often isolate imaging, biosignals, and tabular EHR data without calibrated uncertainty or visual explainability for clinicians.",
    architectureHighlights: [
      "2D ResidualChestCNN + ResNet-18 & MobileNetV2 transfer learning with Spatial Attention, Grad-CAM localization overlays, and Monte Carlo Dropout epistemic uncertainty.",
      "1D Convolutional Autoencoder & ResNet1D trained on MIT-BIH & synthetic arrhythmia cohorts with automated QRS/PR/QTc/ST telemetry extraction.",
      "20-biomarker Stacking Ensemble Cardiology EHR triage engine with multi-modal CXR + ECG risk fusion.",
      "FastAPI microservice with `/v1/system/diagnostics`, `/v1/clinical/biomarker-audit`, `/v1/clinical/cardiovascular-profile`, `/v1/clinical/ischemic-burden`, `/v1/clinical/cardiometabolic-index`, `/v1/clinical/chronotropic-reserve`, `/v1/clinical/vascular-stiffness`, `/v1/clinical/myocardial-supply-demand`, `/v1/clinical/coronary-perfusion-pressure`, `/v1/clinical/autonomic-recovery`, `/v1/clinical/ventricular-workload-reserve`, `/v1/clinical/coronary-plaque-risk`, `/v1/clinical/diastolic-stiffness`, `/v1/clinical/ventricular-arterial-coupling`, `/v1/clinical/aortic-wave-reflection`, `/v1/clinical/microvascular-resistance`, `/v1/clinical/myocardial-oxygen-efficiency`, `/v1/clinical/coronary-collateral-reserve`, `/v1/clinical/baroreflex-sensitivity`, `/v1/clinical/endothelial-shear-stress`, `/v1/ecg/clinical-summary`, and an interactive React 19 medical PACS workstation.",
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
    id: "student-performance-predictor",
    title: "Student Performance Predictor v2.0",
    category: "AI & ML",
    domainBadge: "ML STUDIO / SCIKIT-LEARN & LIGHTGBM",
    summary:
      "20,000-row academic performance forecasting studio featuring 28 engineered behavioral features, a 9-model cross-validation tournament, per-student feature attribution, and a What-If sensitivity simulator.",
    problemStatement:
      "Static grade calculators fail to capture nonlinear interactions between sleep deficit, formative quiz momentum, study efficiency, and digital distraction.",
    architectureHighlights: [
      "Automated feature engineering pipeline deriving study efficiency, academic momentum, cognitive sleep deficit, engagement score, and wellbeing index.",
      "9-model 5-fold cross-validation tournament benchmarking LightGBM, HistGradientBoosting, Stacking Ensemble, MLP Neural Network, Random Forest, Extra Trees, Ridge, and ElasticNet.",
      "Interactive React Coaching Studio with `/v1/predict/model-consensus`, `/v1/predict/cohort-benchmark`, `/v1/predict/study-efficiency-audit`, `/v1/predict/grade-tier-readiness`, `/v1/predict/attendance-coursework-synergy`, `/v1/predict/sleep-cognitive-recovery`, `/v1/predict/practice-mastery-roi`, `/v1/predict/time-budget-allocation`, `/v1/predict/exam-readiness-velocity`, `/v1/predict/academic-resilience`, `/v1/predict/consistency-momentum`, `/v1/predict/digital-wellness-focus`, `/v1/predict/tutoring-intervention-lift`, `/v1/predict/attendance-recovery-sensitivity`, `/v1/predict/commute-fatigue-impact`, `/v1/predict/extracurricular-wellness-balance`, `/v1/predict/support-ecosystem-readiness`, `/v1/predict/stress-burnout-risk`, `/v1/predict/assignment-pacing-discipline`, `/v1/predict/learning-modality-alignment`, What-If intervention trajectory simulations, and live Hugging Face Hub benchmark integration.",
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
    id: "cortex-cpp",
    title: "CortexCPP v2.0",
    category: "C++ Systems",
    domainBadge: "NATIVE C++20 / SEMANTIC SEARCH & GRAPH",
    summary:
      "Zero-dependency native C++20 developer intelligence engine providing sub-millisecond hybrid BM25F + 128-D vector search, PageRank + Tarjan SCC dependency graphs, MinHash LSH clone detection, and an embedded WinSock2 Web Studio.",
    problemStatement:
      "Auditing and navigating large polyglot repositories typically requires heavy Node/JVM/Python runtimes or external cloud indexing services.",
    architectureHighlights: [
      "Parallel `std::jthread` polyglot lexer & AST-lite symbol extractor computing McCabe Cyclomatic Complexity across 12+ languages.",
      "Hybrid Reciprocal Rank Fusion combining field-weighted BM25F with 128-D Signed Random Projection dense embeddings.",
      "20-iteration PageRank architectural hub ranking and Tarjan's Strongly Connected Components ($O(V + E)$) circular dependency detector.",
      "64-hash MinHash LSH clone detection, FNV-1a checksummed binary snapshots (`CTXI`), and overlapped Win32 `ReadDirectoryChangesW` live file watching.",
    ],
    metrics: [
      { label: "Indexing Throughput", value: "908,810 tok/s" },
      { label: "Hybrid Query Latency", value: "0.38 – 0.71 ms" },
      { label: "External Dependencies", value: "Zero (Pure C++20)" },
      { label: "CTest Verification", value: "5/5 Suites" },
    ],
    techStack: ["C++20", "CMake", "Win32 API", "WinSock2", "HTML5 Canvas", "CTest"],
    repoUrl: "https://github.com/Saivi-9/cortex-cpp",
  },
  {
    id: "oluwarotimi-specialist-clinic",
    title: "Oluwarotimi Specialist Clinic",
    category: "Full-Stack Web",
    domainBadge: "HEALTHCARE WEB / NEXT.JS & CLOUDFLARE",
    summary:
      "Production cardiology clinic and diagnostic centre platform featuring patient-friendly heart-health guidance, WhatsApp visit scheduling, and fail-closed idempotent appointment email delivery.",
    problemStatement:
      "Medical clinic websites need zero-PII-leakage appointment request delivery with strict protection against cross-origin spam, replay attacks, and provider outages.",
    architectureHighlights: [
      "Fail-closed appointment request handler enforcing strict Origin verification, honeypot fields, 15-minute per-client rate limiting, and UUIDv4 idempotency keys.",
      "Dual-channel patient scheduling supporting instant structured WhatsApp requests and optional Resend transactional email delivery.",
      "Custom SVG mask restoration of the clinic's historical crest and dual Next.js + Cloudflare Workers deployment configuration.",
    ],
    metrics: [
      { label: "Rate Limiter Window", value: "5 req / 15 min" },
      { label: "Delivery Guarantee", value: "UUID Idempotent" },
      { label: "Database PII Stored", value: "Zero (Stateless)" },
      { label: "Security Test Suite", value: "100% Passing" },
    ],
    techStack: ["TypeScript", "Next.js", "React", "Cloudflare Workers", "Node Test Runner"],
    repoUrl: "https://github.com/Saivi-9/oluwarotimi-specialist-clinic",
  },
  {
    id: "smart-student-planner",
    title: "Smart Student Planner",
    category: "Full-Stack Web",
    domainBadge: "WEB APP / FLASK & SQLALCHEMY 2.X",
    summary:
      "Productivity-focused academic planner built with Flask and SQLite for managing assignments, 3-day upcoming deadline alerts, credit-weighted GPA calculation, and live task statistics.",
    problemStatement:
      "Students juggle coursework across multiple courses without an integrated view tying daily task completion directly to credit-weighted GPA trajectories.",
    architectureHighlights: [
      "Authenticated multi-user Flask + Flask-Login + SQLAlchemy 2.x application backed by SQLite.",
      "Credit-weighted 4.0-scale GPA engine (`A+` through `F`) and priority-coded (`High`, `Medium`, `Low`) deadline tracker.",
      "REST JSON telemetry endpoints (`/api/health`, `/api/stats`, `/api/academic/readiness-scorecard`, `/api/tasks/study-allocation-plan`, `/api/tasks/deadline-congestion`, `/api/grades/safety-buffer`, `/api/grades/honors-eligibility`, `/calendar-events`) verified with automated in-memory SQLite pytest suites.",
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
    summary:
      "Intelligent agricultural drone pesticide management engine for scheduling spraying missions, computing tank refill stops, enforcing wind-drift safety holds, and analyzing fleet chemical usage.",
    problemStatement:
      "Aerial pesticide application above 22 km/h wind speeds causes hazardous off-target chemical drift, while inaccurate payload planning strands drones mid-field.",
    architectureHighlights: [
      "Precision dosage planner computing total chemical liters (`L/ha * hectares`), nozzle spray duration, and automated tank refill stops.",
      "Automated meteorological safety cutoff (`HOLD_HIGH_WIND` above 22.0 km/h) and battery reserve lock (`HOLD_LOW_BATTERY` below 30%).",
      "Fleet-wide telemetry aggregator tracking total hectares treated, chemical volume dispensed, and mission readiness.",
    ],
    metrics: [
      { label: "Wind Safety Cutoff", value: "≤ 22.0 km/h" },
      { label: "Battery Reserve Hold", value: "≥ 30% Charge" },
      { label: "Refill Calculation", value: "Automated Payload" },
      { label: "Test Coverage", value: "Pytest CI" },
    ],
    techStack: ["Python", "Dataclasses", "Telemetry Analytics", "Pytest", "GitHub Actions"],
    repoUrl: "https://github.com/Saivi-9/agrispray-management-system",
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
