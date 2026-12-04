export interface ArticleParagraphSegment {
  text: string;
  bold?: boolean;
}

export interface ArticleSection {
  heading: string;
  shortLabel?: string;
  segments: ArticleParagraphSegment[];
}

export interface MediaCoverageLink {
  outlet: string;
  url: string;
}

export interface FeaturedArticle {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  publisherName: string;
  sourceUrl: string;
  imageUrl: string;
  imageAlt: string;
  bodyImageUrl?: string;
  bodyImageAlt?: string;
  galleryImageUrl?: string;
  galleryImageAlt?: string;
  quoteText?: string;
  quoteSource?: string;
  mediaCoverageLinks?: MediaCoverageLink[];
  sections: ArticleSection[];
}

export const ECONOMIC_WIRES_ARTICLE: FeaturedArticle = {
  id: 'gautam-de-social-welfare',
  title: 'Netaji Subhash Chandra Bose Welfare Foundation: Gautam De’s Focus on Social Welfare and Community Service',
  shortTitle: 'Gautam De’s Focus on Social Welfare',
  category: '30UNDER30',
  publishedDate: 'November 26, 2026',
  authorName: 'Vishal Kumar',
  authorRole: 'Editor',
  publisherName: 'The Economic Wires',
  sourceUrl:
    'https://www.theeconomicwires.com/article/netaji-subhas-chandra-bose-seva-samiti-gautam-des-focus-on-social-welfare',
  imageUrl: '/images/economic-wires-article.jpg',
  imageAlt:
    'Netaji Subhash Chandra Bose Welfare Foundation: Gautam De’s Focus on Social Welfare and Community Service',
  bodyImageUrl: '/images/hero-elderly-relief.jpg',
  bodyImageAlt:
    'Shri Gautam De and Netaji Subhash Chandra Bose Welfare Foundation members distributing relief in Jamshedpur',
  quoteText: '“Delhi Chalo” and “Give me blood, and I shall give you freedom”',
  quoteSource: 'Netaji Subhas Chandra Bose (cited in The Economic Wires feature, November 26, 2026)',
  sections: [
    {
      heading: 'A Personal Concern for Social Welfare',
      shortLabel: 'Social Welfare',
      segments: [
        {
          text: 'Seeing poverty and the difficulties faced by underprivileged families influenced Mr. Gautam De, Founder-President and a guiding figure associated with Netaji Subhash Chandra Bose Welfare Foundation, to work in the social sector. The organisation’s profile describes his motivation as a commitment to helping people facing financial hardship and limited access to basic necessities. The Samiti was established around this objective, with a focus on human dignity, compassion, equality and public service.',
        },
      ],
    },
    {
      heading: 'The Samiti’s Mission and Areas of Work',
      shortLabel: 'Mission & Work',
      segments: [
        {
          text: 'The Netaji Subhash Chandra Bose Welfare Foundation draws inspiration from the ideals associated with Netaji Subhas Chandra Bose, including courage, discipline, national commitment and service. According to its stated mission, the organisation focuses on support for underprivileged families, educational assistance, food distribution and other community welfare activities. The Samiti says it aims to support people in need and encourage wider participation in social welfare, particularly around education, nutrition and basic assistance. Its stated approach places emphasis on collective effort, with volunteers and community members contributing to initiatives that respond to local needs.',
        },
      ],
    },
    {
      heading: 'Organisational Development and Community Participation',
      shortLabel: 'Organisation',
      segments: [
        {
          text: 'The Samiti has been working to strengthen its organisational structure. A report published in September 2026 stated that it had formed a committee under the guidance of Gautam Dey, identified in that report as its patron, and appointed social worker Anand Bihari Dubey as National Vice President. The report said the committee intended to develop programmes around ',
        },
        {
          text: 'community welfare, youth participation and social development',
          bold: true,
        },
        {
          text: ', including activities in Jamshedpur and other areas. A separate report published in November 2026 identified Gautam De as the organisation’s Founder and Founder-President and reported the appointment of Rakeshwar Pandey as National Executive President, with the Central Committee’s approval. The appointments are intended to strengthen coordination. The scale and impact of planned programmes will become clearer through implementation and public reporting. The September report also described plans for larger public programmes in Jamshedpur and other parts of Jharkhand. The November appointment report said the new office-bearer would help coordinate activities and take the organisation’s objectives to a wider audience.',
        },
      ],
    },
    {
      heading: 'Carrying Netaji’s Ideals into Contemporary Society',
      shortLabel: "Netaji's Ideals",
      segments: [
        {
          text: 'The Samiti takes inspiration from Netaji Subhas Chandra Bose, remembered for his role in India’s freedom struggle and his emphasis on courage and national service. His calls, including “Delhi Chalo” and “Give me blood, and I shall give you freedom”, remain associated with his legacy. The Samiti says these ideals can be applied today through discipline, unity and service. It encourages young people to contribute to national development by addressing poverty, illiteracy, inequality and social injustice. Programmes and commemorations in Jamshedpur honouring Netaji’s legacy are also described in the information supplied by the organisation. Such events can connect Netaji’s legacy with discussions about citizenship and social responsibility.',
        },
      ],
    },
    {
      heading: 'A Continuing Commitment to Service',
      shortLabel: 'Continuing Service',
      segments: [
        {
          text: 'For Gautam De, the stated purpose of the Samiti is to build a platform through which people can participate in constructive social work. Its priorities include ',
        },
        {
          text: 'education, food support, assistance to vulnerable families and community engagement',
          bold: true,
        },
        {
          text: '. The organisation also expresses an intention to encourage women’s and youth participation in welfare activities. The Samiti’s future contribution will depend on consistent programmes, transparent communication and the ability to reach people who need support. Clear information about initiatives and outcomes can help build public confidence. The Samiti says its direction remains centred on compassion, collective responsibility and service. De’s journey reflects its belief that leadership also involves sustained efforts to improve the lives of others. For a community organisation, maintaining public trust also requires clarity about how programmes are conducted and what support reaches beneficiaries. These practical aspects will be important as the Samiti seeks to widen its participation and develop its activities. The organisation’s next phase will therefore require both active participation and clear records of the work carried out on the ground.',
        },
      ],
    },
  ],
};

export const RAKESHWAR_PANDEY_ARTICLE: FeaturedArticle = {
  id: 'rakeshwar-pandey-national-executive-president',
  title: 'Rakeshwar Pandey Appointed National Executive President of Netaji Subhash Chandra Bose Welfare Foundation',
  shortTitle: 'Rakeshwar Pandey Appointed National Executive President',
  category: 'India News',
  publishedDate: 'November 13, 2026',
  authorName: 'Arvind Desai',
  authorRole: 'Editor',
  publisherName: 'The Economic Wires',
  sourceUrl:
    'https://www.theeconomicwires.com/article/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
  imageUrl: '/images/rakeshwar-pandey-article.jpg',
  imageAlt:
    'Hearty Congratulations to Shri Rakeshwar Pandey on being appointed as National Working President of Netaji Subhash Chandra Bose Welfare Foundation',
  bodyImageUrl: '/images/rakeshwar-pandey-article.jpg',
  bodyImageAlt:
    'Shri Rakeshwar Pandey appointed National Executive President of Netaji Subhash Chandra Bose Welfare Foundation',
  mediaCoverageLinks: [
    {
      outlet: 'WeeklyHunt',
      url: 'https://weeklyhunt.in/news/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash-chandra-bose-seva-samiti',
    },
    {
      outlet: 'Lafda',
      url: 'https://lafda.in/politics/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash-chandra-bose-seva-samiti',
    },
    {
      outlet: 'Founder Times',
      url: 'https://www.foundertimes.in/article/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
    },
    {
      outlet: 'Daily News Axis',
      url: 'https://www.dailynewsaxis.com/india-news/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
    },
    {
      outlet: 'Hind Mirror',
      url: 'https://hindmirror.in/india/article-xcudqx',
    },
    {
      outlet: 'TDI News',
      url: 'https://tdinews.in/article/article-5m5r32',
    },
    {
      outlet: 'Bharat Standard',
      url: 'https://bharat-standard.com/article/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
    },
    {
      outlet: 'Latest Bharat',
      url: 'https://latestbharat.com/article/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
    },
    {
      outlet: 'The Economic Wires',
      url: 'https://www.theeconomicwires.com/article/rakeshwar-pandey-appointed-national-executive-president-of-netaji-subhash',
    },
    {
      outlet: 'Medium (Hindi)',
      url: 'https://medium.com/@gupta30kartik/%E0%A4%B0%E0%A4%BE%E0%A4%95%E0%A5%87%E0%A4%B6%E0%A5%8D%E0%A4%B5%E0%A4%B0-%E0%A4%AA%E0%A4%BE%E0%A4%82%E0%A4%A1%E0%A5%87%E0%A4%AF-%E0%A4%AC%E0%A4%A8%E0%A5%87-%E0%A4%A8%E0%A5%87%E0%A4%A4%E0%A4%BE%E0%A4%9C%E0%A5%80-%E0%A4%B8%E0%A5%81%E0%A4%AD%E0%A4%BE%E0%A4%B7-%E0%A4%9A%E0%A4%82%E0%A4%A6%E0%A5%8D%E0%A4%B0-%E0%A4%AC%E0%A5%8B%E0%A4%B8-%E0%A4%B8%E0%A5%87%E0%A4%B5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%BF%E0%A4%A4%E0%A4%BF-%E0%A4%95%E0%A5%87-%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%80%E0%A4%AF-%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80-%E0%A4%85%E0%A4%A7%E0%A5%8D%E0%A4%AF%E0%A4%95%E0%A5%8D%E0%A4%B7-4ea287bb9a18',
    },
  ],
  sections: [
    {
      heading: 'National Organisational Announcement',
      shortLabel: 'Announcement',
      segments: [
        {
          text: 'Kolkata/Jharkhand: The Netaji Subhash Chandra Bose Welfare Foundation has announced an important organisational decision aimed at strengthening its activities and expanding its presence at the national level. Under the leadership of the Samiti’s Founder and Founder-President, Mr. Gautam De, and with the decision and consent of the Central Committee, Mr. Rakeshwar Pandey has been appointed National Executive President of the organisation.',
        },
      ],
    },
    {
      heading: 'A New Responsibility to Strengthen Organisational Leadership',
      shortLabel: 'Leadership Role',
      segments: [
        {
          text: 'Mr. Rakeshwar Pandey serves as the National Secretary of the Indian National Trade Union Congress (INTUC) and the Jharkhand State President of the organisation. His appointment to this key position is intended to bring his organisational experience and leadership capabilities to the Samiti’s work at the national level. The decision was taken with the approval and consent of the Central Committee.',
        },
      ],
    },
    {
      heading: 'Founder-President Gautam De Expresses Confidence',
      shortLabel: 'Founder Confidence',
      segments: [
        {
          text: 'Founder-President Mr. Gautam De expressed confidence that Mr. Pandey’s extensive organisational experience, leadership abilities and commitment to social causes would help give the Samiti’s initiatives renewed direction. He also expressed the belief that Mr. Pandey’s association would strengthen the organisation and help it build a stronger identity at the national level.',
        },
      ],
    },
    {
      heading: 'Working in the Spirit of Netaji Subhash Chandra Bose’s Ideals',
      shortLabel: "Netaji's Ideals",
      segments: [
        {
          text: 'Inspired by the ideals and vision of Netaji Subhash Chandra Bose, the Samiti aims to support underprivileged and needy sections of society. Its stated areas of focus include education, healthcare, employment, public welfare and social development. Through initiatives in these areas, the organisation seeks to extend support and create opportunities for people who need them.',
        },
      ],
    },
    {
      heading: 'Focus on Taking the Samiti’s Work to a Wider Platform',
      shortLabel: 'Wider Platform',
      segments: [
        {
          text: 'As National Executive President, Mr. Rakeshwar Pandey is expected to play an important role in coordinating organisational activities and taking the Samiti’s objectives to a wider audience. With this appointment, the organisation aims to pursue its social welfare and community-oriented objectives in a more coordinated and structured manner.',
        },
      ],
    },
    {
      heading: 'Central Committee Extends Congratulations',
      shortLabel: 'Committee Wishes',
      segments: [
        {
          text: 'The Central Committee of the Netaji Subhash Chandra Bose Welfare Foundation has extended its warm congratulations and best wishes to Mr. Rakeshwar Pandey on his appointment. The Committee has wished him a successful tenure and expressed hope that his leadership and experience will contribute to strengthening the organisation’s activities and advancing its stated objectives.',
        },
      ],
    },
  ],
};

export const COMMITTEE_STRENGTHENING_ARTICLE: FeaturedArticle = {
  id: 'committee-anand-bihari-dubey',
  title:
    'Netaji Subhash Chandra Bose Welfare Foundation Strengthens Committee, Appoints Anand Bihari Dubey as National Vice President',
  shortTitle: 'Committee Strengthened & Anand Bihari Dubey Appointed VP',
  category: 'India News',
  publishedDate: 'September 14, 2026',
  authorName: 'Kartik Gupta',
  authorRole: 'Journalist',
  publisherName: 'The Economic Wires',
  sourceUrl:
    'https://www.theeconomicwires.com/article/netaji-subhas-chandra-bose-seva-samiti-strengthens-committee-appoints',
  imageUrl: '/images/committee-dubey-article.jpg',
  imageAlt:
    'Heartiest Congratulations to Shri Anand Bihari Dubey on becoming Vice President of Netaji Subhash Chandra Bose Welfare Foundation',
  bodyImageUrl: '/images/committee-dubey-article.jpg',
  bodyImageAlt:
    'Netaji Subhash Chandra Bose Welfare Foundation committee strengthening announcement',
  galleryImageUrl: '/images/committee-dubey-gallery.jpg',
  galleryImageAlt: 'Shri Anand Bihari Dubey greeting community members',
  sections: [
    {
      heading: 'Organisational Framework & Committee Formation',
      shortLabel: 'Committee Setup',
      segments: [
        {
          text: 'JAMSHEDPUR, JHARKHAND — The Netaji Subhash Chandra Bose Welfare Foundation has strengthened its organisational framework with the formation of its committee under the leadership of patron Shri Gautam Dey. The development marks another step for the social organisation as it prepares to expand its community-oriented activities and undertake larger programmes in the coming period.',
        },
      ],
    },
    {
      heading: 'Appointment of Shri Anand Bihari Dubey',
      shortLabel: 'VP Appointment',
      segments: [
        {
          text: 'As part of the new organisational arrangement, prominent social worker and respected community figure Shri Anand Bihari Dubey has been appointed as National Vice President of the Netaji Subhash Chandra Bose Welfare Foundation. The appointment took place in the presence of committee members and reflects the organisation’s focus on bringing experienced and socially active individuals into key responsibilities. Shri Anand Bihari Dubey is associated with social and community activities in Jamshedpur and is known for his engagement with people at the grassroots level. His new responsibility is expected to strengthen the Samiti’s efforts to connect with different sections of society and encourage wider participation in its welfare initiatives.',
        },
      ],
    },
    {
      heading: 'Collective Community Participation',
      shortLabel: 'Community Focus',
      segments: [
        {
          text: 'The organisation has emphasised that its approach will remain centred on taking everyone along and working collectively for the welfare of society. Rather than limiting its activities to a particular group, the Samiti aims to build wider community participation through programmes focused on social welfare, youth empowerment, community development and people-centric initiatives.',
        },
      ],
    },
    {
      heading: 'Patron Shri Gautam Dey’s Enduring Guidance',
      shortLabel: 'Patron Guidance',
      segments: [
        {
          text: 'A significant part of the organisation’s journey has also been shaped by the continued contribution of its patron, Shri Gautam Dey. He has been associated with the Samiti since its inception and has remained closely connected with its activities from the beginning. Members credit Dey with providing consistent support, guidance and organisational involvement over the years. His long-standing association has helped maintain continuity within the organisation while supporting its efforts to develop new initiatives. Even today, Dey continues to remain actively involved and is contributing to the Samiti’s plans for future social and community programmes. His role remains an important source of institutional experience as the organisation moves towards a broader phase of activity.',
        },
      ],
    },
    {
      heading: 'Upcoming Programmes & Broader Expansion in Jharkhand',
      shortLabel: 'Future Programmes',
      segments: [
        {
          text: 'With the committee now taking shape, the Netaji Subhash Chandra Bose Welfare Foundation is preparing to organise several major programmes in Jamshedpur and other areas. The upcoming initiatives are expected to focus on community welfare, social awareness, youth participation and support for people who need assistance. The organisation intends to use these programmes to create a stronger platform for collective social action. The appointment of Anand Bihari Dubey is also being seen as part of this broader expansion. With his community presence and social engagement, the organisation expects him to contribute to strengthening coordination among members and expanding outreach. The leadership has reiterated the importance of collective participation and working together beyond individual interests. The Samiti’s renewed organisational focus comes at a time when community-based initiatives remain important in addressing local social needs. By combining experienced leadership with wider participation, the organisation aims to build a sustained programme of activities rather than focusing only on individual events. For Jamshedpur, the development represents an effort to bring social workers, community representatives and volunteers onto a common platform. With the newly formed committee, continued guidance from Gautam Dey and the appointment of Anand Bihari Dubey as National Vice President, the Netaji Subhash Chandra Bose Welfare Foundation is looking ahead to a new phase of social engagement, larger public programmes and community-focused work in Jharkhand.',
        },
      ],
    },
  ],
};

export const ALL_ARTICLES: FeaturedArticle[] = [
  ECONOMIC_WIRES_ARTICLE,
  RAKESHWAR_PANDEY_ARTICLE,
  COMMITTEE_STRENGTHENING_ARTICLE,
];
