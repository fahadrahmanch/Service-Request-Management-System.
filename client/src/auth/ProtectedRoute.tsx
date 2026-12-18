import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { UserRole } from '../types';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    const state =
      location.pathname !== '/login' ? { from: location } : undefined;
    return <Navigate to="/login" state={state} replace />;
  } 

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <main className="auth-shell">
        <section className="card access-denied-card" role="alert">
          <h1>Access Denied</h1>
          <p className="muted-text">
            Your account role (<strong>{user.role}</strong>) does not have
            permission to view this page.
          </p>
          <div className="access-denied-actions">
            <button type="button" className="btn btn-secondary" onClick={logout}>
              Sign out
            </button>
          </div>
        </section>
      </main>
    );
  }

  return <>{children}</>;
}

