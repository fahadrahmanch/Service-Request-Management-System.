import { api } from './client';
import type {
  CreateRequestPayload,
  DashboardStats,
  Employee,
  RequestStatus,
  RequestStatusFilter,
  ServiceRequest,
} from '../types';

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const { data } = await api.get<DashboardStats>('/requests/stats');
  return data;
}

export async function fetchRequests(
  status?: RequestStatusFilter
): Promise<ServiceRequest[]> {
  const params = status && status !== 'all' ? { status } : undefined;
  const { data } = await api.get<{ requests: ServiceRequest[] }>('/requests', {
    params,
  });
  return data.requests;
}

export async function createRequest(
  payload: CreateRequestPayload
): Promise<ServiceRequest> {
  const { data } = await api.post<{ request: ServiceRequest }>('/requests', payload);
  return data.request;
}

export async function assignRequest(
  requestId: string,
  assignedTo: string
): Promise<ServiceRequest> {
  const { data } = await api.patch<{ request: ServiceRequest }>(
    `/requests/${requestId}/assign`,
    { assignedTo }
  );
  return data.request;
}

export async function updateRequestStatus(
  requestId: string,
  status: RequestStatus
): Promise<ServiceRequest> {
  const { data } = await api.patch<{ request: ServiceRequest }>(
    `/requests/${requestId}/status`,
    { status }
  );
  return data.request;
}

export async function fetchEmployees(): Promise<Employee[]> {
  const { data } = await api.get<{ employees: Employee[] }>('/users/employees');
  return data.employees;
}

