import { useEffect, useState, type FormEvent } from 'react';
import { getApiErrorMessage } from '../api/client';
import type { CreateRequestPayload, Employee, RequestPriority } from '../types';

interface CreateRequestModalProps {
  isOpen: boolean;
  employees: Employee[];
  employeesLoading?: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateRequestPayload) => Promise<void>;
}

interface ModalContentProps {
  employees: Employee[];
  employeesLoading: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateRequestPayload) => Promise<void>;
}

function CreateRequestModalContent({
  employees,
  employeesLoading,
  onClose,
  onSubmit,
}: ModalContentProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<RequestPriority>('medium');
  const [assignedTo, setAssignedTo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, submitting]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setError('Title is required.');
      return;
    }
    if (trimmedTitle.length > 120) {
      setError('Title must be 120 characters or fewer.');
      return;
    }
    if (!trimmedDescription) {
      setError('Description is required.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        title: trimmedTitle,
        description: trimmedDescription,
        priority,
        assignedTo: assignedTo || null,
      });
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to create service request.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-request-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="create-request-title">Create Service Request</h2>
            <p className="muted-text">
              Log a new request and optionally assign it to an employee.
            </p>
          </div>
          <button
            type="button"
            className="btn-icon-close"
            aria-label="Close modal"
            disabled={submitting}
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="req-title">Title</label>
              <span className="char-count">{title.trim().length}/120</span>
            </div>
            <input
              id="req-title"
              type="text"
              maxLength={120}
              placeholder="e.g., Replace faulty conference room projector"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="req-description">Description</label>
            <textarea
              id="req-description"
              rows={4}
              placeholder="Describe the issue, location, and any relevant context..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="req-priority">Priority</label>
              <select
                id="req-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as RequestPriority)}
                disabled={submitting}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="req-assignee">Assign to Employee (optional)</label>
              <select
                id="req-assignee"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                disabled={submitting || employeesLoading}
              >
                <option value="">
                  {employeesLoading ? 'Loading employees...' : 'Unassigned'}
                </option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name} ({emp.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="field-hint">
            {assignedTo
              ? 'Assigned requests start with status "In Progress".'
              : 'Unassigned requests start with status "Pending".'}
          </p>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={submitting}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Creating...' : 'Create Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CreateRequestModal({
  isOpen,
  employees,
  employeesLoading = false,
  onClose,
  onSubmit,
}: CreateRequestModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <CreateRequestModalContent
      employees={employees}
      employeesLoading={employeesLoading}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

