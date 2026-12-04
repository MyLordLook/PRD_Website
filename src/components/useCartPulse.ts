import { useEffect, useRef } from 'react';
import { useCartStore } from '../store/cartStore';

export function useCartPulse() {
  const revision = useCartStore((state) => state.lastAdded?.revision ?? 0);
  const icon = useRef<HTMLSpanElement>(null);
  const previousRevision = useRef(revision);

  useEffect(() => {
    const added = revision !== previousRevision.current;
    previousRevision.current = revision;
    if (!added || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pulse = icon.current?.animate?.(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.42)', offset: 0.42 }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'ease-in-out' },
    );
    return () => pulse?.cancel();
  }, [revision]);

  return icon;
}
