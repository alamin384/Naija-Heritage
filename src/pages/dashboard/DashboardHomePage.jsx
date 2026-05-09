import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Flame,
  Trophy,
  ArrowRight,
  BookOpen,
  Globe2,
  Sparkles,
  Target,
  Sun,
  Moon,
  CloudSun,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { getProgress } from '../../api/progressApi';
import { streakCheckIn } from '../../api/userApi';
import { fetchRecommendations } from '../../api/recommendationApi';

function pctFromProgress(p) {
  const done = Number(p?.lessonsCompletedCount || 0);
  const target = Math.max(40, Math.round(done * 1.2 + 24));
  return Math.min(100, Math.round((done / target) * 100));
}

function greetingForHour(h) {
  if (h < 5) return { text: 'Welcome back', Icon: Moon };
  if (h < 12) return { text: 'Good morning', Icon: Sun };
  if (h < 17) return { text: 'Good afternoon', Icon: CloudSun };
  return { text: 'Good evening', Icon: Moon };
}

function recIcon(type) {
  const t = (type || '').toLowerCase();
  if (t.includes('culture') || t.includes('tribe')) return Globe2;
  if (t.includes('lesson') || t.includes('learn')) return BookOpen;
  return Sparkles;
}

export default function DashboardHomePage() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await streakCheckIn();
      } catch {
        /* optional */
      }
      try {
        const p = await getProgress();
        if (!alive) return;
        setProgress(p.progress);

        const r = await fetchRecommendations();
        if (!alive) return;
        setRecs(r.recommendations || []);
      } catch {
        toast.error('Could not load dashboard data.');
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const chartData = useMemo(() => {
    const q = progress?.quizScores?.slice(-6) || [];
    return q.map((x, i) => ({
      name: `#${Math.max(1, q.length - 5 + i)}`,
      score: typeof x.score === 'number' ? x.score : 0,
    }));
  }, [progress]);

  const last = progress?.lastLesson?.tribe
    ? progress.lastLesson
    : {
        tribe: user?.onboarding?.tribes?.[0]?.toLowerCase() || 'igbo',
        level: user?.onboarding?.languageLevel || 'beginner',
        lessonKey: 'lesson-1',
        title: 'Starter lesson',
      };

  const pct = pctFromProgress(progress);

  const primaryTribeRaw = user?.onboarding?.tribes?.[0]?.toLowerCase() || 'igbo';
  const mappedTribe = primaryTribeRaw === 'others' ? 'igbo' : primaryTribeRaw;

  const greet = greetingForHour(new Date().getHours());
  const GreetIcon = greet.Icon;

  return (
    <div className="space-y-8 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-nh-border bg-white shadow-nh-soft-lg">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-nh-accent" aria-hidden />

        <div className="p-6 md:p-10 md:pl-11">
          <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-nh-border bg-nh-parchment px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-nh-muted">
                <GreetIcon size={14} className="text-nh-accent" aria-hidden /> {greet.text}
              </div>
              <h1 className="mt-4 text-3xl md:text-4xl font-black text-nh-primary tracking-tight leading-[1.1]">
                {user?.name}, your heritage desk is open.
              </h1>
              <p className="mt-5 text-[15px] text-nh-muted leading-relaxed">
                One calm session beats ten noisy bursts. Pick up where culture and language paused—quiz often, savor
                proverbs, and keep the streak glowing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/dashboard/learn/${last.tribe || mappedTribe}?level=${encodeURIComponent(last.level || 'beginner')}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-nh-primary text-white font-extrabold px-6 py-3.5 hover:bg-nh-primary-light transition shadow-nh-soft"
                >
                  Resume learning <ArrowRight size={18} />
                </Link>
                <Link
                  to={`/dashboard/culture/${mappedTribe}?tab=overview`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-nh-border bg-nh-parchment font-extrabold px-5 py-3.5 text-nh-text hover:border-nh-accent/50 transition"
                >
                  <Globe2 size={18} /> Culture deep-dive
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-1 gap-3 xl:w-64 shrink-0">
              <div className="rounded-2xl border border-nh-border bg-nh-parchment p-5 xl:col-span-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-nh-muted tracking-wide">
                  <Flame size={16} className="text-nh-accent" /> Streak
                </div>
                <div className="mt-2 text-4xl font-black text-nh-primary tabular-nums">{user?.streaks?.current || 0}</div>
                <div className="text-xs text-nh-muted mt-2">Best run {user?.streaks?.longest || 0} days</div>
              </div>
              <div className="rounded-2xl border border-nh-border bg-nh-sand p-5">
                <div className="text-xs font-bold uppercase text-nh-muted tracking-wide">Words</div>
                <div className="mt-2 text-3xl font-black text-nh-primary tabular-nums">{progress?.wordsLearned || 0}</div>
              </div>
              <div className="rounded-2xl border border-nh-border bg-nh-sand p-5 sm:col-span-2 xl:col-span-1">
                <div className="text-xs font-bold uppercase text-nh-muted tracking-wide">Lessons done</div>
                <div className="mt-2 text-3xl font-black text-nh-primary tabular-nums">
                  {progress?.lessonsCompletedCount || 0}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-nh-border bg-nh-parchment p-6 md:p-8 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-nh-accent/10 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-nh-accent">Continue</div>
                <div className="mt-2 text-2xl font-black text-nh-primary tracking-tight">Your last lane</div>
                <div className="text-sm text-nh-muted mt-2 capitalize">
                  {String(last.level || 'beginner')} · {String(last.tribe || mappedTribe)}
                </div>
              </div>
              <Link
                to={`/dashboard/learn/${last.tribe || mappedTribe}?level=${encodeURIComponent(last.level || 'beginner')}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-nh-secondary text-white font-extrabold px-5 py-3 hover:bg-nh-secondary-light transition shadow-nh-soft shrink-0"
              >
                Open studio <BookOpen size={18} />
              </Link>
            </div>

            <div className="relative mt-8">
              <div className="flex items-center justify-between text-xs text-nh-muted font-bold uppercase tracking-wide mb-2">
                <span className="flex items-center gap-2">
                  <Target size={14} className="text-nh-secondary" /> Session momentum
                </span>
                <span>{pct}%</span>
              </div>
              <div className="h-3.5 rounded-full bg-white border border-nh-border overflow-hidden">
                <div className="h-full bg-nh-secondary-light rounded-full transition-[width] duration-500" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-4 text-xs text-nh-muted leading-relaxed">
                Flashcards + meaning quiz help your brain keep both sound and sense—pair them every visit.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <Link
              to={`/dashboard/learn/${mappedTribe}?level=intermediate`}
              className="rounded-3xl border border-nh-border bg-white p-5 hover:border-nh-accent/40 hover:shadow-nh-soft transition group"
            >
              <div className="text-xs font-bold uppercase text-nh-muted tracking-wide">Level up</div>
              <div className="mt-2 font-black text-nh-primary group-hover:text-nh-secondary transition">Intermediate</div>
              <div className="mt-2 text-xs text-nh-muted leading-relaxed">AI first, vault if offline.</div>
            </Link>
            <Link
              to={`/dashboard/culture/${mappedTribe}?tab=proverbs`}
              className="rounded-3xl border border-nh-border bg-white p-5 hover:border-nh-accent/40 hover:shadow-nh-soft transition group"
            >
              <div className="text-xs font-bold uppercase text-nh-muted tracking-wide">Story</div>
              <div className="mt-2 font-black text-nh-primary group-hover:text-nh-secondary transition">Proverbs</div>
              <div className="mt-2 text-xs text-nh-muted leading-relaxed">One line, many lessons.</div>
            </Link>
            <Link
              to="/guides"
              className="rounded-3xl border border-nh-border bg-white p-5 hover:border-nh-accent/40 hover:shadow-nh-soft transition group"
            >
              <div className="text-xs font-bold uppercase text-nh-muted tracking-wide">Move</div>
              <div className="mt-2 font-black text-nh-primary group-hover:text-nh-secondary transition">Roots guides</div>
              <div className="mt-2 text-xs text-nh-muted leading-relaxed">Plan physical heritage trips.</div>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-nh-border bg-white p-6 md:p-7 shadow-nh-soft">
          <div className="flex items-start justify-between gap-3 mb-6">
            <div>
              <div className="font-black text-xl text-nh-primary tracking-tight">Quiz heatmap</div>
              <div className="text-sm text-nh-muted mt-1 leading-relaxed">Last six graded attempts.</div>
            </div>
            <div className="h-11 w-11 rounded-xl bg-nh-accent/25 flex items-center justify-center">
              <Trophy className="text-nh-primary" size={22} />
            </div>
          </div>

          <div className="rounded-2xl border border-nh-border bg-nh-parchment p-4 mb-6">
            <div className="text-[10px] font-bold uppercase tracking-wide text-nh-muted mb-4">Totals</div>
            <div className="flex justify-between gap-4">
              <div>
                <div className="text-2xl font-black text-nh-primary">{Math.round(progress?.timeSpentMinutes || 0)}</div>
                <div className="text-[11px] text-nh-muted uppercase font-bold mt-1">minutes tracked</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-nh-primary">{progress?.quizScores?.length || 0}</div>
                <div className="text-[11px] text-nh-muted uppercase font-bold mt-1">quizzes logged</div>
              </div>
            </div>
          </div>

          <div className="h-[200px]" style={{ minHeight: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.length ? chartData : [{ name: '—', score: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.22} stroke="#d6cfc7" />
                <XAxis dataKey="name" tick={{ fill: '#57534e', fontSize: 11 }} axisLine={{ stroke: '#d6cfc7' }} />
                <YAxis tick={{ fill: '#57534e', fontSize: 11 }} domain={[0, 100]} axisLine={{ stroke: '#d6cfc7' }} />
                <Tooltip
                  cursor={{ fill: 'rgb(245 237 232 / 0.5)' }}
                  contentStyle={{
                    borderRadius: 14,
                    border: '1px solid #d6cfc7',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="score" fill="#4a7c3f" radius={[12, 12, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <section className="rounded-3xl border border-nh-border bg-nh-primary text-nh-parchment p-6 md:p-10 shadow-nh-soft-lg">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-white/70 flex items-center gap-2">
              <Sparkles size={14} className="text-nh-accent-light" /> Recommendations
            </div>
            <h2 className="mt-3 text-2xl md:text-3xl font-black tracking-tight">Curated lanes for tonight</h2>
            <p className="mt-3 text-sm text-white/85 max-w-2xl leading-relaxed">
              Rule-based hints from onboarding + streaks—they sharpen as your profile earns more signals.
            </p>
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recs.slice(0, 6).map((r, i) => {
            const RIcon = recIcon(r.type);
            return (
              <Link
                key={i}
                to={r.href}
                className="rounded-3xl border border-white/15 bg-white/10 hover:bg-white/14 p-5 transition shadow-[0_8px_28px_rgb(0_0_0/0.12)]"
              >
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-white/70">
                  <RIcon size={14} className="text-nh-accent-light" /> {r.type}
                </div>
                <div className="mt-4 font-black text-lg text-white leading-snug">{r.title}</div>
                <div className="mt-3 text-sm text-white/80 leading-relaxed">{r.reason}</div>
                <div className="mt-6 font-extrabold text-sm inline-flex items-center gap-2 text-nh-accent-light">
                  Jump in <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>

        {!recs.length ? (
          <div className="mt-8 text-sm text-white/75 border border-dashed border-white/25 rounded-2xl px-6 py-8 text-center">
            Finish onboarding, log a quiz, or nudge streaks—we’ll populate this shelf with sharper picks.
          </div>
        ) : null}
      </section>
    </div>
  );
}
