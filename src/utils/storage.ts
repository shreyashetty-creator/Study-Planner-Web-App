import { StudyTask } from '../types/task';
import { getOffsetDateString } from './dateUtils';

const STORAGE_KEY = 'study_planner_tasks_v1';

function createInitialTasks(): StudyTask[] {
  const now = Date.now();
  return [
    {
      id: 'seed-task-1',
      title: 'Organic Chemistry Lab Report — Esterification',
      subject: 'CHEM 212',
      dueDate: getOffsetDateString(-2),
      priority: 'High',
      status: 'pending',
      createdAt: new Date(now - 1000 * 60 * 60 * 72).toISOString(),
    },
    {
      id: 'seed-task-2',
      title: 'Linear Algebra Problem Set 6: Eigenvalues',
      subject: 'MATH 240',
      dueDate: getOffsetDateString(0),
      priority: 'High',
      status: 'pending',
      createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
    },
    {
      id: 'seed-task-3',
      title: 'Read Chapters 7–9 & Annotate Primary Sources',
      subject: 'HIST 105',
      dueDate: getOffsetDateString(3),
      priority: 'Medium',
      status: 'pending',
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: 'seed-task-4',
      title: 'Data Structures Quiz Review — Binary Trees',
      subject: 'CS 201',
      dueDate: getOffsetDateString(-1),
      priority: 'Low',
      status: 'completed',
      createdAt: new Date(now - 1000 * 60 * 60 * 96).toISOString(),
    },
  ];
}

function isValidTask(item: unknown): item is StudyTask {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.subject === 'string' &&
    typeof candidate.dueDate === 'string' &&
    (candidate.priority === 'Low' || candidate.priority === 'Medium' || candidate.priority === 'High') &&
    (candidate.status === 'pending' || candidate.status === 'completed') &&
    typeof candidate.createdAt === 'string'
  );
}

export function loadTasks(): StudyTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const initial = createInitialTasks();
      saveTasks(initial);
      return initial;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidTask);
  } catch {
    return [];
  }
}

export function saveTasks(tasks: StudyTask[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}
