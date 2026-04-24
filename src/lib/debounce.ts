// Utility wrapper re-exported so import paths stay clean.
// Use-debounce provides the actual hook for React components.
export { useDebounce, useDebouncedCallback } from 'use-debounce';

// Plain debounce for non-hook contexts (e.g. Zustand actions, utility functions)
export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  fn: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
