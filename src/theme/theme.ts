import { colors } from './colors';
import { borderWidths, radii, spacing } from './spacing';
import { typography } from './typography';

export const theme = {
  colors,
  spacing,
  radii,
  borderWidths,
  typography,
} as const;

export type Theme = typeof theme;
