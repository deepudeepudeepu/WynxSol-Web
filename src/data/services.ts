import type { MeetingTopic } from "../utils/meeting";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  index: string;
  capabilityId: string;
  name: string;
  shortTitle: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  headline: string;
  subheadline: string;
  overview: string;
  idealFor: string[];
  deliverables: ServiceDeliverable[];
  beforeState: string;
  afterState: string;
  relatedSlugs: string[];
  whatsappText: string;
  meetingTopic: MeetingTopic;
  faqs: FaqItem[];
}

export const SERVICES: ServicePageData[] = [
  {
    slug: "ai-development",
    path: "/services/ai-development",
    index: "01",
    capabilityId: "ai-systems",
    name: "AI Development & Integration",
    shortTitle: "AI Systems",
    eyebrow: "Service 01 // AI Systems",
    seoTitle: "AI Development Services & Custom AI Systems | WynxSol",
    seoDescription:
      "WynxSol engineers custom AI systems, domain-trained assistants, and production AI integrations for businesses in Islamabad, Pakistan, the US, UK, and UAE.",
    serviceType: "Custom Artificial Intelligence Development",
    headline: "Custom AI Systems Engineered for Production.",
    subheadline:
      "Domain-specific AI models, internal copilots, and decision intelligence built directly into your operational environment.",
    overview:
      "WynxSol designs and integrates custom AI systems tailored to your operational data, compliance boundaries, and latency requirements. Rather than wrapping generic chat interfaces around disconnected spreadsheets, we engineer structured retrieval, classification, and decision pipelines that connect cleanly to your existing software stack.",
    idealFor: [
      "Operations teams handling high volumes of unstructured requests, tickets, or documents",
      "B2B platforms embedding domain-specific AI assistants for customers or internal staff",
      "Organizations across Pakistan, the US, UK, and UAE needing reliable AI integration with clear human oversight",
    ],
    deliverables: [
      {
        title: "Domain Knowledge & Retrieval Pipelines",
        detail: "Structured document indexing, semantic search, and grounded responses tied to your verified internal knowledge base.",
      },
      {
        title: "Intent Classification & Routing",
        detail: "Low-latency classification models that extract structured entities and route incoming requests to the right workflow.",
      },
      {
        title: "Production API & Guardrail Layer",
        detail: "Deterministic schema validation, fallback controls, and audit logging so AI outputs remain predictable in live operations.",
      },
      {
        title: "Operator Evaluation & Monitoring",
        detail: "Clear telemetry dashboards to inspect accuracy, latency, and edge cases after deployment.",
      },
    ],
    beforeState: "Unstructured customer and operational requests queuing manually across inboxes and chats.",
    afterState: "Domain AI classifies intent, extracts context, and routes verified actions in under a second.",
    relatedSlugs: ["ai-automation", "agentic-workflows", "computer-vision"],
    whatsappText: "Hi WynxSol, I'd like to discuss Custom AI Systems.",
    meetingTopic: "Discovery & AI Strategy",
    faqs: [
      {
        question: "What does WynxSol build under custom AI development?",
        answer:
          "WynxSol builds domain-specific AI assistants, retrieval-augmented knowledge systems, automated classification and extraction pipelines, and decision intelligence integrated directly into your existing web apps, CRMs, or internal consoles.",
      },
      {
        question: "Can WynxSol integrate AI into our existing software without rebuilding everything?",
        answer:
          "Yes. We design modular AI service layers and REST or webhook APIs that connect directly to your current databases, POS systems, or internal tools without disrupting daily operations.",
      },
      {
        question: "Does WynxSol serve international clients outside Islamabad and Pakistan?",
        answer:
          "Yes. From our engineering base in Islamabad, Pakistan, WynxSol partners with organizations across Pakistan as well as international teams in the United States, United Kingdom, and United Arab Emirates.",
      },
    ],
  },
  {
    slug: "ai-automation",
    path: "/services/ai-automation",
    index: "02",
    capabilityId: "intelligent-automation",
    name: "Intelligent Automation",
    shortTitle: "AI Automation",
    eyebrow: "Service 02 // Intelligent Automation",
    seoTitle: "AI Automation Solutions & Intelligent Workflows | WynxSol",
    seoDescription:
      "Replace manual spreadsheets and repetitive handoffs with custom AI automation solutions and event-driven pipelines engineered by WynxSol.",
    serviceType: "Business Process & AI Workflow Automation",
    headline: "Self-Sustaining Pipelines That Eliminate Manual Handoffs.",
    subheadline:
      "Event-driven automation combining deterministic business rules with AI reasoning to replace copy-paste workflows and delayed reporting.",
    overview:
      "Manual data transfers between forms, spreadsheets, shift logs, and messaging channels slow teams down and introduce avoidable errors. WynxSol engineers resilient automation pipelines that listen for operational events, validate data rules, enrich records with AI where needed, and dispatch alerts or updates automatically.",
    idealFor: [
      "Businesses losing hours weekly to manual spreadsheet consolidation and shift reporting",
      "Teams managing multi-step client onboarding, intake, or notification workflows",
      "Operators wanting real-time WhatsApp, email, and dashboard alerts when thresholds are crossed",
    ],
    deliverables: [
      {
        title: "Event-Driven Pipeline Architecture",
        detail: "Automated triggers powered by webhooks, schedules, and database changes with automatic retry handling.",
      },
      {
        title: "AI Document & Message Parsing",
        detail: "Convert unstructured emails, invoices, or intake briefs into clean, validated structured records.",
      },
      {
        title: "Automated Escalation & Alerts",
        detail: "Instant notifications routed to WhatsApp, email, or operator consoles when SLA thresholds are breached.",
      },
      {
        title: "Audit Trails & Exception Queues",
        detail: "Transparent execution logs and clean human-review queues whenever edge cases fall outside policy rules.",
      },
    ],
    beforeState: "Manual copy-paste exports across shift reports, spreadsheets, and disconnected team chats.",
    afterState: "Event triggers validate rules, update databases, and dispatch operational alerts automatically.",
    relatedSlugs: ["ai-development", "agentic-workflows", "system-integrations"],
    whatsappText: "Hi WynxSol, I'd like to discuss Intelligent Automation workflows.",
    meetingTopic: "Custom Software & Automation",
    faqs: [
      {
        question: "How is intelligent automation different from basic no-code zaps?",
        answer:
          "Simple trigger chains often fail silently on messy inputs or edge cases. WynxSol engineers custom event pipelines with strict validation, error recovery, database persistence, and AI parsing designed for production reliability.",
      },
      {
        question: "Which operational tasks can WynxSol automate?",
        answer:
          "Common workflows include intake and lead triage, shift and operations reporting, POS-to-dashboard synchronization, automated WhatsApp or email escalations, and structured data extraction from documents.",
      },
      {
        question: "How do you prevent automation errors on unusual inputs?",
        answer:
          "Every automated workflow includes schema validation, confidence thresholds, and human-in-the-loop exception routing so unusual cases are flagged clearly rather than processed blindly.",
      },
    ],
  },
  {
    slug: "custom-software",
    path: "/services/custom-software",
    index: "03",
    capabilityId: "custom-software",
    name: "Custom Software & Web Applications",
    shortTitle: "Custom Software",
    eyebrow: "Service 03 // Custom Software",
    seoTitle: "Custom Software & Web Application Development | WynxSol",
    seoDescription:
      "WynxSol builds durable SaaS platforms, operator consoles, and custom web applications engineered for speed, clarity, and scale.",
    serviceType: "Custom Software & Web Application Development",
    headline: "Durable Software Consoles & SaaS Platforms Built for Clarity.",
    subheadline:
      "Bespoke web applications, internal operator dashboards, and scalable software infrastructure tailored to your exact operational model.",
    overview:
      "Off-the-shelf SaaS templates force growing organizations to bend their processes around rigid software limits. WynxSol architects and builds custom web applications, multi-role operator consoles, and full-stack software products from the ground up—combining fast interfaces, clean data architecture, and long-term maintainability.",
    idealFor: [
      "Companies outgrowing spreadsheets or inflexible off-the-shelf templates",
      "Founders launching custom B2B SaaS products or client portals",
      "Operations-heavy teams needing real-time telemetry consoles with role-based access control",
    ],
    deliverables: [
      {
        title: "System Architecture & Data Modeling",
        detail: "Clean database schemas, API contracts, and modular service boundaries built for future expansion.",
      },
      {
        title: "Full-Stack Web Applications",
        detail: "Responsive, accessible React/TypeScript interfaces backed by reliable server and database infrastructure.",
      },
      {
        title: "Operator & Executive Consoles",
        detail: "Purpose-built internal dashboards with live status feeds, role permissions, and clear operational controls.",
      },
      {
        title: "Production Deployment & Handover",
        detail: "Clean source repositories, automated build checks, and deployment configuration ready for real-world scale.",
      },
    ],
    beforeState: "Rigid generic templates and fragmented tools slowing down internal engineering and operations teams.",
    afterState: "Purpose-built software console unified with live telemetry, clean workflows, and role-based access.",
    relatedSlugs: ["system-integrations", "ai-development", "computer-vision"],
    whatsappText: "Hi WynxSol, I'd like to build Custom Software or a SaaS platform.",
    meetingTopic: "Custom Software & Automation",
    faqs: [
      {
        question: "What types of custom software does WynxSol develop?",
        answer:
          "WynxSol engineers custom web applications, B2B SaaS platforms, real-time operational consoles, client portals, and internal management systems built around your exact workflows rather than generic templates.",
      },
      {
        question: "Does WynxSol handle architecture design before coding begins?",
        answer:
          "Yes. Every project follows our 5-stage engineering process—Discover, Design, Engineer, Refine, and Deploy—so system boundaries, data models, and interface flows are verified before full buildout.",
      },
      {
        question: "Can custom software include built-in AI or third-party integrations?",
        answer:
          "Yes. Because WynxSol builds both custom software and AI pipelines, AI features, POS/CRM webhooks, and automated reporting are architected natively inside the application.",
      },
    ],
  },
  {
    slug: "computer-vision",
    path: "/services/computer-vision",
    index: "04",
    capabilityId: "computer-vision",
    name: "Computer Vision Engineering",
    shortTitle: "Computer Vision",
    eyebrow: "Service 04 // Computer Vision",
    seoTitle: "Privacy-First Computer Vision Development Services | WynxSol",
    seoDescription:
      "Privacy-conscious computer vision systems by WynxSol turning authorised camera feeds into real-time operational signals with zero facial recognition.",
    serviceType: "Computer Vision Software Development",
    headline: "Privacy-First Visual Intelligence for Physical Operations.",
    subheadline:
      "Real-time spatial and occupancy analysis from authorised camera streams—engineered with zero facial recognition or biometric tracking.",
    overview:
      "Physical venues such as restaurants, hospitality floors, and operational facilities already have camera infrastructure, yet managers still operate with blind spots during peak hours. WynxSol builds privacy-conscious computer vision systems that convert authorised overhead or zone camera feeds into structured state signals—such as occupancy, dwell timers, and cleaning alerts—without storing identities or running facial recognition.",
    idealFor: [
      "Hospitality and restaurant groups looking to eliminate dining-floor wait and turnover blind spots",
      "Facility and venue operators needing automated zone occupancy and readiness telemetry",
      "Organizations requiring strict privacy guarantees with zero facial tracking",
    ],
    deliverables: [
      {
        title: "Zone & Geometry Calibration",
        detail: "Spatial mapping of camera views onto floor plans, table zones, or operational stations.",
      },
      {
        title: "Privacy-First Event Detection",
        detail: "Real-time occupancy, arrival, departure, and state transitions without biometric or facial identification.",
      },
      {
        title: "Timer & Threshold Alert Engine",
        detail: "Configurable dwell rules (such as 15-minute unattended alerts) wired directly to staff notification channels.",
      },
      {
        title: "Live Top-Down Operations View",
        detail: "Interactive floor dashboards showing real-time readiness, active alerts, and bussing/cleaning queues.",
      },
    ],
    beforeState: "Unseen 15-minute floor delays, uncoordinated table cleaning, and zero live spatial visibility.",
    afterState: "Zone occupancy and cleaning states streamed continuously to staff with zero facial tracking.",
    relatedSlugs: ["ai-development", "agentic-workflows", "custom-software"],
    whatsappText: "Hi WynxSol, I'd like to discuss Computer Vision engineering.",
    meetingTopic: "Discovery & AI Strategy",
    faqs: [
      {
        question: "Does WynxSol's computer vision use facial recognition?",
        answer:
          "No. WynxSol designs privacy-first computer vision focused strictly on spatial zone occupancy, object states, and timing transitions—with zero facial recognition or guest identity tracking.",
      },
      {
        question: "Can we see a live concept of WynxSol's computer vision architecture?",
        answer:
          "Yes. Visit our Restaurant Intelligence page at /restaurant-ai to inspect the 3D dining-room blind-spot study, interact with the 7-table floor simulation, and explore the 5-layer system architecture.",
      },
      {
        question: "What camera infrastructure is required?",
        answer:
          "Our systems are designed to analyze authorised overhead or wide-angle venue feeds and map them to configurable spatial zones during the Design and Calibration stage.",
      },
    ],
  },
  {
    slug: "agentic-workflows",
    path: "/services/agentic-workflows",
    index: "05",
    capabilityId: "agentic-workflows",
    name: "Agentic Workflows",
    shortTitle: "Agentic Workflows",
    eyebrow: "Service 05 // Agentic Workflows",
    seoTitle: "Agentic AI Workflows & Autonomous Agent Engineering | WynxSol",
    seoDescription:
      "WynxSol designs deterministic-guarded agentic AI workflows that plan multi-step tasks, invoke APIs safely, and log verified operational outcomes.",
    serviceType: "Autonomous AI Agent Engineering",
    headline: "Autonomous AI Agents Built with Engineering Guardrails.",
    subheadline:
      "Multi-step AI agents that decompose exceptions, invoke verified tools and APIs, and log human-auditable completion.",
    overview:
      "Static automation scripts break whenever an operational edge case appears. WynxSol builds agentic workflows that combine goal-directed reasoning with strict tool schemas, permission boundaries, and verification checks—allowing AI agents to gather context across APIs, resolve multi-step exceptions, and escalate cleanly to humans when approval is required.",
    idealFor: [
      "Teams dealing with multi-step operational exceptions that rigid if-then rules cannot handle",
      "Software products needing reliable tool-calling agents across internal APIs and databases",
      "Businesses requiring auditable, human-verified execution logs for autonomous processes",
    ],
    deliverables: [
      {
        title: "Tool-Calling & API Contracts",
        detail: "Typed, permission-scoped actions allowing agents to read state and trigger approved operations safely.",
      },
      {
        title: "Multi-Step Planning & Verification",
        detail: "Structured task decomposition with post-action checks to confirm completion before closing a workflow.",
      },
      {
        title: "Human-in-the-Loop Checkpoints",
        detail: "Explicit approval gates for sensitive state changes, financial thresholds, or customer communications.",
      },
      {
        title: "Full Execution Traceability",
        detail: "Step-by-step logs capturing agent reasoning, tool inputs, API responses, and final resolution state.",
      },
    ],
    beforeState: "Static automation rules breaking on operational edge cases and escalating everything manually.",
    afterState: "Autonomous agents decompose exceptions, invoke scoped tools, and log human-verified resolutions.",
    relatedSlugs: ["ai-development", "ai-automation", "system-integrations"],
    whatsappText: "Hi WynxSol, I'd like to discuss Agentic Workflows.",
    meetingTopic: "Technical Architecture Review",
    faqs: [
      {
        question: "How does WynxSol keep autonomous AI agents safe in production?",
        answer:
          "We constrain agents to strictly typed tool schemas, enforce permission scopes, require explicit human approval before sensitive actions, and verify outputs against deterministic validation rules.",
      },
      {
        question: "When should a business choose agentic workflows over standard automation?",
        answer:
          "Use standard intelligent automation for predictable, repeatable flows, and choose agentic workflows when tasks require gathering dynamic context across multiple tools or resolving varied exceptions.",
      },
      {
        question: "Can WynxSol connect agents to our existing CRM, ERP, or messaging tools?",
        answer:
          "Yes. Our agentic architectures pair directly with custom APIs, webhooks, databases, and notification systems engineered under our System Integrations practice.",
      },
    ],
  },
  {
    slug: "system-integrations",
    path: "/services/system-integrations",
    index: "06",
    capabilityId: "system-integrations",
    name: "System Integrations & APIs",
    shortTitle: "System Integrations",
    eyebrow: "Service 06 // System Integrations",
    seoTitle: "System Integrations & Custom API Engineering | WynxSol",
    seoDescription:
      "Resilient APIs, webhooks, and real-time data pipelines by WynxSol connecting POS terminals, CRMs, ERPs, databases, and WhatsApp alerts.",
    serviceType: "Enterprise System Integration & API Development",
    headline: "Resilient APIs Connecting Every Operational Platform.",
    subheadline:
      "Bi-directional webhooks, custom middleware, and unified data pipelines keeping POS terminals, CRMs, ERPs, and consoles synchronized.",
    overview:
      "When point-of-sale terminals, booking records, CRMs, and reporting tools operate in silos, leadership makes decisions on stale data. WynxSol engineers resilient API buses, webhook middleware, and real-time synchronization layers so every platform in your stack stays aligned and reliable.",
    idealFor: [
      "Multi-system businesses reconciling POS, booking, inventory, or CRM records manually",
      "Teams integrating WhatsApp notifications, email delivery, and calendar workflows into internal consoles",
      "Organizations building unified telemetry dashboards across legacy and modern APIs",
    ],
    deliverables: [
      {
        title: "Bi-Directional Webhook & API Middleware",
        detail: "Idempotent event handlers, signature verification, rate-limit handling, and dead-letter recovery.",
      },
      {
        title: "POS, CRM & ERP Synchronization",
        detail: "Reliable data mapping and schema normalization across operational platforms in real time.",
      },
      {
        title: "Messaging & Notification Buses",
        detail: "Automated WhatsApp, email, and operator alert routing tied directly to verified system events.",
      },
      {
        title: "Unified Telemetry & Health Monitoring",
        detail: "Live visibility into sync status, API latency, and failed payload retries.",
      },
    ],
    beforeState: "Disconnected POS terminals, booking logs, and reporting spreadsheets drifting out of sync.",
    afterState: "Bi-directional webhooks and API middleware keep every platform synchronized in real time.",
    relatedSlugs: ["custom-software", "ai-automation", "agentic-workflows"],
    whatsappText: "Hi WynxSol, I need System Integrations & API engineering.",
    meetingTopic: "Technical Architecture Review",
    faqs: [
      {
        question: "What systems can WynxSol integrate together?",
        answer:
          "WynxSol integrates point-of-sale (POS) terminals, booking systems, CRMs, ERPs, internal SQL/NoSQL databases, WhatsApp Business workflows, email pipelines, and custom executive dashboards.",
      },
      {
        question: "How do you prevent duplicate records or lost events during sync failures?",
        answer:
          "We design idempotent webhook consumers, transactional database updates, exponential backoff retries, and dead-letter queues so temporary network issues never corrupt operational data.",
      },
      {
        question: "Can WynxSol build custom APIs for legacy tools that lack modern webhooks?",
        answer:
          "Yes. We build scheduled polling adapters and middleware bridges that expose clean, modern REST or webhook interfaces over legacy databases and file exports.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServicePageData | undefined {
  if (!slug) return undefined;
  return SERVICES.find((service) => service.slug === slug);
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "What services does WynxSol provide?",
    answer:
      "WynxSol is a software development and artificial intelligence studio engineering custom AI systems, intelligent automation workflows, custom software and SaaS platforms, privacy-first computer vision, agentic AI workflows, and resilient API and system integrations.",
  },
  {
    question: "Where is WynxSol located and who do you work with?",
    answer:
      "WynxSol is headquartered in Islamabad, Pakistan, and partners with startups, SMEs, and enterprise teams across Pakistan as well as international clients in the United States, United Kingdom, United Arab Emirates, and globally.",
  },
  {
    question: "How does WynxSol deliver custom AI and software projects?",
    answer:
      "Every engagement follows a disciplined five-stage engineering lifecycle: Discover (business problem and opportunity), Design (system architecture and interface), Engineer (software, AI, and integrations), Refine (testing and optimization), and Deploy (production launch).",
  },
  {
    question: "Does WynxSol build privacy-conscious computer vision systems?",
    answer:
      "Yes. Our computer vision architectures—demonstrated in our Restaurant Intelligence system—analyze authorised camera zones strictly for spatial occupancy, wait timers, and readiness status with zero facial recognition or identity tracking.",
  },
  {
    question: "How can we start a project with WynxSol?",
    answer:
      "You can book a consultation call directly through our meeting scheduler, message our engineering team on WhatsApp, or submit a project brief via the contact section and email wynx.sol@gmail.com.",
  },
];

export const RESTAURANT_AI_FAQS: FaqItem[] = [
  {
    question: "What is WynxSol Restaurant Intelligence?",
    answer:
      "Restaurant Intelligence is WynxSol's privacy-first computer vision concept for hospitality venues. It converts authorised overhead dining-room camera feeds into live table status, 15-minute unattended alerts, and automated cleaning notifications.",
  },
  {
    question: "Does Restaurant Intelligence use facial recognition on guests?",
    answer:
      "No. The architecture inspects only spatial table occupancy geometry and movement states—there is zero facial recognition, zero biometric profiling, and zero personal identity storage.",
  },
  {
    question: "How does the 15-minute alert and cleaning workflow operate?",
    answer:
      "When guests occupy a table, a per-table dwell timer starts automatically. If a table remains unattended past the configured 15-minute threshold, staff receive an alert; once guests depart, a cleaning alert notifies bussing staff until the table returns to Ready.",
  },
  {
    question: "Can WynxSol pilot or customize this computer vision system for our venues?",
    answer:
      "Yes. Hospitality groups and multi-venue operators can book a Restaurant Intelligence demo or discuss custom camera calibration, POS synchronization, and notification routing directly with our Islamabad engineering team.",
  },
];
