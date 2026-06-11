import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const BADGES = {
  heartMaster: { id: 'heartMaster', name: 'Heart Explorer Master', icon: '❤️', description: 'Completed the Heart module with 80%+ quiz score', color: '#ec4899' },
  brainMaster: { id: 'brainMaster', name: 'Brain Explorer Master', icon: '🧠', description: 'Completed the Brain module with 80%+ quiz score', color: '#8b5cf6' },
  physicsSci: { id: 'physicsSci', name: 'Physics Lab Scientist', icon: '⚗️', description: 'Completed all Physics experiments', color: '#00d4ff' },
  quizChamp: { id: 'quizChamp', name: 'Quiz Champion', icon: '🏆', description: 'Scored 100% on any quiz', color: '#f59e0b' },
  streakWarrior: { id: 'streakWarrior', name: 'Streak Warrior', icon: '🔥', description: 'Maintained a 3-day learning streak', color: '#f97316' },
  firstStep: { id: 'firstStep', name: 'First Step', icon: '🚀', description: 'Completed your first module', color: '#10b981' },
};

const DEFAULT_STATE = {
  xp: 0,
  level: 1,
  streak: 1,
  lastActive: new Date().toDateString(),
  badges: [],
  completedModules: [],
  quizScores: {},
  weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
  totalTimeSpent: 0,
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem('eduverse_progress');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Update streak
        const today = new Date().toDateString();
        const lastActive = parsed.lastActive;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (lastActive !== today) {
          parsed.lastActive = today;
          if (lastActive === yesterday) {
            parsed.streak = (parsed.streak || 0) + 1;
          } else if (lastActive !== today) {
            parsed.streak = 1;
          }
        }
        return { ...DEFAULT_STATE, ...parsed };
      }
    } catch (e) {}
    return DEFAULT_STATE;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('eduverse_progress', JSON.stringify(state));
  }, [state]);

  const addXP = useCallback((amount) => {
    setState(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 100) + 1;
      const today = new Date().getDay();
      const newWeekly = [...prev.weeklyActivity];
      newWeekly[today] = (newWeekly[today] || 0) + amount;
      return { ...prev, xp: newXP, level: newLevel, weeklyActivity: newWeekly };
    });
  }, []);

  const earnBadge = useCallback((badgeId) => {
    setState(prev => {
      if (prev.badges.includes(badgeId)) return prev;
      return { ...prev, badges: [...prev.badges, badgeId] };
    });
  }, []);

  const completeModule = useCallback((moduleId) => {
    setState(prev => {
      if (prev.completedModules.includes(moduleId)) return prev;
      const newModules = [...prev.completedModules, moduleId];
      // First module badge
      if (newModules.length === 1 && !prev.badges.includes('firstStep')) {
        setTimeout(() => earnBadge('firstStep'), 500);
      }
      return { ...prev, completedModules: newModules };
    });
    addXP(50);
  }, [addXP, earnBadge]);

  const recordQuizScore = useCallback((module, score, total) => {
    setState(prev => {
      const percentage = Math.round((score / total) * 100);
      const newScores = { ...prev.quizScores, [module]: { score, total, percentage, date: new Date().toISOString() } };
      return { ...prev, quizScores: newScores };
    });

    // Score-based badges
    const percentage = Math.round((score / total) * 100);
    if (percentage === 100) earnBadge('quizChamp');
    if (module === 'heart' && percentage >= 80) earnBadge('heartMaster');
    if (module === 'brain' && percentage >= 80) earnBadge('brainMaster');
    if (module === 'physics' && percentage >= 80) earnBadge('physicsSci');
  }, [earnBadge]);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    localStorage.removeItem('eduverse_progress');
  }, []);

  const value = {
    ...state,
    badges: state.badges.map(id => BADGES[id]).filter(Boolean),
    allBadges: Object.values(BADGES),
    earnedBadgeIds: state.badges,
    addXP,
    earnBadge,
    completeModule,
    recordQuizScore,
    resetProgress,
    xpForNextLevel: ((Math.floor(state.xp / 100) + 1) * 100),
    xpProgress: state.xp % 100,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
