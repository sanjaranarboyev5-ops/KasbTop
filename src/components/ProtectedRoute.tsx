import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorState, LoadingState } from './States';

export function ProtectedRoute({
  children,
  requireAdmin = false,
}: {
  children: ReactNode;
  requireAdmin?: boolean;
}) {
  const { user, profile, loading, profileError, refreshProfile } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#11101A] flex items-center justify-center">
        <LoadingState message="Hisobingiz tekshirilmoqda..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/kirish" replace />;
  }

  if (profileError && !profile) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#11101A] flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorState description={profileError} onRetry={refreshProfile} />
        </div>
      </div>
    );
  }

  if (requireAdmin && profile?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function GuestOnlyRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#11101A] flex items-center justify-center">
        <LoadingState message="KasbTop yuklanmoqda..." />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
