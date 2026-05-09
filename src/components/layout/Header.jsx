import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  UserCircle2,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/guides', label: 'Guides' },
  { to: '/planner', label: 'Planner' },
  { to: '/about', label: 'About' },
];

export default function Header() {
  const { pathname } = useLocation();
  const { bootstrapping, user, logout, isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const brand = useMemo(
    () => (
      <Link to="/" className="text-xl md:text-2xl font-black text-nh-primary tracking-tight">
        Naija Heritage
      </Link>
    ),
    []
  );

  return (
    <header className="sticky top-0 z-50 bg-nh-parchment/95 backdrop-blur border-b border-nh-border">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between gap-4">
        {brand}

        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-nh-muted">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`hover:text-nh-primary transition ${
                pathname === l.to ? 'text-nh-primary' : ''
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link className="hover:text-nh-primary transition" to="/dashboard">
            Dashboard
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {bootstrapping ? (
            <div className="text-sm text-nh-muted font-semibold">…</div>
          ) : isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard/profile"
                className="hidden xl:inline-flex items-center gap-2 rounded-2xl border border-nh-border px-3 py-2 text-sm font-extrabold text-nh-text hover:bg-white transition"
              >
                <UserCircle2 size={18} /> {user?.name}
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-transparent bg-nh-primary text-white px-4 py-2 text-sm font-extrabold hover:bg-nh-primary-light transition shadow-nh-soft"
                onClick={() => logout().catch(() => {})}
              >
                <LogOut size={18} /> Log out
              </button>
            </div>
          ) : (
            <>
              <Link
                className="text-sm font-bold text-nh-muted hover:text-nh-primary px-3 py-2"
                to="/login"
              >
                Login
              </Link>
              <Link
                className="text-sm font-extrabold bg-nh-accent hover:bg-nh-accent-light text-nh-text px-5 py-2 rounded-2xl transition shadow-nh-soft"
                to="/register"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="lg:hidden rounded-2xl border border-nh-border px-3 py-2 hover:bg-white"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
        >
          <Menu />
        </button>
      </div>

      {/* Mobile panel from RIGHT */}
      <div className={`fixed inset-0 z-[80] lg:hidden transition ${open ? '' : 'pointer-events-none'}`}>
        <button
          type="button"
          className={`absolute inset-0 bg-stone-900/65 backdrop-blur-md transition-opacity ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Close navigation overlay"
          onClick={() => setOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[82%] max-w-sm flex flex-col border-l-2 border-nh-accent/40 bg-nh-secondary text-white shadow-[0_0_48px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-6 border-b border-white/15 bg-nh-primary/50 shrink-0">
            <div className="font-black text-lg tracking-tight">Navigate</div>
            <button
              type="button"
              className="p-2 rounded-xl hover:bg-white/10"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>
          </div>

          <div className="p-5 space-y-2 flex-1 overflow-y-auto bg-nh-secondary">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`block rounded-2xl px-4 py-3 font-semibold hover:bg-white/10 ${
                  pathname === l.to ? 'bg-white/14' : ''
                }`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold hover:bg-white/10 ${
                pathname.startsWith('/dashboard') ? 'bg-white/14' : ''
              }`}
              onClick={() => setOpen(false)}
            >
              <LayoutDashboard size={18} /> Dashboard
            </Link>

            {!bootstrapping && isAuthenticated ? (
              <>
                <Link
                  to="/dashboard/profile"
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  <UserCircle2 size={18} /> Profile
                </Link>
                <button
                  type="button"
                  className="w-full text-left rounded-2xl px-4 py-3 font-semibold hover:bg-white/10 flex items-center gap-3"
                  onClick={() => {
                    logout().catch(() => {});
                    setOpen(false);
                  }}
                >
                  <LogOut size={18} /> Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  className="block rounded-2xl px-4 py-3 font-semibold hover:bg-white/10 border border-white/15"
                  to="/login"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  className="block rounded-2xl px-4 py-3 font-black bg-nh-accent text-nh-text hover:bg-nh-accent-light text-center mt-4"
                  to="/register"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <div className="mt-auto shrink-0 p-8 text-[11px] text-white/75 leading-relaxed border-t border-white/10 bg-nh-primary/40">
            Heritage without noise: earthy palette, tactile cards, purposeful navigation.
          </div>
        </div>
      </div>
    </header>
  );
}
