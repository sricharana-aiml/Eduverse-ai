import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import {
  Brain, Heart, Atom, LayoutDashboard, Menu, X, Zap, Star, Flame
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Star },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/heart', label: 'Heart Explorer', icon: Heart },
  { path: '/brain', label: 'Brain Explorer', icon: Brain },
  { path: '/physics', label: 'Physics Lab', icon: Atom },
  { path: '/math', label: 'Math Explorer', icon: Star },
];

export default function Navbar() {
  const location = useLocation();
  const { xp, level, streak, xpProgress } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-cyan-400 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity" />
              <Zap className="relative text-white w-5 h-5 m-1.5" />
            </div>
            <span className="font-display font-bold text-lg gradient-text-blue hidden sm:block">
              EDUVERSE AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === path
                    ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-amber-500/20">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-medium text-orange-300">{streak}d</span>
            </div>
            <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-violet-500/20">
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-xs font-medium text-violet-300">{xp} XP</span>
            </div>
            <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-cyan-500/20">
              <Star className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-300">Lv.{level}</span>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg glass border border-white/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* XP Progress bar */}
        <div className="h-0.5 bg-slate-800">
          <motion.div
            className="h-full xp-fill"
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 glass-strong border-b border-white/10 p-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    location.pathname === path
                      ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
              <div className="flex gap-2 mt-2 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-amber-500/20">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-medium text-orange-300">{streak}d streak</span>
                </div>
                <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-violet-500/20">
                  <Zap className="w-4 h-4 text-violet-400" />
                  <span className="text-xs font-medium text-violet-300">{xp} XP</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
