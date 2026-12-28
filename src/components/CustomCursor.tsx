import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'text';

function isDarkBackground(element: HTMLElement | null): boolean {
  let current: HTMLElement | null = element;
  while (current) {
    if (current.tagName === 'FOOTER') return true;
    const bg = window.getComputedStyle(current).backgroundColor;
    if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
      const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (match) {
        const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
        if (alpha > 0.25) {
          const r = Number(match[1]);
          const g = Number(match[2]);
          const b = Number(match[3]);
          // Perceived luminance (0-255)
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          return luminance < 128;
        }
      }
    }
    current = current.parentElement;
  }
  return false;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [onDark, setOnDark] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const resolveTargetState = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        setVariant('default');
        setOnDark(false);
        return;
      }

      setOnDark(isDarkBackground(target));

      const interactive = target.closest(
        'a, button, [role="button"], select, label[for], input[type="checkbox"], input[type="radio"]'
      );
      if (interactive) {
        setVariant('pointer');
        return;
      }

      const textInput = target.closest(
        'input:not([type="checkbox"]):not([type="radio"]), textarea'
      );
      if (textInput) {
        setVariant('text');
        return;
      }

      setVariant('default');
    };

    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setVisible(true);
      resolveTargetState(e.target);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }

      rafId.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId.current = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPointer = variant === 'pointer';
  const isText = variant === 'text';

  const ringClass = isPointer
    ? onDark
      ? 'h-10 w-10 border-[var(--color-decoration)] bg-[var(--color-decoration)]/20'
      : 'h-10 w-10 border-[var(--color-decoration)]/75 bg-[var(--color-decoration)]/10'
    : isText
      ? onDark
        ? 'h-6 w-0.5 rounded-none border-0 bg-[var(--color-decoration)]'
        : 'h-6 w-0.5 rounded-none border-0 bg-[var(--color-decoration)]/70'
      : onDark
        ? 'h-7 w-7 border-[var(--color-background)]/75'
        : 'h-7 w-7 border-[var(--color-primary)]/35 shadow-[0_0_0_1px_rgba(255,255,255,0.35)]';

  const dotClass = isText
    ? 'h-0 w-0 opacity-0'
    : isPointer
      ? onDark
        ? 'h-2 w-2 bg-[var(--color-decoration)]'
        : 'h-2 w-2 bg-[var(--color-decoration)]'
      : onDark
        ? 'h-1.5 w-1.5 bg-[var(--color-background)]'
        : 'h-1.5 w-1.5 bg-[var(--color-primary)] ring-1 ring-white/50';

  return (
    <div
      className={`no-print pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full border transition-all duration-200 ease-out ${ringClass} ${
            pressed ? 'scale-90' : 'scale-100'
          }`}
        />
      </div>

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-150 ${dotClass} ${
            pressed ? 'scale-125' : 'scale-100'
          }`}
        />
      </div>
    </div>
  );
};
