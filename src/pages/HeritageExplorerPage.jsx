import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TribeCard from '../components/specific/TribeCard';
import tribesData from '../data/tribes';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Search, Shuffle } from 'lucide-react';

export default function HeritageExplorerPage() {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return tribesData;
    return tribesData.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        (t.tagline || '').toLowerCase().includes(s) ||
        (t.funFacts || []).some((f) => f.toLowerCase().includes(s))
    );
  }, [q]);

  const proverbPool = tribesData.flatMap((t) =>
    (t.funFacts || []).slice(0, 2).map((f) => ({ f, tribe: t.name }))
  );

  const funFactAll = tribesData.flatMap((t) =>
    (t.funFacts || []).map((x) => ({ x, tribe: t.name }))
  );

  const slick = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4200,
  };

  return (
    <div className="bg-nh-cream text-nh-text pb-24">
      <div className="border-b border-nh-border bg-nh-primary py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:text-left text-center">
          <div className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-4 py-1 text-[11px] font-black tracking-[0.28em] text-white/75 uppercase mb-6">
            Curated dossiers
          </div>
          <h1 className="text-[38px] md:text-[62px] font-black tracking-tighter text-white leading-[1.05]">
            Explore your heritage
          </h1>
          <p className="mt-6 max-w-2xl text-white/87 text-lg leading-relaxed mx-auto md:mx-0">
            Search symbolism, cuisines, timelines, and quirks — then descend into richly illustrated profiles.
          </p>
          <div className="mt-10 max-w-xl mx-auto md:mx-0 rounded-3xl bg-white p-5 border border-white/50 shadow-xl">
            <div className="flex items-center gap-3 px-4 py-2 border border-nh-border rounded-2xl bg-nh-parchment">
              <Search size={18} className="text-nh-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder='Try “durbar”, “Igbo-Ukwu”, “adire”, “Ife bronze”…'
                className="w-full bg-transparent outline-none text-sm text-nh-text placeholder:text-nh-muted"
              />
            </div>
            <button
              type="button"
              className="mt-3 text-xs font-bold text-nh-muted underline"
              onClick={() => setQ('')}
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 rounded-[34px] border border-nh-border bg-white p-10 shadow-sm">
            <div className="flex items-start justify-between gap-6 mb-10">
              <div>
                <div className="text-xs uppercase font-black tracking-[0.3em] text-nh-accent">Tribes gallery</div>
                <div className="text-4xl md:text-[42px] font-black text-nh-primary mt-4 tracking-tight">Pick a doorway</div>
              </div>
              <div className="text-sm font-bold text-nh-muted">{filtered.length} tribe(s)</div>
            </div>
            <div className="grid sm:grid-cols-2 gap-10">{filtered.map((t) => <TribeCard key={t.id} tribe={t} />)}</div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="rounded-[34px] border border-nh-border bg-nh-parchment p-8 shadow-sm">
              <div className="flex justify-between gap-4 items-start">
                <div className="text-lg font-black text-nh-primary mb-6">Regional snapshot</div>
                <Shuffle className="opacity-55 shrink-0" strokeWidth={1.65} />
              </div>
              <ul className="space-y-4 text-sm md:text-[15px] leading-relaxed text-nh-muted border-t border-nh-border pt-7">
                <li>
                  <strong className="text-nh-primary">North</strong> — trade languages, Quranic rhythms, kinetic Durbar arenas.
                </li>
                <li>
                  <strong className="text-nh-primary">West</strong> — kingdom courts, beaded crowns, Oríkì tonal praise.
                </li>
                <li>
                  <strong className="text-nh-primary">East</strong> — dispersed excellence, apprentice guild mentorship, masked masquerade theater.
                </li>
              </ul>
              <Link
                to="/register"
                className="mt-8 inline-flex w-full justify-center rounded-2xl bg-nh-accent hover:bg-nh-accent-light px-6 py-3 font-black text-sm uppercase tracking-[0.2em] text-nh-text transition shadow-nh-soft"
              >
                Personalize journeys
              </Link>
            </div>

            <div className="rounded-[34px] border border-nh-border bg-white p-8 shadow-sm">
              <div className="text-lg font-black text-nh-primary pb-8 border-b border-double border-nh-border mb-8">
                Did-you-know reel
              </div>
              <Slider {...slick}>
                {funFactAll.map((fact, idx) => (
                  <figure key={`${fact.tribe}-${idx}`} className="px-1 min-h-[120px]">
                    <blockquote className="text-[15px] font-semibold text-nh-text leading-snug">{fact.x}</blockquote>
                    <figcaption className="mt-6 text-[11px] uppercase font-black tracking-[0.38em] text-nh-accent">
                      {fact.tribe}
                    </figcaption>
                  </figure>
                ))}
              </Slider>
            </div>

            <div className="rounded-[34px] border border-nh-border bg-nh-primary text-white p-10 shadow-lg">
              <div className="text-xs uppercase font-black tracking-[0.3em] text-white/70 mb-6">Popular proverbs carousel</div>
              <Slider {...slick}>
                {proverbPool.map((p, i) => (
                  <div key={`${p.tribe}-${i}`} className="px-2 min-h-[120px]">
                    <p className="text-lg font-semibold leading-relaxed italic text-white">{p.f}</p>
                    <p className="mt-6 font-black uppercase text-[11px] tracking-[0.28em] text-nh-accent-light">{p.tribe}</p>
                  </div>
                ))}
              </Slider>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
