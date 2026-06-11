import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { explainConcept } from '@/services/geminiService';
import { useVoice } from '@/hooks/useVoice';
import { Sparkles, Volume2, VolumeX, ChevronDown, Loader, Lightbulb, BookOpen, Zap } from 'lucide-react';

const LEVELS = [
  { key: 'simple', label: 'Simple', icon: Lightbulb, desc: "Explain Like I'm 12", color: 'text-green-400' },
  { key: 'advanced', label: 'Advanced', icon: BookOpen, desc: 'Scientific Detail', color: 'text-blue-400' },
  { key: 'analogy', label: 'Analogy', icon: Zap, desc: 'Real-world Comparisons', color: 'text-amber-400' },
];

export default function AiExplainCard({ topic, region, regionName }) {
  const [level, setLevel] = useState('simple');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const { speak, stop, speaking, supported } = useVoice();

  const generate = async (selectedLevel = level) => {
    setLoading(true);
    setExplanation('');
    try {
      const text = await explainConcept(topic, regionName, selectedLevel);
      setExplanation(text);
      setGenerated(true);
    } finally {
      setLoading(false);
    }
  };

  const handleLevelChange = (newLevel) => {
    setLevel(newLevel);
    if (generated) generate(newLevel);
  };

  return (
    <div className="glass border border-violet-500/20 rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">AI Explanation</div>
          <div className="text-xs text-slate-400">Powered by Advanced AI</div>
        </div>
      </div>

      {/* Level selector */}
      <div className="flex gap-2">
        {LEVELS.map(({ key, label, icon: Icon, desc, color }) => (
          <button
            key={key}
            onClick={() => handleLevelChange(key)}
            className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl border transition-all text-xs ${
              level === key
                ? 'border-violet-500/50 bg-violet-500/10 text-white'
                : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className={`w-4 h-4 ${level === key ? color : ''}`} />
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Generate Button */}
      {!generated && (
        <button
          onClick={() => generate()}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium text-sm hover:opacity-90 disabled:opacity-50 transition-all"
        >
          {loading ? (
            <><Loader className="w-4 h-4 animate-spin" /> Generating...</>
          ) : (
            <><Sparkles className="w-4 h-4" /> Generate AI Explanation</>
          )}
        </button>
      )}

      {/* Explanation */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-3 bg-white/5 rounded animate-pulse" style={{ width: `${85 - i * 10}%` }} />
            ))}
          </motion.div>
        )}
        {explanation && !loading && (
          <motion.div key="explanation" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-3">
            <div className="glass-strong rounded-xl p-3 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap border border-white/5">
              {explanation}
            </div>
            <div className="flex gap-2">
              {supported && (
                <button
                  onClick={() => speaking ? stop() : speak(explanation)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-all ${
                    speaking
                      ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                      : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {speaking ? 'Stop' : 'Read Aloud'}
                </button>
              )}
              <button
                onClick={() => generate()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Regenerate
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
