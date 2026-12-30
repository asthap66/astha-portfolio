export type Experience = {
  organization: string
  organizationUrl?: string
  role: string
  dates: string
  description?: string
}

export const experience: Experience[] = [
  {
    organization: 'John Deere',
    role: 'Data Science & Analytics Intern',
    dates: 'May – August 2026',
    description: 'Built an audit log dashboard and reusable visualization pipeline, using Python, Databricks, and Power BI to support portfolio analysis and reporting.',
  },
  {
    organization: 'Embedded Systems @ Purdue',
    organizationUrl: 'https://esap.dev',
    role: 'Vice President',
    dates: 'August 2025 – Present',
  },
  {
    organization: 'Purdue University',
    role: 'Undergraduate Teaching Assistant',
    dates: 'August 2024 – Present',
    description: 'TA for ILS 103 (fall) and ENGR 103 (spring). Support instruction in software development and data workflows, helping students debug Python programs and assisting with project documentation and grading.',
  },
  {
    organization: 'Purdue University',
    role: 'B.S. in Computer Engineering',
    dates: 'August 2023 – May 2027 (expected)',
    description: 'Studying computer engineering in West Lafayette, Indiana.',
  },
]
