export type ApplicationStage =
  | 'Received'
  | 'Verified'
  | 'Interview'
  | 'Accepted'
  | 'Rejected';

export type VerificationStatus =
  | 'Pending Initial Check'
  | 'Verified by Company HR';

export type ActiveView = 'hub' | 'apply' | 'hr';

export type HubFilter = 'all' | 'action_required' | 'in_progress' | 'final_decisions';

export interface HistoryEntry {
  id: string;
  timestamp: string;
  actor: string;
  stage: ApplicationStage;
  note: string;
}

export interface JobApplication {
  id: string;
  jobId?: string;
  companyName: string;
  companyHrName: string;
  jobRole: string;
  location: string;
  employmentType: string;
  candidateName: string;
  candidateEmail: string;
  stage: ApplicationStage;
  receivedDate: string;
  verificationStatus: VerificationStatus;
  actionRequired: boolean;
  actionButtonLabel: string;
  actionCompletedNote?: string;
  nextStep: string;
  expectedUpdateDate: string;
  lastUpdated: string;
  history: HistoryEntry[];
}

export interface CandidateProfile {
  fullName: string;
  email: string;
}

export interface OpenJob {
  id: string;
  companyName: string;
  companyHrName: string;
  jobRole: string;
  department: string;
  location: string;
  employmentType: string;
  compensation: string;
  summary: string;
  highlights: string[];
}
