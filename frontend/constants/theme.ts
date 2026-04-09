/**
 * Carbonify Design System — Material Design 3 Color Palette
 * Extracted from HTML Tailwind config.
 */

export const Colors = {
  // Primary
  primary: '#006b0a',
  primaryDim: '#005d07',
  primaryContainer: '#59ee50',
  primaryFixed: '#59ee50',
  primaryFixedDim: '#49e043',
  onPrimary: '#d2ffc4',
  onPrimaryContainer: '#005406',
  onPrimaryFixed: '#003e03',
  onPrimaryFixedVariant: '#005f07',
  inversePrimary: '#59ee50',

  // Secondary
  secondary: '#006b0c',
  secondaryDim: '#005d09',
  secondaryContainer: '#87ef79',
  secondaryFixed: '#87ef79',
  secondaryFixedDim: '#79e06c',
  onSecondary: '#d2ffc4',
  onSecondaryContainer: '#005808',
  onSecondaryFixed: '#004204',
  onSecondaryFixedVariant: '#00630a',

  // Tertiary
  tertiary: '#00666d',
  tertiaryDim: '#00595f',
  tertiaryContainer: '#19edfd',
  tertiaryFixed: '#19edfd',
  tertiaryFixedDim: '#00deed',
  onTertiary: '#d0faff',
  onTertiaryContainer: '#00535a',
  onTertiaryFixed: '#003f44',
  onTertiaryFixedVariant: '#005e65',

  // Error
  error: '#b02500',
  errorDim: '#b92902',
  errorContainer: '#f95630',
  onError: '#ffefec',
  onErrorContainer: '#520c00',

  // Surface
  surface: '#f6f6f6',
  surfaceBright: '#f6f6f6',
  surfaceDim: '#d3d5d5',
  surfaceTint: '#006b0a',
  surfaceVariant: '#dbdddd',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f0f1f1',
  surfaceContainer: '#e7e8e8',
  surfaceContainerHigh: '#e1e3e3',
  surfaceContainerHighest: '#dbdddd',

  // On Surface
  onSurface: '#2d2f2f',
  onSurfaceVariant: '#5a5c5c',
  onBackground: '#2d2f2f',
  background: '#f6f6f6',

  // Outline
  outline: '#767777',
  outlineVariant: '#acadad',

  // Inverse
  inverseSurface: '#0c0f0f',
  inverseOnSurface: '#9c9d9d',

  // Misc
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',

  // Convenience aliases
  green600: '#16a34a',
  green700: '#15803d',
  green400: '#4ade80',
  zinc400: '#a1a1aa',
  zinc500: '#71717a',
} as const;

export const Fonts = {
  heading: 'PlusJakartaSans',
  headingBold: 'PlusJakartaSans-Bold',
  headingExtraBold: 'PlusJakartaSans-ExtraBold',
  headingSemiBold: 'PlusJakartaSans-SemiBold',
  headingMedium: 'PlusJakartaSans-Medium',
  body: 'BeVietnamPro-Regular',
  bodyLight: 'BeVietnamPro-Light',
  bodyMedium: 'BeVietnamPro-Medium',
  bodySemiBold: 'BeVietnamPro-SemiBold',
} as const;
