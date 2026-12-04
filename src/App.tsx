// Feature branch update: improving the Study Planner application.
import { useEffect, useMemo, useState } from 'react';
import { GraduationCap, Plus } from 'lucide-react';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { SummaryCards } from './components/SummaryCards';
import { TaskList } from './components/TaskList';
import { TaskModal } from './components/TaskModal';
import { TaskToolbar } from './components/TaskToolbar';
import {
  Priority,
  SortOption,
  StudyTask,
  TaskFilter,
  TaskFormData,
} from './types/task';
import { getLocalDateString, isTaskOverdue } from './utils/dateUtils';
import { loadTasks, saveTasks } from './utils/storage';

const PRIORITY_WEIGHT: Record<Priority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [tasks, setTasks] = useState<StudyTask[]>(() => loadTasks());
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('dueDate');

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<StudyTask | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const metrics = useMemo(() => {
    const todayStr = getLocalDateString();
    let pending = 0;
    let completed = 0;
    let overdue = 0;

    for (const task of tasks) {
      if (task.status === 'completed') {
        completed += 1;
      } else {
        pending += 1;
        if (isTaskOverdue(task, todayStr)) {
          overdue += 1;
        }
      }
    }

    return {
      total: tasks.length,
      pending,
      completed,
      overdue,
    };
  }, [tasks]);

  const existingSubjects = useMemo(() => {
    const subjects = new Set<string>();
    for (const task of tasks) {
      if (task.subject.trim()) {
        subjects.add(task.subject.trim());
      }
    }
    return Array.from(subjects).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const filteredAndSortedTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (activeFilter === 'pending' && task.status !== 'pending') return false;
      if (activeFilter === 'completed' && task.status !== 'completed') return false;

      if (normalizedQuery.length > 0) {
        const matchesTitle = task.title.toLowerCase().includes(normalizedQuery);
        const matchesSubject = task.subject.toLowerCase().includes(normalizedQuery);
        return matchesTitle || matchesSubject;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'createdAt') {
        return b.createdAt.localeCompare(a.createdAt);
      }

      // Keep pending tasks ahead of completed tasks when sorting by due date or priority
      if (a.status !== b.status) {
        return a.status === 'pending' ? -1 : 1;
      }

      if (sortBy === 'priority') {
        const priorityDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
        if (priorityDiff !== 0) return priorityDiff;
        return a.dueDate.localeCompare(b.dueDate);
      }

      // Default: dueDate ascending, then higher priority first
      const dateDiff = a.dueDate.localeCompare(b.dueDate);
      if (dateDiff !== 0) return dateDiff;
      return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    });
  }, [tasks, activeFilter, searchQuery, sortBy]);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task: StudyTask) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleTaskSubmit = (formData: TaskFormData) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((item) =>
          item.id === editingTask.id
            ? {
              ...item,
              title: formData.title,
              subject: formData.subject,
              dueDate: formData.dueDate,
              priority: formData.priority,
            }
            : item
        )
      );
    } else {
      const newTask: StudyTask = {
        id: createTaskId(),
        title: formData.title,
        subject: formData.subject,
        dueDate: formData.dueDate,
        priority: formData.priority,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
    handleCloseTaskModal();
  };

  const handleToggleStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId
          ? {
            ...item,
            status: item.status === 'completed' ? 'pending' : 'completed',
          }
          : item
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    const deleteId = taskToDelete.id;
    setTasks((prev) => prev.filter((item) => item.id !== deleteId));
    setTaskToDelete(null);
  };

  const handleClearFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#F6F4FB] text-[#1F1235]">
      <header className="border-b border-[#E2DCF0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4C1D95] text-white">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold tracking-tight text-[#2E1065] sm:text-2xl">
                Study Planner
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#4C1D95] px-4 text-sm font-medium text-white transition-colors hover:bg-[#3B0764]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section aria-label="Welcome" className="flex flex-col gap-1">
          <p className="text-base font-medium text-[#2E1065]">
            Welcome back to your semester workspace.
          </p>
          <p className="text-sm text-[#5E5275]">
            Organize coursework by subject, prioritize upcoming deadlines, and track your study progress.
          </p>
        </section>

        <SummaryCards
          totalCount={metrics.total}
          pendingCount={metrics.pending}
          completedCount={metrics.completed}
          overdueCount={metrics.overdue}
        />

        <section aria-label="Study tasks" className="space-y-4">
          <TaskToolbar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            counts={{
              all: metrics.total,
              pending: metrics.pending,
              completed: metrics.completed,
            }}
          />

          <TaskList
            tasks={filteredAndSortedTasks}
            totalTaskCount={tasks.length}
            activeFilter={activeFilter}
            searchQuery={searchQuery}
            onToggleStatus={handleToggleStatus}
            onEditTask={handleOpenEditModal}
            onDeleteRequest={setTaskToDelete}
            onAddFirstTask={handleOpenCreateModal}
            onClearFilters={handleClearFilters}
          />
        </section>
      </main>

      <TaskModal
        isOpen={isTaskModalOpen}
        editingTask={editingTask}
        existingSubjects={existingSubjects}
        onClose={handleCloseTaskModal}
        onSubmit={handleTaskSubmit}
      />

      <DeleteConfirmModal
        task={taskToDelete}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
