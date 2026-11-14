import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Inbox,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { formatDateTime, formatDisplayDate } from '../data/demoData';
import { ActiveView, HubFilter, JobApplication } from '../types';
import { CompanyMark } from './CompanyMark';
import { ActionBadge, StageBadge } from './StageBadge';

interface CandidateHubProps {
  applications: JobApplication[];
  selectedId: string | null;
  onSelectApplication: (id: string) => void;
  onCompleteAction: (id: string) => void;
  onNavigate: (view: ActiveView) => void;
}

const STEP_LABELS = ['Received', 'Verified', 'Interview', 'Final Decision'] as const;

function getStepIndex(stage: JobApplication['stage']): number {
  switch (stage) {
    case 'Received':
      return 0;
    case 'Verified':
      return 1;
    case 'Interview':
      return 2;
    case 'Accepted':
    case 'Rejected':
      return 3;
  }
}

export function CandidateHub({
  applications,
  selectedId,
  onSelectApplication,
  onCompleteAction,
  onNavigate,
}: CandidateHubProps) {
  const [filter, setFilter] = useState<HubFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const summary = useMemo(() => {
    const total = applications.length;
    const actionRequired = applications.filter((a) => a.actionRequired).length;
    const inProgress = applications.filter(
      (a) =>
        a.stage === 'Received' ||
        a.stage === 'Verified' ||
        a.stage === 'Interview'
    ).length;
    const offers = applications.filter((a) => a.stage === 'Accepted');
    const offersPendingSignature = offers.filter((a) => a.actionRequired).length;
    const offersAccepted = offers.length - offersPendingSignature;

    return {
      total,
      actionRequired,
      inProgress,
      offersTotal: offers.length,
      offersAccepted,
      offersPendingSignature,
    };
  }, [applications]);

  const counts = useMemo(() => {
    return {
      all: applications.length,
      action_required: applications.filter((a) => a.actionRequired).length,
      in_progress: applications.filter(
        (a) =>
          a.stage === 'Received' ||
          a.stage === 'Verified' ||
          a.stage === 'Interview'
      ).length,
      final_decisions: applications.filter(
        (a) => a.stage === 'Accepted' || a.stage === 'Rejected'
      ).length,
    };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      if (filter === 'action_required' && !app.actionRequired) return false;
      if (
        filter === 'in_progress' &&
        app.stage !== 'Received' &&
        app.stage !== 'Verified' &&
        app.stage !== 'Interview'
      ) {
        return false;
      }
      if (
        filter === 'final_decisions' &&
        app.stage !== 'Accepted' &&
        app.stage !== 'Rejected'
      ) {
        return false;
      }
      if (!query) return true;
      return (
        app.companyName.toLowerCase().includes(query) ||
        app.jobRole.toLowerCase().includes(query) ||
        app.id.toLowerCase().includes(query)
      );
    });
  }, [applications, filter, searchQuery]);

  const activeApplication = useMemo(() => {
    if (filteredApplications.length === 0) return null;
    const matched = filteredApplications.find((a) => a.id === selectedId);
    return matched || filteredApplications[0];
  }, [filteredApplications, selectedId]);

  const handleSelectRow = (id: string) => {
    onSelectApplication(id);
    setMobileDetailOpen(true);
  };

  const filterOptions: { id: HubFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'action_required', label: 'Action Required', count: counts.action_required },
    { id: 'in_progress', label: 'In Progress', count: counts.in_progress },
    { id: 'final_decisions', label: 'Final Decisions', count: counts.final_decisions },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Candidate Status Hub
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Verified real-time updates pushed directly by partner HR teams — no manual chasing required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('apply')}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span>Browse Open Roles</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Top Summary KPI Cards */}
      <section aria-label="Application summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Total Applications</span>
            <Inbox className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
            {summary.total}
          </p>
          <p className="mt-1 text-xs text-slate-500">Tracked across partner companies</p>
        </div>

        <div
          className={`rounded-xl border p-4 sm:p-5 ${
            summary.actionRequired > 0
              ? 'border-amber-200 bg-amber-50/50'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-medium ${
                summary.actionRequired > 0 ? 'text-amber-800' : 'text-slate-500'
              }`}
            >
              Action Required
            </span>
            <AlertCircle
              className={`h-4 w-4 ${
                summary.actionRequired > 0 ? 'text-amber-600' : 'text-slate-400'
              }`}
              aria-hidden="true"
            />
          </div>
          <p
            className={`mt-2 font-display text-2xl font-bold tabular-nums sm:text-3xl ${
              summary.actionRequired > 0 ? 'text-amber-900' : 'text-slate-900'
            }`}
          >
            {summary.actionRequired}
          </p>
          <p
            className={`mt-1 text-xs ${
              summary.actionRequired > 0 ? 'text-amber-700' : 'text-slate-500'
            }`}
          >
            {summary.actionRequired > 0
              ? 'Waiting for your response'
              : 'Nothing pending from you'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">In Progress</span>
            <Clock className="h-4 w-4 text-blue-500" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
            {summary.inProgress}
          </p>
          <p className="mt-1 text-xs text-slate-500">Received, verified, or interviewing</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">
              Offers Accepted / Extended
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
            {summary.offersTotal}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {summary.offersTotal === 0
              ? 'No offers yet'
              : `${summary.offersAccepted} accepted · ${summary.offersPendingSignature} awaiting signature`}
          </p>
        </div>
      </section>

      {/* Filter Bar & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter applications"
          className="inline-flex items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-100/80 p-1"
        >
          {filterOptions.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    isActive ? 'text-slate-700' : 'text-slate-400'
                  }`}
                >
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company, role, or ID..."
            aria-label="Search applications"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {/* Empty Filter Result State */}
      {filteredApplications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            No applications match this filter
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {applications.length === 0
              ? 'You have not submitted any applications yet.'
              : 'Try switching back to All applications or clearing your search query.'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {applications.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Show All Applications
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('apply')}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Apply for Open Jobs
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Split-View Layout */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Application List */}
          <div
            className={`space-y-2.5 lg:col-span-5 ${
              mobileDetailOpen ? 'hidden lg:block' : 'block'
            }`}
          >
            {filteredApplications.map((app) => {
              const isSelected = activeApplication?.id === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => handleSelectRow(app.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/30 ring-1 ring-blue-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <CompanyMark companyName={app.companyName} size="md" />
                      <div className="min-w-0">
                        <h2 className="truncate font-display text-sm font-semibold text-slate-900">
                          {app.jobRole}
                        </h2>
                        <p className="mt-0.5 truncate text-xs font-medium text-slate-600">
                          {app.companyName}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <StageBadge stage={app.stage} />
                    <ActionBadge actionRequired={app.actionRequired} />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-slate-600">
                      {app.id}
                    </span>
                    <span className="tabular-nums">
                      Updated {formatDisplayDate(app.lastUpdated)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          {activeApplication && (
            <div
              className={`lg:col-span-7 ${
                mobileDetailOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-xl border border-slate-200 bg-white">
                {/* Mobile Back Control */}
                <div className="border-b border-slate-100 px-4 py-3 lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMobileDetailOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to all applications</span>
                  </button>
                </div>

                {/* Detail Header */}
                <div className="border-b border-slate-100 p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <CompanyMark
                        companyName={activeApplication.companyName}
                        size="lg"
                      />
                      <div>
                        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
                          {activeApplication.jobRole}
                        </h2>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
                          <span className="font-medium text-slate-800">
                            {activeApplication.companyName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{activeApplication.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeApplication.employmentType}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className="font-mono font-medium text-slate-700">
                            {activeApplication.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Applicant: {activeApplication.candidateName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start">
                      <StageBadge stage={activeApplication.stage} />
                    </div>
                  </div>
                </div>

                <div className="space-y-6 p-5 sm:p-6">
                  {/* Receipt & Verification Box */}
                  <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          Application Received
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                          Yes ({formatDisplayDate(activeApplication.receivedDate)})
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      {activeApplication.verificationStatus ===
                      'Verified by Company HR' ? (
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <FileCheck2
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          Verification Status
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-slate-900">
                          {activeApplication.verificationStatus}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visual 4-Step Progress Stepper */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-display text-xs font-semibold tracking-wide text-slate-500">
                        Application Progress
                      </h3>
                      <span className="text-xs text-slate-500 tabular-nums">
                        Last updated {formatDateTime(activeApplication.lastUpdated)}
                      </span>
                    </div>

                    <ol className="grid grid-cols-4 gap-2">
                      {STEP_LABELS.map((stepLabel, idx) => {
                        const currentIdx = getStepIndex(activeApplication.stage);
                        const isRejected = activeApplication.stage === 'Rejected';
                        const isAccepted = activeApplication.stage === 'Accepted';
                        const isFinalStep = idx === 3;

                        const isCompleted =
                          idx < currentIdx || (isFinalStep && isAccepted);
                        const isCurrent = idx === currentIdx;

                        let label = stepLabel as string;
                        if (isFinalStep) {
                          if (isAccepted) label = 'Accepted';
                          else if (isRejected) label = 'Not Selected';
                        }

                        let circleClasses =
                          'border-slate-200 bg-white text-slate-400';
                        let barClasses = 'bg-slate-200';
                        let textClasses = 'text-slate-500';

                        if (isFinalStep && isRejected) {
                          circleClasses =
                            'border-rose-600 bg-rose-600 text-white';
                          barClasses = 'bg-rose-500';
                          textClasses = 'text-rose-700 font-semibold';
                        } else if (isCompleted) {
                          circleClasses =
                            'border-emerald-600 bg-emerald-600 text-white';
                          barClasses = 'bg-emerald-500';
                          textClasses = 'text-slate-900 font-medium';
                        } else if (isCurrent) {
                          circleClasses =
                            activeApplication.stage === 'Interview'
                              ? 'border-amber-500 bg-amber-500 text-white'
                              : 'border-blue-600 bg-blue-600 text-white';
                          barClasses =
                            activeApplication.stage === 'Interview'
                              ? 'bg-amber-500'
                              : 'bg-blue-600';
                          textClasses = 'text-slate-900 font-semibold';
                        }

                        return (
                          <li key={stepLabel} className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums ${circleClasses}`}
                              >
                                {isFinalStep && isRejected ? (
                                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : isCompleted ? (
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  idx + 1
                                )}
                              </span>
                              <div
                                className={`h-1 flex-1 rounded-full ${barClasses}`}
                                aria-hidden="true"
                              />
                            </div>
                            <span
                              className={`mt-2 text-xs leading-tight ${textClasses}`}
                            >
                              {label}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Prominent Action & Next Step Banner */}
                  <ActionNextStepBanner
                    application={activeApplication}
                    onCompleteAction={() => onCompleteAction(activeApplication.id)}
                  />

                  {/* Update History Timeline */}
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      Update History Timeline
                    </h3>
                    <ol className="mt-3 space-y-4 border-t border-slate-100 pt-4">
                      {activeApplication.history.map((entry, idx) => (
                        <li
                          key={entry.id}
                          className="relative flex gap-3.5 pb-1"
                        >
                          <div className="flex flex-col items-center">
                            <span
                              className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border ${
                                idx === 0
                                  ? 'border-blue-600 bg-blue-600'
                                  : 'border-slate-300 bg-white'
                              }`}
                              aria-hidden="true"
                            />
                            {idx < activeApplication.history.length - 1 && (
                              <span
                                className="mt-1 w-px flex-1 bg-slate-200"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 pb-2">
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                              <span className="text-xs font-semibold text-slate-900">
                                {entry.actor}
                              </span>
                              <span className="font-mono text-xs tabular-nums text-slate-500">
                                {formatDateTime(entry.timestamp)}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                              {entry.note}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ActionNextStepBannerProps {
  application: JobApplication;
  onCompleteAction: () => void;
}

function ActionNextStepBanner({
  application,
  onCompleteAction,
}: ActionNextStepBannerProps) {
  let bannerTitle = 'No Action Needed Right Now';
  let containerClass = 'border-blue-200 bg-blue-50/70';
  let titleClass = 'text-blue-900';
  let bodyClass = 'text-blue-900/90';
  let metaClass = 'text-blue-800';
  let BannerIcon = Clock;
  let iconClass = 'text-blue-600';

  if (application.actionRequired) {
    bannerTitle = 'Action Required From You';
    containerClass = 'border-amber-300 bg-amber-50/80';
    titleClass = 'text-amber-950';
    bodyClass = 'text-amber-900';
    metaClass = 'text-amber-800';
    BannerIcon = AlertCircle;
    iconClass = 'text-amber-600';
  } else if (application.stage === 'Accepted') {
    bannerTitle = 'Offer Confirmed';
    containerClass = 'border-emerald-200 bg-emerald-50/80';
    titleClass = 'text-emerald-950';
    bodyClass = 'text-emerald-900';
    metaClass = 'text-emerald-800';
    BannerIcon = CheckCircle2;
    iconClass = 'text-emerald-600';
  } else if (application.stage === 'Rejected') {
    bannerTitle = 'Application Closed';
    containerClass = 'border-rose-200 bg-rose-50/80';
    titleClass = 'text-rose-950';
    bodyClass = 'text-rose-900';
    metaClass = 'text-rose-800';
    BannerIcon = XCircle;
    iconClass = 'text-rose-600';
  }

  return (
    <div className={`rounded-xl border p-4 sm:p-5 ${containerClass}`}>
      <div className="flex items-start gap-3">
        <BannerIcon
          className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`font-display text-sm font-bold ${titleClass}`}>
              {bannerTitle}
            </h3>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium tabular-nums ${metaClass}`}
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Expected Update: {formatDisplayDate(application.expectedUpdateDate)}
              </span>
            </span>
          </div>

          <p className={`mt-2 text-sm leading-relaxed ${bodyClass}`}>
            {application.nextStep}
          </p>

          {application.actionRequired && (
            <div className="mt-4">
              <button
                type="button"
                onClick={onCompleteAction}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {application.actionButtonLabel || 'Complete Required Action'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
