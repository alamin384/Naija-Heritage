import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Spinner() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center text-nh-muted animate-pulse">
      Loading...
    </div>
  );
}

export function AuthOnlyRoute({ children }) {
  const { isAuthenticated, bootstrapping } = useAuth();
  const location = useLocation();

  if (bootstrapping) return <Spinner />;
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}

/** Dashboard + other post-onboarding gated areas */
export function RequireDashboard({ children }) {
  const { isAuthenticated, bootstrapping, user } = useAuth();
  const location = useLocation();

  if (bootstrapping) return <Spinner />;
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!user?.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
}

/** Prevent revisiting onboarding when already complete */
export function OnboardingGate({ children }) {
  const { bootstrapping, isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (bootstrapping) return <Spinner />;
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (user?.onboardingComplete) {
    const from = location.state?.from;
    return <Navigate to={typeof from === 'string' ? from : '/dashboard'} replace />;
  }

  return children;
}
