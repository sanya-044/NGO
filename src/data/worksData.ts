export interface WorkArchiveItem {
  id: string;
  title: string;
  hindiHeadline: string;
  publication: string;
  dateLabel: string;
  location: string;
  category: 'Healthcare & Relief' | 'Heritage & Civic Tribute' | 'Youth & Cultural Outreach' | 'Cultural & Linguistic Advocacy';
  imageUrl: string;
  imageAlt: string;
  summary: string;
  details: string[];
  keyPeople: string[];
}

export const OUR_WORKS_ARCHIVE: WorkArchiveItem[] = [
  {
    id: 'mgm-hospital-350-patients',
    title: 'Paying Tribute to Netaji Through Hospital Fruit Distribution',
    hindiHeadline: 'ऐसे भी दी गयी नेताजी को श्रद्धांजलि',
    publication: 'Prabhat Khabar (Society)',
    dateLabel: 'Netaji Jayanti Archive',
    location: 'MGM Hospital & Tinplate Kali Puja Maidan, Jamshedpur',
    category: 'Healthcare & Relief',
    imageUrl: '/images/works/work-mgm-fruit-distribution.jpg',
    imageAlt: 'Prabhat Khabar newspaper clipping showing fruit distribution to 350 patients at MGM Hospital by Netaji Subhash Chandra Bose Samiti',
    summary:
      'Netaji Subhash Chandra Bose Samiti paid a compassionate tribute to Netaji by distributing fruits to 350 patients undergoing treatment at Mahatma Gandhi Memorial (MGM) Hospital in Jamshedpur, alongside a community celebration for children at Tinplate Kali Puja Maidan.',
    details: [
      'Distributed fresh fruits to 350 patients at Mahatma Gandhi Memorial (MGM) Hospital.',
      'Organized cake-cutting and chocolate distribution for children at Tinplate Kali Puja Maidan.',
      'Led on the ground by Chief Patron Gautam Dey, JMM leaders Pramod Lal and Raj Lakra, and dedicated Samiti volunteers.',
    ],
    keyPeople: [
      'Gautam Dey (Chief Patron)',
      'Pramod Lal',
      'Raj Lakra',
      'D.N. Bhagat',
      'Bachchu Mukherjee',
      'Abhijit Banerjee',
      'Arun Kumar Sharma',
      'Devbrat Ghosh',
      'Vishwajit Dey',
    ],
  },
  {
    id: 'meherbai-cancer-patients-fruit',
    title: 'Fruit Distribution Among Cancer Patients at Meherbai Memorial Hospital',
    hindiHeadline: 'कैंसर मरीजों के बीच फल बांटे',
    publication: 'Jamshedpur Press Archive',
    dateLabel: 'Netaji Jayanti Archive',
    location: 'Meherbai Memorial Hospital & Tinplate Kali Puja Maidan, Jamshedpur',
    category: 'Healthcare & Relief',
    imageUrl: '/images/works/work-cancer-patients-fruit.jpg',
    imageAlt: 'Newspaper clipping covering fruit distribution to cancer patients at Meherbai Memorial Hospital on Netaji Jayanti',
    summary:
      'On the birth anniversary of Netaji Subhash Chandra Bose, the Samiti visited Meherbai Memorial Hospital to distribute fruits and offer moral support to cancer patients, followed by an 11:00 AM children’s outreach at Tinplate Kali Puja Maidan.',
    details: [
      'Distributed fruits to cancer patients receiving care at Meherbai Memorial Hospital.',
      'Held an 11:00 AM cake-cutting and chocolate distribution program for children in front of the Tinplate Kali Puja Maidan Town Office.',
      'Joined by freedom fighter Uday Shankar Sharma, Gautam Dey, and Pramod Lal.',
    ],
    keyPeople: [
      'Gautam Dey',
      'Uday Shankar Sharma (Freedom Fighter)',
      'Pramod Lal',
      'Rakeshwar Pandey',
    ],
  },
  {
    id: 'netaji-jayanti-leadership-tribute',
    title: 'Netaji Jayanti Tribute & Garlanding Ceremony',
    hindiHeadline: 'नेताजी जयंती पर राकेश्वर पांडेय व प्रमोद लाल ने दी श्रद्धांजलि',
    publication: 'Jamshedpur Press Archive',
    dateLabel: 'Netaji Jayanti Archive',
    location: 'Jamshedpur, Jharkhand',
    category: 'Heritage & Civic Tribute',
    imageUrl: '/images/works/work-netaji-jayanti-tribute.jpg',
    imageAlt: 'Newspaper clipping showing Shri Rakeshwar Pandey and Shri Pramod Lal paying floral tribute to Netaji Subhash Chandra Bose',
    summary:
      'INTUC leader Shri Rakeshwar Pandey and JMM leader Shri Pramod Lal joined the Netaji Subhash Seva Samiti tribute ceremony in Jamshedpur, garlanding Netaji’s portrait and urging citizens to support the education of underprivileged children.',
    details: [
      'Garlanded the portrait of Netaji Subhash Chandra Bose in a public tribute organized under the Samiti banner.',
      'Appealed to community members to step forward in supporting the education of talented children from underprivileged families.',
      'Featured joint participation from labor, civic, and social leaders across Jamshedpur.',
    ],
    keyPeople: ['Rakeshwar Pandey', 'Pramod Lal'],
  },
  {
    id: 'vivekananda-jayanti-2015',
    title: '152nd Swami Vivekananda Jayanti: Following Swami’s Path',
    hindiHeadline: 'स्वामी के मार्ग पर चलें : गौतम डे',
    publication: 'Udit Vani (उदित वाणी)',
    dateLabel: 'January 13, 2015',
    location: 'Tinplate Kali Puja Maidan, Jamshedpur',
    category: 'Youth & Cultural Outreach',
    imageUrl: '/images/works/work-vivekananda-jayanti-2015.jpg',
    imageAlt: 'Udit Vani newspaper clipping dated 13 January 2015 covering Swami Vivekananda Jayanti celebration led by Gautam Dey',
    summary:
      'On the 152nd birth anniversary of Swami Vivekananda, Netaji Subhash Chandra Bose Seva Samiti President Gautam Dey garlanded Swamiji’s portrait at Tinplate Kali Puja Maidan, distributed cake and chocolates to children, and inspired youth to walk on Swami Vivekananda’s path.',
    details: [
      'Celebrated the 152nd Swami Vivekananda Jayanti with children at Tinplate Kali Puja Maidan.',
      'Samiti President Gautam Dey garlanded Swami Vivekananda’s portrait and addressed young attendees on values and service.',
      'Distributed cake and chocolates among children with active participation from Samiti members.',
    ],
    keyPeople: [
      'Gautam Dey (President)',
      'D.N. Bhagat',
      'Ajay',
      'Shishir Dey',
      'Jeetu Kumar',
      'Kumar Aditya',
      'Golu',
      'Sonodeep Dey',
      'Arun Kumar Sharma',
      'Abhijit Banerjee',
      'Majumdar Prasad',
    ],
  },
  {
    id: 'bangabhasha-samman-advocacy',
    title: 'Advocating Dignity & Textbooks for Bengali Language in Jharkhand',
    hindiHeadline: 'बंगभाषा के सम्मान के लिए सड़कों पर उतरेगा समाज : गौतम डे',
    publication: 'Jamshedpur Press Archive',
    dateLabel: 'Press Archive',
    location: 'Jamshedpur, Jharkhand',
    category: 'Cultural & Linguistic Advocacy',
    imageUrl: '/images/works/work-bangabhasha-samman.jpg',
    imageAlt: 'Newspaper clipping featuring Gautam Dey advocating for Bengali language textbooks and teachers in Jharkhand schools',
    summary:
      'Banga Samaj leader Gautam Dey highlighted the neglect of Bengali-medium education in Jharkhand—pointing to teacher shortages and missing Bengali textbooks—and called for honoring the language of Netaji Subhash Chandra Bose and Rabindranath Tagore.',
    details: [
      'Raised concern over the lack of Bengali textbooks and shortage of Bengali teachers in Jharkhand schools.',
      'Noted that students were forced to understand lessons in Hindi before reading and writing in Bengali.',
      'Invoked Netaji Subhash Chandra Bose, Ramakrishna, Sri Aurobindo, Kazi Nazrul Islam, and Rabindranath Tagore to emphasize preserving linguistic heritage.',
    ],
    keyPeople: ['Gautam Dey'],
  },
  {
    id: 'bengali-second-official-language-demand',
    title: 'Calling for Legal Implementation of Bengali as Second Official Language',
    hindiHeadline: 'बांग्ला को सम्मान नहीं मिलने से झामुमो खफा',
    publication: 'Jamshedpur Press Archive',
    dateLabel: 'Press Archive',
    location: 'Jamshedpur, Jharkhand',
    category: 'Cultural & Linguistic Advocacy',
    imageUrl: '/images/works/work-bengali-language-jmm.jpg',
    imageAlt: 'Newspaper clipping reporting Gautam Dey demanding legal status and textbooks for Bengali language in Jharkhand',
    summary:
      'Addressing the large Bengali-speaking population across Jharkhand, Gautam Dey objected to the delay in granting legal implementation to Bengali despite its declaration as the state’s second official language.',
    details: [
      'Demanded full legal framework and institutional recognition for Bengali as Jharkhand’s second official language.',
      'Urged the state education department to ensure timely availability of Bengali-medium school textbooks.',
    ],
    keyPeople: ['Gautam Dey'],
  },
];
