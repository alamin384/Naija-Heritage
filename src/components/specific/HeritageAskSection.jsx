import React, { useState } from 'react';
import { Sparkles, SendHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import { askHeritage } from '../../api/aiApi';

const chips = [
  'Explain Igbo greetings respectfully.',
  'What happens at a Yoruba wedding?',
  'Why is Hausa dye-pit craftsmanship famous?',
];

export default function HeritageAskSection() {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    const msg = prompt.trim();
    if (msg.length < 4) return toast.error('Type a fuller question.');
    setLoading(true);
    setReply('');
    try {
      const data = await askHeritage(msg);
      setReply(data.reply || '');
      toast.success('Answer ready');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'AI temporarily unavailable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[32px] border border-nh-border bg-nh-primary text-nh-parchment p-10 shadow-nh-soft-lg">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex gap-3 items-center text-xs tracking-[0.25em] font-black uppercase text-white/70 mb-6">
          <Sparkles size={16} className="text-nh-accent-light" /> Ask about your heritage
        </div>
        <h2 className="text-4xl md:text-[44px] font-black tracking-tight leading-snug mb-8">
          A gentle cultural coach—focused on Nigerian context
        </h2>

        <div className="flex flex-wrap gap-2 mb-6">
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setPrompt(c)}
              className="rounded-full px-5 py-2 text-xs md:text-[13px] font-bold bg-white/10 hover:bg-white/15 border border-white/15 transition"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[26px] p-6 text-nh-text shadow-[0_20px_40px_rgb(92_61_46/0.25)]">
          <textarea
            value={prompt}
            placeholder="Eg. Help me reconcile mixed heritage politely with Igbo elders…"
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full rounded-xl border border-nh-border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-nh-accent/45 min-h-[100px]"
          />
          <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="text-[11px] text-nh-muted max-w-xl leading-relaxed">
              AI may be wrong on sensitive lineage claims—consult community elders alongside digital tools.
            </div>
            <button
              type="button"
              onClick={() => send()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-nh-accent hover:bg-nh-accent-light px-6 py-3 font-black text-nh-text text-sm md:text-[15px] transition disabled:opacity-50 shrink-0"
            >
              {loading ? 'Thinking…' : 'Ask'}
              {!loading ? <SendHorizontal size={18} /> : null}
            </button>
          </div>

          {reply ? (
            <div className="mt-6 rounded-2xl bg-nh-sand border border-nh-border p-5 leading-relaxed text-sm text-nh-muted whitespace-pre-wrap">
              {reply}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
