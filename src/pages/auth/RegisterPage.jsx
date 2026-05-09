import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Compass } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const pwScore = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) s += 25;
    if (/\d/.test(password)) s += 25;
    if (/[^A-Za-z0-9]/.test(password)) s += 25;
    return s;
  }, [password]);

  const submit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) return toast.error('Passwords must match.');
    try {
      setLoading(true);
      await register({ name, email, password });
      toast.success('Welcome! Let’s personalize your journey.');
      navigate('/onboarding', { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-nh-cream">
      <div className="relative bg-nh-primary text-nh-parchment p-10 flex flex-col justify-between">
        <div>
          <div className="text-sm font-semibold tracking-wide uppercase text-white/70">Naija Heritage</div>
          <div className="mt-6 text-3xl lg:text-4xl font-black leading-[1.1] tracking-tight max-w-xl">
            A warm homecoming for diaspora roots, language pride, and living tradition.
          </div>
          <div className="mt-6 text-white/85 max-w-xl leading-relaxed">
            Built to help you understand who you are, where you&apos;re from, and how Nigerian cultures connect
            across generations.
          </div>
          <div className="mt-10 flex gap-4 items-center rounded-2xl bg-white/8 border border-white/12 p-4 max-w-xl">
            <Compass className="shrink-0 text-nh-accent-light" />
            <div className="text-sm text-white/90">
              <div className="font-bold">Designed for onboarding</div>
              <div className="text-white/85">Start with tribes, interests, goals, and learning level.</div>
            </div>
          </div>
        </div>
        <div className="text-xs text-white/70">
          Cultural preservation, education, and connection.
        </div>
      </div>

      <div className="p-8 lg:p-12 flex flex-col justify-center bg-white border-l border-nh-border">
        <div className="max-w-md mx-auto w-full">
          <h1 className="text-3xl font-extrabold text-nh-primary">Create your account</h1>
          <p className="mt-3 text-sm text-nh-muted">
            Already onboard?{' '}
            <Link className="text-nh-secondary hover:underline font-semibold" to="/login">
              Log in
            </Link>
          </p>

          <form className="mt-8 space-y-4" onSubmit={submit}>
            <div>
              <label className="text-sm font-semibold text-nh-text block mb-2">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-nh-text block mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              />
              <div className="mt-2 h-1.5 bg-nh-sand rounded-full overflow-hidden">
                <div
                  className="h-full bg-nh-accent"
                  style={{ width: `${pwScore}%` }}
                />
              </div>
              <div className="mt-2 text-[11px] text-nh-muted">
                Aim for uppercase, lowercase, a number, and a symbol—keep it memorable.
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-nh-text block mb-2">Confirm password</label>
              <input
                type={showPw ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-nh-accent hover:bg-nh-accent-light px-5 py-3 font-extrabold text-nh-text transition disabled:opacity-50 shadow-nh-soft"
            >
              {loading ? 'Creating account…' : 'Get Started'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
