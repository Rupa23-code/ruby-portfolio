import { useCallback, useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  triggerKey?: string | number;
  scrambleOnHover?: boolean;
}

const CIPHER_CHARS = '01ABCDEF#$%/_*';

export function ScrambleText({
  text,
  className = '',
  style,
  triggerKey,
  scrambleOnHover = true,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }

    let iteration = 0;
    const totalLength = text.length;
    const stepSize = Math.max(0.45, totalLength / 14);

    const tick = () => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '.' || char === '·' || char === '-') return char;
          if (idx < iteration) return text[idx];
          return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        })
        .join('');

      setDisplay(next);
      iteration += stepSize;

      if (iteration <= totalLength) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    setDisplay(text);
    if (triggerKey !== undefined) {
      runScramble();
    }
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [text, triggerKey, runScramble]);

  return (
    <span
      className={className}
      style={style}
      onMouseEnter={scrambleOnHover ? runScramble : undefined}
      onFocus={scrambleOnHover ? runScramble : undefined}
    >
      {display}
    </span>
  );
}
