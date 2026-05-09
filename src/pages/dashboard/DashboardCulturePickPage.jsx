import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function mapPrimary(tribes) {
  const t = tribes?.[0]?.toLowerCase?.() || 'igbo';
  if (t === 'others') return 'igbo';
  if (!['igbo', 'hausa', 'yoruba'].includes(t)) return 'igbo';
  return t;
}

export default function DashboardCulturePickPage() {
  const { user } = useAuth();
  const tribe = mapPrimary(user?.onboarding?.tribes);
  return <Navigate to={`/dashboard/culture/${tribe}`} replace />;
}
