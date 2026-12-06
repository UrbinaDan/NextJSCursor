import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const defaultGlyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン';
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * One bounded decode on mount or replayKey change. Pausing, hiding the page,
 * or enabling reduced motion settles to English without replaying on return.
 * Whole-word sizers preserve the final font's kerning and line wrapping.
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
  const rootRef = useRef(null);
  const pausedRef = useRef(paused);
  const stopRef = useRef(() => {});
  // English is the server output and the first client render.
  const [frame, setFrame] = useState(null);

  const { words, characters, count } = useMemo(() => {
    let index = 0;
    let order = 0;
    const characters = Array.from(text);
    const words = (text.match(/\s+|\S+/gu) || []).map((value) => {
      const whitespace = /^\s+$/u.test(value);
      const letters = Array.from(value).map((letter) => ({
        letter,
        index: index++,
        order: whitespace ? -1 : order++,
      }));
      return { value, whitespace, letters };
    });
    return { words, characters, count: order };
  }, [text]);

  // This effect deliberately does not trigger a new animation on unpause.
  useEffect(() => {
    pausedRef.current = paused;
    if (paused) stopRef.current();
  }, [paused]);

  useEffect(() => {
    let timer;
    let stopped = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const requestedGlyphs = Array.from(japanese || '').filter((letter) => !/\s/u.test(letter));
    const glyphs = requestedGlyphs.length ? requestedGlyphs : Array.from(defaultGlyphs);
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
      let initialOrder = 0;
      setFrame({
        source: text,
        resolved: 0,
        output: characters.map((letter) => /\s/u.test(letter) ? letter : glyphs[initialOrder++ % glyphs.length]),
      });
      timer = window.setTimeout(() => {
        const start = performance.now();
        const tick = () => {
          if (stopped || pausedRef.current || preference.matches || document.hidden) {
            stop();
            return;
          }
          const progress = Math.min((performance.now() - start) / length, 1);
          if (progress >= 1) {
            stop();
            return;
          }
          const resolved = Math.floor(progress * count);
          let order = 0;
          const output = characters.map((letter) => {
            if (/\s/u.test(letter)) return letter;
            const current = order++;
            if (current < resolved) return letter;
            // Start with the supplied Japanese sequence, then gently scramble.
            return progress < 0.08
              ? glyphs[current % glyphs.length]
              : glyphs[Math.floor(Math.random() * glyphs.length)];
          });
          setFrame({ source: text, output, resolved });
          timer = window.setTimeout(tick, 50);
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
  }, [text, japanese, delay, duration, replayKey, characters, count]);

  const currentFrame = !paused && frame?.source === text ? frame : null;

  useBrowserLayoutEffect(() => {
    if (!currentFrame || !rootRef.current) return;
    const fitWords = () => {
      rootRef.current?.querySelectorAll('.decode-visual').forEach((visual) => {
        const sizer = visual.previousElementSibling;
        const width = sizer?.getBoundingClientRect().width || 0;
        const naturalWidth = visual.scrollWidth;
        visual.style.transform = `scaleX(${naturalWidth > 0 ? Math.min(1, width / naturalWidth) : 1})`;
      });
    };
    fitWords();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fitWords);
    rootRef.current.querySelectorAll('.decode-word').forEach((word) => observer?.observe(word));
    return () => observer?.disconnect();
  }, [currentFrame]);

  return (
    <span ref={rootRef} className={`decode-text ${className}`.trim()}>
      {words.map((word, index) => {
        if (word.whitespace) return <Fragment key={index}>{word.value}</Fragment>;
        const decoding = currentFrame && word.letters.some((letter) => letter.order >= currentFrame.resolved);
        return (
          <span
            key={index}
            className={`decode-word${decoding ? ' decode-decoding' : ''}`}
            style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre' }}
          >
            <span className="decode-sizer" style={{ opacity: decoding ? 0 : 1 }}>{word.value}</span>
            {decoding && (
              <span
                className="decode-visual"
                aria-hidden="true"
                style={{ position: 'absolute', left: 0, top: 0, width: 'max-content', whiteSpace: 'pre', transformOrigin: 'left center', pointerEvents: 'none' }}
              >
                {word.letters.map((letter) => (
                  <span key={letter.index} className={letter.order < currentFrame.resolved ? 'decode-resolved' : 'decode-glyph'}>
                    {currentFrame.output[letter.index]}
                  </span>
                ))}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
