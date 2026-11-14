import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ApplyJobsPage } from './components/ApplyJobsPage';
import { CandidateHub } from './components/CandidateHub';
import { CompanyHrPortal } from './components/CompanyHrPortal';
import { Navbar } from './components/Navbar';
import {
  addWorkingDaysISO,
  generateApplicationId,
  getDefaultStageTemplate,
} from './data/demoData';
import {
  ActiveView,
  ApplicationStage,
  CandidateProfile,
  JobApplication,
  OpenJob,
  VerificationStatus,
} from './types';
import {
  loadApplications,
  loadCandidateProfile,
  resetAllDemoData,
  saveApplications,
  saveCandidateProfile,
} from './utils/storage';

export default function App() {
  const [applications, setApplications] = useState<JobApplication[]>(() =>
    loadApplications()
  );
  const [profile, setProfile] = useState<CandidateProfile>(() =>
    loadCandidateProfile()
  );
  const [activeView, setActiveView] = useState<ActiveView>('hub');
  const [selectedApplicationId, setSelectedApplicationId] = useState<
    string | null
  >(() => {
    const initial = loadApplications();
    return initial[0]?.id ?? null;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const actionRequiredCount = useMemo(
    () => applications.filter((a) => a.actionRequired).length,
    [applications]
  );

  const handleUpdateProfile = (updated: CandidateProfile) => {
    setProfile(updated);
    saveCandidateProfile(updated);
  };

  const handleCompleteCandidateAction = (id: string) => {
    const nowIso = new Date().toISOString();

    setApplications((prev) => {
      const next = prev.map((app) => {
        if (app.id !== id) return app;

        const completedButtonText =
          app.actionButtonLabel || 'Required action';

        let updatedNextStep = app.actionCompletedNote;
        if (!updatedNextStep) {
          if (app.stage === 'Interview') {
            updatedNextStep = `Confirmed: "${completedButtonText}". ${app.companyHrName} has been notified and will send your finalized interview calendar details shortly.`;
          } else if (app.stage === 'Accepted') {
            updatedNextStep = `Confirmed: "${completedButtonText}". Your acceptance has been recorded by ${app.companyHrName}, and onboarding instructions will follow shortly.`;
          } else {
            updatedNextStep = `Action completed: "${completedButtonText}". No further action is needed from you while ${app.companyHrName} reviews your submission.`;
          }
        }

        const newEntry = {
          id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: nowIso,
          actor: `${app.candidateName} (Candidate)`,
          stage: app.stage,
          note: `Completed required action: ${completedButtonText}.`,
        };

        return {
          ...app,
          actionRequired: false,
          nextStep: updatedNextStep,
          lastUpdated: nowIso,
          history: [newEntry, ...app.history],
        };
      });

      saveApplications(next);
      return next;
    });

    setToastMessage('Action completed and synced with company HR.');
  };

  const handleApplyJob = (job: OpenJob): JobApplication => {
    const now = new Date();
    const nowIso = now.toISOString();
    const todayDate = nowIso.split('T')[0];
    const newId = generateApplicationId(job.companyName);
    const template = getDefaultStageTemplate(
      'Received',
      job.companyName,
      job.jobRole
    );

    const newApplication: JobApplication = {
      id: newId,
      jobId: job.id,
      companyName: job.companyName,
      companyHrName: job.companyHrName,
      jobRole: job.jobRole,
      location: job.location,
      employmentType: job.employmentType,
      candidateName: profile.fullName.trim(),
      candidateEmail: profile.email.trim(),
      stage: 'Received',
      receivedDate: todayDate,
      verificationStatus: 'Pending Initial Check',
      actionRequired: false,
      actionButtonLabel: '',
      nextStep: template.nextStep,
      expectedUpdateDate: addWorkingDaysISO(2, now),
      lastUpdated: nowIso,
      history: [
        {
          id: `hist-${Date.now()}`,
          timestamp: nowIso,
          actor: `${job.companyName} ATS`,
          stage: 'Received',
          note: `Application submitted via JobTrack 1-Click Apply (${newId}). Queued for initial HR verification.`,
        },
      ],
    };

    setApplications((prev) => {
      const next = [newApplication, ...prev];
      saveApplications(next);
      return next;
    });
    setSelectedApplicationId(newId);
    setToastMessage(`Application ${newId} submitted to ${job.companyName}.`);
    return newApplication;
  };

  const handleSaveHrUpdate = (
    id: string,
    updates: {
      stage: ApplicationStage;
      nextStep: string;
      expectedUpdateDate: string;
      actionRequired: boolean;
      actionButtonLabel: string;
    }
  ) => {
    const nowIso = new Date().toISOString();

    setApplications((prev) => {
      const next = prev.map((app) => {
        if (app.id !== id) return app;

        const verificationStatus: VerificationStatus =
          updates.stage === 'Received'
            ? 'Pending Initial Check'
            : 'Verified by Company HR';

        const stageLabel =
          updates.stage === 'Rejected' ? 'Not Selected' : updates.stage;

        const historyNote = updates.actionRequired
          ? `Stage set to ${stageLabel}. Requested candidate action: "${updates.actionButtonLabel}". ${updates.nextStep}`
          : `Stage set to ${stageLabel}. ${updates.nextStep}`;

        const newEntry = {
          id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: nowIso,
          actor: app.companyHrName,
          stage: updates.stage,
          note: historyNote,
        };

        return {
          ...app,
          stage: updates.stage,
          verificationStatus,
          nextStep: updates.nextStep,
          expectedUpdateDate: updates.expectedUpdateDate,
          actionRequired: updates.actionRequired,
          actionButtonLabel: updates.actionButtonLabel,
          actionCompletedNote: undefined,
          lastUpdated: nowIso,
          history: [newEntry, ...app.history],
        };
      });

      saveApplications(next);
      return next;
    });

    setToastMessage('HR update saved and pushed to Candidate Hub.');
  };

  const handleResetDemo = () => {
    const reset = resetAllDemoData();
    setApplications(reset.applications);
    setProfile(reset.profile);
    setSelectedApplicationId(reset.applications[0]?.id ?? null);
    setToastMessage('Demo data restored to initial 4 partner applications.');
  };

  const handleTrackApplication = (id: string) => {
    setSelectedApplicationId(id);
    setActiveView('hub');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onSelectView={setActiveView}
        onResetDemo={handleResetDemo}
        actionRequiredCount={actionRequiredCount}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeView === 'hub' && (
          <CandidateHub
            applications={applications}
            selectedId={selectedApplicationId}
            onSelectApplication={setSelectedApplicationId}
            onCompleteAction={handleCompleteCandidateAction}
            onNavigate={setActiveView}
          />
        )}

        {activeView === 'apply' && (
          <ApplyJobsPage
            profile={profile}
            applications={applications}
            onUpdateProfile={handleUpdateProfile}
            onApplyJob={handleApplyJob}
            onTrackApplication={handleTrackApplication}
          />
        )}

        {activeView === 'hr' && (
          <CompanyHrPortal
            applications={applications}
            onSaveApplicationUpdate={handleSaveHrUpdate}
            onViewInHub={handleTrackApplication}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            JobTrack — Unified Candidate Status Hub
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveView('hub')}
              className="hover:text-slate-900"
            >
              Candidate Hub
            </button>
            <button
              type="button"
              onClick={() => setActiveView('apply')}
              className="hover:text-slate-900"
            >
              Apply for Jobs
            </button>
            <button
              type="button"
              onClick={() => setActiveView('hr')}
              className="hover:text-slate-900"
            >
              Company HR Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Non-intrusive Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
