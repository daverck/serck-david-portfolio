import type React from 'react';

/**
 * Updates CSS custom properties directly on the hovered card to drive the
 * spotlight border and surface glow without triggering React re-renders.
 */
export function handleSpotlightMove(event: React.PointerEvent<HTMLElement>): void {
  if (event.pointerType === 'touch') return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
}
