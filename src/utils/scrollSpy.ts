export const HOME_SECTION_IDS = [
  'experience-overview',
  'skills',
  'education',
  'healthkicks-showcase',
  'contact',
] as const;

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number];
export type ActiveNavSection = 'home' | HomeSectionId;

export interface SectionPosition {
  id: HomeSectionId;
  top: number;
}

/**
 * Resolve which navigation section should be highlighted based on section positions
 * relative to the viewport top and the current scroll position.
 */
export function resolveActiveSection(
  sections: SectionPosition[],
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
  headerOffset = 120
): ActiveNavSection {
  if (
    sections.some((section) => section.id === 'contact') &&
    documentHeight > viewportHeight &&
    scrollY + viewportHeight >= documentHeight - 48
  ) {
    return 'contact';
  }

  let active: ActiveNavSection = 'home';
  for (const section of sections) {
    if (section.top <= headerOffset) {
      active = section.id;
    } else {
      break;
    }
  }

  return active;
}
