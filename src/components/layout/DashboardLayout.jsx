import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Globe2,
  User,
  LogOut,
  Menu,
  X,
  MessageCircleQuestion,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { HeritageChatFloating } from '../specific/HeritageChatFloating';

const linkClass =
  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white transition';

const activeClass = 'bg-white/14 text-white';

export default function DashboardLayout() {
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-nh-cream text-nh-text">
      {/* Desktop: fixed sidebar — only the main column scrolls */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-64 bg-nh-primary text-nh-parchment border-r border-white/10 overflow-y-auto">
        <div className="p-6 font-bold tracking-tight text-lg">Heritage Dashboard</div>
        <nav className="px-3 space-y-1 flex-1">
          <NavLink
            end
            to="/dashboard"
            className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
          >
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink
            to="/dashboard/learn"
            className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
          >
            <BookOpen size={18} /> Language Learning
          </NavLink>
          <NavLink
            to="/dashboard/culture"
            className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
          >
            <Globe2 size={18} /> Tribe & Culture
          </NavLink>
          <NavLink
            to="/dashboard/profile"
            className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ''}`}
          >
            <User size={18} /> Profile
          </NavLink>
        </nav>

        <div className="p-4 border-t border-white/15">
          <button
            type="button"
            onClick={() => logout().catch(() => {})}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/10 text-white/90 transition"
          >
            <LogOut size={18} /> Log out
          </button>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-nh-accent/24 p-3 text-xs text-white/90">
            <MessageCircleQuestion className="mt-0.5 shrink-0" size={16} />
            <div>
              <div className="font-semibold">Need help?</div>
              <div className="text-white/85">Tap the floating Heritage AI button anytime.</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area: offset for fixed rail on large screens */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-nh-primary text-nh-parchment border-b border-white/10">
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-white/10"
            onClick={() => setMobileOpen(true)}
            aria-label="Open dashboard menu"
          >
            <Menu size={22} />
          </button>
          <div className="font-bold">Dashboard</div>
          <div className="w-10" />
        </div>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-4 md:px-8 md:py-8">
          <Outlet />
        </main>

        <HeritageChatFloating />
      </div>

      {/* Mobile slide-in from right — solid panel + frosted scrim */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-stone-900/70 backdrop-blur-md transition-opacity ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Close menu overlay"
          onClick={() => setMobileOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm flex flex-col border-l-2 border-nh-accent/35 bg-nh-secondary text-nh-parchment shadow-[0_0_48px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-5 border-b border-white/15 bg-nh-primary/40">
            <div className="font-bold text-lg tracking-tight">Menu</div>
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          <nav className="p-3 space-y-1 flex-1 overflow-y-auto bg-nh-secondary">
            <NavLink end to="/dashboard" onClick={() => setMobileOpen(false)} className={linkClass}>
              <LayoutDashboard size={18} /> Overview
            </NavLink>
            <NavLink to="/dashboard/learn" onClick={() => setMobileOpen(false)} className={linkClass}>
              <BookOpen size={18} /> Language Learning
            </NavLink>
            <NavLink to="/dashboard/culture" onClick={() => setMobileOpen(false)} className={linkClass}>
              <Globe2 size={18} /> Tribe & Culture
            </NavLink>
            <NavLink to="/dashboard/profile" onClick={() => setMobileOpen(false)} className={linkClass}>
              <User size={18} /> Profile
            </NavLink>
            <button
              type="button"
              className={`${linkClass} w-full text-left`}
              onClick={() =>
                logout()
                  .catch(() => {})
                  .finally(() => setMobileOpen(false))
              }
            >
              <LogOut size={18} /> Log out
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
