import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Landmark,
  Languages,
  ScrollText,
  UtensilsCrossed,
  Tag,
  Sprout,
  TreePine,
  BookOpen,
  MessageCircle,
  GraduationCap,
  Compass,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { saveOnboarding } from '../../api/userApi';

const tribes = [
  { id: 'igbo', name: 'Igbo', tag: 'East (and global diaspora)' },
  { id: 'yoruba', name: 'Yoruba', tag: 'West (and diaspora hubs)' },
  { id: 'hausa', name: 'Hausa', tag: 'North (and diaspora hubs)' },
  { id: 'others', name: 'Others', tag: 'Expanding regions soon' },
];

const interests = [
  { id: 'language', label: 'Language learning', icon: Languages },
  { id: 'culture', label: 'Culture & traditions', icon: Landmark },
  { id: 'history', label: 'History', icon: ScrollText },
  { id: 'food', label: 'Food', icon: UtensilsCrossed },
  { id: 'names', label: 'Names & meanings', icon: Tag },
];

const goals = [
  { id: 'learn_basics', label: 'Learn basics', icon: BookOpen },
  { id: 'speak_fluently', label: 'Speak fluently', icon: MessageCircle },
  { id: 'teach_others', label: 'Teach others', icon: GraduationCap },
  { id: 'explore', label: 'Just explore', icon: Compass },
];

const levels = [
  { id: 'beginner', label: 'Beginner', hint: 'Greetings & essentials', icon: Sprout },
  { id: 'intermediate', label: 'Intermediate', hint: 'Everyday phrases & stories', icon: Landmark },
  { id: 'advanced', label: 'Advanced', hint: 'Proverbs, nuance & depth', icon: TreePine },
];

function ToggleChip({ active, label, subtitle, Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-2xl border px-4 py-4 shadow-sm hover:shadow-md transition relative ${
        active ? 'border-nh-accent bg-nh-accent/10' : 'border-nh-border bg-white'
      }`}
    >
      <div className="flex gap-4">
        <div
          className={`h-12 w-12 rounded-xl flex items-center justify-center ${
            active ? 'bg-nh-primary text-white' : 'bg-nh-sand text-nh-primary'
          }`}
        >
          <Icon size={20} />
        </div>
        <div className="flex-1">
          <div className="font-bold text-nh-text">{label}</div>
          {subtitle ? <div className="text-sm text-nh-muted mt-1">{subtitle}</div> : null}
        </div>
        <div
          className={`h-7 w-7 rounded-full border flex items-center justify-center ${
            active ? 'bg-nh-primary border-nh-primary text-white' : 'border-nh-border bg-white text-transparent'
          }`}
        >
          <Check size={16} />
        </div>
      </div>
    </button>
  );
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [step, setStep] = useState(0);
  const [selectedTribes, setSelectedTribes] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [languageLevel, setLanguageLevel] = useState('beginner');
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [saving, setSaving] = useState(false);

  const totalSteps = 5;

  const progress = useMemo(() => Math.round(((step + 1) / totalSteps) * 100), [step]);

  const toggleIn = (arr, id, setter) =>
    setter(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

  const next = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const finish = async () => {
    try {
      setSaving(true);
      await saveOnboarding({
        tribes: selectedTribes,
        interests: selectedInterests,
        languageLevel,
        goals: selectedGoals,
        audioEnabled,
      });
      await refreshUser();
      toast.success('Profile saved. Welcome home.');
      navigate('/dashboard', { replace: true });
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Could not save onboarding.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-nh-cream text-nh-text">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-nh-muted">Onboarding</div>
            <div className="text-2xl md:text-3xl font-black text-nh-primary mt-2">Let's shape your heritage path</div>
            <div className="text-sm text-nh-muted mt-2">
              This helps us recommend lessons, culture pages, and practical next steps.
            </div>
          </div>
          <div className="text-sm font-bold text-nh-primary bg-nh-parchment border border-nh-border rounded-2xl px-4 py-2">
            {progress}%
          </div>
        </div>

        <div className="mt-6 h-2 bg-nh-sand rounded-full overflow-hidden border border-nh-border">
          <div className="h-full bg-nh-accent" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div
                key="s0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-lg font-extrabold">Step 1 — Which tribe(s) are you connected to?</div>
                <div className="text-sm text-nh-muted">Multi-select is allowed.</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {tribes.map((t) => (
                    <ToggleChip
                      key={t.id}
                      active={selectedTribes.includes(t.id)}
                      label={t.name}
                      subtitle={t.tag}
                      Icon={Compass}
                      onClick={() => toggleIn(selectedTribes, t.id, setSelectedTribes)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}

            {step === 1 ? (
              <motion.div
                key="s1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-lg font-extrabold">Step 2 — What interests you most?</div>
                <div className="space-y-3">
                  {interests.map((it) => (
                    <ToggleChip
                      key={it.id}
                      active={selectedInterests.includes(it.id)}
                      label={it.label}
                      subtitle={null}
                      Icon={it.icon}
                      onClick={() => toggleIn(selectedInterests, it.id, setSelectedInterests)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}

            {step === 2 ? (
              <motion.div
                key="s2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-lg font-extrabold">Step 3 — What's your language skill level?</div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {levels.map((lv) => {
                    const LvIcon = lv.icon;
                    return (
                    <button
                      key={lv.id}
                      type="button"
                      onClick={() => setLanguageLevel(lv.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        languageLevel === lv.id
                          ? 'border-nh-accent bg-nh-accent/10'
                          : 'border-nh-border bg-white'
                      }`}
                    >
                      <div className="h-12 w-12 rounded-xl bg-nh-sand text-nh-primary flex items-center justify-center">
                        <LvIcon size={20} />
                      </div>
                      <div className="mt-3 font-bold">{lv.label}</div>
                      <div className="text-sm text-nh-muted mt-1">{lv.hint}</div>
                    </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : null}

            {step === 3 ? (
              <motion.div
                key="s3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-lg font-extrabold">Step 4 — Why are you here?</div>
                <div className="space-y-3">
                  {goals.map((g) => (
                    <ToggleChip
                      key={g.id}
                      active={selectedGoals.includes(g.id)}
                      label={g.label}
                      subtitle={null}
                      Icon={g.icon}
                      onClick={() => toggleIn(selectedGoals, g.id, setSelectedGoals)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}

            {step === 4 ? (
              <motion.div
                key="s4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="text-lg font-extrabold">Step 5 — Enable pronunciation practice?</div>
                <div className="text-sm text-nh-muted">
                  We'll highlight audio-friendly lessons and future repeat-after-me flows.
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAudioEnabled(true)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      audioEnabled ? 'border-nh-accent bg-nh-accent/10' : 'border-nh-border bg-white'
                    }`}
                  >
                    <div className="font-extrabold text-lg">Yes</div>
                    <div className="text-sm text-nh-muted mt-2">Recommended for faster listening growth.</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioEnabled(false)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      !audioEnabled ? 'border-nh-accent bg-nh-accent/10' : 'border-nh-border bg-white'
                    }`}
                  >
                    <div className="font-extrabold text-lg">Not now</div>
                    <div className="text-sm text-nh-muted mt-2">You can enable this later in Profile.</div>
                  </button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="rounded-xl border border-nh-border bg-white px-5 py-3 font-bold text-nh-text disabled:opacity-40"
          >
            Back
          </button>

          {step < totalSteps - 1 ? (
            <button
              type="button"
              onClick={() => {
                if (step === 0 && selectedTribes.length === 0) return toast.error('Pick at least one tribe.');
                if (step === 1 && selectedInterests.length === 0) return toast.error('Pick at least one interest.');
                if (step === 3 && selectedGoals.length === 0) return toast.error('Pick at least one goal.');
                next();
              }}
              className="rounded-xl bg-nh-primary hover:bg-nh-primary-light text-white px-6 py-3 font-extrabold transition"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={finish}
              className="rounded-xl bg-nh-accent hover:bg-nh-accent-light text-nh-text px-6 py-3 font-black transition shadow-nh-soft disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Go to dashboard'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
