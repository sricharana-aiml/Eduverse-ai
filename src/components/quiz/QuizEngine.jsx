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
        className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-6 shadow-sm">
        {showBadge && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}
            className="text-6xl">🏆</motion.div>
        )}
        <div>
          <div className="text-4xl font-bold font-display text-blue-600">{pct}%</div>
          <div className="text-slate-500 mt-1">
            {score} / {questions.length} correct
          </div>
        </div>
        <div className={`text-lg font-semibold ${
          pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-amber-500' : 'text-red-500'
        }`}>
          {pct >= 80 ? '🌟 Excellent! Badge Earned!' : pct >= 60 ? '👍 Good effort!' : '💪 Keep practicing!'}
        </div>

        {/* Result dots */}
        <div className="flex justify-center gap-2">
          {results.map((r, i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
              r.correct ? 'bg-green-100 border border-green-300 text-green-700' : 'bg-red-100 border border-red-300 text-red-700'
            }`}>
              {r.correct ? '✓' : '✗'}
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={restart}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition-all shadow-sm">
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-8 space-y-6 flex flex-col h-full shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-100">
            <Trophy className="w-6 h-6 text-amber-500" />
          </div>
          <span className="text-lg font-bold text-slate-900">Interactive Quiz</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">{current + 1}/{questions.length}</span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-all ${
                i < current ? 'bg-violet-500' : i === current ? 'bg-cyan-500' : 'bg-slate-200'
              }`} />
            ))}
          </div>
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <div className="text-base font-bold text-slate-900 leading-relaxed mb-4">
            {q.question}
          </div>

          {/* Options */}
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              let style = 'border-slate-200 bg-white text-slate-700 font-medium hover:border-violet-300 hover:bg-violet-50 shadow-sm';
              if (answered) {
                if (i === q.correct) style = 'border-green-300 bg-green-50 text-green-800 font-bold';
                else if (i === selected) style = 'border-red-300 bg-red-50 text-red-800 font-bold';
                else style = 'border-slate-100 text-slate-400 opacity-60 bg-slate-50';
              }
              return (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  disabled={answered}
                  className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border text-sm transition-all ${style}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 transition-all ${
                    answered && i === q.correct ? 'border-green-400 bg-green-500 text-white' :
                    answered && i === selected ? 'border-red-400 bg-red-500 text-white' :
                    'border-slate-300 bg-slate-100 text-slate-600'
                  }`}>
                    {answered && i === q.correct ? <CheckCircle className="w-4 h-4 text-white" /> :
                     answered && i === selected ? <XCircle className="w-4 h-4 text-white" /> :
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
                className="mt-3 p-3 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-800 leading-relaxed">
                💡 {q.explanation}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="flex-1" /> {/* Spacer to push actions to bottom */}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-slate-200">
        {!answered && (
          <button onClick={getHint} disabled={hintLoading}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-600 font-bold hover:bg-amber-100 transition-all shadow-sm">
            {hintLoading ? '...' : <><Lightbulb className="w-5 h-5" />Get a Hint</>}
          </button>
        )}
        {hint && !answered && (
          <div className="flex-1 text-sm font-medium text-amber-800 p-3 rounded-xl bg-amber-100 border border-amber-200">
            {hint}
          </div>
        )}
        {answered && (
          <button onClick={next}
            className="ml-auto flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-bold text-base hover:scale-105 transition-all shadow-md">
            {current < questions.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  );
}
