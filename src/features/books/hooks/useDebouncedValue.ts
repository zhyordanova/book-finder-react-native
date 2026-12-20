import { useEffect, useState } from 'react';
import { Dispatch, SetStateAction } from 'react';

export function useDebouncedValue<T>(
  value: T,
  delay = 400,
): [T, Dispatch<SetStateAction<T>>] {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return [debouncedValue, setDebouncedValue];
}