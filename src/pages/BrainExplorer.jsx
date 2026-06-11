import React, { Suspense, useState, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { brainData } from '@/data/brainData';
import { quizData } from '@/data/quizData';
import { useApp } from '@/context/AppContext';
import QuizEngine from '@/components/quiz/QuizEngine';
import AiExplainCard from '@/components/ai/AiExplainCard';
import AiTutor from '@/components/ai/AiTutor';
import { Brain, Bot, ChevronRight } from 'lucide-react';

export default function BrainExplorer() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [tutorOpen, setTutorOpen] = useState(false);
  const { completeModule } = useApp();

  const region = selectedRegion ? brainData.regions[selectedRegion] : null;

  const handleQuizComplete = (score, total) => {
    if (score >= Math.ceil(total * 0.6)) completeModule('brain');
  };

  return (
    <div className="min-h-screen pt-16 px-4 lg:px-8 pb-10 w-full">
      <div className="w-full mx-auto py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold font-display gradient-text-blue">Brain Explorer</h1>
              <p className="text-slate-400 text-sm">Interactive 3D Human Brain & Assessment</p>
            </div>
          </div>
          <button onClick={() => setTutorOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold glass border-2 border-violet-500/30 text-violet-300 hover:bg-violet-500/10 hover:scale-105 transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            <Bot className="w-5 h-5" />Ask AI Tutor
          </button>
        </motion.div>

        {/* Main 3-Column Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 lg:grid-cols-2 gap-8 w-full">
          
          {/* LEFT: 3D Viewer (Spans 6 cols on xl, 1 on lg) */}
          <div className="xl:col-span-5 lg:col-span-1 flex flex-col gap-4 min-w-0">
            <div className="relative glass border border-violet-500/20 rounded-3xl overflow-hidden h-[500px] xl:h-[700px] w-full"
              style={{ boxShadow: '0 0 40px rgba(139,92,246,0.1)' }}>
              <iframe 
                title="Human Brain" 
                frameBorder="0" 
                allow="autoplay; fullscreen; xr-spatial-tracking; accelerometer; gyroscope; magnetometer; execution-while-out-of-viewport; execution-while-not-rendered; web-share; picture-in-picture" 
                src="https://sketchfab.com/models/7a27c17fd6c0488bb31ab093236a47fb/embed?autostart=1&transparent=1&ui_theme=dark&dnt=1" 
                className="w-full h-full absolute inset-0"
              />
            </div>

            {/* Region buttons row below 3D model */}
            <div className="flex flex-wrap justify-center gap-2">
              {Object.values(brainData.regions).map((r) => (
                <button key={r.id} onClick={() => setSelectedRegion(r.id === selectedRegion ? null : r.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                    selectedRegion === r.id ? 'text-white scale-105 shadow-lg' : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={selectedRegion === r.id ? { borderColor: r.color, background: `${r.color}20` } : {}}>
                  <div className="w-3 h-3 rounded-full shadow-inner" style={{ background: r.color }} />
                  <span>{r.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* MIDDLE: Info Panel (Spans 3 cols on xl, 1 on lg) */}
          <div className="xl:col-span-3 lg:col-span-1 min-w-0">
            <AnimatePresence mode="wait">
              {region ? (
                <motion.div key={region.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 h-full">
                  <div className="glass border-2 rounded-3xl p-6 space-y-4" style={{ borderColor: `${region.color}50`, boxShadow: `0 0 20px ${region.color}15` }}>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full shadow-lg" style={{ background: region.color }} />
                      <h2 className="text-2xl font-bold text-white">{region.name}</h2>
                    </div>
                    <div className="space-y-4 text-sm">
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Function</div>
                        <p className="text-slate-300 leading-relaxed text-base">{region.function}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Importance</div>
                        <p className="text-slate-300 leading-relaxed">{region.importance}</p>
                      </div>
                      <div className="glass-strong rounded-2xl p-4 border border-white/10 shadow-inner">
                        <div className="text-sm font-bold text-amber-400 mb-2 flex items-center gap-2">⚡ Cool Fact</div>
                        <p className="text-sm text-slate-300 italic">{region.fact}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Associated Activities</div>
                        <div className="flex flex-wrap gap-2">
                          {region.activities.map(a => (
                            <span key={a} className="text-xs font-medium px-3 py-1 rounded-full glass border border-white/20 text-slate-300">{a}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <AiExplainCard topic="Human Brain" region={region.id} regionName={region.name} />
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="glass border border-white/10 rounded-3xl p-10 text-center space-y-4 h-full flex flex-col justify-center items-center">
                  <div className="text-6xl mb-2">🧠</div>
                  <h3 className="text-xl font-bold text-white">Select a Brain Region</h3>
                  <p className="text-slate-400 leading-relaxed">Click on any region of the 3D brain to explore its anatomy, functions, and AI explanations.</p>
                  <div className="w-full grid gap-3 mt-6">
                    {Object.values(brainData.regions).map(r => (
                      <button key={r.id} onClick={() => setSelectedRegion(r.id)}
                        className="flex items-center gap-3 p-3 rounded-xl border border-white/10 hover:bg-white/10 text-sm font-medium text-slate-300 hover:text-white transition-all">
                        <div className="w-4 h-4 rounded-full shadow-sm" style={{ background: r.color }} />
                        {r.name}
                        <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Quiz Engine (Spans 4 cols on xl, col-span-full on lg) */}
          <div className="xl:col-span-4 lg:col-span-full min-w-0">
            <div className="h-full">
              <QuizEngine questions={quizData.brain} module="brain" onComplete={handleQuizComplete} />
            </div>
          </div>

        </div>
      </div>
      <AiTutor context="Human Brain anatomy, neuroscience and brain lobes" isOpen={tutorOpen} onClose={() => setTutorOpen(false)} />
    </div>
  );
}
