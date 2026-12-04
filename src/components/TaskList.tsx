import {
  AlertTriangle,
  BookOpen,
  Check,
  Pencil,
  Plus,
  SearchX,
  Trash2,
} from 'lucide-react';
import { Priority, StudyTask, TaskFilter } from '../types/task';
import {
  formatDisplayDate,
  getDueContextLabel,
  getLocalDateString,
  isTaskOverdue,
} from '../utils/dateUtils';

interface TaskListProps {
  tasks: StudyTask[];
  totalTaskCount: number;
  activeFilter: TaskFilter;
  searchQuery: string;
  onToggleStatus: (id: string) => void;
  onEditTask: (task: StudyTask) => void;
  onDeleteRequest: (task: StudyTask) => void;
  onAddFirstTask: () => void;
  onClearFilters: () => void;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  High: 'font-semibold text-[#DC2626]',
  Medium: 'font-medium text-[#B45309]',
  Low: 'font-medium text-[#4C1D95]',
};

export function TaskList({
  tasks,
  totalTaskCount,
  activeFilter,
  searchQuery,
  onToggleStatus,
  onEditTask,
  onDeleteRequest,
  onAddFirstTask,
  onClearFilters,
}: TaskListProps) {
  const todayStr = getLocalDateString();

  if (totalTaskCount === 0) {
    return (
      <div className="rounded-xl border border-[#E2DCF0] bg-white px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFEBF8] text-[#4C1D95]">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-[#2E1065]">
          No study tasks yet
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5E5275]">
          Add your upcoming assignments, lab reports, readings, or exam reviews to organize your week.
        </p>
        <button
          type="button"
          onClick={onAddFirstTask}
          className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#4C1D95] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B0764]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Your First Task
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    const filterDescription =
      searchQuery.trim().length > 0
        ? `No tasks match "${searchQuery.trim()}" under the current view.`
        : activeFilter === 'pending'
          ? 'You have no pending tasks right now.'
          : activeFilter === 'completed'
            ? 'You have not completed any tasks yet.'
            : 'No tasks match the current filter.';

    return (
      <div className="rounded-xl border border-[#E2DCF0] bg-white px-6 py-12 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEBF8] text-[#4C1D95]">
          <SearchX className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="mt-3.5 text-base font-semibold text-[#2E1065]">
          No matching tasks
        </h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-[#5E5275]">
          {filterDescription}
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-5 inline-flex items-center whitespace-nowrap rounded-xl border border-[#E2DCF0] bg-white px-4 py-2 text-sm font-medium text-[#2E1065] transition-colors hover:bg-[#EFEBF8]"
        >
          Show All Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E2DCF0] bg-white">
      <ul className="divide-y divide-[#ECE8F5]" aria-label="Study task list">
        {tasks.map((task) => {
          const isCompleted = task.status === 'completed';
          const overdue = isTaskOverdue(task, todayStr);
          const dueContext = getDueContextLabel(task, todayStr);

          return (
            <li
              key={task.id}
              className={`flex flex-col gap-3 px-4 py-4 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
                overdue ? 'bg-[#FEF2F2]/55 hover:bg-[#FEF2F2]/80' : 'hover:bg-[#FAF9FD]'
              }`}
            >
              <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                <button
                  type="button"
                  onClick={() => onToggleStatus(task.id)}
                  aria-label={
                    isCompleted
                      ? `Mark "${task.title}" as pending`
                      : `Mark "${task.title}" as completed`
                  }
                  aria-pressed={isCompleted}
                  className="-m-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[#EFEBF8]"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                      isCompleted
                        ? 'border-[#4C1D95] bg-[#4C1D95] text-white'
                        : overdue
                          ? 'border-[#DC2626] bg-white hover:bg-[#FEF2F2]'
                          : 'border-[#B9AED2] bg-white hover:border-[#4C1D95]'
                    }`}
                  >
                    {isCompleted && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
                  </span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <p
                      className={`text-sm font-semibold leading-snug sm:text-[15px] ${
                        isCompleted
                          ? 'text-[#5E5275] line-through'
                          : 'text-[#1F1235]'
                      }`}
                    >
                      {task.title}
                    </p>
                    {overdue && dueContext && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Overdue ({dueContext.replace(' overdue', '')})
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E5275]">
                    <span className="font-medium text-[#4C1D95]">{task.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Due {formatDisplayDate(task.dueDate)}
                    </span>
                    {!overdue && dueContext && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#2E1065]">{dueContext}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className={PRIORITY_STYLES[task.priority]}>
                      {task.priority} priority
                    </span>
                    {isCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#16A34A]">Completed</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-1.5 pl-11 sm:shrink-0 sm:pl-0">
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  aria-label={`Edit "${task.title}"`}
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-medium text-[#5E5275] transition-colors hover:bg-[#EFEBF8] hover:text-[#2E1065]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteRequest(task)}
                  aria-label={`Delete "${task.title}"`}
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-medium text-[#5E5275] transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
