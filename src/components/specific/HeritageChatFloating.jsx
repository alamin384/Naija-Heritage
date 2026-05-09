import React, { useState } from 'react';
import { askHeritage } from '../../api/aiApi';
import { MessageSquare, Sparkles, X } from 'lucide-react';
import toast from 'react-hot-toast';

export function HeritageChatFloating() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Ask about Nigerian tribes, greetings, etiquette, diaspora reconnecting paths, etc.',
    },
  ]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    const msg = input.trim();
    if (!msg) return;

    const nextHuman = [...messages, { role: 'user', text: msg }];
    setMessages(nextHuman);
    setInput('');
    setLoading(true);

    try {
      const data = await askHeritage(msg);
      setMessages((m) => [...m, { role: 'assistant', text: data.reply }]);
      toast.success('Answer ready');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'AI unavailable right now.');
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          text: 'Sorry—heritage assistant is unavailable. Please try again shortly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open ? (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl bg-nh-parchment shadow-nh-soft-lg border border-nh-border overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-nh-primary text-nh-parchment">
            <div className="flex items-center gap-2 font-semibold">
              <Sparkles size={18} /> Heritage AI
            </div>
            <button type="button" aria-label="Close chat" className="p-2 rounded-lg hover:bg-white/10" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="h-80 overflow-auto p-4 space-y-3 bg-white">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-8 bg-nh-accent/15 border border-nh-border text-nh-text'
                    : 'mr-6 bg-nh-sand border border-nh-border text-nh-muted'
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading ? <div className="text-sm text-nh-muted italic">Thinking…</div> : null}
          </div>

          <div className="p-3 border-t border-nh-border flex gap-2 bg-nh-parchment">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
              placeholder="Ask a heritage question..."
              className="flex-1 rounded-xl bg-white px-3 py-2 border border-nh-border outline-none focus:ring-2 focus:ring-nh-accent/55 text-sm text-nh-text"
            />
            <button
              type="button"
              onClick={() => send()}
              disabled={loading}
              className="rounded-xl bg-nh-accent text-nh-text px-3 py-2 text-sm font-bold hover:bg-nh-accent-light transition disabled:opacity-50"
            >
              Send
            </button>
          </div>

          <div className="px-3 pb-3 text-[11px] text-nh-muted border-t border-nh-border pt-3 bg-white">
            AI outputs can be imperfect—verify culturally sensitive topics when needed.
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((x) => !x)}
        className="rounded-full shadow-nh-soft-lg px-5 py-3 bg-nh-primary text-white font-semibold hover:bg-black/95 transition inline-flex items-center gap-2"
      >
        <MessageSquare size={18} /> Ask Heritage AI
      </button>
    </div>
  );
}
