import { useEffect, useState } from 'react';
import {
  HOME_SECTION_IDS,
  resolveActiveSection,
  type ActiveNavSection,
  type SectionPosition,
} from '../utils/scrollSpy';

/**
 * Tracks the currently visible home-page section while scrolling.
 * Returns null when disabled (e.g. on employer detail pages).
 */
export function useActiveSection(enabled: boolean): ActiveNavSection | null {
  const [activeSection, setActiveSection] = useState<ActiveNavSection | null>(
    enabled ? 'home' : null
  );

  useEffect(() => {
    if (!enabled) {
      setActiveSection(null);
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const sections: SectionPosition[] = [];
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          sections.push({ id, top: el.getBoundingClientRect().top });
        }
      }

      const next = resolveActiveSection(
        sections,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [enabled]);

  return activeSection;
}
