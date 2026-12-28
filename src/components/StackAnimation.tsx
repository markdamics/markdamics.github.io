import { useEffect, useRef } from 'react';
import { useTexts } from '../i18n';
import { StackScene } from '../lib/stackScene';

/** Sent by the command bar when a visitor types "build". */
export const BUILD_EVENT = 'stack:build';

export function StackAnimation() {
  const { animation } = useTexts();
  const scene = useRef<StackScene | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!host.current || !canvas.current) return;
    const node = host.current;
    const stack = new StackScene(node, canvas.current);
    scene.current = stack;
    const build = () => {
      stack.build();
      node.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    window.addEventListener(BUILD_EVENT, build);
    return () => {
      window.removeEventListener(BUILD_EVENT, build);
      stack.destroy();
    };
  }, []);

  // Runs after the effect above, so the scene exists. A new language only redraws the labels.
  useEffect(() => {
    scene.current?.setLabels([animation.data, animation.logic, animation.screens]);
  }, [animation]);

  return (
    <div ref={host} className="stack">
      <canvas
        ref={canvas}
        role="img"
        aria-label={animation.alt}
      />
    </div>
  );
}
