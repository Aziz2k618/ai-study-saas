import type { CSSProperties } from 'react';
import type { CourseAccent } from '../types/study';

export interface CourseAccentTheme {
  style: CSSProperties;
  cardClass: string;
  badgeClass: string;
  subTextClass: string;
  titleClass: string;
  progressTrackClass: string;
  progressFillClass: string;
  secondaryBtnClass: string;
  primaryBtnClass: string;
  primaryBtnStyle?: CSSProperties;
  dividerClass: string;
}

export const COURSE_ACCENT_THEMES: Record<CourseAccent, CourseAccentTheme> = {
  cobalt: {
    style: { background: 'linear-gradient(135deg, #1D4ED8 0%, #312E81 100%)' },
    cardClass: 'text-on-cobalt',
    badgeClass: 'bg-navy-deep text-on-navy-deep',
    subTextClass: 'text-cobalt-soft',
    titleClass: 'text-on-cobalt',
    progressTrackClass: 'bg-light-surface-container-lowest/20',
    progressFillClass: 'bg-lime-sharp',
    secondaryBtnClass: 'text-on-cobalt hover:text-lime-sharp',
    primaryBtnClass: 'bg-lime-sharp text-on-lime-sharp hover:opacity-90',
    dividerClass: 'border-light-surface-container-lowest/15',
  },
  teal: {
    style: { background: 'linear-gradient(135deg, #0F766E 0%, #0369A1 100%)' },
    cardClass: 'text-on-teal-deep',
    badgeClass: 'bg-navy-deep text-on-navy-deep',
    subTextClass: 'text-teal-soft',
    titleClass: 'text-on-teal-deep',
    progressTrackClass: 'bg-light-surface-container-lowest/20',
    progressFillClass: 'bg-lime-sharp',
    secondaryBtnClass: 'text-on-teal-deep hover:text-lime-sharp',
    primaryBtnClass: 'bg-lime-sharp text-on-lime-sharp hover:opacity-90',
    dividerClass: 'border-light-surface-container-lowest/15',
  },
  navy: {
    style: { background: '#0F172A' },
    cardClass: 'bg-navy-deep text-on-navy-deep',
    badgeClass: 'bg-light-surface-container-lowest/15 text-on-navy-deep',
    subTextClass: 'text-light-primary-soft',
    titleClass: 'text-on-navy-deep',
    progressTrackClass: 'bg-light-surface-container-lowest/20',
    progressFillClass: 'bg-lime-sharp',
    secondaryBtnClass: 'text-on-navy-deep hover:text-lime-sharp',
    primaryBtnClass: 'bg-lime-sharp text-on-lime-sharp hover:opacity-90',
    dividerClass: 'border-light-surface-container-lowest/15',
  },
  violet: {
    style: { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' },
    cardClass: 'text-light-on-primary',
    badgeClass: 'bg-navy-deep text-on-navy-deep',
    subTextClass: 'text-light-primary-soft',
    titleClass: 'text-light-on-primary',
    progressTrackClass: 'bg-light-surface-container-lowest/20',
    progressFillClass: 'bg-lime-sharp',
    secondaryBtnClass: 'text-light-on-primary hover:text-lime-sharp',
    primaryBtnClass: 'bg-lime-sharp text-on-lime-sharp hover:opacity-90',
    dividerClass: 'border-light-surface-container-lowest/15',
  },
  light: {
    style: { background: '#FFFFFF' },
    cardClass:
      'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface',
    badgeClass: 'bg-light-primary-soft text-light-on-primary-soft',
    subTextClass: 'text-light-on-surface-variant',
    titleClass: 'text-light-on-surface',
    progressTrackClass: 'bg-light-surface-container',
    progressFillClass: 'bg-light-primary-container',
    secondaryBtnClass: 'text-light-primary-container hover:text-light-primary',
    primaryBtnClass: 'text-light-on-primary hover:opacity-95',
    primaryBtnStyle: { background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' },
    dividerClass: 'border-light-outline-variant',
  },
};
