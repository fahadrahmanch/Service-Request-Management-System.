export type UserRole = 'admin' | 'employee';

export type RequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export type RequestStatusFilter = RequestStatus | 'all';

export type RequestPriority = 'low' | 'medium' | 'high';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface PopulatedUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Employee {
  _id: string;
  name: string;
  email: string;
  role: 'employee';
}

export interface ServiceRequest {
  _id: string;
  title: string;
  description: string;
  status: RequestStatus;
  priority: RequestPriority;
  assignedTo: PopulatedUser | null;
  createdBy: PopulatedUser;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  in_progress: number;
  completed: number;
  cancelled: number;
}

export interface CreateRequestPayload {
  title: string;
  description: string;
  priority: RequestPriority;
  assignedTo?: string | null;
}

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  message?: string;
  errors?: ApiErrorDetail[];
}

