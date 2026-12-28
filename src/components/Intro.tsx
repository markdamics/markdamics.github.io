import { useCallback, useEffect, useRef, useState } from 'react';
import { useTexts } from '../i18n';
import { prefersReducedMotion, readSetting, saveSetting } from '../lib/storage';

const STORAGE_KEY = 'intro-seen';
const DOTS = 15;
const MIDDLE = Math.floor(DOTS / 2);
const DURATION = 2600;

/** The intro plays on the first visit only, and never when the visitor prefers less motion. */
export const introWasSeen = (): boolean => readSetting(STORAGE_KEY) !== null || prefersReducedMotion();

const easeOut = (t: number, from: number, to: number): number => {
  const k = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return 1 - Math.pow(1 - k, 3);
};

/** Which of the five loading texts to show. */
const stepAt = (t: number): number => {
  if (t < 0.25) return 0;
  if (t < 0.42) return 1;
  if (t < 0.6) return 2;
  if (t < 0.75) return 3;
  return 4;
};

/** The logo opens into a progress bar, fills, and closes again. `t` runs from 0 to 1. */
export function Intro({ onDone }: { onDone: () => void }) {
  const { loading, name } = useTexts();
  const [t, setT] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;

  const finish = useCallback(() => {
    saveSetting(STORAGE_KEY, '1');
    done.current();
  }, []);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    const step = (now: number) => {
      // Long gaps are capped, so the intro waits while the tab is hidden.
      elapsed += Math.min(50, Math.max(0, now - last));
      last = now;
      if (elapsed >= DURATION) {
        finish();
        return;
      }
      setT(elapsed / DURATION);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [finish]);

  const open = easeOut(t, 0.1, 0.25) - easeOut(t, 0.81, 0.96);
  const filled = Math.max(0, Math.min(1, (t - 0.25) / 0.5)) * DOTS;
  const isBar = t >= 0.25 && t <= 0.81;

  return (
    <div className="intro">
      <p className="intro__command" aria-hidden="true">
        $ {loading.command}
      </p>
      <div className="intro__center">
        <div className="intro__bar" role="img" aria-label={loading.label}>
          <svg width="22" height="72" viewBox="0 0 22 72" aria-hidden="true">
            <path d="M22 1.5H1.5v69H22" />
          </svg>
          <div className="intro__track" style={{ width: `calc(52px + (min(440px, 100vw - 110px) - 52px) * ${open})` }}>
            <div className="intro__dots">
              {Array.from({ length: DOTS }, (_, i) => (
                <span
                  key={i}
                  data-on={isBar ? filled > i : i === MIDDLE}
                  style={{ opacity: i === MIDDLE ? 1 : Math.min(1, open * 1.5) }}
                />
              ))}
            </div>
          </div>
          <svg width="22" height="72" viewBox="0 0 22 72" aria-hidden="true">
            <path d="M0 1.5h20.5v69H0" />
          </svg>
        </div>
        <h1 className="intro__name">{name}</h1>
        <p className="intro__status">{loading.steps[stepAt(t)]}</p>
      </div>
      <button type="button" className="text-button" onClick={finish}>
        {loading.skip}
      </button>
    </div>
  );
}
