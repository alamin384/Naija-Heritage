import React, { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Landmark } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { login, isAuthenticated, user, bootstrapping } = useAuth();
  const location = useLocation();
  const from = location.state?.from;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const params = new URLSearchParams(location.search);
  const redirectQuery = params.get('redirect');

  if (!bootstrapping && isAuthenticated) {
    if (!user?.onboardingComplete) {
      return <Navigate to="/onboarding" replace />;
    }
    const dest =
      (typeof redirectQuery === 'string' && redirectQuery.startsWith('/')
        ? redirectQuery
        : null) ||
      (typeof from === 'string' && from.startsWith('/') ? from : null) ||
      '/dashboard';
    return <Navigate to={dest} replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await login({ email, password });
      toast.success('Welcome back.');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-nh-cream">
      <div className="relative bg-nh-secondary text-nh-parchment p-10 flex flex-col justify-between">
        <div>
          <div className="text-sm font-semibold tracking-wide uppercase text-white/70">Naija Heritage</div>
          <div className="mt-6 text-3xl lg:text-4xl font-black leading-[1.05] tracking-tight max-w-xl">
            Your personalized learning home for culture, languages, goals, streaks—and daily pride.
          </div>
          <div className="mt-10 flex gap-4 items-center rounded-2xl bg-white/8 border border-white/12 p-4 max-w-xl">
            <Landmark className="shrink-0 text-nh-accent-light" />
            <div className="text-sm text-white/90">
              <div className="font-bold">Streaks matter</div>
              <div className="text-white/85">
                Returning daily builds rituals that keep traditions alive—even from across the diaspora.
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-white/70">Cultural preservation, education, and connection.</div>
      </div>

      <div className="p-8 lg:p-12 flex flex-col justify-center bg-white border-l border-nh-border">
        <div className="max-w-md mx-auto w-full">
          <h1 className="text-3xl font-extrabold text-nh-primary">Log in</h1>
          <p className="mt-3 text-sm text-nh-muted">
            New here?{' '}
            <Link className="text-nh-secondary hover:underline font-semibold" to="/register">
              Register
            </Link>
          </p>

          <form className="mt-8 space-y-5" onSubmit={submit}>
            <div>
              <label className="text-sm font-semibold text-nh-text block mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-nh-text block">Password</label>
                <button
                  type="button"
                  className="text-xs font-semibold text-nh-muted inline-flex gap-2 items-center"
                  onClick={() => setShowPw((s) => !s)}
                >
                  {showPw ? (
                    <>
                      <EyeOff size={16} /> hide
                    </>
                  ) : (
                    <>
                      <Eye size={16} /> show
                    </>
                  )}
                </button>
              </div>
              <input
                type={showPw ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-nh-primary hover:bg-nh-primary-light px-5 py-3 font-extrabold text-white transition disabled:opacity-50 shadow-nh-soft"
            >
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
