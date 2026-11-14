import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Save,
} from 'lucide-react';
import {
  formatDisplayDate,
  getDefaultStageTemplate,
} from '../data/demoData';
import { ApplicationStage, JobApplication } from '../types';
import { CompanyMark } from './CompanyMark';
import { StageBadge } from './StageBadge';

interface CompanyHrPortalProps {
  applications: JobApplication[];
  onSaveApplicationUpdate: (
    id: string,
    updates: {
      stage: ApplicationStage;
      nextStep: string;
      expectedUpdateDate: string;
      actionRequired: boolean;
      actionButtonLabel: string;
    }
  ) => void;
  onViewInHub: (id: string) => void;
}

const STAGE_OPTIONS: { value: ApplicationStage; label: string }[] = [
  { value: 'Received', label: 'Received' },
  { value: 'Verified', label: 'Verified / Under Review' },
  { value: 'Interview', label: 'Interview' },
  { value: 'Accepted', label: 'Accepted' },
  { value: 'Rejected', label: 'Rejected' },
];

export function CompanyHrPortal({
  applications,
  onSaveApplicationUpdate,
  onViewInHub,
}: CompanyHrPortalProps) {
  const [selectedHrFilter, setSelectedHrFilter] = useState<string>('ALL');

  const hrTeams = useMemo(() => {
    const unique = Array.from(
      new Set(applications.map((app) => app.companyHrName))
    );
    return unique.sort();
  }, [applications]);

  const visibleApplications = useMemo(() => {
    if (selectedHrFilter === 'ALL') return applications;
    return applications.filter(
      (app) => app.companyHrName === selectedHrFilter
    );
  }, [applications, selectedHrFilter]);

  return (
    <div className="space-y-6">
      {/* Header + Company HR Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-slate-700" aria-hidden="true" />
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Company HR Portal
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Simulated partner HR workspace. Push stage transitions, next-step instructions, and action prompts directly to the candidate&apos;s JobTrack hub.
          </p>
        </div>

        <div className="w-full sm:w-64 shrink-0">
          <label
            htmlFor="hr-company-filter"
            className="block text-xs font-medium text-slate-600"
          >
            Filter by Company HR
          </label>
          <select
            id="hr-company-filter"
            value={selectedHrFilter}
            onChange={(e) => setSelectedHrFilter(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="ALL">All Companies ({applications.length})</option>
            {hrTeams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Applicant HR Cards */}
      {visibleApplications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            No applicants found for this HR team
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Switch the filter to All Companies or apply to a role first.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visibleApplications.map((app) => (
            <HrApplicantCard
              key={app.id}
              application={app}
              onSave={(updates) => onSaveApplicationUpdate(app.id, updates)}
              onViewInHub={() => onViewInHub(app.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface HrApplicantCardProps {
  application: JobApplication;
  onSave: (updates: {
    stage: ApplicationStage;
    nextStep: string;
    expectedUpdateDate: string;
    actionRequired: boolean;
    actionButtonLabel: string;
  }) => void;
  onViewInHub: () => void;
}

function HrApplicantCard({
  application,
  onSave,
  onViewInHub,
}: HrApplicantCardProps) {
  const [stage, setStage] = useState<ApplicationStage>(application.stage);
  const [nextStep, setNextStep] = useState<string>(application.nextStep);
  const [expectedUpdateDate, setExpectedUpdateDate] = useState<string>(
    application.expectedUpdateDate
  );
  const [actionRequired, setActionRequired] = useState<boolean>(
    application.actionRequired
  );
  const [actionButtonLabel, setActionButtonLabel] = useState<string>(
    application.actionButtonLabel
  );
  const [justSaved, setJustSaved] = useState(false);

  // Sync local editor state when external actions occur (e.g. Reset Demo Data or candidate completing action)
  useEffect(() => {
    setStage(application.stage);
    setNextStep(application.nextStep);
    setExpectedUpdateDate(application.expectedUpdateDate);
    setActionRequired(application.actionRequired);
    setActionButtonLabel(application.actionButtonLabel);
  }, [
    application.stage,
    application.nextStep,
    application.expectedUpdateDate,
    application.actionRequired,
    application.actionButtonLabel,
  ]);

  const handleStageChange = (newStage: ApplicationStage) => {
    setStage(newStage);
    setJustSaved(false);
    const template = getDefaultStageTemplate(
      newStage,
      application.companyName,
      application.jobRole
    );
    setNextStep(template.nextStep);
    setExpectedUpdateDate(template.expectedUpdateDate);
    setActionRequired(template.actionRequired);
    setActionButtonLabel(template.actionButtonLabel);
  };

  const handleActionToggle = (checked: boolean) => {
    setActionRequired(checked);
    setJustSaved(false);
    if (checked && !actionButtonLabel.trim()) {
      setActionButtonLabel(
        stage === 'Accepted'
          ? 'Accept Digital Offer Letter'
          : stage === 'Interview'
            ? 'Confirm Interview Slot'
            : 'Complete Required Action'
      );
    }
  };

  const handleSave = () => {
    onSave({
      stage,
      nextStep: nextStep.trim() || application.nextStep,
      expectedUpdateDate: expectedUpdateDate.trim() || 'TBD',
      actionRequired,
      actionButtonLabel: actionRequired
        ? actionButtonLabel.trim() || 'Complete Action'
        : '',
    });
    setJustSaved(true);
  };

  const hasUnsavedChanges =
    stage !== application.stage ||
    nextStep !== application.nextStep ||
    expectedUpdateDate !== application.expectedUpdateDate ||
    actionRequired !== application.actionRequired ||
    actionButtonLabel !== application.actionButtonLabel;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="space-y-4">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-3 min-w-0">
            <CompanyMark companyName={application.companyName} size="md" />
            <div className="min-w-0">
              <h2 className="truncate font-display text-base font-bold text-slate-900">
                {application.candidateName}
              </h2>
              <p className="truncate text-xs text-slate-500">
                {application.candidateEmail}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
                <span className="font-medium text-slate-800">
                  {application.jobRole}
                </span>
                <span aria-hidden="true">·</span>
                <span>{application.companyHrName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-500 tabular-nums">
                  {application.id}
                </span>
              </div>
            </div>
          </div>

          <StageBadge stage={application.stage} />
        </div>

        {/* Stage & Expected Date Row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`stage-${application.id}`}
              className="block text-xs font-medium text-slate-700"
            >
              Pipeline Stage
            </label>
            <select
              id={`stage-${application.id}`}
              value={stage}
              onChange={(e) =>
                handleStageChange(e.target.value as ApplicationStage)
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {STAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`expected-${application.id}`}
              className="block text-xs font-medium text-slate-700"
            >
              Expected Update Date
            </label>
            <input
              id={`expected-${application.id}`}
              type="text"
              value={expectedUpdateDate}
              onChange={(e) => {
                setExpectedUpdateDate(e.target.value);
                setJustSaved(false);
              }}
              placeholder="YYYY-MM-DD or Closed"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
              Displays as: {formatDisplayDate(expectedUpdateDate)}
            </p>
          </div>
        </div>

        {/* Editable Next Step Message */}
        <div>
          <label
            htmlFor={`nextstep-${application.id}`}
            className="block text-xs font-medium text-slate-700"
          >
            Next Step Message (Visible to Candidate)
          </label>
          <textarea
            id={`nextstep-${application.id}`}
            rows={3}
            value={nextStep}
            onChange={(e) => {
              setNextStep(e.target.value);
              setJustSaved(false);
            }}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Candidate Action Toggle + Label */}
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-semibold text-slate-900">
                Candidate needs to take action?
              </span>
              <span className="block text-xs text-slate-500">
                Displays an amber prompt and action button on the Candidate Hub
              </span>
            </div>
            <input
              type="checkbox"
              checked={actionRequired}
              onChange={(e) => handleActionToggle(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
          </label>

          {actionRequired && (
            <div>
              <label
                htmlFor={`action-label-${application.id}`}
                className="block text-xs font-medium text-slate-700"
              >
                Action Button Label
              </label>
              <input
                id={`action-label-${application.id}`}
                type="text"
                value={actionButtonLabel}
                onChange={(e) => {
                  setActionButtonLabel(e.target.value);
                  setJustSaved(false);
                }}
                placeholder="e.g., Confirm Interview Slot"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          {justSaved && !hasUnsavedChanges ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Updated on Candidate Hub</span>
            </span>
          ) : hasUnsavedChanges ? (
            <span className="text-xs font-medium text-amber-700">
              Unsaved changes
            </span>
          ) : (
            <button
              type="button"
              onClick={onViewInHub}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <span>Preview in Candidate Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {justSaved && !hasUnsavedChanges && (
            <button
              type="button"
              onClick={onViewInHub}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>View in Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save &amp; Update Status</span>
          </button>
        </div>
      </div>
    </article>
  );
}
