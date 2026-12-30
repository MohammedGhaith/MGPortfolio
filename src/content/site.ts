/**
 * Single source of truth for all public portfolio content.
 * Every figure here was approved by Mohammed Ghaith on 2026-12-07.
 * Do not add metrics, employers or claims without his approval.
 */

export type ProjectStatus =
  | "Delivered"
  | "Delivered (ongoing)"
  | "In progress"
  | "Architecture & design"
  | "Proof of concept"
  | "Research & development"
  | "Personal project";

export const AI_SAFE_STATUSES: ProjectStatus[] = [
  "Architecture & design",
  "Proof of concept",
  "Research & development",
  "Personal project",
  "In progress",
];

export const site = {
  name: "Mohammed Ghaith",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mgportfolio.vercel.app",
  eyebrow: "Infrastructure, Cloud & AI FDE Engineering",
  location:
    "Cairo, Egypt · Open to roles in the Netherlands, Europe and the Middle East",
  headline: "Engineering the infrastructure behind intelligent enterprises.",
  subline:
    "16+ years building and running regulated banking platforms across Egypt, the Netherlands, and the UAE. Now bringing that discipline to enterprise AI.",
  roles: [
    "Platform Engineering Leader",
    "Infrastructure Architect",
    "Cloud & Automation Consultant",
    "Disaster Recovery Consultant",
    "AI Forward Deployed Engineering",
  ],
  description:
    "Mohammed Ghaith is an enterprise infrastructure and platform engineering leader, cloud and automation consultant, and AI Forward Deployed Engineer with 16+ years in regulated banking and global enterprises.",
  links: {
    linkedin: "https://www.linkedin.com/in/mohammed-ghaith/",
    github: "https://github.com/MohammedGhaith",
    cv: process.env.NEXT_PUBLIC_CV_URL || "",
    booking: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  },
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#career", label: "Career" },
  { href: "#expertise", label: "Expertise" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export const about = [
  "I lead the platforms that keep banks running, and I build the automation that makes them faster and safer to change.",
  "For more than 16 years, I have designed, operated, and modernized enterprise infrastructure for banks and global enterprises in Egypt, the Netherlands and the UAE. Today I run infrastructure platforms for a leading commercial bank: a multi-site estate of 300+ hosts, 7,000+ virtual machines, container platforms and 3 PB of storage, with a team of 16 engineers.",
  "My work sits where business goals meet engineering detail. I have cut provisioning from four days to about an hour, reduced disaster-recovery failover from four hours to 45 minutes, and renegotiated VMware licensing to save roughly 70%. I also built cyber-recovery capabilities against ransomware for a global retailer.",
  "I am now extending that experience into enterprise AI: private AI infrastructure, GPU platforms, RAG and AI agents. My AI work is labelled honestly as research, design or proof of concept until it runs in production.",
];

export const stats = [
  {
    value: "7,000+",
    label: "Virtual machines",
    context: "Across 300+ hosts, 14 clusters and 3 PB of storage",
  },
  {
    value: "~70%",
    label: "VMware licensing saved",
    context: "Renegotiated a three-year enterprise licence agreement",
  },
  {
    value: "4d → 1h",
    label: "Provisioning time",
    context: "Ansible automation integrated with ITSM and vRA",
  },
  {
    value: "4h → 45m",
    label: "DR failover",
    context: "~90 critical applications, VMware SRM + scripting",
  },
  {
    value: "16",
    label: "Engineers led",
    context: "Virtualization, OS, cloud and automation",
  },
  {
    value: "16+",
    label: "Years in regulated enterprises",
    context: "Banking, retail and telecom in 3 countries",
  },
] as const;

export const platformStack = [
  { label: "AI platforms", detail: "emerging", accent: true },
  { label: "Automation", detail: "Ansible, vRA" },
  { label: "Containers", detail: "OpenShift" },
  { label: "Virtualization", detail: "7,000+ VMs" },
  { label: "Compute & storage", detail: "3 PB" },
] as const;

export const career = [
  {
    dates: "Aug 2025 – now",
    role: "IT Infrastructure Platforms Manager",
    org: "CIB",
    place: "Cairo",
    impact:
      "Leads multi-site banking platforms (7,000+ VMs, OpenShift, Nutanix) and a team of 16; governs CIB Kenya infrastructure.",
  },
  {
    dates: "2023 – 2025",
    role: "Disaster Recovery Architect / Senior DevOps Engineer",
    org: "Ahold Delhaize",
    place: "Netherlands",
    impact:
      "Built an air-gapped cyber-recovery vault and cross-region recovery runbooks.",
  },
  {
    dates: "2022 – 2023",
    role: "Senior DevOps Cloud Engineer (contract)",
    org: "ING Bank (via Experis)",
    place: "Netherlands",
    impact: "Multi-cloud migration and vRA, Ansible and Jenkins automation.",
  },
  {
    dates: "2020 – 2022",
    role: "Datacenter & Virtualization Team Leader",
    org: "AlexBank (Intesa Sanpaolo Group)",
    place: "Cairo",
    impact:
      "Ran a VCF-on-VxRail private cloud; cut hardware and licence renewal costs through right-sizing.",
  },
  {
    dates: "2015 – 2020",
    role: "IT Infrastructure Team Leader",
    org: "Abu Dhabi Islamic Bank",
    place: "Cairo",
    impact:
      "Led DR, capacity and platform standardization across the bank and its subsidiaries.",
  },
  {
    dates: "2013 – 2015",
    role: "IT Infrastructure Senior Engineer",
    org: "CIB",
    place: "Cairo",
    impact: "Upgraded 300+ ESXi hosts with no production impact.",
  },
  {
    dates: "2011 – 2013",
    role: "IT Global Support System Engineer",
    org: "Vodafone (VIS)",
    place: "Egypt",
    impact: "Supported users across the UK, Europe and the Middle East.",
  },
  {
    dates: "2010 – 2011",
    role: "Technical Support Security Engineer",
    org: "Emirates NBD",
    place: "Dubai",
    impact: "Penetration testing and security baselines for banking systems.",
  },
] as const;

export const education =
  "B.Sc. Computer Science, Network Information Security, American River College, 2010";

export const certifications = [
  "NVIDIA AI Infrastructure and Operations (2025)",
  "TOGAF Enterprise Architecture Foundation (2024)",
  "VMware VCF, NSX-T, vSAN, vRA and vSphere 8 (2021–2023)",
  "VCP6-DCV",
  "MCSE Server Infrastructure",
  "ITIL v3 Foundation",
];

export const languages = [
  "Arabic (native)",
  "English (fluent)",
  "Italian (good)",
];

export const expertise = [
  {
    title: "Enterprise infrastructure & virtualization",
    line: "Multi-site platforms for regulated banking workloads",
    tools: [
      "VMware vSphere",
      "vSAN",
      "NSX-T",
      "VCF",
      "Nutanix AHV/Prism",
      "Citrix",
      "Dell VxRail",
      "Cisco UCS",
      "HPE",
      "Pure Storage",
      "Dell EMC",
      "Huawei storage",
    ],
  },
  {
    title: "Private & hybrid cloud",
    line: "Hybrid architecture and migration at enterprise scale",
    tools: [
      "VCF private cloud",
      "Azure",
      "AWS",
      "GCP",
      "OpenShift",
      "Kubernetes",
    ],
  },
  {
    title: "Automation & platform engineering",
    line: "Self-service provisioning in hours, not days",
    tools: [
      "Ansible",
      "PowerShell",
      "Python",
      "Terraform",
      "vRA",
      "Jenkins",
      "Git",
      "ServiceNow",
    ],
  },
  {
    title: "Disaster recovery & cyber resilience",
    line: "Recovery that is tested, automated and audit-ready",
    tools: [
      "VMware SRM",
      "Dell RecoverPoint",
      "Storage replication",
      "Cyber-recovery vaults",
      "Clean-room recovery",
    ],
  },
  {
    title: "Technology leadership & governance",
    line: "Strategy and execution under audit",
    tools: [
      "Budgets",
      "ELAs",
      "Vendor management",
      "ITSM",
      "PCI-DSS",
      "ISO 27001",
      "CBE controls",
      "TOGAF",
    ],
  },
  {
    title: "AI infrastructure & FDE",
    line: "Bringing enterprise discipline to AI adoption",
    tools: [
      "NVIDIA AI Infra & Ops",
      "GPU platforms",
      "Private LLMs",
      "RAG",
      "AI agents",
      "LLMOps",
    ],
    emerging: true,
  },
] as const;

export type DiagramKey =
  | "provisioning"
  | "recovery"
  | "licensing"
  | "vault"
  | "privateCloud"
  | "privateAi";

export type Project = {
  title: string;
  client: string;
  status: ProjectStatus;
  outcome: string;
  metric?: string;
  area: string;
  featured: boolean;
  ai?: boolean;
  diagram?: DiagramKey;
};

export const projects: Project[] = [
  {
    title: "Automated infrastructure provisioning",
    client: "Leading Commercial Bank",
    status: "Delivered",
    area: "Automation",
    outcome:
      "VM and container provisioning cut from four days to about one hour with Ansible, vRA and ITSM integration.",
    metric: "4 days → 1 hour",
    diagram: "provisioning",
    featured: true,
  },
  {
    title: "Enterprise DR modernization",
    client: "Leading Commercial Bank",
    status: "Delivered",
    area: "Resilience",
    outcome:
      "SRM-based recovery for ~90 critical applications; failover cut from 4 hours to 45 minutes.",
    metric: "4h → 45 min",
    diagram: "recovery",
    featured: true,
  },
  {
    title: "VMware licensing & cost optimization",
    client: "Leading Commercial Bank",
    status: "Delivered",
    area: "Technology strategy",
    outcome:
      "Right-sized licensing and renegotiated a three-year agreement for ~70% savings.",
    metric: "~70% saved",
    diagram: "licensing",
    featured: true,
  },
  {
    title: "Ransomware recovery & clean-room architecture",
    client: "Global Retail Enterprise",
    status: "Delivered",
    area: "Cyber resilience",
    outcome:
      "Air-gapped cyber-recovery vault protecting critical systems and backups.",
    metric: "Air-gapped vault",
    diagram: "vault",
    featured: true,
  },
  {
    title: "Private & hybrid cloud architecture",
    client: "European Banking Group subsidiary",
    status: "Delivered",
    area: "Cloud",
    outcome:
      "VMware Cloud Foundation on VxRail with NSX-T, vSAN and OpenShift integration.",
    metric: "VCF private cloud",
    diagram: "privateCloud",
    featured: true,
  },
  {
    title: "Private enterprise AI infrastructure on GCP",
    client: "Personal initiative",
    status: "Architecture & design",
    area: "AI architecture",
    outcome: "Reference design for a secure, private LLM platform on GCP.",
    metric: "Reference design",
    diagram: "privateAi",
    featured: true,
    ai: true,
  },
  {
    title: "Enterprise virtualization platform",
    client: "Leading Commercial Bank",
    status: "Delivered (ongoing)",
    area: "Infrastructure",
    outcome: "300+ hosts, 7,000+ VMs and 3 PB across primary and DR sites.",
    featured: false,
  },
  {
    title: "Storage-based replication & recovery orchestration",
    client: "European Banking Group subsidiary",
    status: "Delivered",
    area: "Disaster recovery",
    outcome: "RecoverPoint-based DR with automated switchover.",
    featured: false,
  },
  {
    title: "Nutanix & Citrix infrastructure",
    client: "Leading Commercial Bank",
    status: "Delivered (ongoing)",
    area: "Virtualization",
    outcome: "Nutanix HCI and VDI platforms for banking workloads.",
    featured: false,
  },
  {
    title: "Enterprise AI agents & workflow automation",
    client: "Personal initiative",
    status: "Research & development",
    area: "AI engineering",
    outcome: "AI agents that automate infrastructure and business workflows.",
    featured: false,
    ai: true,
  },
];

export const services = [
  {
    title: "Infrastructure assessment & cost optimization",
    forWhom: "Pay too much for licences and hardware you don't fully use?",
    deliverable:
      "Current-state review, right-sizing plan and licensing strategy.",
  },
  {
    title: "Modernization & private/hybrid cloud",
    forWhom: "Running an aging virtualization estate and need a cloud path?",
    deliverable: "Target architecture, migration roadmap and platform design.",
  },
  {
    title: "Automation & platform engineering",
    forWhom: "Waiting days for environments and changing things by hand?",
    deliverable: "Ansible/Terraform automation and self-service provisioning.",
  },
  {
    title: "Disaster recovery & cyber resilience",
    forWhom: "Can't prove you would recover from an outage or ransomware?",
    deliverable:
      "DR architecture, automated runbooks and clean-room recovery design.",
  },
  {
    title: "Enterprise AI infrastructure readiness",
    forWhom: "Want AI, but need it private, secure and governed?",
    deliverable: "AI platform readiness assessment and reference architecture.",
  },
] as const;

export const approach = [
  "Discover",
  "Design",
  "Deliver alongside your team",
  "Hand over with documentation and training",
];

export const contactIntents = [
  { value: "hiring", label: "Hiring for a role" },
  { value: "consulting", label: "Consulting project" },
  { value: "partnership", label: "Partnership or speaking" },
  { value: "hello", label: "Just saying hello" },
] as const;

export const overlap = {
  title: "Operations on one side, engineering on the other. I work in both.",
  left: {
    name: "Operations",
    items: ["Disaster recovery", "Audit and controls", "Budgets and vendors"],
  },
  right: {
    name: "Engineering",
    items: ["Automation", "Hybrid cloud", "AI infrastructure"],
  },
  result: [
    "Changes that pass audit",
    "Recovery that is tested",
    "One owner, design to handover",
  ],
} as const;

export const faq = [
  {
    question: "Where can you work?",
    answer:
      "I'm based in Cairo and open to roles in the Netherlands, Europe and the Middle East.",
  },
  {
    question: "Do you lead teams or work hands-on?",
    answer:
      "Both. I lead 16 engineers today, and I still design and automate platforms.",
  },
  {
    question: "Which industries do you know?",
    answer: "Mostly banking, plus global retail and telecom.",
  },
  {
    question: "Is your AI work in production?",
    answer:
      "Not yet. It is design and research, and I label it that way. The infrastructure underneath it is what I have run for 16+ years.",
  },
  {
    question: "Which languages do you speak?",
    answer: "Arabic natively, English fluently, and good Italian.",
  },
] as const;
