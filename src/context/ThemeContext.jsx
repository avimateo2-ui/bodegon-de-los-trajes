import React, { createContext, useContext, useState, useEffect } from 'react';
import { SEASONS as DEFAULT_SEASONS } from '../data/seasons';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const currentRealMonth = new Date().getMonth() + 1; // 1 - 12
  
  // Persist customized 12 seasons in localStorage
  const [seasons, setSeasons] = useState(() => {
    const saved = localStorage.getItem('bodegon_custom_seasons');
    return saved ? JSON.parse(saved) : DEFAULT_SEASONS;
  });

  // Persist seasonal choice in localStorage
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const saved = localStorage.getItem('bodegon_selected_month');
    return saved ? parseInt(saved, 10) : currentRealMonth;
  });

  const [autoSync, setAutoSync] = useState(() => {
    const saved = localStorage.getItem('bodegon_auto_month');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const activeMonthId = autoSync ? currentRealMonth : selectedMonth;
  const activeSeason = seasons.find(s => s.id === activeMonthId) || seasons[0];

  useEffect(() => {
    localStorage.setItem('bodegon_custom_seasons', JSON.stringify(seasons));
  }, [seasons]);

  useEffect(() => {
    localStorage.setItem('bodegon_selected_month', selectedMonth.toString());
    localStorage.setItem('bodegon_auto_month', JSON.stringify(autoSync));
  }, [selectedMonth, autoSync]);

  // Dynamically update CSS variables on root document
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', activeSeason.primary);
    root.style.setProperty('--theme-secondary', activeSeason.secondary);
    root.style.setProperty('--theme-bg-gradient', activeSeason.bgGradient);
    root.style.setProperty('--theme-card-bg', activeSeason.cardBg);
    root.style.setProperty('--theme-glow', activeSeason.glowColor);
  }, [activeSeason]);

  const changeMonth = (monthId) => {
    setSelectedMonth(monthId);
    setAutoSync(false);
  };

  const toggleAutoSync = () => {
    const nextAuto = !autoSync;
    setAutoSync(nextAuto);
    if (nextAuto) {
      setSelectedMonth(currentRealMonth);
    }
  };

  const updateSeasonInfo = (seasonId, updatedFields) => {
    setSeasons(prev => prev.map(s => s.id === seasonId ? { ...s, ...updatedFields } : s));
  };

  const resetSeasonsToDefault = () => {
    setSeasons(DEFAULT_SEASONS);
    localStorage.removeItem('bodegon_custom_seasons');
  };

  return (
    <ThemeContext.Provider value={{
      seasons,
      SEASONS: seasons,
      activeSeason,
      activeMonthId,
      selectedMonth,
      autoSync,
      changeMonth,
      toggleAutoSync,
      updateSeasonInfo,
      resetSeasonsToDefault,
      currentRealMonth
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
