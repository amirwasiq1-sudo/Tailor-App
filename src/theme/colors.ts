/**
 * App color palette - warm, premium & eye-catching
 * Terracotta + cream + deep slate for an artisanal tailor feel
 */
export const colors = {
  primary: '#C2410C',
  primaryDark: '#9A3412',
  primaryLight: '#EA580C',
  secondary: '#78716C',
  background: '#FFFBF7',
  backgroundWarm: '#FFF7ED',
  surface: '#FFFFFF',
  text: '#1C1917',
  textSecondary: '#78716C',
  border: '#E7E5E4',
  borderLight: '#F5F5F4',
  error: '#DC2626',
  success: '#059669',
  accent: '#D97706',
  accentLight: '#FCD34D',
} as const;

export type ColorKey = keyof typeof colors;
