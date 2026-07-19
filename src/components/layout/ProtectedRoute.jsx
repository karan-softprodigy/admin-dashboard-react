import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Spinner } from '../ui/States.jsx';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) return <Spinner label="Checking session" />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}
