import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { StudyTask } from '../types/task';

interface DeleteConfirmModalProps {
  task: StudyTask | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  task,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onCancel]);

  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1235]/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-desc"
        className="w-full max-w-md rounded-2xl border border-[#E2DCF0] bg-white p-6 shadow-xl"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="delete-modal-title" className="text-base font-semibold text-[#2E1065]">
              Delete study task?
            </h2>
            <p id="delete-modal-desc" className="mt-1.5 text-sm text-[#5E5275]">
              Are you sure you want to delete{' '}
              <span className="font-medium text-[#1F1235]">“{task.title}”</span> ({task.subject})?
              This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 whitespace-nowrap rounded-xl border border-[#E2DCF0] bg-white px-4 text-sm font-medium text-[#5E5275] transition-colors hover:bg-[#EFEBF8] hover:text-[#2E1065]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 whitespace-nowrap rounded-xl bg-[#DC2626] px-4 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}
