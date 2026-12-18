import type { RequestStatus } from '../types';

interface StatusBadgeProps {
  status: RequestStatus;
}

const STATUS_META: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'status-badge--pending' },
  in_progress: { label: 'In Progress', className: 'status-badge--in-progress' },
  completed: { label: 'Completed', className: 'status-badge--completed' },
  cancelled: { label: 'Cancelled', className: 'status-badge--cancelled' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const meta = STATUS_META[status];

  return (
    <span className={`status-badge ${meta.className}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

