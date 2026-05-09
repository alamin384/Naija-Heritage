import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  BookMarked,
  Brain,
  CheckCircle2,
  CircleDot,
  Layers,
  RefreshCw,
  Sparkles,
  Volume2,
  Library,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getLessons } from '../../api/lessonApi';
import { generateLessonWords } from '../../api/aiApi';
import { completeLesson, submitQuizScore } from '../../api/progressApi';

const tribeTabs = [
  { value: 'igbo', label: 'Igbo', hint: 'South East' },
  { value: 'hausa', label: 'Hausa', hint: 'Northern Nigeria' },
  { value: 'yoruba', label: 'Yoruba', hint: 'South West' },
];

const levelOptions = [
  { value: 'beginner', label: 'Beginner', sub: 'Full curriculum' },
  { value: 'intermediate', label: 'Intermediate', sub: 'AI first · vault fallback' },
  { value: 'advanced', label: 'Advanced', sub: 'AI first · vault fallback' },
];

const langMap = {
  igbo: 'en-GB',
  hausa: 'ha-NG',
  yoruba: 'yo-NG',
};

/** Deterministic shuffle for stable quiz option order across renders */
function mulberry32(seed) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed(array, seedNum) {
  const rand = mulberry32(seedNum >>> 0);
  const a = [...array];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function stringSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function flattenLessonItems(resLessons, idPrefix = '') {
  return (
    resLessons?.flatMap((ls, li) =>
      (ls.items || []).map((it, idx) => ({
        ...it,
        key: `${ls._id || li}-${idx}-${idPrefix}`,
        moduleTitle: ls.title,
      }))
    ) || []
  );
}

/** Daily (or keyed) rotated subset so vault learners see variety without AI. */
function pickVaultSubset(flatStatic, tribe, level, rotateKey, count = 14) {
  if (!flatStatic.length) return [];
  const seed = stringSeed(`${tribe}|${level}|vault|${rotateKey}`);
  const shuffled = shuffleWithSeed([...flatStatic], seed);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export default function LanguageLearningDashboardPage() {
  const { tribe } = useParams();
  const [params, setParams] = useSearchParams();
  const level = params.get('level') || 'beginner';
  const vaultMixNonce = params.get('mix') || '';

  const safeTribe =
    tribe && ['igbo', 'hausa', 'yoruba'].includes(tribe.toLowerCase()) ? tribe.toLowerCase() : 'igbo';

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [deckSource, setDeckSource] = useState(null); // 'catalog' | 'ai' | 'vault'

  const dayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const vaultRotateKey = vaultMixNonce ? `${dayKey}|mix:${vaultMixNonce}` : dayKey;

  const setLevel = useCallback(
    (v) => {
      const next = new URLSearchParams(params);
      next.set('level', v);
      setParams(next);
    },
    [params, setParams]
  );

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setDeckSource(null);
      try {
        if (level === 'beginner') {
          const res = await getLessons(safeTribe, 'beginner');
          const flat = flattenLessonItems(res.lessons);
          if (!alive) return;
          setItems(flat);
          setDeckSource('catalog');
          return;
        }

        const resStatic = await getLessons(safeTribe, level);
        const flatStatic = flattenLessonItems(resStatic.lessons || []);

        let chosen = [];
        let source = null;

        try {
          const gen = await generateLessonWords({ tribe: safeTribe, level, count: 14 });
          const raw = gen.items || [];
          if (raw.length) {
            chosen = raw.map((it, idx) => ({
              ...it,
              key: `${gen.cached ? 'c-ai' : 'ai'}-${idx}`,
              moduleTitle: gen.cached ? 'Cached AI pack' : 'Fresh AI pack',
            }));
            source = 'ai';
          }
        } catch {
          /* use vault pool below when AI unreachable */
        }

        if (!chosen.length && flatStatic.length) {
          chosen = pickVaultSubset(flatStatic, safeTribe, level, vaultRotateKey, 14);
          source = 'vault';
          toast.success('Heritage Vault: saved lessons while AI is away. Deck refreshes daily—shuffle mixes another slice.', {
            id: `nh-vault-${safeTribe}-${level}-${vaultRotateKey}`,
            duration: 4200,
          });
        }

        if (!alive) return;

        if (!chosen.length) {
          setItems([]);
          setDeckSource(null);
          toast.error('No lessons for this level yet. Run the API seed script or configure AI.');
        } else {
          setItems(chosen);
          setDeckSource(source);
        }
      } catch (e) {
        if (!alive) return;
        setItems([]);
        setDeckSource(null);
        toast.error(e?.response?.data?.message || 'Could not load lessons.');
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [safeTribe, level, vaultRotateKey]);

  useEffect(() => {
    setAnswers({});
  }, [safeTribe, level, items]);

  const speak = (txt) => {
    const utter = new SpeechSynthesisUtterance(txt);
    utter.lang = langMap[safeTribe] || 'en-GB';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const quizBase = useMemo(
    () =>
      items
        .map((it) => ({
          question: it.word || it.sentence || it.proverb || '',
          answer: (it.meaning || '').trim(),
        }))
        .filter((row) => row.question && row.answer),
    [items]
  );

  const baseSeed = useMemo(
    () => stringSeed(`${safeTribe}|${level}|quiz|${vaultRotateKey}`),
    [safeTribe, level, vaultRotateKey]
  );

  const quizItems = useMemo(() => {
    const pool = quizBase;
    const cap = Math.min(12, pool.length);
    const picked = pool.slice(0, cap);
    const allMeans = [...new Set(pool.map((p) => p.answer))];

    return picked.map((row, idx) => {
      const wrongPool = shuffleWithSeed(
        allMeans.filter((m) => m !== row.answer),
        baseSeed + idx * 92821
      );
      const need = Math.min(3, wrongPool.length);
      const picks = wrongPool.slice(0, need);
      while (picks.length < 3) {
        picks.push(`Related idea ${picks.length + 1}`);
      }
      const options = shuffleWithSeed([row.answer, ...picks.slice(0, 3)], baseSeed + idx * 49999);
      return { ...row, options, idx };
    });
  }, [quizBase, baseSeed]);

  const lessonStats = useMemo(() => {
    const modules = new Set(items.map((it) => it.moduleTitle).filter(Boolean));
    return { count: items.length, modules: modules.size || 1 };
  }, [items]);

  const markDone = async () => {
    try {
      await completeLesson({
        tribe: safeTribe,
        level,
        lessonKey: `${safeTribe}-${level}-${deckSource}-${vaultRotateKey}`,
        accuracy: 80,
        timeSpentMinutes: 6,
        wordsAdded: items.length,
      });
      toast.success('Progress saved');
    } catch {
      toast.error('Could not save progress');
    }
  };

  const submitQuiz = async () => {
    let correct = 0;
    quizItems.forEach((q) => {
      if (answers[q.idx] && answers[q.idx] === q.answer) correct += 1;
    });
    const score = quizItems.length ? Math.round((correct / quizItems.length) * 100) : 0;
    try {
      await submitQuizScore({ tribe: safeTribe, level, score, total: quizItems.length });
      toast.success(`Quiz score: ${score}% (${correct}/${quizItems.length})`);
    } catch {
      toast.error('Could not save quiz');
    }
  };

  const answeredCount = quizItems.filter((q) => answers[q.idx]).length;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-nh-border bg-white shadow-nh-soft">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-nh-accent" aria-hidden />
        <div className="p-6 md:p-8 pl-8 md:pl-10">
          <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-nh-border bg-nh-parchment px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-nh-muted">
                <Sparkles size={14} className="text-nh-accent" /> Language studio
              </div>
              <h1 className="mt-3 text-3xl md:text-4xl font-black text-nh-primary tracking-tight">
                Learn {safeTribe.charAt(0).toUpperCase() + safeTribe.slice(1)} with structure
              </h1>
            <p className="mt-3 text-sm md:text-[15px] text-nh-muted leading-relaxed">
              Beginners see the full seeded catalog. Intermediate and advanced try a live AI pack first; when the model is
              down, we automatically pull rotating slices from the Heritage Vault library so study never stops boring.
            </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <div className="rounded-2xl border border-nh-border bg-nh-sand px-4 py-3">
                  <div className="text-[10px] font-bold uppercase text-nh-muted tracking-wide">In this deck</div>
                  <div className="mt-1 text-2xl font-black text-nh-primary">{lessonStats.count}</div>
                  <div className="text-xs text-nh-muted">phrases · words · lines</div>
                </div>
                <div className="rounded-2xl border border-nh-border bg-nh-parchment px-4 py-3">
                  <div className="text-[10px] font-bold uppercase text-nh-muted tracking-wide">Modules grouped</div>
                  <div className="mt-1 text-2xl font-black text-nh-primary">{lessonStats.modules}</div>
                  <div className="text-xs text-nh-muted">curriculum slices</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 xl:justify-end">
              {tribeTabs.map((t) => (
                <Link
                  key={t.value}
                  to={`/dashboard/learn/${t.value}?level=${encodeURIComponent(level)}`}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-extrabold border transition min-w-[7.5rem] ${
                    t.value === safeTribe
                      ? 'bg-nh-primary text-white border-nh-primary shadow-nh-soft'
                      : 'bg-white text-nh-text border-nh-border hover:border-nh-accent/60 hover:bg-nh-sand'
                  }`}
                >
                  <div>{t.label}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide opacity-80">{t.hint}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="flex-1 max-w-3xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-nh-muted tracking-wide">
                <Layers size={14} /> Choose level
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {levelOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLevel(opt.value)}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      level === opt.value
                        ? 'border-nh-secondary bg-nh-secondary text-white shadow-nh-soft'
                        : 'border-nh-border bg-nh-parchment hover:border-nh-accent/50'
                    }`}
                  >
                    <div className="font-extrabold text-sm">{opt.label}</div>
                    <div className={`text-[11px] mt-0.5 ${level === opt.value ? 'text-white/80' : 'text-nh-muted'}`}>
                      {opt.sub}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={markDone}
                className="w-full sm:w-auto rounded-2xl bg-nh-accent text-nh-text font-extrabold px-8 py-3.5 hover:bg-nh-accent-light transition shadow-nh-soft"
              >
                Mark deck studied
              </button>
            </div>
          </div>
        </div>
      </section>

      {!loading && deckSource === 'vault' ? (
        <div className="rounded-3xl border border-nh-accent/40 bg-nh-parchment px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-nh-soft">
          <div className="flex items-start gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-nh-accent/30 flex items-center justify-center shrink-0">
              <Library size={20} className="text-nh-primary" />
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-nh-primary tracking-tight">Heritage Vault mode</div>
              <div className="text-sm text-nh-muted mt-1 leading-relaxed">
                You&apos;re on a deterministic mix from our saved corpus. Tomorrow brings a fresh draw—tap shuffle anytime
                to explore another curated slice tonight.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(params);
              next.set('mix', String(Date.now()));
              setParams(next);
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-nh-border bg-white px-4 py-3 text-sm font-extrabold text-nh-text hover:bg-nh-sand transition"
          >
            <RefreshCw size={16} /> Shuffle vault mix
          </button>
        </div>
      ) : null}

      {!loading && deckSource === 'ai' ? (
        <div className="rounded-2xl border border-nh-secondary/25 bg-white px-5 py-3 text-sm text-nh-muted flex items-center gap-2">
          <Sparkles size={16} className="text-nh-secondary shrink-0" />
          <span>
            Fresh AI vocabulary pack — if this ever fails, the vault snaps in automatically so you always have phrases
            to study.
          </span>
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-3xl border border-nh-border border-dashed bg-nh-parchment/80 py-16 text-center">
          <div className="text-sm font-bold text-nh-muted animate-pulse">Fetching lessons…</div>
        </div>
      ) : !items.length ? (
        <div className="rounded-3xl border border-nh-border bg-nh-parchment p-12 text-center text-nh-muted space-y-2">
          <p className="font-bold text-nh-primary">Nothing in this lane yet.</p>
          <p className="text-sm max-w-md mx-auto leading-relaxed">
            Seed intermediate/advanced lessons (`npm run seed` in <code className="text-nh-text">naija-heritage-backend</code>)
            or wire up OpenRouter for AI decks.
          </p>
        </div>
      ) : (
        <>
          <section>
            <div className="flex items-center gap-2 mb-4">
              <BookMarked size={20} className="text-nh-secondary" />
              <h2 className="text-xl font-black text-nh-primary tracking-tight">Phrase cards</h2>
              <span className="rounded-full bg-nh-sand border border-nh-border px-2.5 py-0.5 text-[11px] font-bold text-nh-muted">
                tap speak
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((it, cardIdx) => (
                <article
                  key={it.key || cardIdx}
                  className="group rounded-3xl bg-white border border-nh-border p-6 shadow-[0_2px_20px_rgb(92_61_46/0.06)] hover:border-nh-accent/40 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      {it.moduleTitle ? (
                        <div className="text-[10px] font-bold uppercase tracking-wide text-nh-accent mb-1 truncate">
                          {it.moduleTitle}
                        </div>
                      ) : null}
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-black text-white bg-nh-primary rounded-lg px-2 py-0.5 tabular-nums">
                          #{cardIdx + 1}
                        </span>
                        <h3 className="font-black text-lg md:text-xl text-nh-primary leading-snug break-words">
                          {it.word || it.sentence || it.proverb}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm text-nh-muted leading-relaxed">{it.meaning}</p>
                      <p className="mt-2 text-xs text-nh-muted">
                        Sounds like:{' '}
                        <span className="font-semibold text-nh-text">{it.pronunciation || '—'}</span>
                      </p>
                      {it.example ? (
                        <p className="mt-4 text-xs border-l-2 border-nh-accent pl-3 text-nh-text/90 italic">
                          {it.example}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(it.word || it.sentence || it.proverb || '')}
                      className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-nh-border bg-nh-parchment text-nh-primary hover:bg-nh-accent hover:text-nh-text hover:border-transparent transition shadow-sm"
                      aria-label="Speak phrase"
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-nh-border bg-nh-parchment p-6 md:p-8 shadow-inner">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 rounded-2xl bg-white border border-nh-border flex items-center justify-center text-nh-primary shadow-sm">
                  <Brain size={22} />
                </div>
                <div>
                  <h2 className="font-black text-xl md:text-2xl text-nh-primary tracking-tight">Meaning checkpoint</h2>
                  <p className="text-sm text-nh-muted mt-1">
                    Up to twelve questions when your deck has enough phrases. Answers stay steady while you study—submit
                    when you&apos;re ready.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-nh-primary">
                <CircleDot size={16} className="text-nh-accent" />
                {answeredCount}/{quizItems.length} answered
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {quizItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-nh-border bg-white/60 px-6 py-8 text-center text-sm text-nh-muted">
                  Add a few more unique phrases—then the quiz grows automatically.
                </div>
              ) : (
              quizItems.map((q) => (
                <div
                  key={q.idx}
                  className="rounded-3xl border border-nh-border bg-white p-5 md:p-6 shadow-[0_2px_16px_rgb(0_0_0/0.04)]"
                >
                  <div className="flex gap-2">
                    <span className="mt-0.5 text-xs font-black text-nh-muted tabular-nums w-7">{q.idx + 1}.</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-nh-text leading-snug">{q.question}</div>
                      <div className="mt-4 grid sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const selected = answers[q.idx] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setAnswers((m) => ({
                                  ...m,
                                  [q.idx]: opt,
                                }))
                              }
                              className={`rounded-2xl border px-4 py-3 text-left text-sm transition flex items-start gap-3 ${
                                selected
                                  ? 'border-nh-secondary bg-nh-secondary/8 ring-2 ring-nh-secondary/25'
                                  : 'border-nh-border bg-nh-parchment/50 hover:border-nh-accent/50'
                              }`}
                            >
                              <span
                                className={`mt-0.5 h-4 w-4 rounded-full border-2 shrink-0 ${
                                  selected ? 'border-nh-secondary bg-nh-secondary' : 'border-nh-border'
                                }`}
                              />
                              <span className="text-nh-text leading-relaxed">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="rounded-2xl border border-nh-border bg-white px-6 py-3 font-bold text-nh-text hover:bg-nh-sand transition"
              >
                Clear answers
              </button>
              <button
                type="button"
                onClick={() => submitQuiz()}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-nh-primary text-white font-extrabold px-6 py-3 hover:bg-nh-primary-light transition shadow-nh-soft"
              >
                <CheckCircle2 size={18} /> Submit quiz & save
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
