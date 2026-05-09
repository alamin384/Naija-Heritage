import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DashboardLayout from './components/layout/DashboardLayout';

import { AuthOnlyRoute, OnboardingGate, RequireDashboard } from './components/auth/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const HeritageExplorerPage = lazy(() => import('./pages/HeritageExplorerPage'));
const TribeProfilePage = lazy(() => import('./pages/TribeProfilePage'));
const RootsPlannerPage = lazy(() => import('./pages/RootsPlannerPage'));
const RootsGuidesPage = lazy(() => import('./pages/RootsGuidesPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const LearnLanguagePage = lazy(() => import('./pages/LearnLanguagePage'));
const LearnTribePage = lazy(() => import('./pages/LearnTribePage'));
const AdvancedClassPage = lazy(() => import('./pages/AdvancedClassPage'));

const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const OnboardingPage = lazy(() => import('./pages/auth/OnboardingPage'));

const DashboardHomePage = lazy(() => import('./pages/dashboard/DashboardHomePage'));
const DashboardLearnPickPage = lazy(() => import('./pages/dashboard/DashboardLearnPickPage'));
const LanguageLearningDashboardPage = lazy(() => import('./pages/dashboard/LanguageLearningDashboardPage'));
const DashboardCulturePickPage = lazy(() => import('./pages/dashboard/DashboardCulturePickPage'));
const DashboardCulturePage = lazy(() => import('./pages/dashboard/DashboardCulturePage'));
const ProfileDashboardPage = lazy(() => import('./pages/dashboard/ProfileDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PublicLayout() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-nh-cream text-nh-text font-sans">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function Loading() {
  return (
    <div className="min-h-[35vh] flex items-center justify-center text-nh-muted animate-pulse text-sm font-semibold">
      Loading heritage…
    </div>
  );
}

function DashboardRoutes() {
  return (
    <RequireDashboard>
      <DashboardLayout />
    </RequireDashboard>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-nh-cream text-nh-text font-sans">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/onboarding"
              element={
                <AuthOnlyRoute>
                  <OnboardingGate>
                    <OnboardingPage />
                  </OnboardingGate>
                </AuthOnlyRoute>
              }
            />

            <Route path="/dashboard" element={<DashboardRoutes />}>
              <Route index element={<DashboardHomePage />} />
              <Route path="learn" element={<DashboardLearnPickPage />} />
              <Route path="learn/:tribe" element={<LanguageLearningDashboardPage />} />
              <Route path="culture" element={<DashboardCulturePickPage />} />
              <Route path="culture/:tribeId" element={<DashboardCulturePage />} />
              <Route path="profile" element={<ProfileDashboardPage />} />
            </Route>

            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<HeritageExplorerPage />} />
              <Route path="/explore/:id" element={<TribeProfilePage />} />
              <Route path="/planner" element={<RootsPlannerPage />} />
              <Route path="/guides" element={<RootsGuidesPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/learn-language" element={<LearnLanguagePage />} />
              <Route path="/learn/:tribe" element={<LearnTribePage />} />
              <Route path="/advanced/:tribe" element={<AdvancedClassPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}
