import { useCallback, useEffect, useState } from 'react';

/**
 * State slider dengan autoplay. Timer di-reset setiap kali slide berpindah
 * (termasuk navigasi manual) agar slide baru tampil penuh selama `intervalMs`.
 */
export function useSlider(count: number, intervalMs: number) {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => setCurrent(((index % count) + count) % count), [count]);
  const next = useCallback(() => setCurrent((index) => (index + 1) % count), [count]);
  const prev = useCallback(() => setCurrent((index) => (index - 1 + count) % count), [count]);

  useEffect(() => {
    if (count <= 1) return;
    const timer = setTimeout(next, intervalMs);
    return () => clearTimeout(timer);
  }, [current, count, intervalMs, next]);

  return { current, goTo, next, prev };
}
