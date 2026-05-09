import React, { useEffect, useMemo, useState } from 'react';
import { changePassword, updateProfile } from '../../api/userApi';
import { getProgress } from '../../api/progressApi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { BadgeCheck, Flame, Trophy, Mail, Save, Shield, Sparkles } from 'lucide-react';

const TRIBE_CHOICES = [
  { id: 'igbo', label: 'Igbo', short: 'SE' },
  { id: 'hausa', label: 'Hausa', short: 'North' },
  { id: 'yoruba', label: 'Yoruba', short: 'SW' },
];

const LEVEL_OPTS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export default function ProfileDashboardPage() {
  const { user, refreshUser } = useAuth();
  const [progress, setProgress] = useState(null);

  const [name, setName] = useState('');
  const [tribesQ, setTribesQ] = useState([]);
  const [languageLevel, setLanguageLevel] = useState('beginner');
  const [audioEnabled, setAudioEnabled] = useState(true);

  const [profileSaving, setProfileSaving] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    let alive = true;
    getProgress().then((p) => alive && setProgress(p.progress)).catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    setName(user.name || '');
    setTribesQ(
      Array.isArray(user.onboarding?.tribes) && user.onboarding.tribes.length
        ? [...user.onboarding.tribes].map((t) => t.toLowerCase())
        : ['igbo']
    );
    setLanguageLevel(user.onboarding?.languageLevel || 'beginner');
    setAudioEnabled(user.onboarding?.audioEnabled !== false);
  }, [user]);

  const initials = useMemo(() => {
    const n = (name || user?.name || '?').trim();
    const parts = n.split(/\s+/).slice(0, 2);
    return parts.map((p) => p[0]?.toUpperCase() || '').join('') || '?';
  }, [name, user?.name]);

  const badges = useMemo(() => {
    const b = [];
    if ((progress?.lessonsCompletedCount || 0) >= 1) b.push({ id: 'first', label: 'First lesson', Icon: BadgeCheck });
    if ((progress?.quizScores?.length || 0) >= 3) b.push({ id: 'quiz', label: 'Quiz warrior', Icon: Trophy });
    if ((user?.streaks?.current || 0) >= 7) b.push({ id: 'streak', label: 'Week streak', Icon: Flame });
    if ((user?.streaks?.longest || 0) >= 14) b.push({ id: 'heat', label: 'Heritage grit', Icon: Flame });
    return b;
  }, [progress, user]);

  const calendar = user?.activityByDate || {};

  const toggleTribe = (id) => {
    const set = new Set(tribesQ);
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    const next = Array.from(set);
    if (next.length === 0) return;
    setTribesQ(next);
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!user) return;
    if (tribesQ.length === 0) {
      toast.error('Choose at least one tribe.');
      return;
    }
    try {
      setProfileSaving(true);
      await updateProfile({
        name: name.trim(),
        tribes: tribesQ,
        interests: user.onboarding?.interests?.length ? user.onboarding.interests : ['culture'],
        goals: user.onboarding?.goals?.length ? user.onboarding.goals : ['Reconnect with roots'],
        languageLevel,
        audioEnabled,
      });
      await refreshUser();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not update profile.');
    } finally {
      setProfileSaving(false);
    }
  };

  const savePw = async (e) => {
    e.preventDefault();
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      toast.success('Password updated');
      await refreshUser();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not update password.');
    }
  };

  const days = [...Array(56)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (55 - i));
    const k = d.toISOString().slice(0, 10);
    const v = calendar[k];
    const level = typeof v !== 'number' ? 0 : v >= 25 ? 3 : v >= 10 ? 2 : v >= 1 ? 1 : 0;

    const bg =
      level === 0 ? 'bg-nh-sand' : level === 1 ? 'bg-nh-accent/45' : level === 2 ? 'bg-nh-accent/80' : 'bg-nh-primary';

    return <div key={k} title={`${k}: ${v || 0} check-ins`} className={`h-3 rounded-sm ${bg}`} />;
  });

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-nh-border bg-white overflow-hidden shadow-nh-soft">
        <div className="p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex flex-row lg:flex-col items-center lg:items-start gap-5 shrink-0">
            <div className="h-24 w-24 rounded-[1.65rem] bg-nh-primary text-white flex items-center justify-center text-3xl font-black shadow-nh-soft-lg border-4 border-nh-parchment">
              {initials}
            </div>
            <div className="lg:hidden flex-1 min-w-0">
              <div className="text-xs font-bold uppercase tracking-wide text-nh-accent">Dashboard profile</div>
              <div className="text-2xl font-black text-nh-primary truncate">{user?.name}</div>
            </div>
          </div>

          <div className="flex-1 space-y-2 min-w-0">
            <div className="hidden lg:block text-xs font-bold uppercase tracking-wide text-nh-accent">
              Dashboard profile
            </div>
            <h1 className="hidden lg:block text-4xl font-black text-nh-primary tracking-tight">{user?.name}</h1>

            <div className="flex flex-wrap gap-3 items-center text-sm text-nh-muted">
              <Mail size={16} className="shrink-0 text-nh-primary" />
              <span>{user?.email}</span>
              <span className="rounded-full bg-nh-sand border border-nh-border px-2.5 py-0.5 text-[11px] font-bold text-nh-text uppercase tracking-wide">
                Email sign-in only
              </span>
            </div>
            <p className="text-sm text-nh-muted max-w-xl leading-relaxed pt-2">
              Update how Naija Heritage addresses you, which tribes you track, listening defaults, and your rough level.
              Your email stays tied to login for safety.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 lg:w-52 shrink-0">
            <div className="rounded-2xl border border-nh-border bg-nh-parchment p-4">
              <div className="text-[10px] font-bold uppercase text-nh-muted tracking-wide">Words</div>
              <div className="mt-1 text-2xl font-black text-nh-primary">{progress?.wordsLearned || 0}</div>
            </div>
            <div className="rounded-2xl border border-nh-border bg-nh-parchment p-4">
              <div className="text-[10px] font-bold uppercase text-nh-muted tracking-wide">Lessons</div>
              <div className="mt-1 text-2xl font-black text-nh-primary">{progress?.lessonsCompletedCount || 0}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-nh-border bg-white p-6 md:p-8 shadow-nh-soft">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-nh-accent/25 flex items-center justify-center text-nh-primary shrink-0">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-nh-primary tracking-tight">Edit profile</h2>
              <p className="text-sm text-nh-muted mt-1 leading-relaxed max-w-xl">
                Changes apply across recommendations and onboarding-style defaults—not your password—save when ready.
              </p>
            </div>
          </div>
          <button
            type="submit"
            form="profile-form"
            disabled={profileSaving}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-nh-secondary text-white font-extrabold px-5 py-3 hover:bg-nh-secondary-light transition shadow-nh-soft disabled:opacity-50"
          >
            <Save size={18} /> {profileSaving ? 'Saving…' : 'Save changes'}
          </button>
        </div>

        <form id="profile-form" className="mt-8 space-y-8" onSubmit={saveProfile}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wide text-nh-muted">Display name</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-nh-border bg-nh-parchment px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/45 text-nh-text font-medium"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wide text-nh-muted">Tribes you follow</label>
            <div className="flex flex-wrap gap-2">
              {TRIBE_CHOICES.map((t) => {
                const on = tribesQ.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTribe(t.id)}
                    className={`rounded-full border px-4 py-2.5 text-xs font-black uppercase tracking-wide transition ${
                      on
                        ? 'border-nh-primary bg-nh-primary text-white shadow-nh-soft'
                        : 'border-nh-border bg-white text-nh-muted hover:border-nh-accent/50'
                    }`}
                  >
                    {t.label}
                    <span className={`ml-2 font-semibold opacity-80 ${on ? 'text-white/90' : ''}`}>{t.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wide text-nh-muted">Comfort level</label>
              <div className="grid grid-cols-3 gap-2">
                {LEVEL_OPTS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setLanguageLevel(o.value)}
                    className={`rounded-2xl border px-2 py-2.5 text-center text-[11px] sm:text-xs font-extrabold transition ${
                      languageLevel === o.value
                        ? 'border-nh-secondary bg-nh-secondary text-white'
                        : 'border-nh-border bg-nh-parchment text-nh-text hover:border-nh-accent/40'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-nh-border bg-nh-sand/80 p-5 flex flex-col justify-center gap-3">
              <div className="text-xs font-bold uppercase tracking-wide text-nh-muted">Audio hints</div>
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <span className="text-sm font-semibold text-nh-text">Play pronunciation aloud in lessons</span>
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded-md border-nh-border text-nh-secondary focus:ring-nh-accent/50"
                  checked={audioEnabled}
                  onChange={(e) => setAudioEnabled(e.target.checked)}
                />
              </label>
            </div>
          </div>
        </form>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl border border-nh-border bg-nh-parchment p-8">
          <div className="flex items-center gap-3">
            <Trophy className="text-nh-accent" />
            <div className="font-black text-xl text-nh-primary tracking-tight">Achievements</div>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {badges.map((b) => (
              <div key={b.id} className="rounded-3xl bg-white border border-nh-border p-5 flex gap-4 items-start shadow-sm">
                <div className="h-11 w-11 rounded-xl bg-nh-accent/25 flex items-center justify-center text-nh-primary shrink-0">
                  <b.Icon size={20} />
                </div>
                <div className="font-extrabold text-nh-text">{b.label}</div>
              </div>
            ))}
            {badges.length === 0 ? (
              <div className="rounded-3xl border border-nh-border border-dashed bg-white/70 p-8 text-sm text-nh-muted col-span-full leading-relaxed">
                Complete lessons, keep streaks, and finish quizzes—the shelf fills up naturally.
              </div>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-nh-border bg-white p-8 shadow-nh-soft">
          <div className="flex items-start justify-between gap-3 mb-6">
            <div>
              <div className="font-black text-xl text-nh-primary tracking-tight">Streak map</div>
              <div className="text-xs text-nh-muted mt-1 uppercase font-bold tracking-wide">Last eight weeks</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-nh-primary">{user?.streaks?.current || 0}</div>
              <div className="text-[10px] font-bold uppercase text-nh-muted tracking-wide">day streak</div>
            </div>
          </div>
          <div className="grid gap-[4px]" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
            {days.slice(-56)}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-nh-muted">
            <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-nh-sand" /> quiet</span>
            <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-nh-accent/45" /> active</span>
            <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm bg-nh-primary" /> on fire</span>
          </div>
        </div>
      </div>

      <section className="rounded-3xl border border-nh-border bg-nh-parchment p-8">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="text-nh-primary" />
          <div className="font-black text-xl text-nh-primary tracking-tight">Security</div>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="text-sm font-extrabold text-nh-text mb-4">Learning time</div>
            <div className="rounded-2xl border border-nh-border bg-white p-6 text-sm">
              Tracked study minutes:{' '}
              <span className="font-black text-xl text-nh-primary">{Math.round(progress?.timeSpentMinutes || 0)}</span>m
              <span className="text-nh-muted ml-2">on completed lessons.</span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={savePw}>
            <div className="text-sm font-extrabold text-nh-text mb-1">Change password</div>
            <input
              type="password"
              required
              value={currentPassword}
              placeholder="Current password"
              className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <input
              type="password"
              required
              value={newPassword}
              placeholder="New password"
              minLength={8}
              className="w-full rounded-xl border border-nh-border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/50"
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button
              type="submit"
              className="rounded-xl bg-nh-primary hover:bg-nh-primary-light text-white font-extrabold px-6 py-3 shadow-nh-soft"
            >
              Update password
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
