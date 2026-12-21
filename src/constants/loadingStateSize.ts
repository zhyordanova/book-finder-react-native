export const LoadingStateSize = {
  Small: 'small',
  Large: 'large',
} as const;

export type LoadingStateSize =
  (typeof LoadingStateSize)[keyof typeof LoadingStateSize];
