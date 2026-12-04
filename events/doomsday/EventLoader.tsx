import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useThemeStore } from '../../src/store/themeStore';
import { assetPath } from './products';

export default function EventLoader({ onComplete }: { onComplete: () => void }) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = isDark ? 'dark' : 'light';

  useEffect(() => {
    const timer = window.setTimeout(onComplete, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 3650);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return createPortal(
    <div className={`doom-loader doom-loader--${theme}`} role="status" aria-label="Opening the event">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${assetPath}/loader-still.webp`} />
        <source media="(orientation: portrait)" srcSet={`${assetPath}/loader-${theme}-portrait.webp`} />
        <img src={`${assetPath}/loader-${theme}.webp`} alt="" />
      </picture>
    </div>,
    document.body,
  );
}
