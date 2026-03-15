import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

interface ProtectedRouteProps {
  allowedRoles?: ('ADMIN' | 'SELLER' | 'BUYER')[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, user, status } = useSelector((state: RootState) => state.auth);

  if (status === 'loading') return (
    <div className="min-h-screen flex items-center justify-center">
       <div className="w-8 h-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(datasetRole(user.role))) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

// Helper to map backend roles if needed
const datasetRole = (role: string) => {
  return role as any;
};

export default ProtectedRoute;
