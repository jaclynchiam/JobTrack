import { RotateCcw } from 'lucide-react';
import { ActiveView } from '../types';

interface NavbarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onResetDemo: () => void;
  actionRequiredCount: number;
}

export function Navbar({
  activeView,
  onSelectView,
  onResetDemo,
  actionRequiredCount,
}: NavbarProps) {
  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'hub', label: 'Candidate Hub' },
    { id: 'apply', label: 'Apply for Jobs' },
    { id: 'hr', label: 'Company HR Portal' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('hub')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
              <circle cx="5" cy="12" r="2" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            JobTrack
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'hub' && actionRequiredCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs font-semibold tabular-nums text-amber-700">
                    ({actionRequiredCount})
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Utility Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Strip (only visible < md) */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden border-t border-slate-100 bg-slate-50/80 px-3 py-1.5 gap-1 overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
              {item.id === 'hub' && actionRequiredCount > 0
                ? ` (${actionRequiredCount})`
                : ''}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
