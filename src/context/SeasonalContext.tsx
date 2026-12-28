import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import {
  getSeasonalEffect,
  parseSeasonalOverride,
  type SeasonalEffect,
} from '../utils/seasonal';

interface SeasonalContextValue {
  effect: SeasonalEffect;
  enabled: boolean;
  toggleEnabled: () => void;
}

const STORAGE_KEY = 'seasonal-effects';

const SeasonalContext = createContext<SeasonalContextValue>({
  effect: 'none',
  enabled: false,
  toggleEnabled: () => {},
});

export const SeasonalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { search } = useLocation();
  const [effect, setEffect] = useState<SeasonalEffect>('none');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const override = parseSeasonalOverride(search);
    const resolved = override ?? getSeasonalEffect();
    setEffect(resolved);

    if (resolved === 'none') {
      setEnabled(false);
      return;
    }

    // Explicit URL preview always turns the effect on for testing
    if (override) {
      setEnabled(true);
      return;
    }

    let savedPref: string | null = null;
    try {
      savedPref = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (savedPref === 'off') {
      setEnabled(false);
    } else if (savedPref === 'on') {
      setEnabled(true);
    } else {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setEnabled(!prefersReduced);
    }
  }, [search]);

  const toggleEnabled = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      return next;
    });
  }, []);

  return (
    <SeasonalContext.Provider value={{ effect, enabled, toggleEnabled }}>
      {children}
    </SeasonalContext.Provider>
  );
};

export const useSeasonal = () => useContext(SeasonalContext);
