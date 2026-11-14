import {
  ApplicationStage,
  CandidateProfile,
  JobApplication,
  OpenJob,
} from '../types';

export const DEFAULT_CANDIDATE_PROFILE: CandidateProfile = {
  fullName: 'Aisyah Rahman',
  email: 'aisyah.rahman@example.my',
};

export interface CompanyBrandStyle {
  shortCode: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
}

export const COMPANY_BRANDS: Record<string, CompanyBrandStyle> = {
  'Grab Malaysia': {
    shortCode: 'GR',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
  },
  Maybank: {
    shortCode: 'MB',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-800',
    borderClass: 'border-amber-200',
  },
  Shopee: {
    shortCode: 'SP',
    bgClass: 'bg-orange-50',
    textClass: 'text-orange-700',
    borderClass: 'border-orange-200',
  },
  'Petronas Digital': {
    shortCode: 'PD',
    bgClass: 'bg-teal-50',
    textClass: 'text-teal-700',
    borderClass: 'border-teal-200',
  },
};

export function getCompanyBrand(companyName: string): CompanyBrandStyle {
  if (COMPANY_BRANDS[companyName]) {
    return COMPANY_BRANDS[companyName];
  }
  const initials = companyName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return {
    shortCode: initials || 'CO',
    bgClass: 'bg-slate-100',
    textClass: 'text-slate-700',
    borderClass: 'border-slate-200',
  };
}

export function addWorkingDaysISO(days: number, fromDate = new Date()): string {
  const date = new Date(fromDate);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) {
      added += 1;
    }
  }
  return date.toISOString().split('T')[0];
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return 'TBD';
  if (dateStr.toLowerCase() === 'closed' || dateStr.toLowerCase() === 'n/a') {
    return dateStr;
  }
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return parsed.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(isoStr: string): string {
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) {
    return isoStr;
  }
  return parsed.toLocaleString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function generateApplicationId(companyName: string): string {
  const prefixMap: Record<string, string> = {
    'Grab Malaysia': 'GRB',
    Maybank: 'MBB',
    Shopee: 'SHP',
    'Petronas Digital': 'PTD',
  };
  const prefix =
    prefixMap[companyName] ||
    companyName.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() ||
    'JOB';
  const num = Math.floor(1000 + Math.random() * 9000);
  return `APP-${prefix}-${num}`;
}

export interface StageTemplate {
  nextStep: string;
  expectedUpdateDate: string;
  actionRequired: boolean;
  actionButtonLabel: string;
}

export function getDefaultStageTemplate(
  stage: ApplicationStage,
  companyName: string,
  jobRole: string
): StageTemplate {
  switch (stage) {
    case 'Received':
      return {
        nextStep: `Your application for ${jobRole} has been received by ${companyName} HR and queued for initial document and eligibility verification.`,
        expectedUpdateDate: addWorkingDaysISO(2),
        actionRequired: false,
        actionButtonLabel: '',
      };
    case 'Verified':
      return {
        nextStep: `Your resume and credentials have been verified by ${companyName} HR. The hiring manager is reviewing shortlisted profiles and will confirm interview invitations shortly.`,
        expectedUpdateDate: addWorkingDaysISO(4),
        actionRequired: false,
        actionButtonLabel: '',
      };
    case 'Interview':
      return {
        nextStep: `You have been shortlisted for the ${jobRole} interview with ${companyName}. Please confirm your preferred 30-minute interview slot below so we can dispatch your calendar invitation.`,
        expectedUpdateDate: addWorkingDaysISO(3),
        actionRequired: true,
        actionButtonLabel: 'Confirm Interview Slot',
      };
    case 'Accepted':
      return {
        nextStep: `Congratulations! ${companyName} has extended an official offer for the ${jobRole} role. Please review the offer terms and confirm your acceptance below.`,
        expectedUpdateDate: addWorkingDaysISO(3),
        actionRequired: true,
        actionButtonLabel: 'Accept Offer Letter',
      };
    case 'Rejected':
      return {
        nextStep: `Thank you for your interest in the ${jobRole} position at ${companyName}. After careful review, the team has decided to move forward with other candidates whose current experience aligns more closely with this intake.`,
        expectedUpdateDate: 'Closed',
        actionRequired: false,
        actionButtonLabel: '',
      };
  }
}

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'APP-GRB-8412',
    companyName: 'Grab Malaysia',
    companyHrName: 'Grab Malaysia HR',
    jobRole: 'Junior Frontend Developer',
    location: 'Petaling Jaya · Hybrid',
    employmentType: 'Full-time',
    candidateName: DEFAULT_CANDIDATE_PROFILE.fullName,
    candidateEmail: DEFAULT_CANDIDATE_PROFILE.email,
    stage: 'Interview',
    receivedDate: '2026-11-05',
    verificationStatus: 'Verified by Company HR',
    actionRequired: true,
    actionButtonLabel: 'Confirm 30-Min Technical Interview Slot',
    actionCompletedNote:
      'Interview slot confirmed for Tue, 17 Nov 2026 at 10:30 AM MYT via Google Meet. A calendar invitation and preparation brief have been sent to your email.',
    nextStep:
      'You are shortlisted for a 30-minute technical interview with the Grab Malaysia Passenger Web team. Please confirm the proposed slot (Tue, 17 Nov, 10:30 AM MYT) so HR can finalize the meeting invite.',
    expectedUpdateDate: '2026-11-18',
    lastUpdated: '2026-11-13T09:30:00',
    history: [
      {
        id: 'hist-grb-3',
        timestamp: '2026-11-13T09:30:00',
        actor: 'Grab Malaysia HR',
        stage: 'Interview',
        note: 'Shortlisted for 30-min Technical Interview. Candidate confirmation requested for Tue, 17 Nov slot.',
      },
      {
        id: 'hist-grb-2',
        timestamp: '2026-11-08T14:15:00',
        actor: 'Grab Malaysia HR',
        stage: 'Verified',
        note: 'Resume, GitHub portfolio, and eligibility verified by Talent Acquisition. Forwarded to Frontend Engineering Lead.',
      },
      {
        id: 'hist-grb-1',
        timestamp: '2026-11-05T10:04:00',
        actor: 'Grab Malaysia ATS',
        stage: 'Received',
        note: 'Application received and logged under reference APP-GRB-8412.',
      },
    ],
  },
  {
    id: 'APP-MBB-3904',
    companyName: 'Maybank',
    companyHrName: 'Maybank HR',
    jobRole: 'Technology Graduate Trainee',
    location: 'Kuala Lumpur · Menara Maybank',
    employmentType: 'Graduate Programme',
    candidateName: DEFAULT_CANDIDATE_PROFILE.fullName,
    candidateEmail: DEFAULT_CANDIDATE_PROFILE.email,
    stage: 'Verified',
    receivedDate: '2026-11-08',
    verificationStatus: 'Verified by Company HR',
    actionRequired: false,
    actionButtonLabel: '',
    nextStep:
      'Your resume and university academic transcript have been verified by Maybank Campus Recruitment. The Group Technology hiring panel is reviewing verified profiles and will notify shortlisted candidates on or before the expected update date.',
    expectedUpdateDate: '2026-11-20',
    lastUpdated: '2026-11-12T15:15:00',
    history: [
      {
        id: 'hist-mbb-2',
        timestamp: '2026-11-12T15:15:00',
        actor: 'Maybank HR',
        stage: 'Verified',
        note: 'Academic transcript and resume verified. No additional documents required; dossier queued for Group Technology review.',
      },
      {
        id: 'hist-mbb-1',
        timestamp: '2026-11-08T11:42:00',
        actor: 'Maybank Careers Portal',
        stage: 'Received',
        note: 'Application and supporting transcript received.',
      },
    ],
  },
  {
    id: 'APP-SHP-6271',
    companyName: 'Shopee',
    companyHrName: 'Shopee HR',
    jobRole: 'UI/UX Design Intern',
    location: 'Kuala Lumpur · Mid Valley',
    employmentType: 'Internship (6 Months)',
    candidateName: DEFAULT_CANDIDATE_PROFILE.fullName,
    candidateEmail: DEFAULT_CANDIDATE_PROFILE.email,
    stage: 'Accepted',
    receivedDate: '2026-10-28',
    verificationStatus: 'Verified by Company HR',
    actionRequired: true,
    actionButtonLabel: 'Accept Digital Offer Letter',
    actionCompletedNote:
      'Digital offer letter accepted! Shopee People Operations has logged your confirmation and will send your onboarding checklist within 2 working days.',
    nextStep:
      'Congratulations! Shopee Design Team has extended an internship offer starting January 2027 (RM 1,800/month allowance). Please review the terms and accept your digital offer letter before 16 Nov 2026.',
    expectedUpdateDate: '2026-11-16',
    lastUpdated: '2026-11-13T11:05:00',
    history: [
      {
        id: 'hist-shp-4',
        timestamp: '2026-11-13T11:05:00',
        actor: 'Shopee HR',
        stage: 'Accepted',
        note: 'Official digital offer letter issued for UI/UX Design Intern (Jan 2027 intake). Awaiting candidate signature.',
      },
      {
        id: 'hist-shp-3',
        timestamp: '2026-11-06T16:20:00',
        actor: 'Shopee HR',
        stage: 'Interview',
        note: 'Completed 45-minute Figma portfolio walkthrough with Senior Product Designer.',
      },
      {
        id: 'hist-shp-2',
        timestamp: '2026-10-31T09:50:00',
        actor: 'Shopee HR',
        stage: 'Verified',
        note: 'Design portfolio and internship eligibility dates verified by Campus HR.',
      },
      {
        id: 'hist-shp-1',
        timestamp: '2026-10-28T13:10:00',
        actor: 'Shopee Careers ATS',
        stage: 'Received',
        note: 'Application and portfolio link received.',
      },
    ],
  },
  {
    id: 'APP-PTD-1158',
    companyName: 'Petronas Digital',
    companyHrName: 'Petronas Digital HR',
    jobRole: 'Junior Data Analyst',
    location: 'Kuala Lumpur · KLCC',
    employmentType: 'Full-time',
    candidateName: DEFAULT_CANDIDATE_PROFILE.fullName,
    candidateEmail: DEFAULT_CANDIDATE_PROFILE.email,
    stage: 'Rejected',
    receivedDate: '2026-10-30',
    verificationStatus: 'Verified by Company HR',
    actionRequired: false,
    actionButtonLabel: '',
    nextStep:
      'Thank you for taking the time to apply to Petronas Digital. While your SQL fundamentals and academic projects stood out, this cohort required prior hands-on experience building production Power BI dashboards. We have kept your verified profile on file for our Q1 2027 analyst intake.',
    expectedUpdateDate: 'Closed',
    lastUpdated: '2026-11-11T16:40:00',
    history: [
      {
        id: 'hist-ptd-3',
        timestamp: '2026-11-11T16:40:00',
        actor: 'Petronas Digital HR',
        stage: 'Rejected',
        note: 'Application closed with feedback: Strong SQL foundation, though cohort selected candidates with production Power BI dashboarding experience.',
      },
      {
        id: 'hist-ptd-2',
        timestamp: '2026-11-03T10:15:00',
        actor: 'Petronas Digital HR',
        stage: 'Verified',
        note: 'Application credentials verified and reviewed by Data Analytics Lead.',
      },
      {
        id: 'hist-ptd-1',
        timestamp: '2026-10-30T17:25:00',
        actor: 'Petronas Digital ATS',
        stage: 'Received',
        note: 'Application submitted and confirmed.',
      },
    ],
  },
];

export const OPEN_JOBS: OpenJob[] = [
  {
    id: 'JOB-GRB-201',
    companyName: 'Grab Malaysia',
    companyHrName: 'Grab Malaysia HR',
    jobRole: 'Backend Software Engineer (Go)',
    department: 'Mobility Platform',
    location: 'Petaling Jaya · Hybrid',
    employmentType: 'Full-time',
    compensation: 'RM 5,800 – RM 7,200 / mo',
    summary:
      'Build resilient low-latency microservices powering ride-hailing dispatch and driver telemetry across Southeast Asia.',
    highlights: ['Go / gRPC microservices', 'AWS & Kubernetes', 'Expected HR review in 2 working days'],
  },
  {
    id: 'JOB-MBB-202',
    companyName: 'Maybank',
    companyHrName: 'Maybank HR',
    jobRole: 'Cloud Security Analyst',
    department: 'Group Cyber Defence',
    location: 'Kuala Lumpur · Menara Maybank',
    employmentType: 'Full-time',
    compensation: 'RM 5,200 – RM 6,500 / mo',
    summary:
      'Monitor cloud infrastructure posture, automate compliance guardrails, and partner with product squads on secure deployments.',
    highlights: ['SOC & cloud posture', 'Azure / AWS security', 'Expected HR review in 2 working days'],
  },
  {
    id: 'JOB-SHP-203',
    companyName: 'Shopee',
    companyHrName: 'Shopee HR',
    jobRole: 'Product Operations Associate',
    department: 'Marketplace Experience',
    location: 'Kuala Lumpur · Mid Valley',
    employmentType: 'Full-time',
    compensation: 'RM 4,600 – RM 5,600 / mo',
    summary:
      'Coordinate feature rollouts across seller and buyer workflows, triage user feedback signals, and measure adoption metrics.',
    highlights: ['Cross-functional launches', 'SQL & funnel metrics', 'Expected HR review in 2 working days'],
  },
  {
    id: 'JOB-PTD-204',
    companyName: 'Petronas Digital',
    companyHrName: 'Petronas Digital HR',
    jobRole: 'AI & Data Engineering Trainee',
    department: 'Enterprise Data Hub',
    location: 'Kuala Lumpur · KLCC',
    employmentType: 'Trainee (12 Months)',
    compensation: 'RM 3,800 – RM 4,400 / mo',
    summary:
      'Develop clean Python ETL pipelines, feature stores, and automated data quality checks supporting industrial analytics teams.',
    highlights: ['Python & Spark pipelines', 'Mentorship track', 'Expected HR review in 2 working days'],
  },
];
