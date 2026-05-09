import React from 'react';
import GuideCard from '../components/specific/GuideCard';
import guidesData from '../data/guides';
import { Sparkles, Users } from 'lucide-react';

export default function RootsGuidesPage() {
  return (
    <div className="bg-nh-cream pb-24">
      <div className="border-b border-nh-border bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="inline-flex rounded-full border border-nh-border bg-nh-parchment px-4 py-1 text-[11px] font-black tracking-[0.28em] uppercase text-nh-muted mb-6">
            Cultural wayfinders
          </div>
          <h1 className="text-[40px] md:text-[56px] font-black text-nh-primary tracking-tight leading-[1.05]">
            Guides with warmth & rigor
          </h1>
          <p className="mt-6 text-lg md:text-xl text-nh-muted max-w-3xl leading-relaxed">
            Meet conceptual experts—portraits built to echo how real curators, linguists, and storytellers move through Nigerian cultural questions.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guidesData.map((g) => (
            <div key={g.id} className="rounded-[30px] border border-nh-border bg-white shadow-sm hover:shadow-md transition">
              <GuideCard guide={g} />
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[36px] border border-nh-border bg-nh-primary text-white p-10 md:p-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-black tracking-[0.28em] uppercase text-white/70">
                <Users size={16} /> Community signal
              </div>
              <div className="mt-4 text-3xl md:text-4xl font-black tracking-tight">Become a guide (future)</div>
              <p className="mt-4 text-white/85 leading-relaxed">
                We’ll open submission flows for verified cultural practitioners, oral historians, and chefs who want to host micro-sessions.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 border border-white/15 p-6 min-w-[240px]">
              <div className="flex items-center gap-2 font-black text-nh-accent-light">
                <Sparkles size={18} /> Early access
              </div>
              <p className="mt-3 text-sm text-white/90">
                Email <span className="font-bold">roots@discovery.ng</span> with your specialty + portfolio link.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
