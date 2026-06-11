import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateHint } from '@/services/geminiService';
import { useApp } from '@/context/AppContext';
import { CheckCircle, XCircle, Trophy, RotateCcw, Lightbulb, Star, Zap } from 'lucide-react';

export default function QuizEngine({ questions, module, onComplete }) {
  const { addXP, recordQuizScore } = useApp();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [hint, setHint] = useState('');
  const [hintLoading, setHintLoading] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  const q = questions[current];

  const answer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === q.correct;
    if (correct) {
      setScore(s => s + 1);
      addXP(q.xp || 10);
    }
    setResults(r => [...r, { correct, selected: idx, correct_idx: q.correct }]);
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
      setHint('');
    } else {
      const finalScore = score + (selected === q.correct ? 1 : 0);
      recordQuizScore(module, finalScore, questions.length);
      if (finalScore === questions.length) setShowBadge(true);
      setFinished(true);
      onComplete?.(finalScore, questions.length);
    }
  };

  const getHint = async () => {
    setHintLoading(true);
    try {
      const h = await generateHint(q.question, module);
      setHint(h);
    } finally {
      setHintLoading(false);
    }
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setAnswered(false);
    setScore(0); setResults([]); setFinished(false); setHint('');
  };

  if (finished) {
    const pct = Math.round(((score) / questions.length) * 100);
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="glass border border-violet-500/20 rounded-2xl p-6 text-center space-y-6">
        {showBadge && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}
            className="text-6xl">🏆</motion.div>
        )}
        <div>
          <div className="text-4xl font-bold font-display gradient-text-blue">{pct}%</div>
          <div className="text-slate-400 mt-1">
            {score} / {questions.length} correct
          </div>
        </div>
        <div className={`text-lg font-semibold ${
          pct >= 80 ? 'text-green-400' : pct >= 60 ? 'text-amber-400' : 'text-red-400'
        }`}>
          {pct >= 80 ? '🌟 Excellent! Badge Earned!' : pct >= 60 ? '👍 Good effort!' : '💪 Keep practicing!'}
        </div>

        {/* Result dots */}
        <div className="flex justify-center gap-2">
          {results.map((r, i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
              r.correct ? 'bg-green-500/20 border border-green-500/50' : 'bg-red-500/20 border border-red-500/50'
            }`}>
              {r.correct ? '✓' : '✗'}
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={restart}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all">
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="glass border border-violet-500/20 rounded-3xl p-6 lg:p-8 space-y-6 flex flex-col h-full shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20">
            <Trophy className="w-6 h-6 text-amber-400" />
          </div>
          <span className="text-lg font-bold text-slate-200">Interactive Quiz</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{current + 1}/{questions.length}</span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-all ${
                i < current ? 'bg-violet-500' : i === current ? 'bg-cyan-400' : 'bg-white/10'
              }`} />
            ))}
          </div>
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <div className="text-sm font-medium text-white leading-relaxed mb-4">
            {q.question}
          </div>

          {/* Options */}
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              let style = 'border-white/30 bg-white/5 text-white font-medium hover:border-violet-400 hover:bg-violet-500/20 shadow-sm';
              if (answered) {
                if (i === q.correct) style = 'border-green-400 bg-green-500/20 text-green-300 font-bold';
                else if (i === selected) style = 'border-red-400 bg-red-500/20 text-red-300 font-bold';
                else style = 'border-white/10 text-slate-400 opacity-60';
              }
              return (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  disabled={answered}
                  className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border text-sm transition-all ${style}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 transition-all ${
                    answered && i === q.correct ? 'border-green-400 bg-green-500/30 text-white' :
                    answered && i === selected ? 'border-red-400 bg-red-500/30 text-white' :
                    'border-white/40 bg-white/10 text-white'
                  }`}>
                    {answered && i === q.correct ? <CheckCircle className="w-4 h-4 text-green-400" /> :
                     answered && i === selected ? <XCircle className="w-4 h-4 text-red-400" /> :
                     String.fromCharCode(65 + i)}
                  </div>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation after answer */}
          <AnimatePresence>
            {answered && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 p-3 rounded-xl glass-strong border border-white/10 text-xs text-slate-300 leading-relaxed">
                💡 {q.explanation}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="flex-1" /> {/* Spacer to push actions to bottom */}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-white/10">
        {!answered && (
          <button onClick={getHint} disabled={hintLoading}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-amber-500/50 bg-amber-500/10 text-amber-400 font-bold hover:bg-amber-500/20 transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            {hintLoading ? '...' : <><Lightbulb className="w-5 h-5" />Get a Hint</>}
          </button>
        )}
        {hint && !answered && (
          <div className="flex-1 text-sm font-medium text-amber-300/90 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            {hint}
          </div>
        )}
        {answered && (
          <button onClick={next}
            className="ml-auto flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-bold text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)]">
            {current < questions.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  );
}
