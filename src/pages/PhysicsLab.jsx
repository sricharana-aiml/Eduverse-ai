import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData } from '@/data/quizData';
import { useApp } from '@/context/AppContext';
import { explainPhysicsExperiment } from '@/services/geminiService';
import QuizEngine from '@/components/quiz/QuizEngine';
import AiTutor from '@/components/ai/AiTutor';
import { Atom, Trophy, Bot, Play, Pause, RotateCcw, Activity, ArrowRight, Zap } from 'lucide-react';

const TABS = [
  { id: 'experiments', label: 'Experiments', icon: Activity },
  { id: 'quiz', label: 'Quiz', icon: Trophy },
];

export default function PhysicsLab() {
  const [activeTab, setActiveTab] = useState('experiments');
  const [activeExp, setActiveExp] = useState('projectile');
  const [tutorOpen, setTutorOpen] = useState(false);
  const { completeModule } = useApp();

  const handleQuizComplete = (score, total) => {
    if (score >= Math.ceil(total * 0.6)) completeModule('physics');
  };

  return (
    <div className="min-h-screen pt-16 px-4 sm:px-6 lg:px-8 pb-10">
      <div className="max-w-7xl mx-auto py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md">
              <Atom className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display text-slate-900">Physics Lab</h1>
              <p className="text-slate-500 text-sm">Interactive Science Simulations</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === id
                    ? 'bg-cyan-50 border border-cyan-200 text-cyan-700 shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}>
                <Icon className="w-4 h-4" />{label}
              </button>
            ))}
            <button onClick={() => setTutorOpen(true)}
              className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-white border border-slate-200 text-blue-600 hover:bg-slate-50 transition-all shadow-sm">
              <Bot className="w-4 h-4" />Ask AI
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'experiments' ? (
            <motion.div key="exp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-3">
                {[
                  { id: 'projectile', name: 'Projectile Motion', icon: ArrowRight, color: 'text-orange-600', bg: 'bg-orange-100' },
                  { id: 'pendulum', name: 'Simple Pendulum', icon: RotateCcw, color: 'text-green-600', bg: 'bg-green-100' },
                  { id: 'circuit', name: 'Electric Circuit', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-100' }
                ].map(exp => (
                  <button key={exp.id} onClick={() => setActiveExp(exp.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left shadow-sm ${
                      activeExp === exp.id ? 'border-cyan-200 bg-cyan-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${exp.bg}`}>
                      <exp.icon className={`w-5 h-5 ${exp.color}`} />
                    </div>
                    <span className={`font-medium ${activeExp === exp.id ? 'text-slate-900' : 'text-slate-600'}`}>{exp.name}</span>
                  </button>
                ))}
              </div>

              {/* Main Canvas Area */}
              <div className="lg:col-span-3">
                {activeExp === 'projectile' && <ProjectileExperiment />}
                {activeExp === 'pendulum' && <PendulumExperiment />}
                {activeExp === 'circuit' && <CircuitExperiment />}
              </div>

            </motion.div>
          ) : (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto">
              <QuizEngine questions={quizData.physics} module="physics" onComplete={handleQuizComplete} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AiTutor context="Physics experiments: Projectile motion, Pendulum dynamics, Electric Circuits" isOpen={tutorOpen} onClose={() => setTutorOpen(false)} />
    </div>
  );
}

// EXPERIMENT: PROJECTILE MOTION
function ProjectileExperiment() {
  const [velocity, setVelocity] = useState(20);
  const [angle, setAngle] = useState(45);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const g = 9.8;
  const radians = (angle * Math.PI) / 180;
  const v0x = velocity * Math.cos(radians);
  const v0y = velocity * Math.sin(radians);
  const totalTime = (2 * v0y) / g;
  const maxDistance = v0x * totalTime;
  const maxHeight = (v0y * v0y) / (2 * g);

  const draw = (t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear
    ctx.clearRect(0, 0, width, height);
    
    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    for(let i=0; i<width; i+=40) { ctx.moveTo(i, 0); ctx.lineTo(i, height); }
    for(let i=0; i<height; i+=40) { ctx.moveTo(0, i); ctx.lineTo(width, i); }
    ctx.stroke();

    // Scale mapping (pixels per meter)
    const scale = Math.min(width / (Math.max(maxDistance, 50) * 1.1), height / (Math.max(maxHeight, 50) * 1.5));
    const groundY = height - 40;

    // Draw trajectory path
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    for (let currentT = 0; currentT <= totalTime; currentT += 0.1) {
      const x = currentT * v0x * scale + 40;
      const y = groundY - (currentT * v0y - 0.5 * g * currentT * currentT) * scale;
      if (currentT === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw ground
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, groundY, width, 40);

    // Draw current position
    const currentX = t * v0x * scale + 40;
    const currentY = groundY - (t * v0y - 0.5 * g * t * t) * scale;
    
    ctx.beginPath();
    ctx.arc(currentX, currentY, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#00d4ff';
    ctx.fill();
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00d4ff';
    ctx.stroke();
    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    draw(playing ? time : 0);
  }, [velocity, angle, playing]);

  useEffect(() => {
    if (playing) {
      let startTime = performance.now() - (time * 1000);
      const animate = (now) => {
        let t = (now - startTime) / 1000;
        if (t >= totalTime) {
          t = totalTime;
          setPlaying(false);
        }
        setTime(t);
        draw(t);
        if (t < totalTime && playing) {
          animationRef.current = requestAnimationFrame(animate);
        }
      };
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [playing, totalTime]);

  const togglePlay = () => {
    if (time >= totalTime) setTime(0);
    setPlaying(!playing);
  };

  const getAiExplanation = async () => {
    setLoadingAI(true);
    const res = await explainPhysicsExperiment('Projectile Motion', { velocity: `${velocity} m/s`, angle: `${angle} degrees` });
    setExplanation(res);
    setLoadingAI(false);
  };

  return (
    <div className="bg-white border border-cyan-200 rounded-2xl p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Projectile Motion</h2>
        <div className="flex gap-4 text-sm text-cyan-700 font-mono bg-cyan-50 px-4 py-2 rounded-lg border border-cyan-200">
          <span>Distance: {maxDistance.toFixed(1)} m</span>
          <span>Max Height: {maxHeight.toFixed(1)} m</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 relative h-[400px]">
        <canvas ref={canvasRef} width={800} height={400} className="w-full h-full object-contain" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>Velocity (v₀)</span>
              <span>{velocity} m/s</span>
            </div>
            <input type="range" min="10" max="50" value={velocity} onChange={e => setVelocity(Number(e.target.value))} className="w-full" disabled={playing} />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>Launch Angle (θ)</span>
              <span>{angle}°</span>
            </div>
            <input type="range" min="10" max="80" value={angle} onChange={e => setAngle(Number(e.target.value))} className="w-full" disabled={playing} />
          </div>
          <div className="flex gap-2">
            <button onClick={togglePlay} className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-cyan-600 text-white font-medium hover:bg-cyan-700 transition-colors shadow-sm">
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />} {playing ? 'Pause' : 'Launch'}
            </button>
            <button onClick={() => { setTime(0); setPlaying(false); draw(0); }} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-sm">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-cyan-700 flex items-center gap-2"><Bot className="w-4 h-4"/> AI Analysis</div>
            <button onClick={getAiExplanation} disabled={loadingAI} className="text-xs px-3 py-1.5 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700 transition-colors shadow-sm">
              {loadingAI ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {explanation ? (
             <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 italic">Click analyze to get an AI explanation of these specific parameters.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// EXPERIMENT: PENDULUM
function PendulumExperiment() {
  const [length, setLength] = useState(10); // meters
  const [gravity, setGravity] = useState(9.8); // m/s^2
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const period = 2 * Math.PI * Math.sqrt(length / gravity);
  const maxAngle = Math.PI / 4; // 45 degrees initial swing

  const draw = (t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);

    const pivotX = width / 2;
    const pivotY = 50;
    
    // Scale length to fit (max length is 20)
    const pxLength = (length / 20) * (height - 100);

    // Calculate current angle using simple harmonic motion
    // theta(t) = theta0 * cos(sqrt(g/L) * t)
    const currentAngle = maxAngle * Math.cos(Math.sqrt(gravity / length) * t);

    const bobX = pivotX + pxLength * Math.sin(currentAngle);
    const bobY = pivotY + pxLength * Math.cos(currentAngle);

    // Draw pivot
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#64748b';
    ctx.fill();

    // Draw string
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bobX, bobY);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw bob
    ctx.beginPath();
    ctx.arc(bobX, bobY, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#10b981';
    ctx.stroke();
    ctx.shadowBlur = 0;
  };

  useEffect(() => { draw(playing ? time : 0); }, [length, gravity, playing]);

  useEffect(() => {
    if (playing) {
      let startTime = performance.now() - (time * 1000);
      const animate = (now) => {
        let t = (now - startTime) / 1000;
        setTime(t);
        draw(t);
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [playing, length, gravity]);

  const getAiExplanation = async () => {
    setLoadingAI(true);
    const res = await explainPhysicsExperiment('Simple Pendulum', { length: `${length} m`, gravity: `${gravity} m/s²` });
    setExplanation(res);
    setLoadingAI(false);
  };

  return (
    <div className="bg-white border border-green-200 rounded-2xl p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Simple Pendulum</h2>
        <div className="flex gap-4 text-sm text-green-700 font-mono bg-green-50 px-4 py-2 rounded-lg border border-green-200">
          <span>Period (T): {period.toFixed(2)} s</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 relative h-[400px]">
        <canvas ref={canvasRef} width={800} height={400} className="w-full h-full object-contain" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>String Length (L)</span>
              <span>{length} m</span>
            </div>
            <input type="range" min="1" max="20" step="1" value={length} onChange={e => setLength(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>Gravity (g)</span>
              <span>{gravity} m/s² {gravity===9.8?'(Earth)':gravity===1.6?'(Moon)':gravity===24.8?'(Jupiter)':''}</span>
            </div>
            <input type="range" min="1" max="25" step="0.1" value={gravity} onChange={e => setGravity(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between mt-1 text-xs text-slate-500">
              <button onClick={()=>setGravity(1.6)} className="hover:text-slate-900">Moon</button>
              <button onClick={()=>setGravity(9.8)} className="hover:text-slate-900">Earth</button>
              <button onClick={()=>setGravity(24.8)} className="hover:text-slate-900">Jupiter</button>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setPlaying(!playing)} className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors shadow-sm">
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />} {playing ? 'Pause' : 'Swing'}
            </button>
          </div>
        </div>

        <div className="bg-green-50 rounded-xl p-4 border border-green-100 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-green-700 flex items-center gap-2"><Bot className="w-4 h-4"/> AI Analysis</div>
            <button onClick={getAiExplanation} disabled={loadingAI} className="text-xs px-3 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors shadow-sm">
              {loadingAI ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {explanation ? (
             <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 italic">Click analyze to understand how length and gravity affect the swing.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// EXPERIMENT: CIRCUIT
function CircuitExperiment() {
  const [voltage, setVoltage] = useState(9); // Volts
  const [resistance, setResistance] = useState(100); // Ohms
  const [closed, setClosed] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const current = voltage / resistance; // Amperes
  const currentMA = current * 1000; // Milliamperes
  const power = voltage * current; // Watts

  // LED brightness based on current (assuming standard LED needs ~20mA)
  const brightness = Math.min(1, currentMA / 40); 
  const isBurned = currentMA > 80;

  const getAiExplanation = async () => {
    setLoadingAI(true);
    const res = await explainPhysicsExperiment('Electric Circuit (Ohm\'s Law)', { voltage: `${voltage}V`, resistance: `${resistance}Ω`, status: closed ? 'Closed' : 'Open', result: isBurned ? 'LED burned out' : `${currentMA.toFixed(1)} mA current flow` });
    setExplanation(res);
    setLoadingAI(false);
  };

  return (
    <div className="bg-white border border-yellow-200 rounded-2xl p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Electric Circuit Builder</h2>
        <div className="flex gap-4 text-sm text-yellow-700 font-mono bg-yellow-50 px-4 py-2 rounded-lg border border-yellow-200">
          <span>Current (I): {closed ? currentMA.toFixed(1) : 0} mA</span>
          <span>Power (P): {closed ? (power*1000).toFixed(1) : 0} mW</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 relative h-[400px] flex items-center justify-center p-8">
        
        {/* Schematic Drawing */}
        <div className="relative w-full max-w-md h-64 border-4 border-slate-300 rounded-lg flex items-center justify-center bg-white shadow-inner">
          
          {/* Top Wire with Switch */}
          <div className="absolute top-[-4px] left-1/4 right-1/4 h-2 flex justify-center items-center bg-white">
             <button onClick={() => setClosed(!closed)} className="bg-slate-100 border-2 border-slate-300 rounded px-4 py-1 text-xs text-slate-700 hover:bg-slate-200 transition-colors shadow-sm">
               {closed ? '- [CLOSED] -' : '/ [OPEN] -'}
             </button>
          </div>

          {/* Left Wire with Battery */}
          <div className="absolute left-[-4px] top-1/4 bottom-1/4 w-4 flex justify-center items-center bg-white">
            <div className="flex flex-col items-center">
              <div className="w-8 h-1 bg-yellow-500" />
              <div className="w-4 h-1 bg-yellow-500 mt-1" />
              <div className="w-8 h-1 bg-yellow-500 mt-1" />
              <div className="w-4 h-1 bg-yellow-500 mt-1" />
              <span className="text-xs font-mono text-yellow-600 font-medium absolute left-8">{voltage}V</span>
            </div>
          </div>

          {/* Right Wire with Resistor */}
          <div className="absolute right-[-4px] top-1/4 bottom-1/4 w-4 flex justify-center items-center bg-white">
            <div className="flex flex-col items-center">
              {/* Zigzag for resistor */}
              <svg width="20" height="40" viewBox="0 0 20 40">
                <polyline points="10,0 20,5 0,15 20,25 0,35 10,40" fill="none" stroke="#f97316" strokeWidth="2" />
              </svg>
              <span className="text-xs font-mono text-orange-600 font-medium absolute right-8">{resistance}Ω</span>
            </div>
          </div>

          {/* Bottom Wire with LED */}
          <div className="absolute bottom-[-4px] left-1/4 right-1/4 h-4 flex justify-center items-center bg-white">
            <div className="relative">
              {/* LED Symbol */}
              <svg width="30" height="30" viewBox="0 0 30 30">
                <polygon points="5,15 25,5 25,25" fill={isBurned ? '#333' : closed ? '#ef4444' : '#94a3b8'} />
                <line x1="5" y1="5" x2="5" y2="25" stroke={isBurned ? '#333' : closed ? '#ef4444' : '#94a3b8'} strokeWidth="2" />
              </svg>
              {/* Glow */}
              {closed && !isBurned && (
                <div className="absolute inset-0 bg-red-500 blur-md rounded-full" style={{ opacity: brightness * 0.8, transform: 'scale(2)' }} />
              )}
              {isBurned && closed && (
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-500 font-medium whitespace-nowrap">💥 POP!</span>
              )}
            </div>
          </div>
          
          {/* Animated Electrons */}
          {closed && !isBurned && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-3 h-3 bg-blue-500 rounded-full blur-[2px]" style={{animation: `spin ${Math.max(0.5, 4 - currentMA/10)}s linear infinite`}} />
            </div>
          )}
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>Voltage (V) - Battery</span>
              <span>{voltage} V</span>
            </div>
            <input type="range" min="1" max="24" step="1" value={voltage} onChange={e => setVoltage(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-slate-700 font-medium">
              <span>Resistance (R)</span>
              <span>{resistance} Ω</span>
            </div>
            <input type="range" min="10" max="1000" step="10" value={resistance} onChange={e => setResistance(Number(e.target.value))} className="w-full" />
          </div>
        </div>

        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-yellow-700 flex items-center gap-2"><Bot className="w-4 h-4"/> AI Analysis</div>
            <button onClick={getAiExplanation} disabled={loadingAI} className="text-xs px-3 py-1.5 rounded-lg bg-yellow-600 text-white hover:bg-yellow-700 transition-colors shadow-sm">
              {loadingAI ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {explanation ? (
             <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 italic">Ohm's Law: I = V/R. Build your circuit and click analyze to let AI explain what happens!</p>
          )}
        </div>
      </div>
    </div>
  );
}
