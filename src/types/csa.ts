export type ApplicationPlatform =
  | 'LinkedIn'
  | 'Indeed'
  | 'Jobright'
  | 'Career portal';

export type InternEditableStatus = 'ON IT' | 'NEED DETAILS';
export type ApplicationStatus = InternEditableStatus | "IT'S DONE";

export interface AssignedClient {
  id: string;
  name: string;
  targetRole: string;
  doneCount: number;
  inProgressCount: number;
  needDetailsCount: number;
}

export interface InternApplication {
  id: string;
  clientId: string;
  clientName: string;
  date: string; // YYYY-MM-DD
  company: string;
  jobLink: string;
  platform: ApplicationPlatform;
  status: ApplicationStatus;
  verified: boolean;
  updatedByInternId: string;
  updatedAt: string;
}
