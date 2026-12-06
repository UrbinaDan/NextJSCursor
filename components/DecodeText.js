import { Fragment, useEffect, useMemo, useRef, useState } from 'react';

const defaultGlyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン';
const scanTransition = 'clip-path 80ms linear';

/**
 * Reveal untouched English typography behind a short Japanese scanning effect.
 * English owns the layout and accessible text; decorative glyphs never resize it.
 */
export default function DecodeText({
  text,
  japanese,
  paused = false,
  delay = 400,
  duration = 1400,
  replayKey = 0,
  className = '',
}) {
  const pausedRef = useRef(paused);
  const stopRef = useRef(() => {});
  // Server output and first hydration are the same, readable English.
  const [frame, setFrame] = useState(null);

  const { words, count, glyphs } = useMemo(() => {
    let cursor = 0;
    let glyphCursor = 0;
    const requested = Array.from(japanese || '').filter((letter) => !/\s/u.test(letter));
    const glyphs = requested.length ? requested : Array.from(defaultGlyphs);
    const words = (text.match(/\s+|\S+/gu) || []).map((value) => {
      const whitespace = /^\s+$/u.test(value);
      const length = Array.from(value).length;
      const start = cursor;
      if (!whitespace) cursor += length;
      // Fewer, naturally sized glyphs fit the English word without compression.
      const cells = whitespace ? [] : Array.from({ length: Math.max(1, Math.floor(length * 0.55)) }, () => glyphCursor++);
      return { value, whitespace, start, length, cells };
    });
    return { words, count: cursor, glyphs };
  }, [text, japanese]);

  // Turning motion back on does not replay an interrupted animation.
  useEffect(() => {
    pausedRef.current = paused;
    if (paused) stopRef.current();
  }, [paused]);

  useEffect(() => {
    let timer;
    let stopped = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wait = Number.isFinite(delay) ? Math.max(0, delay) : 400;
    const length = Number.isFinite(duration) ? Math.max(0, duration) : 1400;
    const stop = () => {
      stopped = true;
      window.clearTimeout(timer);
      setFrame(null);
    };
    stopRef.current = stop;
    setFrame(null);

    const handlePreference = () => { if (preference.matches) stop(); };
    const handleVisibility = () => { if (document.hidden) stop(); };
    preference.addEventListener('change', handlePreference);
    document.addEventListener('visibilitychange', handleVisibility);

    if (!pausedRef.current && !preference.matches && !document.hidden && count > 0 && length > 0) {
      // Start in Japanese promptly, then hold before the left-to-right reveal.
      setFrame({ source: text, progress: 0, cycle: 0, scanning: false });
      timer = window.setTimeout(() => {
        const start = performance.now();
        const tick = () => {
          if (stopped || pausedRef.current || preference.matches || document.hidden) {
            stop();
            return;
          }
          const elapsed = performance.now() - start;
          const progress = Math.min(elapsed / length, 1);
          setFrame({ source: text, progress, cycle: Math.floor(elapsed / 120), scanning: progress < 1 });
          // Let the last clipped edge finish its short transition before cleanup.
          timer = window.setTimeout(progress >= 1 ? stop : tick, progress >= 1 ? 90 : 40);
        };
        tick();
      }, wait);
    }

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      preference.removeEventListener('change', handlePreference);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (stopRef.current === stop) stopRef.current = () => {};
    };
  }, [text, japanese, delay, duration, replayKey, count]);

  const current = !paused && frame?.source === text ? frame : null;
  const cursor = current ? current.progress * count : count;

  return (
    <span className={`decode-text ${className}`.trim()}>
      {words.map((word, index) => {
        if (word.whitespace) return <Fragment key={index}>{word.value}</Fragment>;
        const progress = current ? Math.max(0, Math.min((cursor - word.start) / word.length, 1)) : 1;
        const scanning = current?.scanning && cursor >= word.start && cursor < word.start + word.length;
        const frontier = Math.floor(progress * word.cells.length);
        return (
          <span
            key={index}
            className={`decode-word${current && progress < 1 ? ' decode-decoding' : ''}${scanning ? ' decode-scanning' : ''}`}
            style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre' }}
          >
            <span
              className="decode-sizer"
              style={{
                display: 'inline-block',
                clipPath: current ? `inset(-0.15em ${(1 - progress) * 100}% -0.15em -0.04em)` : undefined,
                transition: current && current.progress > 0 ? scanTransition : 'none',
              }}
            >{word.value}</span>
            {current && (
              <span
                className="decode-visual"
                aria-hidden="true"
                style={{
                  position: 'absolute', inset: 0, width: '100%',
                  display: 'grid', gridTemplateColumns: `repeat(${word.cells.length}, minmax(0, 1fr))`,
                  alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap',
                  clipPath: `inset(-0.15em 0 -0.15em ${progress * 100}%)`,
                  transition: current.progress > 0 ? scanTransition : 'none', pointerEvents: 'none',
                  fontSize: 'max(9px, 0.64em)', lineHeight: 1, letterSpacing: 0, fontStyle: 'normal',
                }}
              >
                {word.cells.map((base, cell) => {
                  const active = scanning && cell >= frontier && cell <= frontier + 1;
                  const glyph = glyphs[(base + (active ? current.cycle * 7 : 0)) % glyphs.length];
                  return <span key={base} className={`decode-glyph ${active ? 'decode-glyph-active' : 'decode-glyph-waiting'}`} style={{ display: 'block', minWidth: 0, textAlign: 'center' }}>{glyph}</span>;
                })}
              </span>
            )}
            {scanning && <span className="decode-frontier" aria-hidden="true" style={{ position: 'absolute', left: `${progress * 100}%`, top: '12%', bottom: '12%', width: 1, pointerEvents: 'none', transition: 'left 80ms linear' }} />}
          </span>
        );
      })}
    </span>
  );
}
