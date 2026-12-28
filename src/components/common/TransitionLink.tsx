import React from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate, type LinkProps } from 'react-router';

function focusMainContent() {
  const main = document.getElementById('main-content');
  if (main) {
    main.focus({ preventScroll: true });
  }
}

/**
 * Progressive-enhancement wrapper around React Router's Link that runs
 * same-document View Transitions when supported by the browser.
 */
export const TransitionLink: React.FC<LinkProps> = ({
  to,
  replace,
  state,
  onClick,
  target,
  ...rest
}) => {
  const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      (target && target !== '_self')
    ) {
      return;
    }

    const startViewTransition =
      typeof document !== 'undefined' && 'startViewTransition' in document
        ? document.startViewTransition.bind(document)
        : null;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!startViewTransition || prefersReducedMotion) {
      // Fallback: let React Router handle navigation normally and route focus
      requestAnimationFrame(focusMainContent);
      return;
    }

    event.preventDefault();
    const transition = startViewTransition(() => {
      flushSync(() => {
        navigate(to, { replace, state });
      });
    });

    // Route focus programmatically once the view transition resolves
    transition.finished.finally(() => {
      focusMainContent();
    });
  };

  return (
    <Link to={to} replace={replace} state={state} target={target} onClick={handleClick} {...rest} />
  );
};
