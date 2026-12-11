import { AssignedClient, InternApplication } from '../types/csa';

export const CURRENT_INTERN = {
  id: 'intern-01',
  name: 'Aarav Sharma',
  role: 'Intern',
};

export const INITIAL_ASSIGNED_CLIENTS: AssignedClient[] = [
  {
    id: 'client-101',
    name: 'Client A (Riya M.)',
    targetRole: 'Product Analyst',
    doneCount: 12,
    inProgressCount: 4,
    needDetailsCount: 1,
  },
  {
    id: 'client-102',
    name: 'Client B (Kabir S.)',
    targetRole: 'Software Engineer',
    doneCount: 8,
    inProgressCount: 3,
    needDetailsCount: 2,
  },
  {
    id: 'client-103',
    name: 'Client C (Neha P.)',
    targetRole: 'Data Associate',
    doneCount: 15,
    inProgressCount: 2,
    needDetailsCount: 0,
  },
];

export const INITIAL_INTERN_APPLICATIONS: InternApplication[] = [
  {
    id: 'app-1',
    clientId: 'client-101',
    clientName: 'Client A (Riya M.)',
    date: '2026-12-10',
    company: 'Stripe',
    jobLink: 'https://stripe.com/jobs',
    platform: 'Career portal',
    status: 'ON IT',
    verified: false,
    updatedByInternId: 'intern-01',
    updatedAt: '2026-12-10 09:15',
  },
  {
    id: 'app-2',
    clientId: 'client-102',
    clientName: 'Client B (Kabir S.)',
    date: '2026-12-10',
    company: 'Linear',
    jobLink: 'https://linear.app/careers',
    platform: 'LinkedIn',
    status: 'NEED DETAILS',
    verified: false,
    updatedByInternId: 'intern-01',
    updatedAt: '2026-12-10 08:40',
  },
  {
    id: 'app-3',
    clientId: 'client-101',
    clientName: 'Client A (Riya M.)',
    date: '2026-12-09',
    company: 'Notion',
    jobLink: 'https://www.notion.so/careers',
    platform: 'Jobright',
    status: "IT'S DONE",
    verified: true,
    updatedByInternId: 'intern-01',
    updatedAt: '2026-12-09 17:20',
  },
  {
    id: 'app-4',
    clientId: 'client-103',
    clientName: 'Client C (Neha P.)',
    date: '2026-12-09',
    company: 'Databricks',
    jobLink: '',
    platform: 'Indeed',
    status: 'ON IT',
    verified: false,
    updatedByInternId: 'intern-01',
    updatedAt: '2026-12-09 15:05',
  },
];
