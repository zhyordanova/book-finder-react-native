import { useEffect, useState } from 'react';

export const SLOW_REQUEST_DELAY_MS = 3_000;

export function useSlowRequest(
  isLoading: boolean,
  delayMs = SLOW_REQUEST_DELAY_MS,
) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setIsSlow(false);
      return;
    }

    const timeoutId = setTimeout(() => setIsSlow(true), delayMs);
    return () => clearTimeout(timeoutId);
  }, [isLoading, delayMs]);

  return isSlow;
}
