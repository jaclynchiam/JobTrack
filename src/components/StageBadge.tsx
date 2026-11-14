import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  Inbox,
  XCircle,
} from 'lucide-react';
import { ApplicationStage } from '../types';

interface StageBadgeProps {
  stage: ApplicationStage;
}

const STAGE_STYLES: Record<
  ApplicationStage,
  { label: string; classes: string; Icon: typeof Inbox }
> = {
  Received: {
    label: 'Received',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    Icon: Inbox,
  },
  Verified: {
    label: 'Verified',
    classes: 'bg-blue-50 text-blue-700 border-blue-200',
    Icon: FileCheck2,
  },
  Interview: {
    label: 'Interview',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: CalendarClock,
  },
  Accepted: {
    label: 'Accepted',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Icon: CheckCircle2,
  },
  Rejected: {
    label: 'Not Selected',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    Icon: XCircle,
  },
};

export function StageBadge({ stage }: StageBadgeProps) {
  const { label, classes, Icon } = STAGE_STYLES[stage];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

interface ActionBadgeProps {
  actionRequired: boolean;
}

export function ActionBadge({ actionRequired }: ActionBadgeProps) {
  if (actionRequired) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Action Required</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
      <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
      <span>No Action Needed</span>
    </span>
  );
}
