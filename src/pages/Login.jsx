import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/Button.jsx';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('admin@meridianco.com');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={location.state?.from ?? '/'} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await login({ email, password });
      navigate(location.state?.from ?? '/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 dark:bg-dark-canvas">
      <div className="w-full max-w-sm rounded-lg border border-border bg-surface p-8 shadow-card dark:border-dark-border dark:bg-dark-surface">
        <div className="mb-6 flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-indigo" />
          <span className="text-lg font-semibold">Meridian</span>
        </div>

        <h1 className="text-xl font-semibold">Sign in to your console</h1>
        <p className="mt-1 text-sm text-ink-soft dark:text-white/50">
          Use the demo credentials pre-filled below.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-ink-soft dark:text-white/50">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm focus:border-indigo dark:border-dark-border"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-ink-soft dark:text-white/50">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm focus:border-indigo dark:border-dark-border"
              required
            />
          </label>

          {error && <p className="text-sm text-danger">{error}</p>}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </div>
    </div>
  );
}
