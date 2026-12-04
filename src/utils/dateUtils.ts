import { StudyTask } from '../types/task';

/**
 * Returns local calendar date formatted as YYYY-MM-DD.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns a local YYYY-MM-DD date string shifted by deltaDays from today.
 */
export function getOffsetDateString(deltaDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + deltaDays);
  return getLocalDateString(date);
}

/**
 * Checks whether a task is overdue (pending and due date strictly before today).
 */
export function isTaskOverdue(task: StudyTask, todayStr: string = getLocalDateString()): boolean {
  if (task.status === 'completed') {
    return false;
  }
  return task.dueDate < todayStr;
}

/**
 * Formats a YYYY-MM-DD string into a human-readable date like "Dec 4, 2026".
 */
export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Computes day difference between two YYYY-MM-DD strings (target - base).
 */
export function getDayDifference(targetStr: string, baseStr: string = getLocalDateString()): number {
  const [ty, tm, td] = targetStr.split('-').map(Number);
  const [by, bm, bd] = baseStr.split('-').map(Number);
  const targetUtc = Date.UTC(ty, tm - 1, td);
  const baseUtc = Date.UTC(by, bm - 1, bd);
  return Math.round((targetUtc - baseUtc) / (1000 * 60 * 60 * 24));
}

/**
 * Returns a concise status note for a task's due date (e.g., "2 days overdue", "Due today").
 */
export function getDueContextLabel(task: StudyTask, todayStr: string = getLocalDateString()): string | null {
  if (task.status === 'completed') {
    return null;
  }
  const diff = getDayDifference(task.dueDate, todayStr);
  if (diff < -1) {
    return `${Math.abs(diff)} days overdue`;
  }
  if (diff === -1) {
    return '1 day overdue';
  }
  if (diff === 0) {
    return 'Due today';
  }
  if (diff === 1) {
    return 'Due tomorrow';
  }
  return null;
}
