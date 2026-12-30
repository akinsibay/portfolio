export type ProjectDomain =
  | 'Aviation & Travel'
  | 'Logistics'
  | 'Industrial Automation & IoT'
  | 'Developer Tools'
  | 'ERP & Business';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  domain: ProjectDomain;
  company: string;
  role: string;
  period?: string;
  /** One or two sentences; this is all the card shows. */
  summary: string;
  metrics?: ProjectMetric[];
  /** The long form, shown only in the detail dialog. */
  details: string[];
  stack: string[];
  links?: ProjectLink[];
  iconUrl: string;
  current?: boolean;
}

export const PROJECT_DOMAINS: readonly ProjectDomain[] = [
  'Aviation & Travel',
  'Logistics',
  'Industrial Automation & IoT',
  'Developer Tools',
  'ERP & Business'
];

export const PROJECT_LIST: readonly ProjectItem[] = [
  {
    slug: 'treva',
    name: 'Treva: Digital Travel Marketplace',
    domain: 'Aviation & Travel',
    company: 'TAV Technologies',
    role: 'Senior Software Engineer',
    period: '2026 — Present',
    current: true,
    summary:
      'A digital travel marketplace that brings airport passenger services such as Lounge, Meet & Greet, Fast Track, Rent a Car and Airport Transfer together on a single platform.',
    metrics: [
      { value: '40+', label: 'microservices' },
      { value: '9', label: 'provider integrations' }
    ],
    details: [
      'Develop and maintain event-driven microservices within a 40+ service architecture using .NET, ABP Framework, RabbitMQ, Redis, and PostgreSQL.',
      'Own the backend of the payment service, including the end-to-end Craftgate integration that replaced Masterpass and Moka.',
      'Build and maintain integrations with airport service providers such as fast track, lounge, meet & greet, and car park services.',
      'Improve reliability and security with API gateway rate limiting, RabbitMQ retry and error-handling strategies, and secret management in Azure Key Vault.',
      'Deploy with Docker on Kubernetes across Azure (AKS) and on-premise environments, including managing the on-premise clusters.',
      'Deliver end-to-end features across backend services and the Angular frontend, and contribute to CI/CD pipelines using Azure DevOps and Helm.',
      'Use AI-assisted development tools and custom agent workflows to speed up development and documentation while keeping code quality high.'
    ],
    stack: [
      '.NET',
      'ABP Framework',
      'Angular',
      'RabbitMQ',
      'Redis',
      'PostgreSQL',
      'Elasticsearch',
      'Kibana',
      'Docker',
      'Kubernetes',
      'Helm',
      'Azure Key Vault',
      'Azure DevOps'
    ],
    links: [{ label: 'Visit Treva', url: 'https://www.trevaworld.com' }],
    iconUrl: '/icons/project-treva.svg'
  },
  {
    slug: 'digital-logistics-platform',
    name: 'Digital Logistics Platform',
    domain: 'Logistics',
    company: 'Borusan Logistics',
    role: 'Senior Software Engineer',
    period: '2024 — 2026',
    summary:
      'A large-scale, high-traffic logistics platform built as 10+ microservices, where I worked primarily on the Auction and Contract domains within an Agile/Scrum team.',
    metrics: [
      { value: '10+', label: 'microservices' },
      { value: '2', label: 'core domains' }
    ],
    details: [
      'Developed and maintained backend services using DDD, Clean Architecture, and CQRS principles.',
      'Designed event-driven communication between distributed services using RabbitMQ.',
      'Implemented distributed caching with Redis and optimized data access using EF Core.',
      'Worked with PostgreSQL, SQL Server, and MongoDB across different domain services.',
      'Maintained Docker-based development environments and Azure DevOps CI/CD pipelines.',
      'Contributed to migrating domain services from SQL Server to PostgreSQL to standardize the data platform.'
    ],
    stack: ['.NET', 'PostgreSQL', 'SQL Server', 'MongoDB', 'RabbitMQ', 'Redis', 'Docker', 'Azure DevOps'],
    iconUrl: '/icons/project-logistics.svg'
  },
  {
    slug: 'originzero',
    name: 'OriginZero: Low-Code Workflow Automation Platform',
    domain: 'Developer Tools',
    company: 'Anaks R&D',
    role: 'Technical Lead',
    period: '2021 — 2024',
    summary:
      'An open-source, collaborative low-code platform similar to n8n, with a drag-and-drop workflow editor, containerized execution, and permission-based team collaboration.',
    details: [
      'Built the platform across the full stack using .NET, Node.js, React, TypeScript, and Python.',
      'Designed scalable REST APIs and microservices for workflow execution and external integrations.',
      'Implemented distributed communication, caching, and real-time features using RabbitMQ, Redis, and WebSocket.',
      'Designed data structures and storage solutions using PostgreSQL and MongoDB.',
      'Built Docker-based development and deployment environments and contributed to CI/CD pipelines.',
      'Led key product, technology, and architecture decisions while managing development and design teams.',
      'Took part in technical hiring and helped establish the engineering culture and delivery process.'
    ],
    stack: [
      'Node.js',
      '.NET',
      'React',
      'TypeScript',
      'Python',
      'RabbitMQ',
      'Redis',
      'PostgreSQL',
      'MongoDB',
      'WebSocket',
      'Docker'
    ],
    links: [{ label: 'Repository', url: 'https://github.com/originzero-io/originzero' }],
    iconUrl: '/icons/project-workflow.svg'
  },
  {
    slug: 'erp-business-management',
    name: 'ERP & Business Management Solutions',
    domain: 'ERP & Business',
    company: 'Anaks R&D',
    role: 'Senior Software Engineer',
    period: '2020 — 2021',
    summary:
      'ERP and business management applications for industrial companies, including integrations with Logo Software and customer-specific workflows.',
    details: [
      'Built small to medium-scale ERP applications using .NET, React, Angular, SQL Server, and PostgreSQL.',
      'Worked directly with customers to understand their business processes and turn them into software solutions.',
      'Developed backend services and user-friendly interfaces for daily business operations.',
      'Integrated applications with Logo Software to support connected and consistent business processes.',
      'Contributed to product research by identifying customer needs and industry trends.',
      'Designed and developed IoT applications using Node.js, React, and MongoDB.'
    ],
    stack: ['.NET', 'React', 'Angular', 'Node.js', 'SQL Server', 'PostgreSQL', 'MongoDB'],
    iconUrl: '/icons/project-erp.svg'
  },
  {
    slug: 'production-tracking',
    name: 'Production Tracking & Control Systems',
    domain: 'Industrial Automation & IoT',
    company: 'APRA Engineering',
    role: 'Software Engineer',
    period: '2018 — 2020',
    summary:
      'Software for automotive manufacturers covering production tracking, process management, and real-time monitoring on the shop floor.',
    metrics: [{ value: '5', label: 'enterprise clients' }],
    details: [
      'Worked closely with customers and production teams to analyze operational needs and define software requirements.',
      'Developed full-stack applications for traceability, production monitoring, process management, and reporting.',
      'Integrated software systems with field devices to collect and process production data.',
      'Built backend and frontend features using .NET, Node.js, React, Angular, and WebSocket.',
      'Managed production data using SQL Server and PostgreSQL.',
      'Delivered enterprise projects for clients including Tofaş, Ford Otosan, Accuride, Rözmaş, and Orhan Automotive.'
    ],
    stack: ['.NET', 'React', 'Node.js', 'Angular', 'SQL Server', 'PostgreSQL', 'RabbitMQ', 'Azure DevOps', 'WebSocket'],
    iconUrl: '/icons/project-factory.svg'
  },
  {
    slug: 'smart-agriculture',
    name: 'Smart Agriculture Solution',
    domain: 'Industrial Automation & IoT',
    company: 'APRA Engineering',
    role: 'Software Engineer',
    period: '2018 — 2020',
    summary:
      'A cloud-based IoT platform that uses real-time sensor data to monitor plant health and manage irrigation cycles.',
    details: [
      'Built the full-stack application using .NET, Node.js, React, and PostgreSQL.',
      'Processed real-time sensor data to support plant monitoring and irrigation decisions.',
      'Developed monitoring interfaces that made field data easy to follow and understand.',
      'Implemented real-time updates between the backend and user interface using WebSocket.'
    ],
    stack: ['.NET', 'Node.js', 'React', 'PostgreSQL', 'WebSocket'],
    iconUrl: '/icons/project-agri.svg'
  },
  {
    slug: 'assembly-line-tracking',
    name: 'Assembly Line Visualization & Tracking System',
    domain: 'Industrial Automation & IoT',
    company: 'Renault Group',
    role: 'Intern',
    summary:
      'A SCADA system for the Oyak Renault rear axle assembly line, with live station monitoring, diagnostics, and production analytics.',
    metrics: [{ value: '17', label: 'stations monitored' }],
    details: [
      'Developed a SCADA system with real-time monitoring, diagnostics, and production analytics for 17 stations, from OP100 to OP260, and the kitting area.',
      'Built live layout simulations that follow carrier flow, part references, and PLC and sensor states at each station.',
      'Created interactive mechanical schematics that help teams locate and troubleshoot faults quickly.',
      'Implemented shift-based cycle time reports with direct export to Microsoft Excel.',
      'Added spare parts inventory tracking and historical alarm logging to help minimize line downtime.',
      'Worked with PLC communication over TCP/IP and RS-485, and with production data in SQL Server.'
    ],
    stack: ['.NET Framework', 'C#', 'SCADA', 'PLC', 'SQL Server', 'TCP/IP', 'RS-485'],
    links: [{ label: 'Watch the video', url: 'https://www.youtube.com/watch?v=X987cJf5pkM' }],
    iconUrl: '/icons/project-assembly.svg'
  }
];


export function projectsInDomain(domain: ProjectDomain | null): readonly ProjectItem[] {
  return domain ? PROJECT_LIST.filter((project) => project.domain === domain) : PROJECT_LIST;
}

export function findProject(slug: string | null): ProjectItem | null {
  return PROJECT_LIST.find((project) => project.slug === slug) ?? null;
}

const DOMAIN_SLUGS: Readonly<Record<ProjectDomain, string>> = {
  'Aviation & Travel': 'aviation',
  Logistics: 'logistics',
  'Industrial Automation & IoT': 'industrial',
  'Developer Tools': 'developer-tools',
  'ERP & Business': 'erp'
};

const DOMAIN_COLORS: Readonly<Record<ProjectDomain, string>> = {
  'Aviation & Travel': '#4fb0c6',
  Logistics: '#cf7d3b',
  'Industrial Automation & IoT': '#d4a72c',
  'Developer Tools': '#63bd42',
  'ERP & Business': '#9b8dd6'
};

export function domainColor(domain: ProjectDomain): string {
  return DOMAIN_COLORS[domain];
}

export function domainSlug(domain: ProjectDomain): string {
  return DOMAIN_SLUGS[domain];
}

export function domainFromSlug(slug: string | null): ProjectDomain | null {
  if (!slug) {
    return null;
  }

  return PROJECT_DOMAINS.find((domain) => DOMAIN_SLUGS[domain] === slug) ?? null;
}
