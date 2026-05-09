import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: '/images/igbo12.png',
    title: 'Rooted Identity. Living Culture.',
    description:
      'Explore Igbo, Yoruba, Hausa narratives with depth—then personalize your dashboard with onboarding that feels like dialogue.',
    cta: 'Get Started',
    to: '/register',
  },
  {
    image: '/images/y1.png',
    title: 'Practice that honors tone & respect',
    description:
      'Beginner staples first. Intermediate / advanced taps AI-assisted packs so learning stays fresh—not frozen in static drills.',
    cta: 'Explore Tribes',
    to: '/explore',
  },
  {
    image: '/images/h.png',
    title: 'A calm interface for diaspora journeys',
    description:
      'Streak tracking, quizzes, tribal culture hubs, curated guides—beautifully arranged without flashy gradients.',
    cta: 'Open Dashboard',
    to: '/dashboard',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 6200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full min-h-[72vh] overflow-hidden bg-nh-primary">
      {slides.map((slide, idx) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-[1100ms] ${
            idx === current ? 'opacity-100 z-20' : 'opacity-0 z-10'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-nh-primary/70" />
          <div className="absolute inset-x-6 bottom-0 top-28 md:top-32 flex items-center justify-center px-6">
            <div className="max-w-5xl mx-auto text-center space-y-6 text-white relative z-30">
              <div className="inline-flex items-center rounded-full border border-white/20 bg-black/35 px-4 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-white/80">
                Diaspora-ready · Earth-tone UI
              </div>
              <h1 className="text-[32px] sm:text-[44px] md:text-[60px] font-black tracking-tighter leading-[1.02] drop-shadow-[0_2px_35px_rgb(28_25_23/0.35)]">
                {slide.title}
              </h1>
              <p className="text-base md:text-xl text-white/92 max-w-3xl mx-auto leading-relaxed">
                {slide.description}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-3">
                <Link
                  to="/register"
                  className="inline-flex px-8 py-3 rounded-2xl font-black bg-nh-accent hover:bg-nh-accent-light text-nh-text transition shadow-[0_10px_30px_rgb(92_61_46/0.35)] text-sm md:text-[15px]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-4 z-[40] flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all ${i === current ? 'bg-nh-accent w-10' : 'bg-white/45 w-2.5'}`}
          />
        ))}
      </div>
    </div>
  );
}
