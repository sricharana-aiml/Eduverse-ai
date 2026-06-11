import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData } from '@/data/quizData';
import { useApp } from '@/context/AppContext';
import { explainPhysicsExperiment } from '@/services/geminiService'; // Reusing for math logic explanation
import QuizEngine from '@/components/quiz/QuizEngine';
import AiTutor from '@/components/ai/AiTutor';
import { Calculator, Trophy, Bot, Activity, ArrowRight, TrendingUp, PieChart } from 'lucide-react';

const TABS = [
  { id: 'visualize', label: 'Visualizations', icon: Activity },
  { id: 'quiz', label: 'Quiz', icon: Trophy },
];

export default function MathLab() {
  const [activeTab, setActiveTab] = useState('visualize');
  const [activeViz, setActiveViz] = useState('sine');
  const [tutorOpen, setTutorOpen] = useState(false);
  const { completeModule } = useApp();

  const handleQuizComplete = (score, total) => {
    if (score >= Math.ceil(total * 0.6)) completeModule('math');
  };

  return (
    <div className="min-h-screen pt-16 px-4 sm:px-6 lg:px-8 pb-10">
      <div className="max-w-7xl mx-auto py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display gradient-text-green">Math Explorer</h1>
              <p className="text-slate-400 text-sm">Interactive Mathematical Concepts</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === id
                    ? 'bg-green-600/20 border border-green-500/40 text-green-300'
                    : 'glass border border-white/10 text-slate-400 hover:text-white'
                }`}>
                <Icon className="w-4 h-4" />{label}
              </button>
            ))}
            <button onClick={() => setTutorOpen(true)}
              className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm glass border border-violet-500/30 text-violet-300 hover:bg-violet-500/10 transition-all">
              <Bot className="w-4 h-4" />Ask AI
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'visualize' ? (
            <motion.div key="viz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-3">
                {[
                  { id: 'sine', name: 'Trigonometry Waves', icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                  { id: 'geometry', name: 'Geometry & Area', icon: PieChart, color: 'text-purple-400', bg: 'bg-purple-500/10' },
                ].map(viz => (
                  <button key={viz.id} onClick={() => setActiveViz(viz.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
                      activeViz === viz.id ? 'border-green-500/50 bg-green-500/10' : 'border-white/10 glass hover:bg-white/5'
                    }`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${viz.bg}`}>
                      <viz.icon className={`w-5 h-5 ${viz.color}`} />
                    </div>
                    <span className={`font-medium ${activeViz === viz.id ? 'text-white' : 'text-slate-400'}`}>{viz.name}</span>
                  </button>
                ))}
              </div>

              {/* Main Canvas Area */}
              <div className="lg:col-span-3">
                {activeViz === 'sine' && <SineWaveExperiment />}
                {activeViz === 'geometry' && <GeometryExperiment />}
              </div>

            </motion.div>
          ) : (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto">
              <QuizEngine questions={quizData.math} module="math" onComplete={handleQuizComplete} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AiTutor context="Mathematics: Trigonometry (sine/cosine waves), Geometry (area of circles, triangles)." isOpen={tutorOpen} onClose={() => setTutorOpen(false)} />
    </div>
  );
}

// EXPERIMENT: SINE WAVES
function SineWaveExperiment() {
  const [amplitude, setAmplitude] = useState(50);
  const [frequency, setFrequency] = useState(1);
  const [phase, setPhase] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const canvasRef = useRef(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    // Axes
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    
    for (let x = 0; x < width; x++) {
      // Map x to standard coordinate system (-PI to PI roughly)
      const mappedX = (x - width / 2) / (width / (4 * Math.PI));
      const y = Math.sin(frequency * mappedX + phase) * amplitude;
      
      if (x === 0) {
        ctx.moveTo(x, height / 2 - y);
      } else {
        ctx.lineTo(x, height / 2 - y);
      }
    }
    
    ctx.stroke();
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#3b82f6';
    ctx.stroke();
    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    draw();
  }, [amplitude, frequency, phase]);

  const getAiExplanation = async () => {
    setLoadingAI(true);
    const res = await explainPhysicsExperiment('Trigonometry Wave function y = A * sin(B*x + C)', { amplitude: `${amplitude}`, frequency: `${frequency}`, phase: `${phase}` });
    setExplanation(res);
    setLoadingAI(false);
  };

  return (
    <div className="glass border border-blue-500/20 rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Trigonometry: Sine Waves</h2>
        <div className="text-sm text-blue-400 font-mono bg-blue-900/20 px-4 py-2 rounded-lg border border-blue-500/30">
          y = {amplitude} * sin({frequency}x + {phase})
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden border border-white/10 relative h-[400px]">
        <canvas ref={canvasRef} width={800} height={400} className="w-full h-full object-contain" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-300">
              <span>Amplitude (A)</span>
              <span>{amplitude}</span>
            </div>
            <input type="range" min="10" max="150" value={amplitude} onChange={e => setAmplitude(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-300">
              <span>Frequency (B)</span>
              <span>{frequency.toFixed(1)}</span>
            </div>
            <input type="range" min="0.1" max="5" step="0.1" value={frequency} onChange={e => setFrequency(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-300">
              <span>Phase Shift (C)</span>
              <span>{phase.toFixed(1)} rad</span>
            </div>
            <input type="range" min="-3.14" max="3.14" step="0.1" value={phase} onChange={e => setPhase(Number(e.target.value))} className="w-full" />
          </div>
        </div>

        <div className="glass-strong rounded-xl p-4 border border-white/5 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-blue-300 flex items-center gap-2"><Bot className="w-4 h-4"/> AI Analysis</div>
            <button onClick={getAiExplanation} disabled={loadingAI} className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-300 hover:bg-blue-500/30">
              {loadingAI ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {explanation ? (
             <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 italic">Adjust the wave properties and click analyze to let AI explain how Amplitude, Frequency, and Phase affect the graph.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// EXPERIMENT: GEOMETRY
function GeometryExperiment() {
  const [radius, setRadius] = useState(50);
  const [explanation, setExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const canvasRef = useRef(null);

  const area = Math.PI * radius * radius;
  const circumference = 2 * Math.PI * radius;

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;

    // Draw Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath();
    for(let i=0; i<width; i+=20) { ctx.moveTo(i, 0); ctx.lineTo(i, height); }
    for(let i=0; i<height; i+=20) { ctx.moveTo(0, i); ctx.lineTo(width, i); }
    ctx.stroke();
    
    // Draw Circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
    ctx.fill();
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw Radius Line
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + radius * 2, centerY);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Center dot
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
  };

  useEffect(() => { draw(); }, [radius]);

  const getAiExplanation = async () => {
    setLoadingAI(true);
    const res = await explainPhysicsExperiment('Circle Geometry', { radius: `${radius}`, area: `${area.toFixed(2)}`, circumference: `${circumference.toFixed(2)}` });
    setExplanation(res);
    setLoadingAI(false);
  };

  return (
    <div className="glass border border-purple-500/20 rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Geometry: The Circle</h2>
        <div className="flex gap-4 text-sm text-purple-400 font-mono bg-purple-900/20 px-4 py-2 rounded-lg border border-purple-500/30">
          <span>Area: {area.toFixed(1)} u²</span>
          <span>Circumference: {circumference.toFixed(1)} u</span>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden border border-white/10 relative h-[400px]">
        <canvas ref={canvasRef} width={800} height={400} className="w-full h-full object-contain" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-300">
              <span>Radius (r)</span>
              <span>{radius} units</span>
            </div>
            <input type="range" min="10" max="100" value={radius} onChange={e => setRadius(Number(e.target.value))} className="w-full" />
          </div>
        </div>

        <div className="glass-strong rounded-xl p-4 border border-white/5 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-purple-300 flex items-center gap-2"><Bot className="w-4 h-4"/> AI Analysis</div>
            <button onClick={getAiExplanation} disabled={loadingAI} className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300 hover:bg-purple-500/30">
              {loadingAI ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {explanation ? (
             <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 italic">Discover the relationship between radius, area (πr²), and circumference (2πr).</p>
          )}
        </div>
      </div>
    </div>
  );
}
