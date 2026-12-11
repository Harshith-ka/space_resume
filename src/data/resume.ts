import { z } from 'zod';

// ==========================================
// RESUME SCHEMA DEFINITIONS
// ==========================================

export const SkillCategorySchema = z.enum([
  'Frontend',
  'Backend',
  'Database',
  'AI / ML',
  'DevOps & Tools',
]);

export type SkillCategory = z.infer<typeof SkillCategorySchema>;

export const SkillItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: SkillCategorySchema,
  level: z.string(), // e.g. "Core Expertise", "Production Grade", "Active Research"
  description: z.string(),
  radarAngle: z.number(), // 0 to 360 degrees for positioning on radar
  radarDistance: z.number(), // 0.2 to 0.95 radial distance from radar center
  relatedProjects: z.array(z.string()),
  tags: z.array(z.string()),
});

export type SkillItem = z.infer<typeof SkillItemSchema>;

export const ProjectMissionSchema = z.object({
  id: z.string(),
  slug: z.string(),
  missionCode: z.string(), // e.g. "MISSION-001"
  name: z.string(),
  tagline: z.string(),
  status: z.enum(['DEPLOYED', 'ACTIVE_SERVICE', 'IN_ORBIT', 'PROTOTYPE']),
  sector: z.string(), // e.g. "Distributed Systems", "AI Intelligence", "Creative WebGL"
  description: z.string(),
  problemSolved: z.string(),
  solution: z.string(),
  architecture: z.string(),
  keyFeatures: z.array(z.string()),
  technicalChallenges: z.array(z.string()),
  technologies: z.array(z.string()),
  githubUrl: z.string().url().optional(),
  demoUrl: z.string().url().optional(),
  featured: z.boolean(),
  accentColor: z.string(),
  destinationPlanet: z.string(), // e.g. "Mars", "Kepler-452b", "Europa"
});

export type ProjectMission = z.infer<typeof ProjectMissionSchema>;

export const FlightHistoryEntrySchema = z.object({
  id: z.string(),
  stardate: z.string(), // e.g. "2024 - PRESENT", "2022 - 2024"
  organization: z.string(),
  role: z.string(),
  location: z.string(),
  missionOverview: z.string(),
  achievements: z.array(z.string()),
  technologies: z.array(z.string()),
  type: z.enum(['CAREER', 'EDUCATION', 'EXPEDITION']),
});

export type FlightHistoryEntry = z.infer<typeof FlightHistoryEntrySchema>;

export const EducationEntrySchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  period: z.string(),
  specialization: z.string(),
  honors: z.string().optional(),
  keyCourses: z.array(z.string()),
});

export type EducationEntry = z.infer<typeof EducationEntrySchema>;

export const CommanderProfileSchema = z.object({
  callsign: z.string(),
  name: z.string(),
  rank: z.string(),
  tagline: z.string(),
  summary: z.string(),
  location: z.string(),
  status: z.string(),
  yearsActive: stringNumberUnion(),
  philosophy: z.string(),
  currentExploration: z.array(z.string()),
  contact: z.object({
    email: z.string().email(),
    github: z.string().url(),
    linkedin: z.string().url(),
    twitter: z.string().url().optional(),
    resumePdfUrl: z.string(),
  }),
  shipSpecs: z.object({
    vesselName: z.string(),
    hullClass: z.string(),
    osVersion: z.string(),
    reactorType: z.string(),
    hyperdriveRating: z.string(),
  }),
});

function stringNumberUnion() {
  return z.union([z.string(), z.number()]);
}

export type CommanderProfile = z.infer<typeof CommanderProfileSchema>;

export const ResumeDataSchema = z.object({
  profile: CommanderProfileSchema,
  skills: z.array(SkillItemSchema),
  missions: z.array(ProjectMissionSchema),
  flightHistory: z.array(FlightHistoryEntrySchema),
  education: z.array(EducationEntrySchema),
});

export type ResumeData = z.infer<typeof ResumeDataSchema>;

// ==========================================
// CENTRALIZED RESUME DATA STORE
// You can edit all portfolio content here!
// ==========================================

export const resumeData: ResumeData = {
  profile: {
    callsign: "COMMANDER",
    name: "Harsh Sharma",
    rank: "Lead Creative Developer & Full Stack Architect",
    tagline: "Architecting high-performance systems and immersive web experiences across the digital cosmos.",
    summary:
      "Senior Creative Developer and Full Stack Engineer with deep expertise in WebGL/Three.js 3D graphics, Next.js distributed web architectures, and resilient backend services. Proven track record of delivering high-traffic web applications with sub-second latency and visual storytelling that converts.",
    location: "Earth Sector // Remote Worldwide",
    status: "READY FOR MISSIONS (AVAILABLE FOR HIRE)",
    yearsActive: "6+ Years In Orbit",
    philosophy:
      "Engineering and aesthetics are not opposing forces. The highest echelon of software combines rigorous architectural integrity with intuitive, tactile, cinematic interaction.",
    currentExploration: [
      "Real-time WebGPU compute shaders & raymarching",
      "Agentic AI workflows & local LLM runtime orchestration",
      "Distributed edge data pipelines & event-driven microservices",
      "WebAssembly & low-latency canvas rendering engines",
    ],
    contact: {
      email: "harsh@commander-os.space",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      resumePdfUrl: "/resume.pdf",
    },
    shipSpecs: {
      vesselName: "NEXUS HORIZON IX",
      hullClass: "TITANIUM-COMPOSITE EXPLORER",
      osVersion: "COMMANDER OS v4.2.0-STABLE",
      reactorType: "QUANTUM SINGULARITY CORE",
      hyperdriveRating: "CLASS 0.5 TRANS-WARP",
    },
  },

  skills: [
    // Frontend
    {
      id: "react-next",
      name: "React / Next.js",
      category: "Frontend",
      level: "Core Architecture",
      description: "App Router, Server Components, streaming SSR, performance profiling, and resilient isomorphic hydration.",
      radarAngle: 30,
      radarDistance: 0.85,
      relatedProjects: ["batchcorner", "commander-os", "aether-dash"],
      tags: ["React 19", "Next.js", "Server Actions", "Turbopack"],
    },
    {
      id: "three-r3f",
      name: "Three.js / WebGL / R3F",
      category: "Frontend",
      level: "Specialist",
      description: "Custom GLSL shaders, procedural geometries, post-processing pipelines, instanced rendering, and physics integration.",
      radarAngle: 55,
      radarDistance: 0.9,
      relatedProjects: ["commander-os", "orbital-synth"],
      tags: ["Three.js", "React Three Fiber", "GLSL", "Drei"],
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "Frontend",
      level: "Expert",
      description: "Strict type modeling, generics, AST utilities, Zod schema runtime validation, and robust API contracts.",
      radarAngle: 75,
      radarDistance: 0.92,
      relatedProjects: ["batchcorner", "commander-os", "quant-engine"],
      tags: ["Strict Mode", "Zod", "Type Inference"],
    },
    {
      id: "tailwind-css",
      name: "Tailwind CSS / Design Systems",
      category: "Frontend",
      level: "Production Grade",
      description: "Bespoke design systems, responsive HUD architectures, CSS variables, glassmorphism, and micro-interactions.",
      radarAngle: 95,
      radarDistance: 0.78,
      relatedProjects: ["commander-os", "aether-dash"],
      tags: ["Tailwind v4", "CSS Grid", "Animations"],
    },

    // Backend
    {
      id: "node-express",
      name: "Node.js / Express / NestJS",
      category: "Backend",
      level: "Production Grade",
      description: "Scalable REST & WebSocket microservices, worker pools, concurrency management, and authentication pipelines.",
      radarAngle: 135,
      radarDistance: 0.82,
      relatedProjects: ["batchcorner", "quant-engine"],
      tags: ["Node.js", "Streams", "WebSockets", "NestJS"],
    },
    {
      id: "rest-graphql",
      name: "Distributed APIs & gRPC",
      category: "Backend",
      level: "Production Grade",
      description: "Contract-first API design, real-time GraphQL subscriptions, gRPC inter-service telemetry, and rate limiting.",
      radarAngle: 160,
      radarDistance: 0.75,
      relatedProjects: ["batchcorner", "quant-engine"],
      tags: ["REST", "GraphQL", "gRPC", "Protobuf"],
    },

    // Database
    {
      id: "postgresql",
      name: "PostgreSQL & Prisma",
      category: "Database",
      level: "Core Architecture",
      description: "Relational schema design, query optimization, indexing strategies, CTEs, connection pooling, and Prisma ORM.",
      radarAngle: 210,
      radarDistance: 0.88,
      relatedProjects: ["batchcorner", "aether-dash"],
      tags: ["PostgreSQL", "Prisma", "Indexing", "PgBouncer"],
    },
    {
      id: "redis-caching",
      name: "Redis & In-Memory Stores",
      category: "Database",
      level: "Production Grade",
      description: "Low-latency distributed caching, Pub/Sub message brokers, rate-limiting tokens, and leaderboard data structures.",
      radarAngle: 235,
      radarDistance: 0.8,
      relatedProjects: ["batchcorner", "quant-engine"],
      tags: ["Redis", "Pub/Sub", "Cache-Aside"],
    },
    {
      id: "mongodb",
      name: "MongoDB / Document DBs",
      category: "Database",
      level: "Production Grade",
      description: "Aggregation pipelines, geo-spatial indexes, sharding topologies, and schemaless event ingestion.",
      radarAngle: 255,
      radarDistance: 0.72,
      relatedProjects: ["orbital-synth"],
      tags: ["MongoDB", "Mongoose", "Aggregations"],
    },

    // AI / ML
    {
      id: "python-ai",
      name: "Python & FastAI / PyTorch",
      category: "AI / ML",
      level: "Active Implementation",
      description: "Data modeling, synthetic dataset generation, fine-tuning neural embeddings, and numerical computation pipelines.",
      radarAngle: 290,
      radarDistance: 0.76,
      relatedProjects: ["quant-engine", "neural-radar"],
      tags: ["Python 3.12", "NumPy", "PyTorch"],
    },
    {
      id: "llm-agents",
      name: "LLM Orchestration & RAG",
      category: "AI / ML",
      level: "Advanced",
      description: "Autonomous agent execution loops, semantic retrieval vector stores (pgvector/Pinecone), tool calling, and prompt evals.",
      radarAngle: 315,
      radarDistance: 0.86,
      relatedProjects: ["neural-radar", "commander-os"],
      tags: ["LangChain", "OpenAI / Claude API", "Vector Embeddings"],
    },

    // DevOps & Tools
    {
      id: "docker-k8s",
      name: "Docker & Containerization",
      category: "DevOps & Tools",
      level: "Production Grade",
      description: "Multi-stage production Dockerfiles, container isolation, environment parity, and orchestration deployments.",
      radarAngle: 345,
      radarDistance: 0.79,
      relatedProjects: ["batchcorner", "quant-engine"],
      tags: ["Docker", "Docker Compose", "CI/CD"],
    },
    {
      id: "git-ci-cd",
      name: "Git & GitHub Actions CI/CD",
      category: "DevOps & Tools",
      level: "Expert",
      description: "Automated linting, matrix testing suites, preview environments, zero-downtime release pipelines.",
      radarAngle: 10,
      radarDistance: 0.9,
      relatedProjects: ["commander-os", "batchcorner"],
      tags: ["Git", "GitHub Actions", "Vercel", "AWS"],
    },
  ],

  missions: [
    {
      id: "m-01",
      slug: "batchcorner",
      missionCode: "MISSION-001",
      name: "BatchCorner // Enterprise Queue Engine",
      tagline: "High-throughput distributed background processing and observability command center.",
      status: "DEPLOYED",
      sector: "Distributed Systems & Cloud Infrastructure",
      description:
        "A mission-critical distributed queue orchestration platform designed for concurrent job scheduling, fault-tolerant execution, and real-time WebSocket telemetry.",
      problemSolved:
        "Standard monolithic batch processing jobs caused database locks, intermittent timeouts, and lacked granular visibility during peak traffic spikes.",
      solution:
        "Engineered an event-driven queue consumer topology leveraging Redis BullMQ, distributed worker pools, and a reactive Next.js telemetry dashboard with live metrics.",
      architecture:
        "Decoupled microservice architecture: Next.js frontend connects via secure WebSockets to a Node.js cluster, backed by Redis cluster and PostgreSQL persistence with Prisma ORM.",
      keyFeatures: [
        "Concurrent multi-tenant job scheduling with exponential backoff retries",
        "Sub-10ms real-time metric streams for CPU, RAM, and throughput rates",
        "Automated dead-letter queue inspection with one-click payload replay",
        "Granular RBAC access controls and cryptographic webhook validation",
      ],
      technicalChallenges: [
        "Eliminating Redis connection exhaustion under 25,000+ jobs/sec bursts",
        "Synchronizing optimistic UI updates with eventual database consistency",
        "Zero-downtime worker deployment using graceful shutdown signals",
      ],
      technologies: ["Next.js", "TypeScript", "Node.js", "Redis", "PostgreSQL", "Tailwind CSS", "WebSockets"],
      githubUrl: "https://github.com",
      demoUrl: "https://github.com",
      featured: true,
      accentColor: "#35E0F2",
      destinationPlanet: "Mars Orbit (Ares Sector)",
    },
    {
      id: "m-02",
      slug: "orbital-synth",
      missionCode: "MISSION-002",
      name: "Orbital Synth // Spatial Audio & WebGL Visualizer",
      tagline: "Interactive 3D planetary synthesizer with real-time audio reactive shaders.",
      status: "IN_ORBIT",
      sector: "Creative WebGL & Audio Engineering",
      description:
        "An experimental web audio workstation where 3D planetary orbits generate polyphonic celestial frequencies. Visitors modulate harmonics by manipulating planetary mass and velocity.",
      problemSolved:
        "Digital audio workstations are often intimidating and visually detached from harmonic mathematical relationships.",
      solution:
        "Bridged orbital mechanics with Web Audio API synthesis and custom WebGL fragment shaders that deform planetary geometries based on FFT frequency spectrums.",
      architecture:
        "React Three Fiber rendering loop synchronized to an audio worklet thread. Audio buffers compute frequency and time-domain data passed as uniforms to GLSL vertex shaders.",
      keyFeatures: [
        "Interactive orbital drag-and-drop gravitational node system",
        "Real-time FFT audio spectrum analysis driving procedural displacement shaders",
        "Bespoke FM synthesis engine running in dedicated Web Audio threads",
        "Preset export and community celestial constellation sharing",
      ],
      technicalChallenges: [
        "Preventing audio buffer underruns during heavy WebGL post-processing passes",
        "Optimizing 60 FPS shader deformation on mobile GPUs without battery drain",
      ],
      technologies: ["Three.js", "React Three Fiber", "Web Audio API", "GLSL Shaders", "TypeScript"],
      githubUrl: "https://github.com",
      demoUrl: "https://github.com",
      featured: true,
      accentColor: "#35F2B0",
      destinationPlanet: "Kepler-452b Deep Outpost",
    },
    {
      id: "m-03",
      slug: "neural-radar",
      missionCode: "MISSION-003",
      name: "Neural Radar // Autonomous Agent Telemetry",
      tagline: "Live visualization and reasoning trace debugger for multi-agent LLM swarms.",
      status: "ACTIVE_SERVICE",
      sector: "AI Systems & Observability",
      description:
        "An observability dashboard designed to visualize concurrent LLM reasoning steps, memory recall graphs, tool invocations, and confidence vectors in real time.",
      problemSolved:
        "Debugging complex autonomous multi-agent systems is opaque and error-prone when relying solely on stdout text logs.",
      solution:
        "Created an interactive 3D graph visualizer displaying agent thoughts, tool execution results, and token generation speed with step-by-step playback.",
      architecture:
        "Python FastAPI telemetry emitter streaming trace events over server-sent events (SSE) to a Next.js App Router client rendering dynamic D3/Force graph networks.",
      keyFeatures: [
        "Live 3D agent reasoning graph with dependency link visualization",
        "Token consumption and latency heatmaps across model providers",
        "Time-travel debugging to replay agent decision forks",
        "Automated detection of infinite reasoning loops and hallucinations",
      ],
      technicalChallenges: [
        "Handling high-volume SSE streams without dropping frames in the visual graph",
        "Creating an intuitive spatial representation for multi-step agent memories",
      ],
      technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "LangChain", "Tailwind CSS"],
      githubUrl: "https://github.com",
      demoUrl: "https://github.com",
      featured: true,
      accentColor: "#FFB547",
      destinationPlanet: "Titan Station",
    },
    {
      id: "m-04",
      slug: "quant-engine",
      missionCode: "MISSION-004",
      name: "Aether Quant // High-Frequency Backtest Engine",
      tagline: "Low-latency algorithmic trading backtester and risk management platform.",
      status: "DEPLOYED",
      sector: "Financial Systems & Big Data",
      description:
        "High-performance backtesting engine capable of processing millions of orderbook tick events with sub-millisecond execution simulation and Sharpe ratio analytics.",
      problemSolved:
        "Traditional Python backtesters were too slow for tick-level orderbook simulations across multi-year historical datasets.",
      solution:
        "Implemented a hybrid architecture: C++ / Rust core simulation routines compiled to WebAssembly for client-side speed, backed by PostgreSQL partitioned time-series storage.",
      architecture:
        "Next.js web shell communicating with Rust/Wasm worker threads for instantaneous Monte Carlo simulations directly inside the browser sandbox.",
      keyFeatures: [
        "Sub-second backtesting over 10,000,000+ historical tick records",
        "Interactive drawdown and risk-adjusted return equity curve charts",
        "Strategy parameter optimizer using genetic algorithms",
        "Instant PDF risk audit report generation",
      ],
      technicalChallenges: [
        "Managing large ArrayBuffer transfers between Web Worker threads without UI freeze",
        "Simulating realistic slippage and fee models under volatile market regimes",
      ],
      technologies: ["Rust", "WebAssembly", "TypeScript", "Next.js", "PostgreSQL", "Canvas API"],
      githubUrl: "https://github.com",
      demoUrl: "https://github.com",
      featured: false,
      accentColor: "#397BFF",
      destinationPlanet: "Europa Research Ring",
    },
  ],

  flightHistory: [
    {
      id: "fh-01",
      stardate: "2023 - PRESENT",
      organization: "NovaTech Solutions",
      role: "Lead Full Stack & Creative Developer",
      location: "San Francisco / Remote",
      missionOverview:
        "Leading the frontend and core experience team in architecting mission-critical SaaS platforms and interactive customer interfaces.",
      achievements: [
        "Architected enterprise Next.js App Router migration, cutting Core Web Vitals LCP by 48% across 500k monthly active users.",
        "Built modular WebGL component library used across 4 product suites, reducing developer feature turnaround by 35%.",
        "Mentored a team of 6 engineers on TypeScript strict standards, automated E2E testing, and accessibility compliance.",
      ],
      technologies: ["Next.js", "React 19", "Three.js", "TypeScript", "PostgreSQL", "Docker"],
      type: "CAREER",
    },
    {
      id: "fh-02",
      stardate: "2021 - 2023",
      organization: "Stellaris Labs",
      role: "Senior Frontend Engineer",
      location: "New York / Remote",
      missionOverview:
        "Designed and implemented high-performance real-time data visualization dashboards and WebGL experiences.",
      achievements: [
        "Engineered real-time WebSocket charting canvas handling 60,000 data points per second with zero frame drops.",
        "Created an accessible design system conforming to WCAG 2.1 AA standards across the entire product ecosystem.",
        "Implemented CI/CD automated preview deployments on Vercel and GitHub Actions.",
      ],
      technologies: ["React", "TypeScript", "WebGL", "Zustand", "Tailwind CSS", "Jest"],
      type: "CAREER",
    },
    {
      id: "fh-03",
      stardate: "2019 - 2021",
      organization: "Nexus Digital Agency",
      role: "Full Stack Engineer",
      location: "Remote",
      missionOverview:
        "Developed full-stack web applications, e-commerce architectures, and bespoke interactive client experiences.",
      achievements: [
        "Built 14+ client web applications from conception to production with 99.9% uptime SLAs.",
        "Integrated secure payment gateways (Stripe), OAuth authentication, and headless CMS pipelines.",
        "Optimized database queries and introduced Redis caching, boosting API response times by 3x.",
      ],
      technologies: ["Node.js", "Express", "React", "PostgreSQL", "Redis", "AWS"],
      type: "CAREER",
    },
  ],

  education: [
    {
      id: "edu-01",
      institution: "Technological University of Science & Systems",
      degree: "Bachelor of Science in Computer Science & Engineering",
      period: "2015 - 2019",
      specialization: "Software Architecture & Computer Graphics",
      honors: "First Class with Distinction (Honors)",
      keyCourses: [
        "Distributed Systems & Cloud Computing",
        "Computer Graphics & Real-Time Rendering",
        "Algorithms & Data Structures",
        "Database System Architecture",
        "Operating Systems & Networking",
      ],
    },
    {
      id: "edu-02",
      institution: "Interstellar Graphics & WebGL Institute",
      degree: "Advanced Specialization Certification",
      period: "2020",
      specialization: "Creative Coding, Three.js & GLSL Shaders",
      honors: "Top Capstone Project",
      keyCourses: [
        "Mathematical Raymarching & Signed Distance Functions",
        "GPU Instancing & WebGPU Compute Pipelines",
        "Physically Based Rendering (PBR) Materials",
      ],
    },
  ],
};
