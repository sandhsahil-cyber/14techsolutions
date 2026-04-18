export interface Project {
  id: number;
  name: string;
  category: string;
  status: 'Live' | 'Shipped';
  tagline: string;
  outcome: string;
  gradientCSS: string;
  image: string;
  tags: string[];
  problem: string;
  solution: string;
  results: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'LettingsPilot',
    category: 'PropTech',
    status: 'Live',
    tagline: 'AI Compliance & Documentation Engine',
    outcome: 'Reduced compliance prep time by 78%',
    gradientCSS: 'linear-gradient(135deg,#2563eb,#3730a3)',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&auto=format&fit=crop&q=80',
    tags: ['React', 'Laravel', 'OpenAI', 'n8n'],
    problem:
      'UK letting agents spent 4–6 hours per tenancy manually generating compliance documents, cross-referencing legal requirements, and chasing signatures — creating bottlenecks and compliance risk.',
    solution:
      'Built an AI-powered compliance engine that auto-generates tenancy agreements, safety certificates, and legal notices from a single property intake form. n8n orchestrates the document pipeline, OpenAI fills dynamic legal clauses, and e-signature triggers fire automatically via webhook.',
    results: [
      '78% reduction in compliance prep time',
      'Zero missed legal deadlines',
      'Scales to 500+ properties without extra headcount',
    ],
  },
  {
    id: 2,
    name: 'Antigravity Motors',
    category: 'Automotive',
    status: 'Live',
    tagline: 'CRM with AI Voice Agents',
    outcome: 'Lead response time: 4 hours → 90 seconds',
    gradientCSS: 'linear-gradient(135deg,#334155,#0f172a)',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&auto=format&fit=crop&q=80',
    tags: ['React', 'Node.js', 'Twilio', 'OpenAI'],
    problem:
      'A high-volume car dealership was losing hot leads to competitors due to slow manual follow-up. Sales reps called every enquiry — averaging a 4-hour response window — with no centralised view of pipeline status.',
    solution:
      'Built a bespoke automotive CRM with an AI voice agent layer. When a lead submits an enquiry, an AI voice agent (OpenAI + Twilio) calls within 90 seconds, qualifies the lead with dynamic questions, and auto-books a showroom appointment — all logged to the live CRM dashboard.',
    results: [
      'Response time: 4 hours → 90 seconds',
      'Lead qualification fully automated',
      'Real-time pipeline dashboard for sales managers',
    ],
  },
  {
    id: 3,
    name: 'LeadFlow Pro',
    category: 'Automation',
    status: 'Shipped',
    tagline: 'n8n Workflow for Instagram/WhatsApp Lead Gen',
    outcome: '847 leads captured in 30 days — zero manual effort',
    gradientCSS: 'linear-gradient(135deg,#db2777,#be123c)',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&auto=format&fit=crop&q=80',
    tags: ['n8n', 'WhatsApp API', 'Instagram API', 'Airtable'],
    problem:
      'A coaching business was manually responding to Instagram DMs and WhatsApp messages — missing leads during off-hours and spending 3+ hours daily on repetitive qualification.',
    solution:
      'Designed an end-to-end n8n automation: Instagram DM triggers launch a qualifying conversation flow, confirmed leads transfer to WhatsApp for nurture sequences, and all data syncs to Airtable CRM with AI-generated lead scores.',
    results: [
      '847 leads captured in first 30 days',
      '3 hours/day of manual work eliminated',
      '24/7 automated qualification — no human needed',
    ],
  },
  {
    id: 4,
    name: 'Global Fin-Dash',
    category: 'Fintech',
    status: 'Live',
    tagline: 'Multi-Currency Financial Dashboard',
    outcome: 'Monthly reporting: 2 days → 20 minutes',
    gradientCSS: 'linear-gradient(135deg,#10b981,#0f766e)',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL', 'FX API'],
    problem:
      'A globally distributed SME tracked revenue across 12 currencies using a patchwork of spreadsheets and bank exports — making financial reporting a 2-day manual process every month-end.',
    solution:
      'Built a real-time financial ops dashboard that pulls live FX rates, normalises multi-currency transactions into base currency, and generates one-click P&L reports. Automated monthly stakeholder reports delivered by scheduled email export.',
    results: [
      'Monthly reporting: 2 days → 20 minutes',
      'Live visibility across 12 currencies',
      'Automated stakeholder reporting on schedule',
    ],
  },
  {
    id: 5,
    name: 'AutoScrape AI',
    category: 'Automation',
    status: 'Shipped',
    tagline: 'Python/n8n B2B Lead Extraction Engine',
    outcome: '12,000 qualified leads enriched in 48 hours',
    gradientCSS: 'linear-gradient(135deg,#7c3aed,#5b21b6)',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop&q=80',
    tags: ['Python', 'n8n', 'OpenAI', 'Apify'],
    problem:
      'A B2B sales team spent a full week sourcing 500 manual contacts from LinkedIn, Google Maps, and directories — with no enrichment, no scoring, and no consistency across reps.',
    solution:
      'Built a multi-source scraping engine: Python + Apify extract raw contacts, n8n orchestrates the pipeline, and OpenAI enriches each lead with job title inference, company classification, and email pattern generation. Outputs a scored CSV directly into the sales CRM.',
    results: [
      '12,000 leads extracted and enriched in 48 hours',
      'AI-powered scoring — only hot leads reach sales',
      'Sales team now 100% focused on closing',
    ],
  },
  {
    id: 6,
    name: 'Logistics Engine',
    category: 'SaaS',
    status: 'Live',
    tagline: 'Warehouse Management System',
    outcome: '3-person ops team replaced by one automated dashboard',
    gradientCSS: 'linear-gradient(135deg,#f97316,#b45309)',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop&q=80',
    tags: ['React', 'Laravel', 'MySQL', 'n8n'],
    problem:
      'A mid-size logistics company managed warehouse intake, stock levels, dispatch schedules, and driver assignments across WhatsApp groups and spreadsheets — causing daily errors and costly delivery delays.',
    solution:
      'Built a full warehouse management SaaS: intake scanning, real-time stock dashboard, automated dispatch scheduling, and mobile-first driver assignment. n8n handles escalation alerts, notifications, and daily ops summary reports.',
    results: [
      '3-person manual ops role fully automated',
      'Zero dispatch errors post-launch',
      'Mobile-first — drivers use it on-site daily',
    ],
  },
  {
    id: 7,
    name: 'AutoDesk CRM',
    category: 'Automotive',
    status: 'Live',
    tagline: 'Multi-Outlet Dealership Management CRM',
    outcome: 'Unified 20 showrooms into one real-time command dashboard',
    gradientCSS: 'linear-gradient(135deg,#1e40af,#6d28d9)',
    image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=1200&auto=format&fit=crop&q=80',
    tags: ['React', 'Node.js', 'MySQL', 'WhatsApp API'],
    problem:
      'A multi-brand automotive group operating 20+ showrooms across regions had no centralised view of leads, deal pipelines, finance approvals, or sales performance. Each outlet ran independently on spreadsheets — creating data silos, missed follow-ups, and zero executive visibility.',
    solution:
      'Built a bespoke multi-outlet dealership CRM featuring role-based dashboards for Sales Executives, Sales Managers, Finance, Accounts, and a Group CEO command center. Deals flow through a structured pipeline with parallel department task routing, WhatsApp booking confirmations, and real-time KPI reporting across all outlets and brands.',
    results: [
      '20 outlets unified into one live command dashboard',
      'Lead-to-booking pipeline fully tracked and automated',
      'CEO gets real-time revenue, stock, and outlet rankings instantly',
    ],
  },
];
