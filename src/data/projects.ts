export interface Project {
  id: string;
  name: string;
  description: string;
  seoDescription?: string;
  impact: string[];
  tech: string[];
  categories: string[];
  links: {
    type: "article" | "github" | "demo" | "website";
    url: string;
    label: string;
  }[];
  period?: string;
  relatedPostIds?: string[];
  hasDetailPage?: boolean; // Set to true if a matching MDX file exists in src/content/projects/
}

export const featuredProjects: Project[] = [
  {
    id: "blitz",
    seoDescription: "Engineering work at Blitz: rebuilt infrastructure, reduced cloud costs and improved reliability for a high-traffic gaming platform.",
    name: "Blitz",
    description:
      "Single-handedly owned ~20 high-traffic backends end-to-end (77 Elixir umbrella apps, 70+ Redis/50+ PostgreSQL instances) serving ~25k RPS with peaks to 150k for a 7-figure DAU product.",
    impact: [
      "Cut cloud spend ~91% ($220k/mo to $20k/mo), saving >$2M/yr",
      "Drove daily errors from six-figure to near-zero",
      "Rebuilt infra end-to-end: Terraform IaC, CI/CD with safe one-click deploys",
    ],
    tech: [
      "Elixir",
      "Terraform",
      "GCP",
      "Kubernetes",
      "Redis",
      "PostgreSQL",
      "Cassandra",
      "CI/CD",
      "SQL",
      "Typesense",
      "Riak",
      "HAProxy",
    ],
    categories: ["AdTech"],
    links: [
      {
        type: "website",
        url: "https://blitz.gg/",
        label: "Website",
      },
    ],
    period: "Feb 2025 - Present",
    hasDetailPage: true,
  },
  {
    id: "firezone",
    seoDescription: "Engineering work on Firezone, an open-source WireGuard access platform. Built control-plane components and managed infrastructure on Google Cloud.",
    name: "Firezone",
    description:
      "WireGuard-based replacement for legacy VPNs. Re-architected and developed key components of the enterprise product. Led infrastructure as code with Terraform on GCP. Open source, YC W22.",
    impact: [
      "8.4k+ GitHub stars",
      "Built control plane & dashboard with 99.99%+ uptime",
      "Owned infrastructure end-to-end with IaC on GCP",
    ],
    tech: [
      "Elixir",
      "Phoenix",
      "LiveView",
      "GCP",
      "Terraform",
      "Tailwind",
      "SOC 2 Type II",
    ],
    categories: ["Security", "Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/firezone/firezone/",
        label: "View on GitHub",
      },
    ],
    period: "Dec 2022 - Nov 2024",
  },
  {
    id: "ehealth",
    seoDescription: "Built Ukraine’s national eHealth platform for medical records, prescriptions and reimbursements, with open-source Elixir services.",
    name: "eHealth: National Health Service of Ukraine",
    description:
      "Co-designed and built the national platform behind reimbursements, EMR, e-prescriptions, and nationwide APIs for clinics and pharmacies. Led architecture, security, hiring, and hands-on Elixir + DevOps. All development open-sourced under Apache license.",
    impact: [
      "35M+ patients, 400k+ healthcare workers, 16k+ facilities",
      "Billions of EMRs, e-prescriptions, and medical records",
      "From zero to production in ~6 months",
    ],
    tech: ["Elixir", "Kubernetes", "Helm", "PostgreSQL", "Kafka", "Terraform"],
    categories: ["HealthTech", "Open Source", "Security"],
    links: [
      {
        type: "website",
        url: "https://ehealth.gov.ua/",
        label: "Website",
      },
      {
        type: "website",
        url: "https://uk.wikipedia.org/wiki/EHealth",
        label: "Wikipedia",
      },
    ],
    period: "Apr 2017 - Aug 2017",
    relatedPostIds: ["national-health-service", "blockchain-properties"],
  },
  {
    id: "hammer",
    seoDescription: "Built an advertising platform for automotive dealerships, connecting vehicle inventory, ad publishing, lead collection and conversion tracking.",
    name: "Hammer Corp",
    description:
      "Advertising platform for thousands of US automotive dealerships: ingests inventory, syndicates ads to major channels (at peak accountable for 30%+ cars on Facebook Marketplace), measures conversion, and collects leads to a unified interface with 24/7 human first-responder reps answering within 60 seconds.",
    impact: [
      "3x+ revenue growth to 8 figures in first year",
      "60 seconds average rep response time, 24/7",
      "Built and led a team of 13 engineers across 3+ products",
    ],
    tech: [
      "Elixir",
      "Phoenix",
      "AWS",
      "GCP",
      "Terraform",
      "Kubernetes",
      "PostgreSQL",
      "Heroku",
      "RabbitMQ",
      "Redis",
      "VoIP",
    ],
    categories: ["AdTech"],
    links: [
      {
        type: "website",
        url: "https://www.hammertime.com/",
        label: "Website",
      },
    ],
    period: "Mar 2018 - Dec 2022",
  },
];

export const allProjects: Project[] = [
  ...featuredProjects,

  // AI
  {
    id: "ryker",
    seoDescription: "Ryker is a self-hosted AI teammate for Slack and GitHub. It investigates issues, tests code and opens draft pull requests for human review.",
    name: "Ryker",
    description:
      "A self-hosted AI teammate for engineering and on-call work. Ask in Slack or GitHub, share an alert, or give it a coding task. Ryker investigates, shows what it found, and keeps working as you follow up.",
    impact: [
      "Investigates alerts and answers questions in the thread where you asked",
      "Writes and tests code in isolated co:op sessions, with draft pull requests and review follow-up",
      "Carries out requested infrastructure actions through Emisar's access rules and approvals",
    ],
    tech: ["Elixir", "Phoenix", "PostgreSQL", "Slack", "GitHub", "MCP"],
    categories: ["AI", "Developer Tools"],
    links: [
      { type: "website", url: "https://ryker.emisar.dev/", label: "Website" },
      { type: "github", url: "https://github.com/AndrewDryga/ryker", label: "GitHub" },
    ],
    period: "2026 - Present",
  },
  {
    id: "emisar",
    seoDescription: "Emisar is a control plane for AI infrastructure access. Agents call defined actions through MCP, with policy checks, approvals and audit records.",
    name: "Emisar",
    description:
      "Gives AI agents a reviewed catalog of infrastructure actions over MCP. Policy decides which requests run, need approval or are denied. Typed inputs, checks on the host and searchable run records let an agent keep working within the access you intended.",
    impact: [
      "Published and custom action packs with typed inputs and reviewed execution programs",
      "Default-deny policy, runner scopes and approval rules enforced outside the model",
      "Hash-chained host journal, searchable run history and output redaction before egress",
    ],
    tech: ["Elixir", "Phoenix", "Go", "MCP", "PostgreSQL", "YAML"],
    categories: ["AI", "Security"],
    links: [
      {
        type: "website",
        url: "https://emisar.dev/",
        label: "Website",
      },
      {
        type: "github",
        url: "https://github.com/AndrewDryga/emisar",
        label: "GitHub",
      },
    ],
    period: "2026 - Present",
  },
  {
    id: "coop",
    seoDescription: "co:op runs coding agents in containers with limited file and network access. Its orchestrator works through tasks in separate, reviewable forks.",
    name: "co:op",
    description:
      "A runtime and orchestrator for coding agents. Run Claude, Codex or Gemini in a container, limit the project files and network access it receives, and work through a task queue in a separate fork you can review.",
    impact: [
      "Known secret-path filtering, project-specific exclusions and a credential broker",
      "A disk-backed task queue with stop conditions, review and a configured project gate",
      "Consultation and delegation across configured model providers",
      "ACP integration for Zed, with per-project toolchains and services",
    ],
    tech: [
      "Go",
      "Docker",
      "Claude Code",
      "Codex",
      "Gemini",
      "ACP",
    ],
    categories: ["AI", "Security", "Open Source"],
    links: [
      {
        type: "website",
        url: "https://coop.dryga.com/",
        label: "Website",
      },
      {
        type: "github",
        url: "https://github.com/AndrewDryga/coop",
        label: "GitHub",
      },
    ],
    period: "2026 - Present",
  },

  // Data
  {
    id: "offloader",
    seoDescription: "Offloader serves REST endpoints from Parquet snapshots using DuckDB. It supports tenant-scoped queries and freshness tied to your refresh schedule.",
    name: "Offloader",
    description:
      "Serves repeated product queries from published Parquet snapshots through declared REST endpoints. DuckDB runs on your infrastructure; your data pipeline owns the exports. It fits customer-facing reads that can tolerate the snapshot's age.",
    impact: [
      "Declared query parameters and columns, with tenant context supplied by the authenticated key",
      "Responses identify the active snapshot and report its watermark, age and staleness",
      "A reproducible pilot compares result parity, freshness, latency and removable warehouse costs",
    ],
    tech: ["Elixir", "Phoenix", "DuckDB", "Parquet", "Docker", "S3", "GCS"],
    categories: ["Data", "Infrastructure"],
    links: [
      {
        type: "website",
        url: "https://offloader.dryga.com/",
        label: "Website",
      },
      {
        type: "github",
        url: "https://github.com/AndrewDryga/offloader",
        label: "GitHub",
      },
    ],
    period: "2026 - Present",
  },

  // AdTech
  {
    id: "bullpen",
    seoDescription: "Built Bullpen, a CRM and virtual workspace where sales teams could collaborate remotely, then developed it into a standalone product.",
    name: "Bullpen - Virtual Sales Floor + CRM",
    description:
      "When COVID hit, our sales team lost the buzz of the office. We built a platform that brought it back - a CRM with virtual space where reps could collaborate, learn from each other in real time, and keep the same drive. Then we turned it into a standalone product with AI sprinkled around it.",
    impact: [
      "Remote-first virtual sales floor with real-time collaboration",
      "AI-enhanced CRM with shared context",
    ],
    tech: ["Elixir", "PostgreSQL", "Terraform", "Kubernetes"],
    categories: ["AdTech"],
    links: [],
    period: "Aug 2021 - Dec 2022",
  },
  {
    id: "talkinto",
    seoDescription: "Built messaging and voice infrastructure for sales products, connecting SMS, chat, call recording and routing through shared APIs.",
    name: "TalkInto - Omnichannel Messaging Platform and CRM",
    description:
      "Messaging/voice backbone powering products like Hammer, Bullpen, and Text2Buy: SMS, voice, various chat integrations, and web chat with clean agent UI and APIs. Features included local numbers, call recording, and routing.",
    impact: [
      "Omnichannel: SMS, voice, chat integrations, web chat",
      "Powers multiple business domains and products",
    ],
    tech: ["Elixir", "Phoenix", "PostgreSQL", "Terraform", "Kubernetes"],
    categories: ["AdTech"],
    links: [],
    period: "Aug 2018 - Dec 2022",
  },

  // LegalTech
  {
    id: "contractbook",
    name: "Contractbook",
    description:
      "Built the self-service billing system, B2B API and marketing pipeline that kicked off the business growth.",
    impact: [
      "Billing integrations for B2B clients",
      "API platform for third-party integrations",
      "CRM, BI and marketing tooling",
    ],
    tech: [
      "Elixir",
      "Phoenix",
      "PostgreSQL",
      "Terraform",
      "Kubernetes",
      "BI",
      "CI/CD",
      "Heroku",
      "Metabase",
      "Mixpanel",
      "HubSpot",
    ],
    categories: ["LegalTech"],
    links: [
      {
        type: "website",
        url: "https://contractbook.com/",
        label: "Website",
      },
    ],
    period: "Jul 2017 - Apr 2018",
  },

  // FinTech
  {
    id: "4finance",
    name: "Financial P2P Marketplace",
    description:
      "Architecture and implementation for an institutional P2P lending marketplace for one of Europe's largest lenders ($9B portfolio).",
    impact: [
      "P2P lending for a $9B multi-country portfolio lender",
      "Low-latency multi-bucket order-book matching preserving risk profile",
      "Loan origination and servicing",
      "Event-driven architecture at scale",
    ],
    tech: [
      "Elixir",
      "Phoenix",
      "PostgreSQL",
      "Mnesia",
      "Kubernetes",
      "RabbitMQ",
    ],
    categories: ["FinTech"],
    links: [],
    period: "Jun 2016 - Feb 2017",
    relatedPostIds: ["p2p-lending-platform"],
  },
  {
    id: "mbill",
    seoDescription: "Built mBill for online payments and P2P transfers, with shareable payment pages, configurable payment buttons and transaction reports.",
    name: "Mbill - P2P Transfers",
    description:
      "P2P transfer service for individuals and small-to-medium online merchants. Create a page for your card and share a link to receive payments. Includes customer cabinet, payment button constructor, and transaction reports.",
    impact: [
      "Card-to-card transfers via shareable links",
      "Payment button constructor for website integrations",
    ],
    tech: ["PHP", "AngularJS", "PostgreSQL"],
    categories: ["FinTech"],
    links: [],
    period: "Oct 2016 - May 2017",
  },
  {
    id: "mastercard-moneysend",
    name: "Mastercard MoneySend",
    description:
      "Front-end application to receive P2P transfers sent via recipient phone number. Country-wide rollout of phone-number-based transfers.",
    impact: ["Country-wide rollout of phone-number-based transfers"],
    tech: ["AngularJS"],
    categories: ["FinTech"],
    links: [],
    period: "Feb 2017 - Apr 2017",
  },
  {
    id: "forza",
    name: "Forza - PayDay Loan Websites",
    description:
      "Front-end, SMS gateway, decision engine, and marketing tools for an online lending originator operating in Moldova, Bosnia, and North Macedonia.",
    impact: [
      "Multi-country launch with shared core and localized front-ends",
      "Reduced time-to-market dramatically",
    ],
    tech: ["PHP", "AngularJS"],
    categories: ["FinTech"],
    links: [
      {
        type: "website",
        url: "https://forza.md/",
        label: "Forza Moldova",
      },
    ],
    period: "Jan 2016 - Feb 2016",
  },
  {
    id: "best-wallet",
    seoDescription: "Built an eWallet platform for payments and money transfers, with consumer services and white-label wallets for banks.",
    name: "Best Wallet (ex. MBank)",
    description:
      "eWallet cloud for worldwide money transfers. For B2C: pay for 2,700+ services across CIS, send money to phone numbers, cash out via partnered banks or cards. For B2B: free SaaS white-label eWallets for banks with simple integration.",
    impact: [
      "2,700+ bill-pay services across CIS",
      "White-label eWallet SaaS for multiple banks",
      "Available on App Store, Google Play, and web",
    ],
    tech: ["PHP", "AngularJS", "Objective-C", "Java", "PostgreSQL"],
    categories: ["FinTech", "Security"],
    links: [
      {
        type: "website",
        url: "http://wallet.best",
        label: "Website",
      },
    ],
    period: "Feb 2014 - 2015",
  },
  {
    id: "ipsp",
    name: "IPSP.com - Payment Pages",
    description:
      "Responsive landing and payment pages for an Internet Payment Service Provider. Improved conversion on payment flows via lighter UI.",
    impact: ["Improved conversion on payment flows"],
    tech: ["PHP", "CSS", "JavaScript", "HTML"],
    categories: ["FinTech"],
    links: [
      {
        type: "website",
        url: "http://ipsp.com",
        label: "Website",
      },
    ],
    period: "Aug 2014",
  },
  {
    id: "ecommpay",
    name: "ECommPay - Mobile App",
    description:
      "Built the iOS and Android apps that let ECommPay partners track payment metrics from a phone and respond when those numbers changed.",
    impact: ["Brought critical KPIs to mobile for faster responses"],
    tech: ["Objective-C", "Java"],
    categories: ["FinTech"],
    links: [],
    period: "Oct 2013",
  },
  {
    id: "autopayment",
    name: "Autopayment",
    description:
      "Automatically pays for bills based on two types of rules: by threshold of supplier balance (e.g., mobile top-up) or on a periodic basis.",
    impact: ["Reduced missed payments through rule-based automation"],
    tech: ["PHP", "MySQL"],
    categories: ["FinTech"],
    links: [],
    period: "Sep 2013",
  },
  {
    id: "mobile-cashier",
    name: "Mobile Cashier",
    description:
      "Turns Android devices into payment terminals for deposits and top-ups across numerous service providers, from cellular carriers to credit card loan repayments.",
    impact: ["Hardware-lite rollout for distributed cash-in networks"],
    tech: ["Java"],
    categories: ["FinTech"],
    links: [],
    period: "Jul 2013",
  },

  // Open Source
  {
    id: "onlytty",
    seoDescription: "OnlyTTY shares a terminal command with a browser over an encrypted connection. Your files and tools stay on the host, with optional view-only access.",
    name: "OnlyTTY",
    description:
      "Share a shell or a single command through a link and control it from a browser or phone. Terminal traffic is end-to-end encrypted, and the relay never sees the session keys.",
    impact: [
      "Share a command or your whole shell without opening inbound ports",
      "Mobile terminal with touch controls, reconnect and view-only sessions",
      "Use the hosted relay or self-host the Elixir/Phoenix server",
    ],
    tech: ["Go", "Elixir", "Phoenix", "JavaScript", "xterm.js", "WebSocket"],
    categories: ["Developer Tools", "Security", "Open Source"],
    links: [
      {
        type: "website",
        url: "https://onlytty.com/",
        label: "Website",
      },
      {
        type: "github",
        url: "https://github.com/AndrewDryga/onlytty",
        label: "GitHub",
      },
    ],
    period: "2026 - Present",
  },
  {
    id: "sage",
    seoDescription: "Sage implements the Sagas pattern in Elixir: run a sequence of transactions and compensate for completed steps when a later step fails.",
    name: "Sage - Sagas Pattern in Elixir",
    description:
      "Dependency-free implementation of the Sagas pattern for distributed transactions with explicit compensation. Guarantees that either all transactions complete successfully, or compensating transactions amend partial execution.",
    impact: [
      "957 GitHub stars",
      "1.83M+ all-time downloads on Hex.pm",
      "Presented at Code BEAM STO",
    ],
    tech: ["Elixir", "Distributed Systems"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/sage",
        label: "GitHub",
      },
      {
        type: "article",
        url: "/blog/introducing-sage/",
        label: "Read article",
      },
    ],
    period: "2018 - Present",
    relatedPostIds: ["introducing-sage"],
  },
  {
    id: "logger-json",
    seoDescription: "Structured JSON logging for Elixir, with formatters for Google Cloud Logging, Datadog and Elastic, plus runtime configuration helpers.",
    name: "LoggerJSON",
    description:
      "Structured JSON logging for Elixir with first-class formatters for Google Cloud Logging, Datadog, and Elastic (ECS). Drop-in :logger formatter/handler with runtime config helpers.",
    impact: ["11.2M+ all-time downloads on Hex.pm", "281 GitHub stars"],
    tech: ["Elixir"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/logger_json",
        label: "GitHub",
      },
    ],
    period: "2017 - Present",
  },
  {
    id: "confex",
    seoDescription: "Confex loads and validates Elixir application configuration from environment variables and files, with type casting and custom adapters.",
    name: "Confex",
    description:
      "Runtime configuration from environment variables with type casting and adapters (:system, :system_file). 12-factor friendly configuration for Elixir applications.",
    impact: ["6.8M+ all-time downloads on Hex.pm", "306 GitHub stars"],
    tech: ["Elixir"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/confex",
        label: "GitHub",
      },
    ],
    period: "2016 - Present",
  },
  {
    id: "elixir-bench",
    seoDescription: "Elixir Bench runs benchmarks on each commit to track performance changes. A Spawnfest winner later accepted into Google Summer of Code.",
    name: "Elixir Bench",
    description:
      "Continuous benchmarking platform for the Elixir ecosystem. Automatically runs performance benchmarks on each commit to detect regressions and track language performance improvements over time. Won Spawnfest 2017 and later accepted into Google Summer of Code.",
    impact: [
      "🏆 Spawnfest 2017 Winner",
      "Accepted to Google Summer of Code",
      "Continuous performance tracking for Elixir language",
    ],
    tech: ["Elixir", "Phoenix", "PostgreSQL"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/elixir-bench/",
        label: "GitHub",
      },
      {
        type: "website",
        url: "https://spawnfest.github.io/",
        label: "Spawnfest",
      },
      {
        type: "website",
        url: "https://summerofcode.withgoogle.com/archive/2018/projects/4837414216400896",
        label: "Google Summer of Code",
      },
    ],
    period: "Dec 2017",
  },
  {
    id: "annon",
    seoDescription: "Annon is an open-source API gateway with authentication, access rules, validation and request logging. Built to share these controls across services.",
    name: "Annon API Gateway",
    description:
      "Configurable API gateway acting as a reverse proxy with a plugin system (ACL, Auth, Validation, CORS, Idempotency), request/response storage, metrics, management UI, and auth provider. Reduces boilerplate across services.",
    impact: [
      "334 GitHub stars on the core repo",
      "Plugin system: ACL, Auth, Validation, CORS, Idempotency",
      "Management UI and escript for cluster control",
    ],
    tech: ["Elixir", "Phoenix", "AngularJS"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/annon.api",
        label: "GitHub",
      },
    ],
    period: "Jun 2016 - 2017",
  },
  {
    id: "ecto-mnesia",
    seoDescription: "An Ecto adapter for Mnesia, the database built into Erlang/OTP. Store data alongside an Elixir application without running a separate database.",
    name: "Ecto Mnesia Adapter",
    description:
      "Ecto adapter for OTP's built-in Mnesia database that works in the same memory space as the application, providing extremely low latency without deploying a separate database.",
    impact: ["247 GitHub stars", "Low-latency in-memory storage via Ecto"],
    tech: ["Elixir", "Ecto", "Mnesia", "OTP"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/ecto_mnesia",
        label: "GitHub",
      },
    ],
    period: "Sep 2016 - Dec 2016",
  },
  {
    id: "gandalf",
    name: "Gandalf - Decision Engine",
    description:
      "Open-source decision engine SaaS for rule tables, champion/challenger split testing, revision history, decision analytics, and debugging tools.",
    impact: [
      "100+ stars across components",
      "Split testing, revision history, and decision analytics",
    ],
    tech: ["PHP", "AngularJS", "MySQL"],
    categories: ["Open Source", "FinTech"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/gandalf.api",
        label: "GitHub",
      },
    ],
    period: "Feb 2016 - May 2017",
  },
  {
    id: "man",
    seoDescription: "A service that renders localized HTML and PDF documents from templates through a REST API, with a management interface.",
    name: "Man - Template Rendering Engine",
    description:
      "Stores iex, mustache, or markdown templates and renders them with localization to HTML or PDF via REST JSON API. Includes an easy-to-use management UI. Free one-click deployment to Heroku.",
    impact: [
      "Renders iex, mustache, markdown to HTML/PDF",
      "REST JSON API with management UI",
    ],
    tech: ["Elixir", "Phoenix", "AngularJS"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/Nebo15/man.api",
        label: "GitHub",
      },
    ],
    period: "Apr 2017",
  },
  {
    id: "vagrant-box-osx",
    seoDescription: "A former project distributing macOS Vagrant boxes for development and testing with VirtualBox. Retired after Apple licensing concerns.",
    name: "Vagrant Box OS X",
    description:
      "macOS Vagrant boxes for VirtualBox. Run UX tests or build iOS/Mac applications on any machine with a few CLI commands. Used by many teams worldwide, including Boxen. Got a $50k S3 bill in month one, was sponsored by Cloudflare for a while, and eventually taken down over Apple licensing.",
    impact: [
      "976 GitHub stars",
      "~$50k S3 bill in the first month (AWS forgave it)",
      "Hosting sponsored by Cloudflare",
    ],
    tech: ["Vagrant", "VirtualBox", "macOS", "S3"],
    categories: ["Open Source"],
    links: [
      {
        type: "github",
        url: "https://github.com/AndrewDryga/vagrant-box-osx",
        label: "GitHub",
      },
    ],
    period: "Mar 2014",
    hasDetailPage: true,
  },

  // Other
  {
    id: "parasport",
    name: "Parasport - Foundation Portal",
    description:
      "Medium-sized web portal for a foundation supporting Paralympic sport, physical rehabilitation, and social adaptation. Built on October CMS.",
    impact: ["Accessible content management for non-technical editors"],
    tech: ["PHP", "October CMS"],
    categories: ["Other"],
    links: [],
    period: "Dec 2015 - Jan 2016",
  },
  {
    id: "onedayofmine",
    seoDescription: "OneDayOfMine was a storytelling network for sharing a day through photos and descriptions, showing the daily lives of people around the world.",
    name: "OneDayOfMine",
    description:
      "Storytelling social network that helps see other people's lives through their eyes. Capture moments through the day and share them with descriptions - from special forces in Belarus to a family visit to a film museum in South Korea.",
    impact: [
      "Invented and built Instagram before it existed",
      "Failed at marketing miserably and learned in the process",
    ],
    tech: ["PHP", "MySQL", "HTML", "JavaScript", "CSS"],
    categories: ["Other"],
    links: [],
    period: "Jun 2012 - Jul 2014",
  },
  {
    id: "l15",
    seoDescription: "L15 combined a coworking space and nightclub in Kyiv, with a shared office by day and music events on the terrace and inside.",
    name: "L15 - Night Club x Coworking",
    description:
      "Experimental mix of coworking space and a night club ('clubworking') in Kyiv. Turned the office into a best-in-class night club and ran terrace events with world-class DJs every weekend for an entire summer.",
    impact: [
      "1,500-person peak events",
      "Created a novel format of club-working",
    ],
    tech: [],
    categories: ["Other"],
    links: [],
    period: "Aug 2014 - May 2016",
  },
  {
    id: "happy-customer",
    name: "Happy Customer",
    description:
      "Outsource project to motivate small and medium-sized businesses to provide better customer service via public feedback and simple tracking.",
    impact: [],
    tech: ["Web", "SQL"],
    categories: ["Other"],
    links: [],
    period: "Jan 2014 - Dec 2014",
  },
  {
    id: "trubrain",
    name: "truBrain 1.0",
    description:
      "An early-stage product that needed help. I took some swings at UX and performance for free because I wanted to see them make it.",
    impact: [],
    tech: ["JavaScript", "CSS"],
    categories: ["Other"],
    links: [],
    period: "Jun 2013 - Sep 2013",
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(allProjects.flatMap((p) => p.categories))).sort(
    (a, b) => {
      if (a === "Other") return 1;
      if (b === "Other") return -1;
      return a.localeCompare(b);
    },
  ),
];
