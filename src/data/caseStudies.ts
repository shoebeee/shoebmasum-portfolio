export type CaseStudy = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  relevance: string;
  status: "experience-area" | "reference-design";
  overview: string;
  challenge: string[];
  architecture: string[];
  considerations: string[];
  outcomes: string[];
  confidentiality: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "convergent-charging",
    category: "BSS & Monetisation",
    title: "Convergent Charging & Monetisation Architecture",
    subtitle: "A reference architecture for charging lifecycle, renewal resilience and customer value.",
    relevance: "BSS · Charging · Monetisation",
    status: "reference-design",
    overview:
      "A public-safe reference design exploring how charging, account management, offer lifecycle and customer-facing systems can work together across complex renewal and settlement scenarios.",
    challenge: [
      "Maintain consistent customer entitlements across recurring service cycles.",
      "Handle failed renewals, retry windows and subsequent customer recharge without losing commercial state.",
      "Represent outstanding installments and settlement rules while preserving original benefit schedules."
    ],
    architecture: [
      "Offer and product catalogue",
      "Charging and account management",
      "Renewal orchestration and retry policy",
      "Installment and settlement ledger",
      "Customer channels and notification services",
      "Mediation, reporting and reconciliation"
    ],
    considerations: [
      "Idempotent renewal and settlement operations",
      "Clear separation between payment state and entitlement state",
      "Auditable transaction and installment history",
      "Recovery behaviour for delayed events and partial failures",
      "Consistent treatment of original benefit dates"
    ],
    outcomes: [
      "A reusable architecture vocabulary for complex renewal scenarios.",
      "A basis for evaluating charging-system capabilities and integration boundaries.",
      "A reference model for technical workshops and solution discussions."
    ],
    confidentiality:
      "This is a conceptual reference design, not a disclosure of any employer's production implementation or vendor-confidential configuration."
  },
  {
    id: "multi-system-integration",
    category: "Solution Architecture",
    title: "Multi-System Telecom Integration",
    subtitle: "Turning complex operator requirements into a coherent end-to-end solution.",
    relevance: "Enterprise Architecture · Integration",
    status: "experience-area",
    overview:
      "A case-study framework for explaining the architecture decisions involved when a business capability spans customer-facing systems, service platforms, integration layers, network systems and external partners.",
    challenge: [
      "Translate business requirements into clear system responsibilities and interfaces.",
      "Manage dependencies across internal platforms and external ecosystem participants.",
      "Protect operational continuity while coordinating implementation across multiple teams."
    ],
    architecture: [
      "Business capability and process layer",
      "Customer and channel systems",
      "Domain service platforms",
      "API and integration layer",
      "Network and partner interfaces",
      "Operations, monitoring and assurance"
    ],
    considerations: [
      "System-of-record ownership",
      "API contracts and versioning",
      "Timeouts, retries and idempotency",
      "End-to-end traceability",
      "Operational ownership and support boundaries"
    ],
    outcomes: [
      "A structured method for communicating cross-platform architecture.",
      "A repeatable approach to integration risk and dependency analysis.",
      "A clear distinction between business capability and application ownership."
    ],
    confidentiality:
      "Add a specific project narrative, your role and approved outcomes only after reviewing employer confidentiality obligations."
  },
  {
    id: "vas-mfs",
    category: "Digital Services",
    title: "VAS & MFS Digital Services Ecosystem",
    subtitle: "Architecture patterns for service platforms, partners and monetisation.",
    relevance: "VAS · MFS · Digital Platforms",
    status: "experience-area",
    overview:
      "A framework for presenting digital service architecture across customer journeys, service orchestration, financial or content partners, charging and settlement.",
    challenge: [
      "Connect customer journeys to service fulfilment and partner capabilities.",
      "Coordinate charging, settlement, commissions and service lifecycle events.",
      "Maintain reliable integration across heterogeneous partner environments."
    ],
    architecture: [
      "Customer experience and digital channels",
      "Service orchestration and lifecycle management",
      "VAS and MFS domain platforms",
      "Partner and aggregator integration",
      "Charging, settlement and reconciliation",
      "Analytics, fraud controls and operations"
    ],
    considerations: [
      "Partner onboarding and certification",
      "Transaction integrity and reconciliation",
      "Service availability and graceful degradation",
      "Security, consent and data minimisation",
      "Commercial model and revenue-share transparency"
    ],
    outcomes: [
      "A domain architecture narrative spanning technology and commercial models.",
      "A framework for comparing partner integration patterns.",
      "A foundation for future digital services and distribution case studies."
    ],
    confidentiality:
      "Use generic ecosystem diagrams and anonymised examples. Do not publish partner contracts, confidential commercial terms or production credentials."
  },
  {
    id: "mnp-integration",
    category: "Telecom Integration",
    title: "Mobile Number Portability Integration",
    subtitle: "Cross-system lifecycle orchestration and operational readiness.",
    relevance: "Integration · Provisioning · Customer Lifecycle",
    status: "experience-area",
    overview:
      "A public-safe case-study framework for describing the systems and controls involved in mobile number portability across customer, service, provisioning and external interfaces.",
    challenge: [
      "Coordinate subscriber lifecycle changes across multiple systems.",
      "Manage external dependencies and asynchronous responses.",
      "Ensure operational teams can identify, recover and reconcile failed transactions."
    ],
    architecture: [
      "Customer request and validation",
      "Portability orchestration",
      "External portability interfaces",
      "CRM, billing and subscriber systems",
      "Provisioning and service activation",
      "Exception handling and reconciliation"
    ],
    considerations: [
      "Transaction correlation across system boundaries",
      "State-machine design and timeout handling",
      "Rollback and compensation behaviour",
      "Auditability and operational dashboards"
    ],
    outcomes: [
      "An architecture narrative demonstrating cross-domain integration.",
      "A basis for discussing orchestration and lifecycle consistency.",
      "A reusable checklist for operational readiness."
    ],
    confidentiality:
      "Insert only validated project responsibilities and approved metrics. Keep internal topology and partner-specific interfaces confidential."
  },
  {
    id: "a2p-messaging",
    category: "Messaging & Monetisation",
    title: "A2P SMS Filtering & Monetisation",
    subtitle: "A reference view of messaging control, routing and value protection.",
    relevance: "A2P · VAS · Security · Revenue",
    status: "experience-area",
    overview:
      "A framework for explaining how A2P messaging ecosystems can combine traffic classification, policy enforcement, routing, partner integration and commercial reporting.",
    challenge: [
      "Distinguish legitimate application traffic from unwanted or non-compliant messaging.",
      "Apply policy consistently across messaging routes and partner connections.",
      "Support visibility into traffic quality, routing and monetisation."
    ],
    architecture: [
      "Enterprise and aggregator connections",
      "Traffic ingress and classification",
      "Policy and filtering engine",
      "Routing and interconnect layer",
      "Charging and commercial records",
      "Analytics, monitoring and compliance"
    ],
    considerations: [
      "False-positive and false-negative management",
      "Policy explainability and audit trails",
      "High availability and throughput",
      "Partner onboarding and route governance",
      "Privacy and regulatory compliance"
    ],
    outcomes: [
      "A structured architecture view of messaging control and value protection.",
      "A framework for discussing traffic governance and partner models.",
      "A foundation for a future technical article on A2P monetisation."
    ],
    confidentiality:
      "Do not disclose proprietary filtering rules, traffic volumes, partner identities or commercial arrangements."
  },
  {
    id: "cloud-native-bss",
    category: "Enterprise Transformation",
    title: "Cloud-Native BSS Transformation",
    subtitle: "A forward-looking reference architecture for modernising telecom IT.",
    relevance: "ODA · Microservices · APIs · Cloud-native",
    status: "reference-design",
    overview:
      "A conceptual architecture for decomposing legacy BSS capabilities into governed, reusable services while managing coexistence, migration and operational risk.",
    challenge: [
      "Modernise legacy platforms without destabilising business-critical services.",
      "Create clear capability boundaries and reusable interfaces.",
      "Manage data, process and operational coexistence during migration."
    ],
    architecture: [
      "Digital channels and experience layer",
      "Business capability and domain services",
      "API management and event streaming",
      "Product, customer, order and charging domains",
      "Data platform and analytics",
      "Cloud platform, observability and security"
    ],
    considerations: [
      "Incremental migration and strangler patterns",
      "Domain ownership and bounded contexts",
      "API and event contract governance",
      "Resilience, SLOs and observability",
      "Data consistency and regulatory requirements"
    ],
    outcomes: [
      "A vendor-neutral target architecture for BSS modernisation discussions.",
      "A migration framework balancing transformation ambition with operational risk.",
      "A portfolio artefact demonstrating current architecture thinking."
    ],
    confidentiality:
      "This is a conceptual, vendor-neutral reference design. It does not represent an approved employer target architecture."
  }
];
