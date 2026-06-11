import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Brain, Atom, Zap, Star, Shield, Mic, BarChart3, Trophy, ChevronRight, Sparkles } from 'lucide-react'

const features = [
  { icon: Zap,      color: '#00d4ff', title: '3D Visualizations',    desc: 'Explore anatomy with interactive Three.js models you can rotate and zoom' },
  { icon: Sparkles, color: '#8b5cf6', title: 'Advanced AI Tutor',    desc: 'Smart AI engine explains concepts at simple, advanced, or analogy level' },
  { icon: Mic,      color: '#ec4899', title: 'Voice Explanations',   desc: 'Listen to AI explanations read aloud with Web Speech Synthesis API' },
  { icon: Trophy,   color: '#f59e0b', title: 'Interactive Quizzes',  desc: 'Test your knowledge with instant feedback, hints, and XP rewards' },
  { icon: Atom,     color: '#10b981', title: 'Physics Simulations',  desc: 'Run live projectile, pendulum, and circuit experiments in-browser' },
  { icon: BarChart3,color: '#f472b6', title: 'Progress Tracking',    desc: 'Track XP, streaks, badges, and weekly performance with visual charts' },
]

const modules = [
  {
    path: '/heart',
    icon: Heart,
    emoji: '❤️',
    title: 'Heart Explorer',
    desc: 'Explore all 4 chambers and the aorta with an animated 3D model. Learn how your heart pumps 2,000 gallons daily.',
    color: '#db2777',
    border: 'border-pink-200',
    bg: 'from-pink-50 to-white',
    badge: 'Biology',
  },
  {
    path: '/brain',
    icon: Brain,
    emoji: '🧠',
    title: 'Brain Explorer',
    desc: 'Navigate 5 brain lobes with neural particle animations. Discover what makes your brain the universe\'s most complex object.',
    color: '#7c3aed',
    border: 'border-violet-200',
    bg: 'from-violet-50 to-white',
    badge: 'Neuroscience',
  },
  {
    path: '/physics',
    icon: Atom,
    emoji: '⚗️',
    title: 'Physics Lab',
    desc: 'Run 3 live experiments: Projectile motion, Pendulum dynamics, and Circuit building. Real physics, real-time graphs.',
    color: '#0284c7',
    border: 'border-blue-200',
    bg: 'from-blue-50 to-white',
    badge: 'Physics',
  },
  {
    path: '/math',
    icon: Star,
    emoji: '📐',
    title: 'Math Explorer',
    desc: 'Visualize geometry and calculus in real-time. Understand mathematical concepts visually rather than just memorizing formulas.',
    color: '#059669',
    border: 'border-green-200',
    bg: 'from-green-50 to-white',
    badge: 'Mathematics',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen pt-16 overflow-x-hidden">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center py-32 min-h-screen px-4 text-center">
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto space-y-8"
        >
          {/* Badge */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 text-sm text-blue-700 font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Driven Educational Platform
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          </motion.div>

          {/* Headline */}
          <div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-tight text-slate-900">
              <span className="gradient-text-blue">EDUVERSE</span>
              <br />
              <span>AI</span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-slate-600 font-light">
              Learn Science Through <span className="text-blue-600 font-medium">Interactive AI Exploration</span>
            </p>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm my-10">
            {[
              { value: '4', label: 'Learning Modules' },
              { value: 'AI', label: 'Powered Tutor' },
              { value: '20+', label: 'Quiz Questions' },
              { value: '3D', label: 'Visualizations' },
            ].map(({ value, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-full">
                <span className="font-display font-bold text-blue-600">{value}</span>
                <span className="text-slate-600 font-medium">{label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link to="/heart"
              className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-lg shadow-blue-600/20">
              Start Exploring
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/dashboard"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-semibold text-lg hover:bg-slate-50 transition-all hover:-translate-y-1 shadow-sm">
              <BarChart3 className="w-5 h-5 text-slate-500" />
              My Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400">
          <span className="text-xs font-medium">Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-300 to-transparent" />
        </motion.div>
      </section>

      {/* Modules */}
      <section className="px-4 sm:px-6 lg:px-12 py-32 max-w-[1600px] mx-auto relative z-20">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={itemVariants} className="text-center mb-20">
            <div className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-4">Learning Modules</div>
            <h2 className="text-4xl sm:text-5xl font-bold font-display text-slate-900">
              Four Ways to <span className="text-blue-600">Learn Science</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 justify-center items-stretch">
            {modules.map((mod) => (
              <motion.div key={mod.path} variants={itemVariants} className="flex">
                <Link to={mod.path} className="group block w-full">
                  <div className={`bg-white border ${mod.border} rounded-3xl p-8 h-full card-hover bg-gradient-to-br ${mod.bg} relative overflow-hidden shadow-md`}>
                    {/* Glow */}
                    <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20"
                      style={{ background: mod.color }} />

                    <div className="relative space-y-5">
                      <div className="flex items-start justify-between">
                        <div className="text-5xl">{mod.emoji}</div>
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 shadow-sm">
                          {mod.badge}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">{mod.title}</h3>
                        <p className="text-base text-slate-600 leading-relaxed">{mod.desc}</p>
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-base"
                        style={{ color: mod.color }}>
                        Explore now
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-12 py-16 max-w-[1600px] mx-auto">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={itemVariants} className="text-center mb-14">
            <div className="text-xs font-semibold tracking-widest text-indigo-600 uppercase mb-3">Platform Features</div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900">
              Everything You Need to <span className="text-indigo-600">Learn Effectively</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <motion.div key={f.title} variants={itemVariants}
                className="bg-white border border-slate-200 rounded-2xl p-5 card-hover group shadow-sm">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${f.color}20`, border: `1px solid ${f.color}40` }}>
                  <f.icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-12 py-20 max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-white border border-indigo-200 rounded-3xl p-10 text-center relative overflow-hidden shadow-lg"
          style={{ background: 'linear-gradient(135deg, rgba(238,242,255,1), rgba(240,249,255,1))' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-100/50 to-blue-100/50" />
          <div className="relative">
            <div className="text-5xl mb-4">🚀</div>
            <h2 className="text-3xl font-bold font-display text-slate-900 mb-3">Ready to Learn?</h2>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto">
              Join thousands of students exploring science through AI-powered interactive experiences.
            </p>
            <Link to="/heart"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all hover:-translate-y-1 shadow-lg shadow-indigo-600/20">
              <Sparkles className="w-5 h-5" />
              Start Your Journey
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-6 text-center text-slate-500 text-sm">
        <p>EDUVERSE AI · Designed for the Future of Learning · © 2026</p>
      </footer>
    </div>
  )
}
