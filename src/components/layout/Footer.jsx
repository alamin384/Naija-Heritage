import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-auto bg-nh-primary text-nh-parchment">
      <div className="mx-auto max-w-7xl px-6 py-12 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-3">
          <div className="text-2xl font-black tracking-tight">Naija Heritage</div>
          <p className="text-sm text-white/80 leading-relaxed max-w-xs">
            A calm, modern doorway into Nigerian tribes, dialects, and lived traditions—with learning tools that reward you for showing up daily.
          </p>
        </div>

        <div className="md:col-span-2 md:col-start-6">
          <div className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Explore</div>
          <div className="flex flex-col gap-2 text-sm font-semibold text-white/85">
            <Link className="hover:text-white hover:underline" to="/explore">
              Tribes
            </Link>
            <Link className="hover:text-white hover:underline" to="/guides">
              Guides
            </Link>
            <Link className="hover:text-white hover:underline" to="/planner">
              Roots Planner
            </Link>
            <Link className="hover:text-white hover:underline" to="/about">
              About
            </Link>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Learning</div>
          <div className="flex flex-col gap-2 text-sm font-semibold text-white/85">
            <Link className="hover:text-white hover:underline" to="/register">
              Get started
            </Link>
            <Link className="hover:text-white hover:underline" to="/dashboard/learn">
              Language hub
            </Link>
          </div>
        </div>

        <div className="md:col-span-3 md:col-start-10 space-y-3">
          <div className="text-xs font-black uppercase tracking-widest text-white/60 mb-2">Say hello</div>
          <a className="text-sm font-bold text-nh-accent-light hover:text-white underline" href="mailto:roots@discovery.ng">
            roots@discovery.ng
          </a>
          <p className="text-xs text-white/70 leading-relaxed">
            Prefer email? Reach out for collaborations, corrections, or content partnerships—we’re building thoughtfully.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-10">
        <div className="border-t border-white/15 pt-8 text-[11px] text-white/60 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div>© {new Date().getFullYear()} Naija Heritage · Built with respect for lineage & nuance.</div>
          <div className="text-white/80 italic max-w-2xl md:text-right">
            “Whatever you cannot find anywhere else appears in unity.” · Heritage wisdom in motion.
          </div>
        </div>
      </div>
    </footer>
  );
}
