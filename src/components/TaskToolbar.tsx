import { ArrowUpDown, Search, X } from 'lucide-react';
import { SortOption, TaskFilter } from '../types/task';

interface TaskToolbarProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
}

export function TaskToolbar({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  counts,
}: TaskToolbarProps) {
  const filterTabs: { id: TaskFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Tasks', count: counts.all },
    { id: 'pending', label: 'Pending Tasks', count: counts.pending },
    { id: 'completed', label: 'Completed Tasks', count: counts.completed },
  ];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="tablist"
        aria-label="Filter study tasks"
        className="inline-flex w-full items-center gap-1 rounded-xl border border-[#E2DCF0] bg-[#EFEBF8] p-1 sm:w-auto"
      >
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(tab.id)}
              className={`flex-1 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:flex-initial sm:text-sm ${
                isActive
                  ? 'bg-white text-[#2E1065] shadow-xs'
                  : 'text-[#5E5275] hover:text-[#2E1065]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`ml-1.5 font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#4C1D95]' : 'text-[#5E5275]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5E5275]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title or subject..."
            aria-label="Search tasks by title or subject"
            className="h-10 w-full rounded-xl border border-[#E2DCF0] bg-white pr-9 pl-10 text-sm text-[#1F1235] placeholder:text-[#5E5275]/70 focus:border-[#4C1D95] focus:outline-none"
          />
          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#5E5275] transition-colors hover:bg-[#EFEBF8] hover:text-[#2E1065]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="relative flex items-center">
          <ArrowUpDown
            className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#5E5275]"
            aria-hidden="true"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort tasks"
            className="h-10 w-full appearance-none rounded-xl border border-[#E2DCF0] bg-white pr-8 pl-9 text-sm font-medium text-[#2E1065] focus:border-[#4C1D95] focus:outline-none sm:w-auto"
          >
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="createdAt">Sort: Recently Added</option>
          </select>
        </div>
      </div>
    </div>
  );
}
