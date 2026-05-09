import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TribeCard from '../components/specific/TribeCard';
import tribesData from '../data/tribes';
import HeroCarousel from '../components/layout/HeroCarousel';
import HeritageAskSection from '../components/specific/HeritageAskSection';
import { UserPlus, Compass, BookOpen, Award, Landmark, Library } from 'lucide-react';

const proverbBook = [
  {
    proverb: 'The earth remembers the feet that danced on her—ancestors included.',
    tribe: 'Heritage refrain',
  },
  {
    proverb: 'Listening first is hospitality in spoken form.',
    tribe: 'Teaching across Nigerian homes',
  },
  {
    proverb: 'A story shared twice becomes a lineage kept.',
    tribe: 'Community wisdom',
  },
];

const previews = [
  {
    tribe: 'Igbo',
    items: ['Ndewo (Welcome)', 'Dalu (Thank you)'],
    to: '/learn/igbo?level=beginner',
  },
  {
    tribe: 'Yoruba',
    items: ['Báwo ni (Hello)', 'Ó ṣé (Thanks)'],
    to: '/learn/yoruba?level=beginner',
  },
  {
    tribe: 'Hausa',
    items: ['Sannu (Hello)', 'Na gode (Thank you)'],
    to: '/learn/hausa?level=beginner',
  },
];

export default function HomePage() {
  const [proverbi, setProverbi] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setProverbi((i) => (i + 1) % proverbBook.length), 8200);
    return () => clearInterval(iv);
  }, []);

  const stats = [
    ['3', 'major tribes spotlighted'],
    ['500+', 'words scaffold inc. AI-assisted packs'],
    ['50+', 'guided pulses (lessons • quizzes • culture dives)'],
  ];

  const featured = tribesData.slice(0, 3);

  return (
    <div className="bg-nh-cream text-nh-text pb-24">
      <HeroCarousel />

      <div className="border-y border-nh-border bg-nh-primary-light/14">
        <div className="max-w-5xl mx-auto px-6 py-7 text-center">
          <blockquote className="text-base md:text-lg font-semibold text-nh-primary leading-relaxed italic">
            “Rooted learning feels slow until you realise it’s rewriting your inner compass daily.” — Heritage teaching refrain
          </blockquote>
          <div className="flex justify-center pt-6">
            <div className="h-[3px] w-16 rounded-full bg-nh-accent" />
          </div>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-[36px] border border-nh-border bg-nh-parchment p-12 text-center shadow-nh-soft">
          <Landmark size={42} strokeWidth={1.4} className="mx-auto text-nh-accent mb-6" />
          <h3 className="text-4xl md:text-[42px] font-black text-nh-primary mb-8 tracking-tight">
            Connecting you thoughtfully to lineage
          </h3>
          <p className="text-lg md:text-xl text-nh-muted mx-auto leading-relaxed max-w-3xl">
            Museums archive objects—this Hub archives rhythms: naming lines, tonal etiquette, ceremonial pacing, diaspora FAQs.
          </p>
          <div className="flex flex-wrap gap-6 justify-center mt-14 border-t border-nh-border pt-14">
            {stats.map(([n, lbl]) => (
              <div key={lbl} className="rounded-3xl px-10 py-6 bg-white border border-nh-border shadow-sm">
                <div className="text-4xl font-black text-nh-primary">{n}</div>
                <div className="font-black uppercase text-[11px] tracking-[0.22em] text-nh-muted mt-3">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-[40px] md:text-[52px] font-black text-nh-primary mb-8 tracking-tight">
            Nigeria’s living chapters
          </h2>
          <p className="text-xl text-nh-muted mx-auto leading-relaxed max-w-3xl">
            Each tribe hub blends story, symbolism, gastronomy—and future audio storytelling placeholders.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {featured.map((tribe) => (
            <TribeCard key={tribe.id} tribe={tribe} />
          ))}
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-5 border-t border-nh-border pt-16">
          <Link
            to="/register"
            className="px-11 py-[15px] bg-nh-accent text-nh-text font-black rounded-[20px] shadow-nh-soft hover:bg-nh-accent-light uppercase tracking-[0.12em]"
          >
            Get Started
          </Link>
          <Link
            to="/explore"
            className="px-11 py-[15px] border-[3px] border-nh-primary rounded-[20px] font-black text-nh-primary uppercase tracking-[0.12em] bg-white hover:bg-nh-primary hover:text-white shadow-sm transition"
          >
            Explore tribes
          </Link>
          <Link
            to="/learn-language"
            className="px-11 py-[15px] rounded-[20px] font-black bg-nh-secondary text-white uppercase tracking-[0.12em] hover:bg-white hover:text-nh-secondary hover:border hover:border-nh-secondary transition shadow-sm border border-transparent"
          >
            Preview learning
          </Link>
        </div>
      </section>

      <section className="border-t border-nh-border bg-nh-sand/55 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-8 pb-14 border-b border-nh-border mb-14">
            <div className="max-w-4xl">
              <Library className="text-nh-primary mb-4" strokeWidth={1.75} />
              <h4 className="text-4xl font-black text-nh-primary mb-6 tracking-tight">Structured journey</h4>
              <p className="text-lg md:text-xl text-nh-muted leading-relaxed">
                Register → nuanced onboarding → personalized dashboard streaks → AI-assisted intermediate vocabulary (when configured).
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-10 md:divide-x md:divide-dashed divide-nh-border">
            <div className="md:px-7 text-center">
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[22px] bg-nh-primary/10 text-nh-primary shadow-inner border border-white">
                <UserPlus strokeWidth={1.85} />
              </div>
              <h5 className="text-lg font-black text-nh-primary mb-3">Secure account</h5>
              <p className="text-sm md:text-[15px] leading-relaxed text-nh-muted">
                bcrypt-strength passwords • rotating JWT refreshes tucked in cookies.
              </p>
            </div>
            <div className="md:px-7 text-center">
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[22px] bg-nh-accent/25 text-nh-primary shadow-inner border border-white">
                <Compass strokeWidth={1.85} />
              </div>
              <h5 className="text-lg font-black text-nh-primary mb-3">Orient yourself</h5>
              <p className="text-sm md:text-[15px] leading-relaxed text-nh-muted">
                Tribes • interests • goals • audio prefs shape every recommendation ribbon.
              </p>
            </div>
            <div className="md:px-7 text-center">
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[22px] bg-nh-secondary/15 text-nh-primary shadow-inner border border-white">
                <BookOpen strokeWidth={1.85} />
              </div>
              <h5 className="text-lg font-black text-nh-primary mb-3">Learn + quiz</h5>
              <p className="text-sm md:text-[15px] leading-relaxed text-nh-muted">
                Speech synthesis scaffolding + deliberate wrong-answer choreography for memory.
              </p>
            </div>
            <div className="md:px-7 text-center">
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[22px] bg-nh-secondary-light/35 text-white shadow-inner border border-white">
                <Award strokeWidth={1.85} />
              </div>
              <h5 className="text-lg font-black text-nh-primary mb-3">Stay returning</h5>
              <p className="text-sm md:text-[15px] leading-relaxed text-nh-muted">
                Streaks + badges + dashboards that applaud micro-wins—not empty metrics alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-nh-border">
        <div className="mb-14 text-center">
          <h3 className="text-[38px] font-black text-nh-primary mb-6 tracking-tight">Micro phrase tasting</h3>
          <p className="text-lg text-nh-muted max-w-2xl mx-auto">
            Before onboarding, skim three linguistic temperaments—from tonal Yoruba to northern Hausa flow.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 md:divide-x md:divide-dashed divide-nh-border">
          {previews.map((p, i) => (
            <div key={p.tribe} className={`${i !== previews.length - 1 ? '' : ''}`}>
              <article className="md:px-8">
                <Link
                  className="block rounded-[34px] border border-nh-border hover:border-nh-accent bg-white p-9 hover:shadow-lg transition hover:-translate-y-1 shadow-sm"
                  to={p.to}
                >
                  <div className="text-3xl font-black pb-10 mb-8 border-b-4 border-double border-nh-border text-nh-primary">
                    {p.tribe}
                  </div>
                  <div className="space-y-5 text-lg md:text-xl">
                    {p.items.map((it) => (
                      <div className="flex gap-5 border-b border-nh-border/60 pb-5 last:border-0 last:pb-0">
                        <div className="h-12 w-[5px] rounded-full shrink-0 bg-nh-accent" />
                        <div className="font-semibold leading-snug text-nh-text">{it}</div>
                      </div>
                    ))}
                  </div>
                  <span className="mt-10 inline-flex text-sm font-black text-nh-secondary uppercase tracking-[0.18em]">
                    Open sample →
                  </span>
                </Link>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-8 py-24">
        <div className="relative rounded-[36px] border border-nh-border bg-white p-10 shadow-nh-soft">
          <div className="pointer-events-none select-none font-serif text-[120px] font-black text-nh-accent/15 absolute -top-4 left-6 leading-none">
            “
          </div>
          <p className="text-center text-[24px] md:text-[34px] font-black italic text-nh-primary px-12 leading-snug pb-14">
            {proverbBook[proverbi].proverb}
          </p>
          <cite className="mt-14 block tracking-[0.28em] text-[11px] font-black uppercase text-nh-accent text-center border-t border-double border-nh-border pt-[22px]">
            {proverbBook[proverbi].tribe}
          </cite>
          <div className="mt-10 flex gap-6 justify-between max-w-xl mx-auto">
            <button
              type="button"
              className="flex-1 rounded-2xl border border-nh-border px-8 py-[14px] text-base font-black text-nh-text hover:bg-nh-parchment uppercase tracking-[0.2em]"
              onClick={() =>
                setProverbi((i) => (i - 1 + proverbBook.length) % proverbBook.length)
              }
            >
              Prev
            </button>
            <button
              type="button"
              className="flex-1 rounded-2xl bg-nh-primary hover:bg-nh-primary-light px-8 py-[14px] font-black uppercase tracking-[0.2em] text-white transition"
              onClick={() => setProverbi((i) => (i + 1) % proverbBook.length)}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-5xl px-10 mx-auto pt-8 pb-8">
        <HeritageAskSection />
      </section>

      <section className="max-w-6xl px-10 mx-auto text-center pb-16">
        <h3 className="text-4xl md:text-[48px] font-black text-nh-primary mb-10 tracking-tight">
          Roots ready—step across the doorway
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="inline-flex px-14 py-[18px] rounded-[26px] font-black bg-nh-accent hover:bg-nh-accent-light uppercase tracking-[0.2em]"
          >
            Start free onboarding
          </Link>
          <Link
            to="/about"
            className="inline-flex px-14 py-[18px] rounded-[26px] font-black border border-nh-border bg-white hover:bg-nh-sand uppercase tracking-[0.2em]"
          >
            Read our story
          </Link>
        </div>
      </section>
    </div>
  );
}
