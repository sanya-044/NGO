import { Campaign } from '../types';

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    title: 'Winter Blanket & Warmth Relief Drive',
    category: 'Livelihood',
    status: 'Ongoing',
    scheduleLabel: 'Annual Drive',
    description:
      'Providing high-quality winter blankets, warm clothing, and essential shelter kits to homeless and underprivileged families across Jamshedpur and surrounding rural districts during extreme cold spells.',
    imageUrl: '/images/hero-elderly-relief.jpg',
    imageAlt:
      'Netaji Subhash Chandra Bose Welfare Foundation volunteers distributing warm blankets to elderly community members',
    location: 'Jamshedpur',
  },
  {
    id: 'c2',
    title: 'Blood Donation & TMH Patient Support',
    category: 'Health',
    status: 'Ongoing',
    scheduleLabel: 'TMH Unit',
    description:
      'Organizing voluntary blood donation camps and direct fruit and nutrition distribution for patients and attendants at Tata Main Hospital (TMH), Meherbai Tata Memorial Hospital (MTMH), and regional health centers.',
    imageUrl: '/images/campaign-mtmh-patient-fruit.jpg',
    imageAlt:
      'Gautam Dey and Netaji Subhash Chandra Bose Welfare Foundation distributing fruits to patients at Meherbai Tata Memorial Hospital',
    location: 'TMH & MTMH Unit, Jamshedpur',
  },
  {
    id: 'c3',
    title: "Underprivileged Daughters' Marriage Assistance",
    category: 'Livelihood',
    status: 'Upcoming',
    scheduleLabel: 'Seasonal Support',
    description:
      'Providing crucial financial aid, household provisions, and community support for the solemn marriage ceremonies of young women from economically distressed families.',
    imageUrl: '',
    imageAlt:
      'Netaji Subhash Chandra Bose Welfare Foundation mass marriage assistance ceremony providing wedding provisions in Jharkhand',
    location: 'East Singhbhum',
  },
  {
    id: 'c4',
    title: 'Disability & Vulnerable Community Aid',
    category: 'Livelihood',
    status: 'Completed',
    scheduleLabel: '2024',
    description:
      'Providing essential nutritional sustenance, mobility support, and emergency door-to-door relief to persons with disabilities and marginalized families in local neighborhoods.',
    imageUrl: '/images/disability-community-aid.jpg',
    imageAlt:
      'Netaji Subhash Chandra Bose Welfare Foundation volunteers providing doorstep relief to differently-abled community member',
    location: 'Jamshedpur',
  },
  {
    id: 'c5',
    title: 'Community Development Initiatives',
    category: 'Environment',
    status: 'Completed',
    scheduleLabel: '2023',
    description:
      'Working towards sustainable community development through environmental greening, youth mobilization, healthcare awareness, and grassroots welfare projects across Jharkhand.',
    imageUrl: '/images/campaign-community-tinplate.jpg',
    imageAlt:
      'Netaji Subhash Chandra Bose Welfare Foundation community outreach and youth program at Tinplate Simul Road Kali Puja Maidan, Jamshedpur',
    location: 'Jharkhand',
  },
];
