export const colors = {
  background: '#F2F2F2',
  surface: '#FFFFFF',
  surfaceMuted: '#F7F7F7',
  textPrimary: '#171717',
  textSecondary: '#5F6368',
  border: '#C8C8C8',
  divider: '#D8D8D8',
  primary: '#0866C6',
  primaryPressed: '#0756A5',
  focus: '#0866C6',
  error: '#B00020',
  placeholder: '#707070',
  transparent: 'transparent',
} as const;

export type ThemeColors = typeof colors;
