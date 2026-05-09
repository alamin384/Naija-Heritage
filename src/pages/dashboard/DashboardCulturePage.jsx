import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Slider from 'react-slick';
import tribesData from '../../data/tribes';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'history', label: 'History' },
  { id: 'language', label: 'Language' },
  { id: 'food', label: 'Food' },
  { id: 'traditions', label: 'Traditions' },
  { id: 'proverbs', label: 'Proverbs' },
];

function ProverbCard({ text }) {
  return (
    <div className="rounded-3xl border border-nh-border bg-nh-parchment p-6">
      <div className="text-lg font-black text-nh-primary leading-snug">“{text}”</div>
      <div className="mt-4 text-sm text-nh-muted">Tap into meaning with elders, books, and slow conversation.</div>
    </div>
  );
}

export default function DashboardCulturePage() {
  const { tribeId } = useParams();
  const [search, setSearch] = useSearchParams();
  const tab = search.get('tab') || 'overview';

  const tribe = tribesData.find((t) => t.id === tribeId);

  const setTab = (id) => {
    const next = new URLSearchParams(search);
    next.set('tab', id);
    setSearch(next);
  };

  const sliderSettings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      speed: 500,
      autoplay: true,
      autoplaySpeed: 3500,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
    }),
    []
  );

  if (!tribe) {
    return (
      <div className="rounded-3xl border border-nh-border bg-white p-10 text-center">
        <div className="font-bold text-nh-primary">Tribe not found.</div>
        <Link className="mt-4 inline-block text-nh-secondary font-bold" to="/dashboard/culture">
          Pick a tribe
        </Link>
      </div>
    );
  }

  const proverbs = tribe.funFacts || [];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-nh-border bg-white overflow-hidden shadow-nh-soft">
        <div className="relative h-56 md:h-72">
          <img src={tribe.imageUrl} alt={tribe.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-nh-primary/55" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
            <div className="text-xs font-bold uppercase tracking-wide text-white/75">Tribe & culture</div>
            <div className="mt-2 text-4xl md:text-5xl font-black tracking-tight">{tribe.name}</div>
            <div className="mt-3 max-w-2xl text-sm text-white/90 leading-relaxed">{tribe.tagline}</div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to={`/dashboard/learn/${tribe.id}?level=beginner`}
                className="rounded-2xl bg-nh-accent text-nh-text font-extrabold px-4 py-2"
              >
                Start language
              </Link>
              <Link to="/explore" className="rounded-2xl bg-white/15 border border-white/25 font-extrabold px-4 py-2">
                Public explore
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-nh-border bg-nh-parchment px-3 py-2 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-2xl px-4 py-2 text-sm font-extrabold transition ${
                  tab === t.id ? 'bg-nh-primary text-white' : 'bg-white text-nh-text border border-nh-border'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'overview' ? (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 rounded-3xl border border-nh-border bg-white p-6">
            <div className="font-black text-2xl text-nh-primary">Mini Wikipedia + museum wall</div>
            <p className="mt-4 text-sm text-nh-muted leading-relaxed">
              This page is designed for deep browsing: history, food, art, and living customs—without noisy gradients.
              Images and audio storytelling can layer in next.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="rounded-3xl border border-nh-border bg-nh-sand p-5">
                <div className="font-extrabold text-nh-primary">Why it matters</div>
                <div className="mt-2 text-sm text-nh-muted">
                  Identity is not a single story—it’s a library of practices, names, meals, and memories.
                </div>
              </div>
              <div className="rounded-3xl border border-nh-border bg-nh-sand p-5">
                <div className="font-extrabold text-nh-primary">How to use it</div>
                <div className="mt-2 text-sm text-nh-muted">
                  Jump tabs, screenshot proverbs for your Notes app, pair with spoken practice in Language Learning.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-nh-border bg-nh-parchment p-6">
            <div className="font-black text-xl text-nh-primary mb-4">Featured images</div>
            <Slider {...sliderSettings}>
              {(tribe.historyImages || []).slice(0, 3).map((src) => (
                <div key={src} className="px-1">
                  <img src={src} alt="" className="rounded-3xl border border-nh-border w-full h-44 object-cover" />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      ) : null}

      {tab === 'history' ? (
        <div className="rounded-3xl border border-nh-border bg-white p-8">
          <div className="font-black text-3xl text-nh-primary mb-6">History & origin</div>
          <p className="whitespace-pre-line text-nh-muted leading-relaxed">{tribe.history?.trim?.()}</p>
          <div className="mt-8 rounded-3xl bg-nh-sand border border-nh-border p-6">
            <Slider {...sliderSettings}>
              {(tribe.historyImages || []).map((src) => (
                <div key={src} className="px-1">
                  <img src={src} alt="" className="rounded-3xl border border-nh-border w-full h-[420px] object-contain bg-white" />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      ) : null}

      {tab === 'language' ? (
        <div className="rounded-3xl border border-nh-border bg-white p-8">
          <div className="font-black text-3xl text-nh-primary mb-4">Language</div>
          <p className="text-sm text-nh-muted max-w-prose mb-8">
            Use the structured learning system for pronunciation and quizzes—this tab is orientation + immersion context.
          </p>
          <Link
            to={`/dashboard/learn/${tribe.id}?level=beginner`}
            className="inline-flex rounded-2xl bg-nh-accent hover:bg-nh-accent-light px-5 py-3 font-black text-sm text-nh-text transition shadow-nh-soft"
          >
            Open lessons →
          </Link>
          <div className="mt-8 rounded-3xl bg-nh-sand border border-nh-border p-6">
            <div className="font-extrabold text-nh-primary mb-3">Starter phrases (preview)</div>
            <div className="space-y-2 text-sm text-nh-muted">
              <div>Greetings, gratitude, introductions, marketplace politeness patterns.</div>
              <div>Best paired with repetition + audio on the learning page.</div>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'food' ? (
        <div className="rounded-3xl border border-nh-border bg-white p-8">
          <div className="font-black text-3xl text-nh-primary mb-6">Food & hospitality</div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 whitespace-pre-line text-nh-muted leading-relaxed">{tribe.food?.trim?.()}</div>
            <div className="space-y-3">
              {(tribe.foodImages || []).map((src) => (
                <img key={src} src={src} alt="" className="rounded-3xl border border-nh-border w-full h-40 object-cover" />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'traditions' ? (
        <div className="rounded-3xl border border-nh-border bg-white p-8">
          <div className="font-black text-3xl text-nh-primary mb-6">Traditions</div>
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <div className="text-sm font-extrabold text-nh-primary uppercase tracking-wide mb-3">Customs</div>
              <p className="whitespace-pre-line text-nh-muted leading-relaxed">{tribe.customs?.trim?.()}</p>
              <div className="mt-8">
                <Slider {...sliderSettings}>
                  {(tribe.customsImages || []).map((src) => (
                    <div key={src} className="px-1">
                      <img src={src} alt="" className="rounded-3xl border border-nh-border w-full h-72 object-cover" />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
            <div>
              <div className="text-sm font-extrabold text-nh-primary uppercase tracking-wide mb-3">Art & symbols</div>
              <p className="whitespace-pre-line text-nh-muted leading-relaxed">{tribe.art?.trim?.()}</p>
              <div className="mt-8">
                <Slider {...sliderSettings}>
                  {(tribe.artImages || []).map((src) => (
                    <div key={src} className="px-1">
                      <img src={src} alt="" className="rounded-3xl border border-nh-border w-full h-72 object-cover" />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'proverbs' ? (
        <div className="space-y-4">
          <div className="rounded-3xl border border-nh-border bg-nh-parchment p-8">
            <div className="font-black text-3xl text-nh-primary">Proverbs (“mini Netflix” pacing)</div>
            <div className="mt-3 text-sm text-nh-muted max-w-prose leading-relaxed">
              These “fun facts” are framed as conversational proverbs—you can memorize one per day like episodes in a playlist.
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {proverbs.map((p) => (
              <ProverbCard key={p} text={p} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
