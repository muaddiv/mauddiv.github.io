import type { ExperienceItem } from '../types';

export const experience: ExperienceItem[] = [
  {
    id: 'walmart-2',
    company: 'Walmart Global Tech',
    role: 'Software Engineer',
    startDate: '2023',
    endDate: '2025',
    location: 'Remote',
    bullets: [
      'Built a React/TypeScript design system of 15+ reusable components across 3 enterprise teams, eliminating 30% of duplicate code and enforcing WCAG 2.1 AA. Migrated legacy REST endpoints to GraphQL, eliminating over-fetching across 5 high-traffic data flows.',
    ],
  },
  {
    id: 'walmart-1',
    company: 'Walmart Global Tech',
    role: 'Software Engineer',
    startDate: '2022',
    endDate: '2023',
    location: 'Remote',
    bullets: [
      'Shipped 20+ feature-flagged UI variants in a monorepo for Canada and Mexico market launches. Raised automated test coverage from 65% to 85% with a Mocha/Chai suite, and authored a deployment runbook used to onboard 5+ engineers.',
    ],
  },
];
