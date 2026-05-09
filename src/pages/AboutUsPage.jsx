import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Compass, HeartHandshake, Sparkles } from 'lucide-react';

const team = [
  { name: 'Nee Jin', role: 'Content Curator', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Daniel Okafor', role: 'Assistant Frontend Developer', img: 'https://randomuser.me/api/portraits/men/46.jpg' },
  { name: 'Vanessa Eve', role: 'Cultural Researcher', img: 'https://randomuser.me/api/portraits/women/50.jpg' },
];

const faqs = [
  {
    q: 'Is this only for people living in Nigeria?',
    a: 'No. The diaspora is a primary audience—with onboarding tuned for reconnecting thoughtfully.',
  },
  {
    q: 'How should I treat AI vocabulary packs?',
    a: 'Use them as scaffolding, cross-check nuanced claims, especially for ceremonial or spiritual topics.',
  },
  {
    q: 'Will my learning data personalize recommendations?',
    a: 'Yes—streak signals, onboarding choices, tribe focus, quiz accuracy, and skip patterns steer suggestions.',
  },
];

export default function AboutUsPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => {
      setForm({ name: '', email: '', message: '' });
      setSent(false);
    }, 3200);
  };

  return (
    <div className="bg-nh-cream pb-24">
      <section className="border-b border-nh-border bg-nh-primary-light/25">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="text-[11px] font-black uppercase tracking-[0.3em] text-nh-muted mb-4">
            Foundations
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-nh-primary tracking-tight leading-[1.05]">
            About Naija Heritage
          </h1>
          <p className="mt-6 text-lg md:text-xl text-nh-muted max-w-3xl leading-relaxed">
            A digital revival project that pairs museum-grade narration with onboarding, quizzes, dashboards, streaks, and respectful AI scaffolding.
          </p>
          <Link
            to="/register"
            className="mt-10 inline-flex rounded-2xl bg-nh-accent hover:bg-nh-accent-light px-8 py-3 font-black text-sm uppercase tracking-[0.18em]"
          >
            Start onboarding
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-3xl border border-nh-border bg-white p-8">
            <Compass strokeWidth={1.5} className="text-nh-accent" />
            <h3 className="mt-6 text-xl font-black text-nh-primary mb-4">Preserve</h3>
            <p className="text-sm text-nh-muted leading-relaxed">
              Curated tribe dossiers emphasizing nuance, not stereotypes—paired with expandable media galleries.
            </p>
          </div>
          <div className="rounded-3xl border border-nh-border bg-nh-parchment p-8">
            <Sparkles strokeWidth={1.5} className="text-nh-accent" />
            <h3 className="mt-6 text-xl font-black text-nh-primary mb-4">Educate</h3>
            <p className="text-sm text-nh-muted leading-relaxed">
              Guided learning tracks, quizzes, dashboards, streaks—and AI supplementation for restless intermediate learners.
            </p>
          </div>
          <div className="rounded-3xl border border-nh-border bg-white p-8">
            <HeartHandshake strokeWidth={1.5} className="text-nh-accent" />
            <h3 className="mt-6 text-xl font-black text-nh-primary mb-4">Connect</h3>
            <p className="text-sm text-nh-muted leading-relaxed">
              Built so elders, youths, hybrids, diaspora explorers, and teachers can coexist without friction.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-nh-border bg-white">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-black text-nh-primary mb-10 text-center">Our story</h2>
          <div className="space-y-6 text-nh-muted leading-relaxed text-[15px] md:text-[16px]">
            <p>
              <strong className="text-nh-text font-bold">Naija Heritage</strong> began as Roots Discovery—a Lincoln University BIT 6163 React capstone lineage—then evolved toward a full personalization platform combining Express + MongoDB services and a thoughtfully redesigned SPA.
            </p>
            <p>
              Created by <strong className="text-nh-text font-bold">Al-Amin Ibrahim</strong> with collaborators across cultural research & engineering, our north star stays constant: Nigerian heritage deserves interfaces as dignified as the cultures they represent—no flashy gradients masking shallow content.
            </p>
            <p className="font-semibold text-center text-nh-primary text-lg">
              Exploring culture should feel easy, beautiful, and anchored in respect.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start">
          <div className="rounded-3xl border border-nh-border bg-nh-parchment p-8 shadow-sm overflow-hidden">
            <img
              src="/images/founder-placeholder.jpg"
              alt="Founder Al-Amin Ibrahim"
              className="w-full h-72 object-cover rounded-2xl border border-nh-border mb-6"
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=60';
              }}
            />
            <div className="font-black text-xl text-nh-primary">Al-Amin Ibrahim</div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-nh-accent mt-2">Founding steward</div>
            <p className="text-sm text-nh-muted mt-4 leading-relaxed">
              Student of Lincoln University College—pairing diaspora narratives with pragmatic engineering realism.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-black text-nh-primary mb-8">Meet the team</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {team.map((m) => (
                <div key={m.name} className="rounded-3xl border border-nh-border bg-white p-6 text-center shadow-sm">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="w-20 h-20 mx-auto rounded-full object-cover mb-4 border border-nh-border"
                  />
                  <div className="font-bold">{m.name}</div>
                  <div className="text-xs text-nh-muted mt-1">{m.role}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-3xl bg-nh-primary text-white p-8">
              <div className="text-sm font-bold text-white/80 uppercase tracking-[0.2em] mb-3">Partnerships</div>
              <div className="font-black text-xl">roots@discovery.ng</div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  className="inline-flex rounded-2xl bg-nh-accent text-nh-text font-black px-5 py-2 text-sm uppercase tracking-[0.15em]"
                  to="/guides"
                >
                  Browse guides →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-14">
        <h3 className="text-3xl font-black text-nh-primary mb-8 text-center">FAQ</h3>
        <div className="space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-3xl border border-nh-border bg-white p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-nh-primary leading-snug">
                {f.q}
                <ChevronDown size={22} strokeWidth={1.6} className="shrink-0 group-open:rotate-180 transition" />
              </summary>
              <p className="mt-5 text-sm text-nh-muted leading-relaxed border-t border-nh-border pt-5">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-xl mx-auto px-6 pb-10">
        <div className="rounded-3xl border border-nh-border bg-white p-10 shadow-sm">
          <h3 className="text-xl font-black text-center text-nh-primary mb-6">Say hello</h3>
          {sent ? (
            <div className="text-center text-nh-muted font-semibold">Thanks—we’ll reply soon.</div>
          ) : (
            <form className="space-y-5" onSubmit={submit}>
              <input
                required
                value={form.name}
                placeholder="Name"
                className="w-full rounded-2xl border border-nh-border px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/45"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                required
                value={form.email}
                placeholder="Email"
                className="w-full rounded-2xl border border-nh-border px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/45"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                required
                rows={5}
                value={form.message}
                placeholder="Collaboration, corrections, heartfelt notes…"
                className="w-full rounded-2xl border border-nh-border px-4 py-3 outline-none focus:ring-2 focus:ring-nh-accent/45"
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button
                type="submit"
                className="w-full rounded-2xl bg-nh-secondary text-white py-3 font-black uppercase tracking-[0.2em]"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
