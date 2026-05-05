// src/App.jsx
import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";

// Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Lazy loaded pages
const HomePage = lazy(() => import("./pages/HomePage"));
const HeritageExplorerPage = lazy(() => import("./pages/HeritageExplorerPage"));
const TribeProfilePage = lazy(() => import("./pages/TribeProfilePage"));
const RootsPlannerPage = lazy(() => import("./pages/RootsPlannerPage"));
const RootsGuidesPage = lazy(() => import("./pages/RootsGuidesPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));
const LearnLanguagePage = lazy(() => import("./pages/LearnLanguagePage"));
const LearnTribePage = lazy(() => import("./pages/LearnTribePage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const AdvancedClassPage = lazy(() => import("./pages/AdvancedClassPage"));

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#fffdf4] text-gray-800 font-sans">
        <Header />

        <main className="flex-grow">
          <Suspense
            fallback={
              <div className="text-center py-20 text-xl text-[#1c1c1c]">
                <p className="animate-pulse">Loading culture...</p>
              </div>
            }
          >
            <Routes>
              {/* Home & Core Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<HeritageExplorerPage />} />
              <Route path="/explore/:id" element={<TribeProfilePage />} />
              <Route path="/planner" element={<RootsPlannerPage />} />
              <Route path="/guides" element={<RootsGuidesPage />} />
              <Route path="/about" element={<AboutUsPage />} />

              {/* Language Learning */}
              <Route path="/learn-language" element={<LearnLanguagePage />} />
              <Route path="/learn/:tribe" element={<LearnTribePage />} />

              {/* Auth & Advanced Class */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/advanced/:tribe" element={<AdvancedClassPage />} />

              {/* 404 Page */}
              <Route
                path="*"
                element={
                  <div className="container mx-auto px-6 py-20 text-center text-xl font-semibold text-gray-700 min-h-[60vh] flex items-center justify-center">
                    <p className="bg-yellow-100 px-6 py-4 rounded-xl shadow text-yellow-800">
                      Page not found. Please check the URL.
                    </p>
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
