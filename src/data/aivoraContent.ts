export const CONTACT_PHONE_DISPLAY = '+1 368-268-9912';
export const CONTACT_PHONE_HREF = 'tel:+13682689912';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Free Demo', href: '#free-demo' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export type SolutionOption =
  | 'AI Customer Support'
  | 'AI Sales Automation'
  | 'AI Voice Agents'
  | 'Business Process Automation'
  | 'Not sure yet';

export interface SolutionItem {
  number: string;
  title: Exclude<SolutionOption, 'Not sure yet'>;
  category: string;
  summary: string;
  detail: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    number: '01',
    title: 'AI Customer Support',
    category: 'Service Operations',
    summary: 'Resolve routine inquiries accurately while keeping complex cases with your team.',
    detail:
      'Grounded support agents connected to your knowledge base and ticketing workflows so customers receive clear, timely answers with clean handoffs to human specialists.',
  },
  {
    number: '02',
    title: 'AI Sales Automation',
    category: 'Revenue Workflows',
    summary: 'Follow up with inbound leads promptly and keep your pipeline organized.',
    detail:
      'Automated lead qualification, inquiry routing, and CRM updates so your sales team spends less time on manual data entry and more time in meaningful conversations.',
  },
  {
    number: '03',
    title: 'AI Voice Agents',
    category: 'Inbound & Scheduling',
    summary: 'Handle inbound calls, appointment scheduling, and common questions reliably.',
    detail:
      'Structured voice systems designed to answer calls promptly, capture accurate caller details, and route urgent requests directly to the right person.',
  },
  {
    number: '04',
    title: 'Business Process Automation',
    category: 'Core Operations',
    summary: 'Remove repetitive administrative handoffs across the tools you already use.',
    detail:
      'Connect documents, spreadsheets, internal requests, and operational systems through dependable automated workflows with clear auditability and human checkpoints.',
  },
];

export const SOLUTION_SELECT_OPTIONS: SolutionOption[] = [
  'AI Customer Support',
  'AI Sales Automation',
  'AI Voice Agents',
  'Business Process Automation',
  'Not sure yet',
];

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Operational Mapping',
    description:
      'We review how your team currently works, identify where repetitive effort slows things down, and define clear operational goals before building anything.',
    deliverables: [
      'Workflow and tool audit',
      'Bottleneck identification',
      'Clear automation scope',
    ],
  },
  {
    number: '02',
    title: 'Design',
    subtitle: 'Systems Architecture',
    description:
      'We architect each agent around your existing tools, brand tone, and approval rules, ensuring reliability, clarity, and human oversight from the start.',
    deliverables: [
      'Integration & data pathways',
      'Guardrails and tone calibration',
      'Human escalation design',
    ],
  },
  {
    number: '03',
    title: 'Deploy',
    subtitle: 'Production Launch',
    description:
      'We test carefully, launch into your live workflow, and refine performance with your team so the automation stays dependable as your business evolves.',
    deliverables: [
      'Controlled live rollout',
      'Team handoff & documentation',
      'Ongoing reliability tuning',
    ],
  },
];

export interface BenefitPoint {
  title: string;
  description: string;
}

export const WHY_AIVORA_POINTS: BenefitPoint[] = [
  {
    title: 'Faster response times',
    description:
      'Respond to customer questions, inbound inquiries, and internal requests promptly without forcing teams to work around the clock.',
  },
  {
    title: 'Consistent customer experience',
    description:
      'Deliver clear, accurate, on-brand communication across chat, voice, and follow-up channels every time.',
  },
  {
    title: 'Less repetitive manual work',
    description:
      'Eliminate copy-paste routines, status updates, and repetitive triage so staff can focus on higher-value judgment and relationships.',
  },
  {
    title: 'Systems designed around your existing tools',
    description:
      'We integrate with the CRM, helpdesk, calendar, and operational platforms you already rely on instead of forcing disruptive overhauls.',
  },
  {
    title: 'Human oversight where it matters',
    description:
      'Every system is built with clear boundaries, transparent logs, and straightforward escalation paths back to your people.',
  },
];
