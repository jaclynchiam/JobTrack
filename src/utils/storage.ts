import {
  DEFAULT_CANDIDATE_PROFILE,
  INITIAL_APPLICATIONS,
} from '../data/demoData';
import { CandidateProfile, JobApplication } from '../types';

const APPLICATIONS_STORAGE_KEY = 'jobtrack_applications_v1';
const PROFILE_STORAGE_KEY = 'jobtrack_profile_v1';

export function loadApplications(): JobApplication[] {
  try {
    const raw = window.localStorage.getItem(APPLICATIONS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        APPLICATIONS_STORAGE_KEY,
        JSON.stringify(INITIAL_APPLICATIONS)
      );
      return INITIAL_APPLICATIONS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as JobApplication[];
    }
  } catch {
    // Fall back to defaults if localStorage is unavailable or corrupted
  }
  return INITIAL_APPLICATIONS;
}

export function saveApplications(applications: JobApplication[]): void {
  try {
    window.localStorage.setItem(
      APPLICATIONS_STORAGE_KEY,
      JSON.stringify(applications)
    );
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function loadCandidateProfile(): CandidateProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(DEFAULT_CANDIDATE_PROFILE)
      );
      return DEFAULT_CANDIDATE_PROFILE;
    }
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.fullName === 'string' &&
      typeof parsed.email === 'string'
    ) {
      return parsed as CandidateProfile;
    }
  } catch {
    // Fall back to defaults
  }
  return DEFAULT_CANDIDATE_PROFILE;
}

export function saveCandidateProfile(profile: CandidateProfile): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAllDemoData(): {
  applications: JobApplication[];
  profile: CandidateProfile;
} {
  const applications = structuredClone(INITIAL_APPLICATIONS);
  const profile = { ...DEFAULT_CANDIDATE_PROFILE };
  saveApplications(applications);
  saveCandidateProfile(profile);
  return { applications, profile };
}
