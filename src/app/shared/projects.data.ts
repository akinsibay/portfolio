export type ProjectDomain =
  | 'Aviation & Travel'
  | 'Logistics'
  | 'Industrial Automation'
  | 'Agriculture'
  | 'Low-Code Tools'
  | 'ERP';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectFeature {
  title: string;
  text: string;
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
  /** The long form, from here to contribution, is shown only in the detail dialog. */
  about: string;
  features: ProjectFeature[];
  /** Replaces the default "Key features" heading. */
  featuresHeading?: string;
  /** One entry per paragraph. */
  contribution: string[];
  stack: string[];
  links?: ProjectLink[];
  iconUrl: string;
  current?: boolean;
}

export const PROJECT_DOMAINS: readonly ProjectDomain[] = [
  'Aviation & Travel',
  'Logistics',
  'Low-Code Tools',
  'ERP',
  'Industrial Automation',
  'Agriculture'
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
      'A travel app and website where travelers can book and pay for airport services such as lounge, fast track, meet & greet, transfer, and car rental in one place.',
    metrics: [
      { value: '40+', label: 'microservices' },
      { value: '9', label: 'provider integrations' },
      { value: '10+', label: 'airports' }
    ],
    about:
      'Treva is a travel app and website that brings airport services together in one place. Travelers can find, book, and pay for what they need before they reach the airport. It covers major airports in Türkiye and a growing number of airports abroad.',
    features: [
      {
        title: 'Airport services in one place',
        text: 'Lounge, fast track, meet & greet, airport transfer, Havaş airport buses, car rental, car park, food & beverage, and duty free.'
      },
      {
        title: 'Provider integrations',
        text: 'Connects to 9 outside providers, so travelers can book different services in the same way.'
      },
      {
        title: 'Online payment',
        text: 'Accepts local and foreign cards, with all payments managed in one place.'
      },
      {
        title: 'Microservices architecture',
        text: '40+ services that communicate through events with RabbitMQ. The Inbox and Outbox patterns make sure no message is lost or processed twice, and Redis keeps responses fast.'
      }
    ],
    contribution: [
      'I own the backend of the payment service, one of the most critical parts of the platform.',
      'I also work across the whole system: building event-driven services and provider integrations in .NET, developing features in the Angular frontend, and managing the on-premise Kubernetes clusters. I added the rate limiting and message retries that keep the platform stable when something fails.'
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
      'Grafana',
      'Jaeger',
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
    name: 'eTA: Logistics Platform Modernization',
    domain: 'Logistics',
    company: 'Borusan Logistics',
    role: 'Senior Software Engineer',
    period: '2024 — 2026',
    summary:
      'A platform that brings together companies with goods to move and carriers with trucks, and follows the whole logistics process from start to finish.',
    metrics: [{ value: '12', label: 'microservices' }],
    about:
      'A platform that follows logistics operations from start to finish and is used by cargo owners, truck owners, and agencies. Companies with goods find a truck, and truck owners find a load. The goal of the project was to move eTA, a well-known platform in the sector, to a modern microservices architecture.',
    features: [
      {
        title: 'Online auctions',
        text: 'A cargo owner opens an auction for a load and its route. Truck owners with a suitable vehicle send their offers.'
      },
      {
        title: 'Offer matching',
        text: 'The platform compares the offers using set criteria, finds the best one, and brings the two sides together.'
      },
      { title: 'Contract management', text: 'Contracts for all customer types are kept and managed in one place.' },
      {
        title: 'Microservices architecture',
        text: '12 services split by business area, behind an API gateway. They communicate through events with RabbitMQ, and the Outbox and Saga patterns keep data consistent between them.'
      }
    ],
    contribution: [
      'I was a backend developer on the auction and contract services, building new features with the analysis and business teams. We used DDD, Clean Architecture, and CQRS with MediatR, along with EF Core and distributed caching with Redis. Unit and integration tests and CI/CD pipelines in Azure DevOps supported our releases.',
      'I also handled the move of our services from SQL Server to PostgreSQL on my own.'
    ],
    stack: ['.NET', 'PostgreSQL', 'SQL Server', 'MongoDB', 'RabbitMQ', 'Redis', 'EF Core', 'MediatR', 'Docker', 'Azure DevOps'],
    iconUrl: '/icons/project-logistics.svg'
  },
  {
    slug: 'originzero',
    name: 'OriginZero: Low-Code Workflow Automation Platform',
    domain: 'Low-Code Tools',
    company: 'Anaks R&D',
    role: 'Technical Lead',
    period: '2021 — 2024',
    summary:
      'An open-source, collaborative low-code platform similar to n8n, with a drag-and-drop workflow editor, containerized execution, and permission-based team collaboration.',
    about:
      'OriginZero is an open-source, low-code tool similar to n8n. It lets people build and run workflows without writing code. Users drag nodes onto a canvas, connect them, and run the flow. Teams share workspaces and design workflows together.',
    features: [
      {
        title: 'Live collaboration',
        text: 'Teammates on the same project can work on a workflow at the same time and see each other’s cursors and changes live.'
      },
      {
        title: 'Isolated workflows',
        text: 'Each workflow runs in its own environment, with its own database and cache, so one never affects another.'
      },
      { title: 'Parallel execution', text: 'Nodes can run at the same time, which makes workflows faster.' },
      {
        title: 'Extendable nodes',
        text: 'Comes with 12 built-in nodes, from HTTP requests to motor control, and 3 ready-made integrations.'
      },
      { title: 'Workspaces and permissions', text: 'Access can be set per project, workflow, and device.' }
    ],
    contribution: [
      'I started OriginZero from scratch, designed its architecture, and wrote most of the code, from the editor to the engine that runs the workflows. As it grew, I led a team of up to five and took part in technical hiring.',
      'OriginZero was also meant to run on hardware. At Anaks we were developing our own programmable automation device, similar to a PLC, and I worked with the embedded team on bringing OriginZero to it, so that field devices could be programmed by drawing a workflow. The device stayed at the prototype stage.'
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
    name: 'ERP & Production Management System',
    domain: 'ERP',
    company: 'Anaks R&D',
    role: 'Senior Software Engineer',
    period: '2020 — 2021',
    summary:
      'A web-based ERP for a chemical and pharmaceutical manufacturer, covering stock, orders, production planning, invoicing, and live data from the shop floor.',
    about:
      'A web-based ERP that brings the daily work of a chemical and pharmaceutical manufacturer into one place, from the first order to the final invoice. It replaced an old Windows desktop program with a modern web app that people can use from anywhere, on any device.',
    features: [
      { title: 'Stock and orders', text: 'Tracks stock levels and follows each order through to delivery.' },
      { title: 'Production planning', text: 'Plans what to produce, using the same data as stock and orders.' },
      { title: 'Delivery notes and invoices', text: 'Created and tracked in the same application.' },
      {
        title: 'Logo integration',
        text: 'Shares invoice and account data with Logo, a popular accounting and ERP software in Turkey.'
      },
      {
        title: 'Shop floor data',
        text: 'Reads sensors to show if the production tanks are running, and uses measured product weights in calculations.'
      },
      { title: 'Personnel tracking', text: 'Keeps staff records in the same system.' }
    ],
    contribution: [
      'I was the only developer on the project and built it end to end. I worked closely with the production team and their managers: they explained what they needed, I suggested solutions, and we decided together what to build.'
    ],
    stack: ['.NET', 'React', 'Node.js', 'SQL Server', 'PostgreSQL'],
    iconUrl: '/icons/project-erp.svg'
  },
  {
    slug: 'production-tracking',
    name: 'Production & Quality Monitoring Systems',
    domain: 'Industrial Automation',
    company: 'APRA Engineering',
    role: 'Software Engineer',
    period: '2018 — 2020',
    summary:
      'Web applications that collect live data from factory lines, show it on screen, and warn people when something goes out of limits.',
    metrics: [
      { value: '5', label: 'enterprise clients' },
      { value: '50', label: 'weld readings per second' }
    ],
    about:
      'Web applications that help factories follow their production and quality in real time. They collect data from the machines, compare it with the limits set by the factory, and send an email and a Telegram message when something is wrong. Each one was built around the needs of a different manufacturer.',
    featuresHeading: 'Selected projects',
    features: [
      {
        title: 'Welding quality (Tofaş, Ford Otosan, Orhan Automotive)',
        text: 'Measures the voltage and current of welding machines 50 times per second and draws a detailed graph of each weld. Teams can see if a weld was done correctly, at a level of detail they did not have before.'
      },
      {
        title: 'Paint shop monitoring (Accuride)',
        text: 'Follows the pH, conductivity, and temperature of more than 10 tanks. We delivered the whole system, from the sensors and electrical panels to the software.'
      },
      {
        title: 'Factory-wide monitoring (Rözmaş)',
        text: 'Brings data from old and new PLCs and automation devices together in one system. Where a sensor was missing, we added it.'
      }
    ],
    contribution: [
      'I developed the web applications and also worked on the automation side, connecting PLCs, Modbus devices, and sensors to the software. I worked closely with the customers and their production teams to decide what to measure and how to show it.'
    ],
    stack: [
      '.NET',
      'React',
      'Node.js',
      'Angular',
      'SQL Server',
      'PostgreSQL',
      'RabbitMQ',
      'Azure DevOps',
      'WebSocket',
      'PLC',
      'Modbus'
    ],
    iconUrl: '/icons/project-factory.svg'
  },
  {
    slug: 'wheel-inspection',
    name: 'Camera-Based Wheel Inspection System',
    domain: 'Industrial Automation',
    company: 'APRA Engineering',
    role: 'Software Engineer',
    period: '2018 — 2020',
    summary:
      'An automatic quality check for a wheel factory. It identifies each wheel with a camera, measures it with sensors, and decides if it passes.',
    about:
      'A quality control system for Accuride, a wheel manufacturer. It measures how much each wheel wobbles as it turns, known as radial and lateral runout, and checks if it is within limits. Before this system, the check was done by hand and by eye.',
    features: [
      {
        title: 'Wheel recognition',
        text: 'A camera reads the number on the wheel, even in the low light of the factory, so the system knows which wheel it is.'
      },
      {
        title: 'Automatic pass or fail',
        text: 'Sensors measure the runout, and the system compares it with the values defined for that wheel to decide if it passes.'
      },
      { title: 'Web reports', text: 'Teams can follow the results in a web application.' }
    ],
    contribution: [
      'I worked on both the automation and the software. I connected the camera and its image processing software to a Siemens PLC, and built the web application for the reports. The system was used on the real production line.'
    ],
    stack: ['.NET', 'React', 'Siemens PLC', 'Image Processing'],
    iconUrl: '/icons/project-wheel.svg'
  },
  {
    slug: 'smart-agriculture',
    name: 'Smart Irrigation & Plant Feeding System',
    domain: 'Agriculture',
    company: 'APRA Engineering',
    role: 'Software Engineer',
    period: '2018 — 2020',
    summary:
      'A web-based IoT and automation system that waters and feeds plants in soilless farming, using the grower’s own programs and live sensor data.',
    metrics: [{ value: '5+', label: 'customers' }],
    about:
      'A web application that waters and feeds plants automatically in soilless farming, also known as fertigation. It was used mostly by strawberry growers, whose plants grow in cocopeat instead of soil. Growers set the rules once, the system does the daily work, and they can follow and control everything from a computer or phone, without being in the field.',
    features: [
      {
        title: 'Flexible irrigation programs',
        text: 'Growers create as many programs as they need, with different days, times, durations, and repeats. For example, one long watering on Monday morning, two short ones in the afternoon, and none on Sunday. The system runs them through an automation device in the field, and each one can be turned on or off without deleting it.'
      },
      {
        title: 'Automatic feeding',
        text: 'Growers set the pH and EC (nutrient level) ranges they want. The system compares them with the measured values and adds the right amount of acid or fertilizer from the tanks.'
      },
      {
        title: 'Live and past data',
        text: 'Shows cocopeat moisture, temperature, light, pH, and EC in real time. Growers can also look back at old records to see what worked and what did not.'
      },
      {
        title: 'Works without internet',
        text: 'Watering and feeding continue even if the connection is lost. The internet is only needed to follow the system from outside.'
      },
      {
        title: 'Alerts',
        text: 'When a value is not normal, the system sends an email and a Telegram message to the people chosen by the user.'
      }
    ],
    contribution: [
      'I was the only developer on the project and built it end to end. I worked with our project manager and the field team. The main challenge was flexibility: watering and feeding change with the crop and the season, so growers had to be able to set everything themselves.',
      'With the system, growers spent less time and labor, used less water and fertilizer, and got better crops. They could check their plants, and see if they had been watered, without going to the field.'
    ],
    stack: ['.NET', 'Node.js', 'React', 'PostgreSQL', 'MongoDB', 'WebSocket'],
    iconUrl: '/icons/project-agri.svg'
  },
  {
    slug: 'assembly-line-tracking',
    name: 'Assembly Line Visualization & Tracking System',
    domain: 'Industrial Automation',
    company: 'Renault Group',
    role: 'Intern',
    summary:
      'A SCADA system for the Oyak Renault rear axle assembly line, with live station monitoring, diagnostics, and production analytics.',
    metrics: [{ value: '17', label: 'stations monitored' }],
    about:
      'A SCADA system for the rear axle assembly line at Oyak Renault. It shows the whole line live on one screen, from station OP100 to OP260 and the kitting area. Teams can see what is happening, find faults quickly, and check how the line is doing.',
    features: [
      {
        title: 'Live line view',
        text: 'Shows where carriers and parts are, and the PLC and sensor status of each station.'
      },
      { title: 'Fault finding', text: 'Interactive drawings of the machines show where the problem is.' },
      { title: 'Alarm history', text: 'Keeps past alarms, so repeating problems are easy to see.' },
      { title: 'Cycle time reports', text: 'Creates a report for each shift and exports it to Excel.' },
      { title: 'Spare parts', text: 'Tracks spare parts in stock to help reduce downtime.' }
    ],
    contribution: [
      'I built the whole system on my own during my internship, from the screens and reports to the communication with the PLCs over TCP/IP and RS-485.',
      'The system was used on the real production line. It worked much better than the old one: teams could find a fault and its cause faster, and tracking production became much easier.'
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
  'Industrial Automation': 'industrial',
  Agriculture: 'agriculture',
  'Low-Code Tools': 'low-code-tools',
  ERP: 'erp'
};

const DOMAIN_COLORS: Readonly<Record<ProjectDomain, string>> = {
  'Aviation & Travel': '#4fb0c6',
  Logistics: '#cf7d3b',
  'Industrial Automation': '#d4a72c',
  Agriculture: '#63bd42',
  'Low-Code Tools': '#5b86d6',
  ERP: '#9b8dd6'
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
