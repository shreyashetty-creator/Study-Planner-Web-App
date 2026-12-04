import { AlertCircle, CheckCircle2, ClipboardList, Clock } from 'lucide-react';

interface SummaryCardsProps {
  totalCount: number;
  pendingCount: number;
  completedCount: number;
  overdueCount: number;
}

export function SummaryCards({
  totalCount,
  pendingCount,
  completedCount,
  overdueCount,
}: SummaryCardsProps) {
  const completionRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section aria-label="Task summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-[#E2DCF0] bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#5E5275]">Total Tasks</p>
          <ClipboardList className="h-4 w-4 text-[#4C1D95]" aria-hidden="true" />
        </div>
        <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#2E1065] tabular-nums">
          {totalCount}
        </p>
        <p className="mt-1.5 text-xs text-[#5E5275] tabular-nums">
          {totalCount === 0
            ? 'No coursework scheduled'
            : `${completionRate}% of semester list complete`}
        </p>
      </div>

      <div className="rounded-xl border border-[#E2DCF0] bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#5E5275]">Pending Tasks</p>
          <Clock className="h-4 w-4 text-[#4C1D95]" aria-hidden="true" />
        </div>
        <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#2E1065] tabular-nums">
          {pendingCount}
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs tabular-nums">
          {overdueCount > 0 ? (
            <span className="inline-flex items-center gap-1 font-medium text-[#DC2626]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {overdueCount} overdue
            </span>
          ) : (
            <span className="text-[#5E5275]">
              {pendingCount === 0 ? 'All tasks completed' : 'Everything on schedule'}
            </span>
          )}
        </p>
      </div>

      <div className="rounded-xl border border-[#E2DCF0] bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#5E5275]">Completed Tasks</p>
          <CheckCircle2 className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
        </div>
        <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#2E1065] tabular-nums">
          {completedCount}
        </p>
        <p className="mt-1.5 text-xs text-[#5E5275] tabular-nums">
          {completedCount === 0
            ? 'Check off tasks as you finish'
            : `${completedCount} ${completedCount === 1 ? 'task' : 'tasks'} finished`}
        </p>
      </div>
    </section>
  );
}
