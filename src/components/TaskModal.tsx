import { FormEvent, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Priority, StudyTask, TaskFormData } from '../types/task';
import { getLocalDateString } from '../utils/dateUtils';

interface TaskModalProps {
  isOpen: boolean;
  editingTask: StudyTask | null;
  existingSubjects: string[];
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
}

const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];

export function TaskModal({
  isOpen,
  editingTask,
  existingSubjects,
  onClose,
  onSubmit,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState(getLocalDateString());
  const [priority, setPriority] = useState<Priority>('Medium');
  const [error, setError] = useState<string | null>(null);

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingTask) {
      setTitle(editingTask.title);
      setSubject(editingTask.subject);
      setDueDate(editingTask.dueDate);
      setPriority(editingTask.priority);
    } else {
      setTitle('');
      setSubject('');
      setDueDate(getLocalDateString());
      setPriority('Medium');
    }
    setError(null);

    const focusTimer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 20);

    return () => window.clearTimeout(focusTimer);
  }, [isOpen, editingTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedSubject = subject.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      titleInputRef.current?.focus();
      return;
    }
    if (!trimmedSubject) {
      setError('Please enter a subject or course name.');
      return;
    }
    if (!dueDate) {
      setError('Please choose a due date.');
      return;
    }

    onSubmit({
      title: trimmedTitle,
      subject: trimmedSubject,
      dueDate,
      priority,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1235]/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-heading"
        className="w-full max-w-lg rounded-2xl border border-[#E2DCF0] bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="task-modal-heading" className="text-lg font-semibold text-[#2E1065]">
              {editingTask ? 'Edit Study Task' : 'Add Study Task'}
            </h2>
            <p className="mt-1 text-sm text-[#5E5275]">
              {editingTask
                ? 'Update the details for this coursework item.'
                : 'Schedule a new assignment, reading, or exam prep task.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#5E5275] transition-colors hover:bg-[#EFEBF8] hover:text-[#2E1065]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#DC2626]"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="task-title" className="block text-sm font-medium text-[#2E1065]">
              Task Title
            </label>
            <input
              ref={titleInputRef}
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Microeconomics Midterm Practice Exam"
              maxLength={140}
              required
              className="mt-1.5 h-11 w-full rounded-xl border border-[#E2DCF0] bg-white px-3.5 text-sm text-[#1F1235] placeholder:text-[#5E5275]/65 focus:border-[#4C1D95] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="task-subject" className="block text-sm font-medium text-[#2E1065]">
                Subject
              </label>
              <input
                id="task-subject"
                type="text"
                list="subject-suggestions"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., ECON 101"
                maxLength={60}
                required
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2DCF0] bg-white px-3.5 text-sm text-[#1F1235] placeholder:text-[#5E5275]/65 focus:border-[#4C1D95] focus:outline-none"
              />
              <datalist id="subject-suggestions">
                {existingSubjects.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="task-due-date" className="block text-sm font-medium text-[#2E1065]">
                Due Date
              </label>
              <input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (error) setError(null);
                }}
                required
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2DCF0] bg-white px-3.5 font-mono text-sm text-[#1F1235] focus:border-[#4C1D95] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#2E1065]">Priority</span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {PRIORITIES.map((level) => {
                const isSelected = priority === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPriority(level)}
                    aria-pressed={isSelected}
                    className={`h-11 rounded-xl border text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-[#4C1D95] bg-[#4C1D95] text-white'
                        : 'border-[#E2DCF0] bg-[#FAF9FD] text-[#5E5275] hover:bg-[#EFEBF8] hover:text-[#2E1065]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-11 whitespace-nowrap rounded-xl border border-[#E2DCF0] bg-white px-4 text-sm font-medium text-[#5E5275] transition-colors hover:bg-[#EFEBF8] hover:text-[#2E1065]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-11 whitespace-nowrap rounded-xl bg-[#4C1D95] px-5 text-sm font-medium text-white transition-colors hover:bg-[#3B0764]"
            >
              {editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
