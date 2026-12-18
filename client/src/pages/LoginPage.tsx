import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '../api/client';
import { useAuth } from '../auth/AuthContext';

const DEMO_ACCOUNTS = [
  {
    label: 'Admin',
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'password123',
  },
  {
    label: 'Employee (Arjun)',
    name: 'Arjun Nair',
    email: 'emp@test.com',
    password: 'password123',
  },
  {
    label: 'Employee (Fathima)',
    name: 'Fathima Beevi',
    email: 'fathima@test.com',
    password: 'password123',
  },
  {
    label: 'Employee (Rahul)',
    name: 'Rahul Menon',
    email: 'rahul@test.com',
    password: 'password123',
  },
] as const;

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const rawFrom = (
    location.state as { from?: { pathname?: string } } | null
  )?.from?.pathname;
  const fromPath = rawFrom && rawFrom !== '/login' ? rawFrom : '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={fromPath} replace />;
  }

  const handleQuickFill = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await login(trimmedEmail, password);
      navigate(fromPath, { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="card auth-card" aria-labelledby="login-heading">
        <div className="auth-header">
          <div className="brand-mark" aria-hidden="true">
            SR
          </div>
          <div>
            <h1 id="login-heading">Service Request Portal</h1>
            <p className="muted-text">
              Sign in to manage and track service requests.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting}
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="demo-box">
          <p className="demo-box__title">Quick fill demo accounts</p>
          <div className="demo-buttons">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={submitting}
                onClick={() => handleQuickFill(account.email, account.password)}
                title={`${account.name} (${account.email})`}
              >
                <span>{account.label}</span>
                <span className="demo-email">{account.email}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

