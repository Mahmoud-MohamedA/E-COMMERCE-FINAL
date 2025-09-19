'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import GlobalLoader from './GlobalLoader';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait until the loading is finished and the user is not authenticated
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, loading, router]);

  // While checking the auth status, show a loader
  if (loading) {
    return <GlobalLoader isVisible={true} />;
  }

  // If authenticated, show the page content
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Render nothing while redirecting
  return null;
}