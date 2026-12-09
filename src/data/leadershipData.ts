import { Leader } from '../types';

export const KEY_LEADERS: Leader[] = [
  {
    id: 'supriyo-bhattacharya',
    name: 'Shri Supriyo Bhattacharya',
    role: 'National President',
    initials: 'SB',
    imageUrl: '/images/supriyo-bhattacharya-portrait.jpg',
    imageAlt: 'Shri Supriyo Bhattacharya — National President, Netaji Subhash Chandra Bose Welfare Foundation',
    badges: ['Central President & Spokesperson, JMM', 'National President'],
    bio: 'Central President & Spokesperson of the Jharkhand Mukti Morcha (JMM) and National President of Netaji Subhash Chandra Bose Welfare Foundation. Guiding the Samity’s statewide outreach, he champions community development, social justice, and youth empowerment across Jharkhand.',
  },
  {
    id: 'rakeshwar-pandey',
    name: 'Shri Rakeshwar Pandey',
    role: 'National Executive President',
    initials: 'RP',
    imageUrl: '/images/rakeshwar-pandey-speech.jpg',
    imageAlt: 'Shri Rakeshwar Pandey — National Executive President, Netaji Subhash Chandra Bose Welfare Foundation',
    badges: ['National Executive President', 'President, INTUC Jharkhand', 'National Secretary, INTUC'],
    bio: 'Prominent Indian trade union leader serving as the President of the Jharkhand branch of the Indian National Trade Union Congress (INTUC) and National Secretary of INTUC. Appointed National Executive President of the Samity, he brings decades of organizational leadership to advance education, healthcare, employment, and public welfare.',
  },
  {
    id: 'gautam-de',
    name: 'Shri Gautam De',
    role: 'Founder & Social Worker',
    initials: 'GD',
    imageUrl: '/images/gautam-de-portrait.jpg',
    imageAlt: 'Shri Gautam De — Founder, Netaji Subhash Chandra Bose Welfare Foundation',
    badges: ['Founder (Est. 2002)', 'Social Worker, Jamshedpur'],
    bio: 'Founder of Netaji Subhash Chandra Bose Welfare Foundation and dedicated social worker in Jamshedpur. Deeply moved by the hardships faced by underprivileged families, he established the Samity in 2002 and leads winter blanket drives, blood donation camps, Tata Main Hospital patient nutrition support, and marriage aid for daughters from marginalized households.',
  },
  {
    id: 'babar-khan',
    name: 'Shri Babar Khan',
    role: 'National Vice President',
    initials: 'BK',
    imageUrl: '/images/babar-khan-portrait.jpg',
    imageAlt: 'Shri Babar Khan — National Vice President, Netaji Subhash Chandra Bose Welfare Foundation',
    badges: ['National Vice President', 'AIMIM MLA Candidate (Jamshedpur West)', 'Social Worker'],
    bio: 'National Vice President of Netaji Subhash Chandra Bose Welfare Foundation, Jamshedpur social worker, and AIMIM MLA candidate from Jamshedpur West. Associated with the Samity since its 2002 inception, his grassroots leadership and dedication to social service strengthen humanitarian relief and community unity across East Singhbhum.',
  },
];

export const GOVERNING_BODY_MEMBERS: Leader[] = [
  {
    id: 'anand-bihari-dubey',
    name: 'Anand Bihari Dubey',
    role: 'National Vice President',
    initials: 'ABD',
    imageUrl: '/images/anand-bihari-dubey-portrait.jpg',
    imageAlt: 'Shri Anand Bihari Dubey - National Vice President, Netaji Subhash Chandra Bose Welfare Foundation',
    badges: [
      'Former Soldier, Indian Army',
      'President, East Singhbhum DCC',
      'Gen. Secretary, Jharkhand Boxing Association',
      'VP, Jharkhand Olympic Association',
    ],
    bio: 'Distinguished public leader and founding inaugurator of the Samity in 2002. A former Indian Army soldier, President of East Singhbhum District Congress Committee, General Secretary of Jharkhand Boxing Association, and Vice President of Jharkhand Olympic Association, dedicated to youth empowerment, sports, and grassroots community welfare.',
    phone: ['+91 94311 72698', '+91 70040 88051'],
    email: 'anand2012.jsr@gmail.com',
    quote: 'Dreams are not what you see in sleep. Dreams are things which do not let you sleep.',
    quoteAuthor: 'Dr. A.P.J. Abdul Kalam',
  },
  {
    id: 'durga-dey',
    name: 'Durga Dey',
    role: 'National Vice President',
    initials: 'DD',
    bio: 'National Vice President championing women empowerment, marriage assistance for daughters of the poor, and child welfare.',
  },
  {
    id: 'soummodeep-dey',
    name: 'Soummodeep Dey',
    role: 'Co-Founder',
    initials: 'SD',
    bio: 'Co-Founder spearheading youth mobilization, digital awareness, and strategic community development.',
  },
  {
    id: 'pramod-lal',
    name: 'Shri Pramod Lal',
    role: 'Advisor to Chief Patron & Chairman, Jharkhand Affairs',
    initials: 'PL',
    imageUrl: '/images/pramod-lal-portrait.jpg',
    imageAlt: 'Shri Pramod Lal — Advisor to Chief Patron and Chairman, Jharkhand Affairs, Netaji Subhash Chandra Bose Welfare Foundation',
    bio: 'Senior leader serving as Advisor to the Chief Patron and Chairman of Jharkhand Affairs, guiding the Samity’s civic coordination, statewide outreach, and community welfare initiatives across Jharkhand.',
  },
];

export const LEADERSHIP_MEMBERS: Leader[] = [...KEY_LEADERS, ...GOVERNING_BODY_MEMBERS];
