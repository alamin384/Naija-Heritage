import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full rounded-3xl border border-nh-border bg-white p-10 text-center shadow-nh-soft">
        <div className="text-[11px] font-black tracking-[0.3em] text-nh-accent uppercase mb-3">404</div>
        <h1 className="text-3xl md:text-4xl font-black text-nh-primary mb-4 tracking-tight">Page not found</h1>
        <p className="text-sm text-nh-muted mb-8 leading-relaxed">
          That route doesn’t exist in this heritage map. Try returning home or browsing tribes.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-2xl bg-nh-primary text-white font-extrabold px-6 py-3 text-sm hover:bg-nh-primary-light transition"
          >
            Home
          </Link>
          <Link
            to="/explore"
            className="rounded-2xl border border-nh-border bg-white font-extrabold px-6 py-3 text-sm hover:bg-nh-sand transition"
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}
