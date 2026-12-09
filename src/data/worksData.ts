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

export const OUR_WORKS_ARCHIVE: WorkArchiveItem[] = [];
