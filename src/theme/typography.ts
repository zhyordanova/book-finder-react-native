import { Platform, TextStyle } from 'react-native';

const fontFamily =
  Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }) ?? 'System';

const style = (
  fontSize: number,
  lineHeight: number,
  fontWeight: TextStyle['fontWeight'],
): TextStyle => ({
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
});

export const typography = {
  fontFamily,
  screenTitle: style(24, 29, '700'),
  pageTitle: style(22, 27, '700'),
  bookTitle: style(21, 25, '700'),
  sectionTitle: style(20, 24, '700'),
  bodyLarge: style(18, 23, '400'),
  body: style(16, 21, '400'),
  bodyMedium: style(16, 21, '500'),
  button: style(16, 20, '600'),
  caption: style(14, 18, '400'),
} as const;
