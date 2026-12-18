import { useCallback, useEffect, useState } from 'react';
import { getApiErrorMessage } from '../api/client';
import {
  assignRequest,
  createRequest,
  fetchDashboardStats,
  fetchEmployees,
  fetchRequests,
  updateRequestStatus,
} from '../api/requests';
import { useAuth } from '../auth/AuthContext';
import { CreateRequestModal } from '../components/CreateRequestModal';
import { RequestTable } from '../components/RequestTable';
import { StatCard } from '../components/StatCard';
import type {
  CreateRequestPayload,
  DashboardStats,
  Employee,
  RequestStatus,
  RequestStatusFilter,
  ServiceRequest,
} from '../types';

const INITIAL_STATS: DashboardStats = {
  total: 0,
  pending: 0,
  in_progress: 0,
  completed: 0,
  cancelled: 0,
};

const FILTER_OPTIONS: ReadonlyArray<{
  value: RequestStatusFilter;
  label: string;
}> = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export function DashboardPage() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [stats, setStats] = useState<DashboardStats>(INITIAL_STATS);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [statusFilter, setStatusFilter] = useState<RequestStatusFilter>('all');

  const [statsLoading, setStatsLoading] = useState(true);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [employeesLoading, setEmployeesLoading] = useState(isAdmin);
  const [updatingIds, setUpdatingIds] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await fetchDashboardStats();
      setStats(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load dashboard statistics.'));
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadRequests = useCallback(async (filter: RequestStatusFilter) => {
    setRequestsLoading(true);
    try {
      const data = await fetchRequests(filter);
      setRequests(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load service requests.'));
    } finally {
      setRequestsLoading(false);
    }
  }, []);

  const loadEmployees = useCallback(async () => {
    if (!isAdmin) {
      return;
    }
    setEmployeesLoading(true);
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load employees list.'));
    } finally {
      setEmployeesLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialMetadata() {
      try {
        const statsData = await fetchDashboardStats();
        if (!cancelled) {
          setStats(statsData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            getApiErrorMessage(err, 'Failed to load dashboard statistics.')
          );
        }
      } finally {
        if (!cancelled) {
          setStatsLoading(false);
        }
      }

      if (isAdmin) {
        try {
          const employeeList = await fetchEmployees();
          if (!cancelled) {
            setEmployees(employeeList);
          }
        } catch (err) {
          if (!cancelled) {
            setError(getApiErrorMessage(err, 'Failed to load employees list.'));
          }
        } finally {
          if (!cancelled) {
            setEmployeesLoading(false);
          }
        }
      }
    }

    void fetchInitialMetadata();

    return () => {
      cancelled = true;
    };
  }, [isAdmin]);

  useEffect(() => {
    let cancelled = false;

    async function fetchFilteredRequests() {
      try {
        const data = await fetchRequests(statusFilter);
        if (!cancelled) {
          setRequests(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            getApiErrorMessage(err, 'Failed to load service requests.')
          );
        }
      } finally {
        if (!cancelled) {
          setRequestsLoading(false);
        }
      }
    }

    void fetchFilteredRequests();

    return () => {
      cancelled = true;
    };
  }, [statusFilter]);

  const handleFilterChange = (nextFilter: RequestStatusFilter) => {
    if (nextFilter === statusFilter) {
      return;
    }
    setError(null);
    setRequestsLoading(true);
    setStatusFilter(nextFilter);
  };

  const handleRefresh = () => {
    setError(null);
    void Promise.all([
      loadStats(),
      loadRequests(statusFilter),
      isAdmin ? loadEmployees() : Promise.resolve(),
    ]);
  };

  const setRowUpdating = (requestId: string, active: boolean) => {
    setUpdatingIds((prev) => {
      if (active) {
        return { ...prev, [requestId]: true };
      }
      const next = { ...prev };
      delete next[requestId];
      return next;
    });
  };

  const syncUpdatedRequest = (updated: ServiceRequest) => {
    setRequests((prev) => {
      if (statusFilter !== 'all' && updated.status !== statusFilter) {
        return prev.filter((item) => item._id !== updated._id);
      }
      return prev.map((item) => (item._id === updated._id ? updated : item));
    });
  };

  const handleCreateRequest = async (payload: CreateRequestPayload) => {
    const created = await createRequest(payload);
    setError(null);
    if (statusFilter === 'all' || created.status === statusFilter) {
      setRequests((prev) => [created, ...prev]);
    }
    await loadStats();
  };

  const handleAssignRequest = async (requestId: string, employeeId: string) => {
    setError(null);
    setRowUpdating(requestId, true);
    try {
      const updated = await assignRequest(requestId, employeeId);
      syncUpdatedRequest(updated);
      await loadStats();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to assign service request.'));
    } finally {
      setRowUpdating(requestId, false);
    }
  };

  const handleStatusChange = async (
    requestId: string,
    nextStatus: RequestStatus
  ) => {
    setError(null);
    setRowUpdating(requestId, true);
    try {
      const updated = await updateRequestStatus(requestId, nextStatus);
      syncUpdatedRequest(updated);
      await loadStats();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to update request status.'));
    } finally {
      setRowUpdating(requestId, false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__inner">
          <div className="topbar__brand">
            <div className="brand-mark" aria-hidden="true">
              SR
            </div>
            <div>
              <span className="topbar__title">Service Request System</span>
              <span className="topbar__subtitle">
                {isAdmin
                  ? 'Admin Operations Console'
                  : 'Employee Task Workspace'}
              </span>
            </div>
          </div>

          <div className="topbar__user">
            <div className="user-pill">
              <span className="user-pill__name">{user.name}</span>
              <span className={`role-tag role-tag--${user.role}`}>
                {user.role}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="page-header">
          <div>
            <h1>{isAdmin ? 'All Service Requests' : 'My Assigned Requests'}</h1>
            <p className="muted-text">
              {isAdmin
                ? 'Create requests, assign employees, and monitor resolution progress.'
                : 'View requests assigned to you and keep their status up to date.'}
            </p>
          </div>

          <div className="page-header__actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleRefresh}
              disabled={requestsLoading || statsLoading}
            >
              {requestsLoading || statsLoading ? 'Refreshing...' : 'Refresh'}
            </button>
            {isAdmin && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIsCreateOpen(true)}
              >
                + New Request
              </button>
            )}
          </div>
        </section>

        {error && (
          <div className="alert alert-error alert-dismissible" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="alert-close"
              aria-label="Dismiss error"
              onClick={() => setError(null)}
            >
              &times;
            </button>
          </div>
        )}

        <section className="stats-grid" aria-label="Request statistics">
          <StatCard
            label="Total Requests"
            value={stats.total}
            tone="neutral"
            loading={statsLoading}
            active={statusFilter === 'all'}
            onClick={() => handleFilterChange('all')}
          />
          <StatCard
            label="Pending"
            value={stats.pending}
            tone="amber"
            loading={statsLoading}
            active={statusFilter === 'pending'}
            onClick={() => handleFilterChange('pending')}
          />
          <StatCard
            label="In Progress"
            value={stats.in_progress}
            tone="blue"
            loading={statsLoading}
            active={statusFilter === 'in_progress'}
            onClick={() => handleFilterChange('in_progress')}
          />
          <StatCard
            label="Completed"
            value={stats.completed}
            tone="green"
            loading={statsLoading}
            active={statusFilter === 'completed'}
            onClick={() => handleFilterChange('completed')}
          />
          <StatCard
            label="Cancelled"
            value={stats.cancelled}
            tone="red"
            loading={statsLoading}
            active={statusFilter === 'cancelled'}
            onClick={() => handleFilterChange('cancelled')}
          />
        </section>

        <section className="card table-section">
          <div className="toolbar">
            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter requests by status"
            >
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === option.value}
                  className={`filter-tab ${
                    statusFilter === option.value ? 'filter-tab--active' : ''
                  }`}
                  onClick={() => handleFilterChange(option.value)}
                >
                  
                  {option.label}
                </button>
              ))}
            </div>

            <div className="filter-select-wrap">
              <label htmlFor="status-filter-select" className="sr-only">
                Filter by status
              </label>
              <select
                id="status-filter-select"
                className="filter-select"
                value={statusFilter}
                onChange={(e) =>
                  handleFilterChange(e.target.value as RequestStatusFilter)
                }
              >
                {FILTER_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    Status: {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <RequestTable
            requests={requests}
            role={user.role}
            employees={employees}
            loading={requestsLoading}
            updatingIds={updatingIds}
            onAssign={handleAssignRequest}
            onStatusChange={handleStatusChange}
          />
        </section>
      </main>

      {isAdmin && (
        <CreateRequestModal
          isOpen={isCreateOpen}
          employees={employees}
          employeesLoading={employeesLoading}
          onClose={() => setIsCreateOpen(false)}
          onSubmit={handleCreateRequest}
        />
      )}
    </div>
  );
}

