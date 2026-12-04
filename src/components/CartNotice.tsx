import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export default function CartNotice() {
  const lastAdded = useCartStore((state) => state.lastAdded);
  const [dismissed, setDismissed] = useState(0);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => setDismissed(lastAdded.revision), 3000);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  return createPortal(
    <div className="ll-cart-notice" role="status" aria-live="polite" aria-atomic="true">
      {lastAdded && lastAdded.revision !== dismissed && (
        <div key={lastAdded.revision} className="ll-cart-notice-bubble">
          <Check size={18} aria-hidden="true" /> <span><strong>Added to cart</strong><br />{lastAdded.name}</span>
        </div>
      )}
    </div>,
    document.body,
  );
}
