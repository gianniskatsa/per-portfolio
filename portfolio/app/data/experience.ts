export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  projects?: {
    name: string;
    bullets: string[];
  }[];
}

export const experience: Experience[] = [
  {
    role: "AI/ML Computational Science Associate Manager",
    company: "Accenture Center for Advanced AI",
    period: "Jun 2026 - Present",
    location: "Málaga, Spain",
    description: [
      "Technical Lead & Platform Architect on Bank of Ireland's enterprise generative AI platform.",
    ],
    projects: [
      {
        name: "Bank of Ireland – Enterprise AI Platform",
        bullets: [
          "Lead technical delivery of the platform, heading four engineers and a delivery lead, and act as the single technical interface to bank stakeholders, security and governance forums",
          "Took a console-built MVP to a governed, multi-environment production platform, codified in Terraform and approved through architecture, security and governance review, live on 30 June 2026",
          "Own the architecture of the central inference gateway: a private, SigV4-authenticated API Gateway and Python Lambda pipeline on Amazon Bedrock that applies guardrails, PII masking, per-tenant rate limiting, audit and cost attribution to every model call, with no internet path",
          "Delivered cross-account, multi-tenant onboarding reduced to a YAML change, with per-tenant dashboards and alarms; the KYC tenant passed production UAT with 146 of 146 requests succeeding",
          "Delivered agentic capabilities on Bedrock AgentCore with Strands Agents, including a FinOps agent in which deterministic engines decide and the LLM explains, and an LLM evaluation framework that checks each platform release with pre-merge gates and a daily drift sweep",
          "Shaping the next phase: multi-model routing across Amazon Nova and Anthropic Claude via EU inference profiles, a sandbox that takes a new team to a governed model response in a day, and a streaming plane on ECS Fargate over AWS PrivateLink for developer AI tooling",
          "Drove adoption of the Kiro agentic IDE across the platform team, codifying around 45 engineering rules drawn from real platform incidents into its steering pack",
          "Engineering lead for a new AI assistant over highly confidential board documents; authored the target architecture covering SharePoint ingestion, retrieval and a time-bound, run-time entitlement model",
        ],
      },
    ],
  },
  {
    role: "Full Stack Associate Manager",
    company: "Accenture",
    period: "Nov 2025 - Jun 2026",
    location: "London, UK",
    description: [],
    projects: [
      {
        name: "UK Home Office – Government Digital Services",
        bullets: [
          "Developed critical government digital services using Java Spring Boot and AWS serverless architecture",
          "Architected event-driven microservices with DynamoDB Streams and AWS SQS",
          "Cut operational costs by 20% through serverless AWS Lambda solutions",
          "Implemented secure data processing pipelines adhering to UK government security standards",
        ],
      },
    ],
  },
  {
    role: "Senior Software Engineer Consultant",
    company: "Accenture",
    period: "Jun 2022 - Nov 2025",
    location: "London, UK",
    description: [
      "Promoted from Software Engineer Consultant. Delivered enterprise Java solutions across multiple high-profile clients.",
    ],
    projects: [
      {
        name: "Sainsbury's Nectar Loyalty Platform",
        bullets: [
          "Developed enterprise-scale Java 21/Spring Boot 3.x microservices serving 18 million active customers across 600 retail locations",
          "Spearheaded customer rewards engine processing 2 million daily transactions with 15% performance improvement",
          "Designed event-driven architecture with 10+ Spring Boot services using AWS SQS/SNS, PostgreSQL, and DynamoDB",
          "Led legacy system migration delivering 'Year In Review' campaign for 880,000 customers",
          "Built real-time campaign delivery system targeting 10+ million users with auto-scaling infrastructure",
          "Led cross-platform REST API development and integration across iOS, Android, and Web channels",
        ],
      },
      {
        name: "Accenture Internal Analytics Platform",
        bullets: [
          "Delivered workforce analytics dashboard for 10,000+ employees with 50% faster insights",
          "Implemented GraphQL queries with AWS AppSync backend integration",
        ],
      },
    ],
  },
  {
    role: "Java Developer",
    company: "Agile Actors",
    period: "Mar 2021 - Jun 2022",
    location: "London, UK (Remote)",
    description: [
      "Client: GfK – European B2B Analytics Platform",
    ],
    projects: [
      {
        name: "GfK Newron",
        bullets: [
          "Developed and maintained Java Spring Boot microservices supporting enterprise market research across 20+ countries",
          "Optimized GraphQL APIs reducing response times and improving query efficiency",
          "Collaborated in Agile/Scrum with cross-functional teams, sprint planning, and code reviews",
        ],
      },
    ],
  },
];
