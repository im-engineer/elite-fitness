import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to role-specific dashboard
  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin" replace />;
    case 'trainer':
      return <Navigate to="/trainer" replace />;
    case 'receptionist':
      return <Navigate to="/receptionist" replace />;
    case 'member':
      return <Navigate to="/member" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}
