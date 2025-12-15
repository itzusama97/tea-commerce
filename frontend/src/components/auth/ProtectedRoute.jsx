import { Navigate, useLocation } from 'react-router-dom';
import { authService } from '@/services/authService';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const isAuthenticated = authService.isAuthenticated();
  const userRole = authService.getUserRole();
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if route is admin route and user has required permissions
  if (location.pathname.startsWith('/admin')) {
    if (userRole !== 'superadmin' && userRole !== 'admin') {
      return <Navigate to="/dashboard" replace />;
    }
  }
  
  // If specific role is required, check it
  if (requiredRole && userRole !== requiredRole) {
    const redirectUrl = authService.getRedirectUrl();
    return <Navigate to={redirectUrl} replace />;
  }
  
  return children;
};