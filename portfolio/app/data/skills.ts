// Short skill tags used on the Home page
export const skillTags: Record<string, string[]> = {
  "AI & LLM": ["Amazon Bedrock", "Bedrock AgentCore", "Bedrock Guardrails", "Strands Agents", "Amazon Nova", "Anthropic Claude", "LLM Evaluation", "PII Masking", "MCP", "Kiro"],
  "Data & RAG": ["RAG", "Bedrock Knowledge Bases", "OpenSearch Serverless", "Vector Search", "Document Ingestion", "Kinesis", "EventBridge", "DynamoDB Streams"],
  Architecture: ["Solution Architecture", "Multi-tenant Platforms", "Security & Architecture Review", "GDPR / DORA / EU AI Act", "FinOps"],
  "Cloud (AWS)": ["Lambda", "API Gateway", "ECS Fargate", "PrivateLink", "IAM", "KMS", "DynamoDB", "S3", "RDS", "SQS/SNS", "AppSync", "CloudWatch"],
  "IaC & CI/CD": ["Terraform", "Jenkins", "GitHub Enterprise", "Docker", "Kubernetes", "GitLab CI/CD", "CircleCI", "GitHub Actions"],
  Languages: ["Java", "Python", "TypeScript", "Kotlin", "SQL", "JavaScript", "Groovy"],
  Frameworks: ["Spring Boot", "Spring WebFlux", "Hibernate", "REST APIs", "GraphQL", "React", "Next.js"],
  Databases: ["PostgreSQL", "MySQL", "MSSQL", "DynamoDB"],
  Observability: ["CloudWatch", "X-Ray", "New Relic", "Prometheus", "Grafana"],
  Practices: ["TDD", "BDD", "DDD", "Clean Code", "Pair Programming", "Trunk-based Dev"],
};

// Detailed expertise used on the About page (2-column grid; 6 cards = 3 rows)
export const expertise: Record<string, string[]> = {
  "AI & LLM Platforms": [
    "Amazon Bedrock, Bedrock Guardrails & Bedrock AgentCore",
    "Agentic systems with Strands Agents",
    "Governed inference gateways: guardrails, PII masking, audit & cost attribution",
    "LLM evaluation, release gates & drift monitoring",
    "Multi-model routing (Amazon Nova, Anthropic Claude)",
    "MCP & AI-assisted engineering (Kiro)",
  ],
  "AI Data & Retrieval": [
    "RAG with Bedrock Knowledge Bases & OpenSearch Serverless",
    "Document ingestion & vector search",
    "Run-time entitlement models for confidential content",
    "Event streaming (Kinesis, EventBridge, DynamoDB Streams)",
    "Secure, compliant data processing pipelines",
  ],
  "Cloud & Platform Engineering": [
    "AWS serverless (Lambda, API Gateway, DynamoDB, S3)",
    "Containers (ECS Fargate, Docker, Kubernetes)",
    "Private networking (PrivateLink, VPC endpoints, ALB/NLB)",
    "Terraform & CI/CD (Jenkins, GitHub Actions, GitLab CI/CD)",
    "Observability (CloudWatch, X-Ray, New Relic, Prometheus, Grafana)",
  ],
  "Architecture & Governance": [
    "Solution architecture (HLD/LLD) & multi-tenant platform design",
    "Security review & architecture boards in regulated environments",
    "GDPR, DORA & EU AI Act",
    "FinOps & cost attribution",
    "Technical leadership & stakeholder management",
  ],
  "Backend & Full Stack": [
    "Java (8+, 11, 17, 21), Kotlin & Python",
    "Spring Boot, Spring WebFlux, Hibernate ORM",
    "RESTful API & GraphQL Design",
    "Microservices & Event-Driven Architecture",
    "Concurrent Programming & Java Concurrency",
    "React, Next.js & TypeScript",
  ],
  "Best Practices": [
    "Test-Driven Development (TDD) & Behaviour-Driven Development (BDD)",
    "Domain-Driven Design (DDD)",
    "Clean Code & Software Design Patterns",
    "Agile / Scrum & Trunk-based Development",
  ],
};
