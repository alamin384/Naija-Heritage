import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LogoutButton from './LogoutButton';

import yorubaData from '../data/yorubaData';
import hausaData from '../data/hausaData';
import igboData from '../data/igboData';

import { useAuth } from '../context/AuthContext';

const AdvancedClassPage = () => {
  const navigate = useNavigate();
  const { tribe } = useParams();
  const { isAuthenticated, bootstrapping, user } = useAuth();

  useEffect(() => {
    if (bootstrapping) return;
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [bootstrapping, isAuthenticated, navigate]);

  const tribeData =
    {
      yoruba: yorubaData,
      hausa: hausaData,
      igbo: igboData,
    }[tribe?.toLowerCase()] || { tribe: 'Unknown', sections: [] };

  if (bootstrapping || !isAuthenticated || !user) return null;

  return (
    <div className="container mx-auto p-6 max-w-4xl pb-24">
      <div className="flex justify-between flex-wrap gap-6 items-start mb-8">
        <h1 className="text-3xl font-black text-nh-primary">Advanced vocab — {tribeData.tribe}</h1>
        <LogoutButton />
      </div>

      <p className="text-nh-muted mb-8">
        Logged in as <span className="font-bold text-nh-text">{user.email}</span>. This screen keeps the richer static corpora intact.
      </p>

      {tribeData.sections.length === 0 ? (
        <p className="text-nh-error font-semibold">No lessons available for this tribe.</p>
      ) : (
        tribeData.sections.map((section, i) => (
          <div key={`${section.title}-${i}`} className="mb-10 rounded-3xl border border-nh-border bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-nh-secondary mb-4">{section.title}</h2>
            <ul className="divide-y divide-nh-border rounded-2xl border border-nh-border bg-nh-cream overflow-hidden">
              {section.items.map((item, j) => {
                const nativeWord =
                  Object.entries(item).find(([k]) => k !== 'en')?.[1] || '';
                return (
                  <li
                    key={`${nativeWord}-${j}`}
                    className="flex flex-col sm:flex-row sm:justify-between gap-3 px-4 py-4 bg-white"
                  >
                    <span className="font-bold text-nh-primary">{nativeWord}</span>
                    <span className="text-sm text-nh-muted">{item.en}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default AdvancedClassPage;
