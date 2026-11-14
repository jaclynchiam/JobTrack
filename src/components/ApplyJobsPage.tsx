import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Send,
  User,
} from 'lucide-react';
import { OPEN_JOBS, formatDisplayDate } from '../data/demoData';
import { CandidateProfile, JobApplication, OpenJob } from '../types';
import { CompanyMark } from './CompanyMark';

interface ApplyJobsPageProps {
  profile: CandidateProfile;
  applications: JobApplication[];
  onUpdateProfile: (profile: CandidateProfile) => void;
  onApplyJob: (job: OpenJob) => JobApplication;
  onTrackApplication: (id: string) => void;
}

export function ApplyJobsPage({
  profile,
  applications,
  onUpdateProfile,
  onApplyJob,
  onTrackApplication,
}: ApplyJobsPageProps) {
  const [recentApplication, setRecentApplication] =
    useState<JobApplication | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const handleProfileChange = (
    field: keyof CandidateProfile,
    value: string
  ) => {
    setProfileError(null);
    onUpdateProfile({
      ...profile,
      [field]: value,
    });
  };

  const handleOneClickApply = (job: OpenJob) => {
    if (!profile.fullName.trim() || !profile.email.trim()) {
      setProfileError(
        'Please provide both your Full Name and Email above before applying.'
      );
      return;
    }
    if (!profile.email.includes('@')) {
      setProfileError('Please enter a valid email address.');
      return;
    }
    setProfileError(null);
    const created = onApplyJob(job);
    setRecentApplication(created);
  };

  const handleProfileFormSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Apply for Open Roles
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Submit a 1-Click Application with your saved profile. Your receipt and HR status updates appear automatically in your Candidate Status Hub.
        </p>
      </div>

      {/* Submission Confirmation Banner */}
      {recentApplication && (
        <div
          role="status"
          className="flex flex-col gap-4 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-sm font-bold text-emerald-950">
                Application Received — {recentApplication.jobRole} at{' '}
                {recentApplication.companyName}
              </h2>
              <p className="mt-1 text-sm text-emerald-900">
                Logged with reference{' '}
                <span className="font-mono font-semibold">
                  {recentApplication.id}
                </span>{' '}
                at stage <span className="font-semibold">Received</span>.
                Expected HR update by{' '}
                <span className="font-semibold tabular-nums">
                  {formatDisplayDate(recentApplication.expectedUpdateDate)}
                </span>{' '}
                (within 2 working days).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onTrackApplication(recentApplication.id)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>Track on Status Hub</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Editable Candidate Profile Bar */}
      <form
        onSubmit={handleProfileFormSubmit}
        className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-2.5 lg:pb-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
              <User className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Candidate Profile
              </h2>
              <p className="text-xs text-slate-500">
                Used for 1-Click Apply across all partner companies
              </p>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-2xl">
            <div>
              <label
                htmlFor="candidate-full-name"
                className="block text-xs font-medium text-slate-700"
              >
                Full Name
              </label>
              <input
                id="candidate-full-name"
                type="text"
                value={profile.fullName}
                onChange={(e) => handleProfileChange('fullName', e.target.value)}
                placeholder="Enter your full name"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="candidate-email"
                className="block text-xs font-medium text-slate-700"
              >
                Email Address
              </label>
              <input
                id="candidate-email"
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
                placeholder="name@example.com"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>

        {profileError && (
          <p role="alert" className="mt-3 text-xs font-medium text-rose-600">
            {profileError}
          </p>
        )}
      </form>

      {/* Open Job Cards Grid */}
      <section aria-label="Open positions" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {OPEN_JOBS.map((job) => {
          const existingApp = applications.find((a) => a.jobId === job.id);

          return (
            <article
              key={job.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <CompanyMark companyName={job.companyName} size="md" />
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {job.jobRole}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-700">
                        {job.companyName}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                    {job.id}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{job.location}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{job.employmentType}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-800 tabular-nums">
                    {job.compensation}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {job.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1 w-1 rounded-full bg-slate-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                  {job.department}
                </span>

                {existingApp ? (
                  <button
                    type="button"
                    onClick={() => onTrackApplication(existingApp.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Applied · Track Status</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOneClickApply(job)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>1-Click Apply</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
