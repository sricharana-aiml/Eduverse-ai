import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import Chart from 'chart.js/auto';
import { Bar } from 'react-chartjs-2';
import { LayoutDashboard, Zap, Star, Flame, Trophy, ChevronRight, Lock, BookOpen, BarChart3 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const {
    xp, level, streak, badges, allBadges, earnedBadgeIds,
    xpProgress, xpForNextLevel, completedModules,
    weeklyActivity, quizScores
  } = useApp();

  const chartData = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'XP Earned',
        data: weeklyActivity,
        backgroundColor: 'rgba(139, 92, 246, 0.6)',
        borderColor: 'rgb(139, 92, 246)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 26, 0.9)',
        titleColor: '#fff',
        bodyColor: '#e2e8f0',
        borderColor: 'rgba(139, 92, 246, 0.4)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8' },
      },
    },
  };

  const totalBadges = allBadges.length;
  const earnedCount = badges.length;

  return (
    <div className="min-h-screen pt-16 px-4 sm:px-6 lg:px-12 pb-10">
      <div className="max-w-[1600px] mx-auto py-8 space-y-6">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display gradient-text-blue">My Dashboard</h1>
              <p className="text-slate-400 text-sm">Track your learning progress and achievements</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Stats Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Level & XP Card */}
            <motion.div variants={itemVariants} className="glass border border-violet-500/30 rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br from-violet-900/20 to-transparent">
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 rounded-full glass border-4 border-violet-500/50 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.3)] shrink-0">
                  <div className="text-xs text-violet-300 font-semibold uppercase tracking-wider">Level</div>
                  <div className="text-4xl font-black font-display text-white">{level}</div>
                </div>
                
                <div className="flex-1 w-full space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">Learning Scientist</h2>
                      <p className="text-sm text-slate-400">Keep exploring to reach the next level!</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-400">{xp} <span className="text-sm text-slate-400 font-normal">XP</span></div>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Progress</span>
                      <span>{Math.round(xpProgress)}% to Lv.{level + 1}</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${xpProgress}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
                      />
                    </div>
                    <div className="text-right text-xs text-slate-500">{xpForNextLevel - xp} XP needed</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Charts & Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Activity Chart */}
              <motion.div variants={itemVariants} className="glass border border-white/10 rounded-2xl p-5">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-cyan-400" />
                  Weekly Activity
                </h3>
                <div className="h-48">
                  <Bar data={chartData} options={chartOptions} />
                </div>
              </motion.div>

              {/* Module Progress */}
              <motion.div variants={itemVariants} className="glass border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-pink-400" />
                  Modules Completed
                </h3>
                
                <div className="space-y-3">
                  {[
                    { id: 'heart', name: 'Heart Explorer', color: 'bg-pink-500', link: '/heart' },
                    { id: 'brain', name: 'Brain Explorer', color: 'bg-violet-500', link: '/brain' },
                    { id: 'physics', name: 'Physics Lab', color: 'bg-cyan-500', link: '/physics' },
                    { id: 'math', name: 'Math Explorer', color: 'bg-green-500', link: '/math' }
                  ].map(mod => {
                    const isDone = completedModules.includes(mod.id);
                    return (
                      <Link key={mod.id} to={mod.link} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isDone ? 'border-white/20 glass hover:bg-white/5' : 'border-white/5 opacity-60 hover:opacity-100'
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${isDone ? mod.color : 'bg-slate-600'}`} />
                          <span className={`text-sm ${isDone ? 'text-white font-medium' : 'text-slate-400'}`}>{mod.name}</span>
                        </div>
                        {isDone ? (
                          <div className="text-xs text-green-400 border border-green-400/30 px-2 py-0.5 rounded glass">Done</div>
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-500" />
                        )}
                      </Link>
                    )
                  })}
                </div>
              </motion.div>

            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            
            {/* Streak Card */}
            <motion.div variants={itemVariants} className="glass border border-amber-500/30 rounded-2xl p-5 bg-gradient-to-br from-amber-900/10 to-transparent">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-400" />
                  Learning Streak
                </h3>
                <div className="text-3xl font-bold font-display text-orange-400">{streak}</div>
              </div>
              <p className="text-sm text-slate-400">Days in a row! Come back tomorrow to keep it going.</p>
              
              <div className="flex justify-between mt-4">
                {[1, 2, 3, 4, 5, 6, 7].map(d => (
                  <div key={d} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    d <= streak ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50' : 'bg-white/5 text-slate-500'
                  }`}>
                    {d}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Badges Container */}
            <motion.div variants={itemVariants} className="glass border border-white/10 rounded-2xl p-5 flex-1 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  Badges
                </h3>
                <span className="text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-lg">
                  {earnedCount} / {totalBadges}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {allBadges.map(badge => {
                  const earned = earnedBadgeIds.includes(badge.id);
                  return (
                    <div key={badge.id} className={`tooltip rounded-xl p-3 border flex flex-col items-center text-center gap-2 transition-all ${
                      earned ? 'glass-strong border-white/20' : 'glass border-white/5 opacity-50 grayscale'
                    }`} data-tip={badge.description}>
                      <div className="text-3xl relative">
                        {badge.icon}
                        {!earned && <Lock className="w-4 h-4 absolute -bottom-1 -right-1 text-slate-400 bg-slate-900 rounded-full p-0.5" />}
                      </div>
                      <div className="text-xs font-medium text-slate-300 leading-tight">{badge.name}</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
