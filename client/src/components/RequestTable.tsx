import type {
  Employee,
  RequestPriority,
  RequestStatus,
  ServiceRequest,
  UserRole,
} from '../types';
import { StatusBadge } from './StatusBadge';

interface RequestTableProps {
  requests: ServiceRequest[];
  role: UserRole;
  employees: Employee[];
  loading: boolean;
  updatingIds: Record<string, boolean>;
  onAssign: (requestId: string, employeeId: string) => Promise<void>;
  onStatusChange: (requestId: string, status: RequestStatus) => Promise<void>;
}

const STATUS_OPTIONS: ReadonlyArray<{ value: RequestStatus; label: string }> = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const PRIORITY_LABELS: Record<RequestPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

function formatDate(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return '—';
  }
  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function RequestTable({
  requests,
  role,
  employees,
  loading,
  updatingIds,
  onAssign,
  onStatusChange,
}: RequestTableProps) {
  if (loading && requests.length === 0) {
    return (
      <div className="table-state" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="muted-text">Loading service requests...</p>
      </div>
    );
  }

  if (!loading && requests.length === 0) {
    return (
      <div className="table-state">
        <p className="empty-title">No service requests found</p>
        <p className="muted-text">
          {role === 'admin'
            ? 'Try changing the status filter or create a new service request.'
            : 'There are no requests assigned to you for this filter.'}
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="request-table">
        <thead>
          <tr>
            <th>Request</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Created</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => {
            const isUpdating = Boolean(updatingIds[request._id]);
            const assignedId = request.assignedTo?._id ?? '';

            return (
              <tr
                key={request._id}
                className={isUpdating ? 'request-row--updating' : undefined}
              >
                <td className="request-cell-main">
                  <div className="request-title">{request.title}</div>
                  <p className="request-description">{request.description}</p>
                </td>
                <td>
                  <span
                    className={`priority-pill priority-pill--${request.priority}`}
                  >
                    {PRIORITY_LABELS[request.priority]}
                  </span>
                </td>
                <td>
                  <StatusBadge status={request.status} />
                </td>
                <td>
                  {role === 'admin' ? (
                    <div className="cell-control">
                      <select
                        className="table-select"
                        aria-label={`Assign ${request.title}`}
                        value={assignedId}
                        disabled={isUpdating || employees.length === 0}
                        onChange={(e) => {
                          const employeeId = e.target.value;
                          if (employeeId && employeeId !== assignedId) {
                            void onAssign(request._id, employeeId);
                          }
                        }}
                      >
                        <option value="" disabled>
                          {employees.length === 0
                            ? 'No employees'
                            : 'Select employee...'}
                        </option>
                        {employees.map((emp) => (
                          <option key={emp._id} value={emp._id}>
                            {emp.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <span className="assignee-name">
                      {request.assignedTo ? request.assignedTo.name : 'Unassigned'}
                    </span>
                  )}
                </td>
                <td>
                  <div className="created-meta">
                    <span>{formatDate(request.createdAt)}</span>
                    <span className="created-by">
                      by {request.createdBy?.name ?? 'Unknown'}
                    </span>
                  </div>
                </td>
                <td>
                  <div className="cell-control">
                    <select
                      className="table-select"
                      aria-label={`Update status for ${request.title}`}
                      value={request.status}
                      disabled={isUpdating}
                      onChange={(e) => {
                        const nextStatus = e.target.value as RequestStatus;
                        if (nextStatus !== request.status) {
                          void onStatusChange(request._id, nextStatus);
                        }
                      }}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {isUpdating && (
                      <span className="saving-indicator" aria-live="polite">
                        Saving...
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

