import type { Cv } from "@/lib/types";

/**
 * Arcan Caglayan's CV. Drives the /cv page. Ordered most-recent-first.
 */
export const cv: Cv = {
  summary:
    "Backend-focused software developer building and maintaining production web " +
    "applications with ASP.NET Core and Node.js for public-sector and enterprise " +
    "clients. Strong in relational databases (PostgreSQL, Oracle SQL), API design, " +
    "and server-side authorization, with a track record of closing PII and IDOR gaps " +
    "in existing code. I work from data modelling through delivery and documented testing.",
  experience: [
    {
      title: "Backend Software Developer",
      organization: "OTEK Yazılım",
      period: { start: "Apr 2026", end: "present" },
      location: "Ankara, Türkiye",
      highlights: [
        "Built the ASP.NET Core (.NET 10) service and controller layer for İstanbul's " +
          "(İBB) emergency-services system, integrating a GeoStream OpenAPI/GeoJSON " +
          "platform — lookup lists, a 271-node org-unit tree, and vehicle search — with " +
          "session-guarded actions and explicit 501 responses for unpublished operations.",
        "Eliminated a PII exposure on the national e-Yeterlik platform: national ID " +
          "numbers no longer render into page HTML, moved to server-side session behind " +
          "an authenticated, anti-forgery endpoint that replaced an [AllowAnonymous] route.",
        "Closed IDOR gaps by adding server-side ownership and status authorization to " +
          "delete, save, and edit flows where hiding UI controls had been the only protection.",
        "Cut over-fetching by pushing user filtering into the API query, replacing an " +
          "implementation that retrieved every firm's records and filtered them in memory.",
        "Handle PostgreSQL migrations that preserve data integrity across schema changes, " +
          "and implemented KVKK-compliant partial masking of national IDs while preserving " +
          "full values for record integrity.",
        "Escalated a spec-versus-behaviour conflict with four cited document passages " +
          "rather than resolving it unilaterally, and raised a backend-hardening ticket " +
          "against my own client-side guard because the real control belongs server-side.",
      ],
    },
    {
      title: "LLM Developer (Contractor)",
      organization: "Factors Education (formerly AI Amplified)",
      period: { start: "Sep 2024", end: "May 2025" },
      location: "Toronto, ON",
      highlights: [
        "Engineered scalable Next.js API routes and server-side logic for a full-stack " +
          "education platform.",
        "Developed DynamoDB middleware for core entities (user profiles, class contexts, " +
          "lesson structures) with Zod schema validation for data integrity.",
        "Built and tuned the vector-database layer (embedding, indexing, retrieval) behind " +
          "the platform's retrieval-augmented features, integrating Claude via AWS Bedrock " +
          "with the Vercel AI SDK.",
        "Built APIs for real-time streaming of model output and structured export (PDF, " +
          "DOCX), with comprehensive error handling across endpoints.",
      ],
    },
    {
      title: "LLM Developer (Co-op)",
      organization: "Factors Education (formerly AI Amplified)",
      period: { start: "May 2024", end: "Sep 2024" },
      location: "Toronto, ON",
      highlights: [
        "Implemented Retrieval-Augmented Generation (RAG) and backend logic for " +
          "personalised user goal-setting.",
        "Built serverless backend functions supporting scalable, real-time, gamified " +
          "learning environments.",
        "Developed and evaluated dialog-system modules with custom interaction logic.",
      ],
    },
  ],
  education: [
    {
      title: "Software Engineering Technology – AI (Co-op), Advanced Diploma",
      organization: "Centennial College",
      period: { start: "2022", end: "May 2025" },
      location: "Toronto, ON",
      highlights: [
        "Relevant coursework: Web Application Development, Software Systems Design, Data " +
          "Structures & Algorithms, Supervised / Unsupervised Learning, Neural Networks, " +
          "Cloud Machine Learning.",
      ],
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      organization: "Google · Coursera",
      period: { start: "2025", end: "2025" },
      highlights: [
        "Completed Foundations of Cybersecurity, Play It Safe: Manage Security Risks, and " +
          "Connect and Protect: Networks and Network Security.",
      ],
    },
    {
      title: "Foundations: Data, Data, Everywhere",
      organization: "Google · Coursera",
      period: { start: "2025", end: "2025" },
      highlights: [],
    },
  ],
  skills: [
    {
      category: "Backend & APIs",
      items: [
        "ASP.NET Core MVC (.NET 10)",
        "Node.js",
        "Express.js",
        "Next.js API routes",
        "REST",
        "OpenAPI",
      ],
    },
    {
      category: "Databases",
      items: [
        "PostgreSQL",
        "Oracle SQL / PL-SQL",
        "MongoDB",
        "MySQL",
        "DynamoDB",
        "Pinecone",
        "FAISS",
      ],
    },
    {
      category: "Languages",
      items: ["C#", "TypeScript", "JavaScript", "Python", "Java", "SQL", "C"],
    },
    {
      category: "Security & Practices",
      items: [
        "Server-side authorization (IDOR / PII hardening)",
        "KVKK / GDPR data handling",
        "Schema design & normalisation",
        "Database migration",
        "Zod validation",
        "Root-cause debugging",
      ],
    },
    {
      category: "AI & ML",
      items: [
        "RAG",
        "Prompt engineering",
        "AWS Bedrock",
        "Vector databases",
        "LightGBM",
        "TensorFlow",
        "PyTorch",
      ],
    },
    {
      category: "Testing & QA",
      items: [
        "Jest",
        "Vitest",
        "JUnit",
        "Selenium WebDriver",
        "Puppeteer / Chrome DevTools Protocol",
      ],
    },
    {
      category: "Tools & Cloud",
      items: ["Git", "GitHub", "AWS", "Jira", "Jenkins", "Maven", "Agile"],
    },
  ],
};
