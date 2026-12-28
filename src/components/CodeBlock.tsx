import { useState } from 'react';
import { useTexts } from '../i18n';

export function CodeBlock({ label, code }: { label: string; code: string }) {
  const { ui } = useTexts();
  const [status, setStatus] = useState<'copy' | 'copied' | 'copyFailed'>('copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('copyFailed');
    }
    window.setTimeout(() => setStatus('copy'), 2000);
  };

  return (
    <div className="code">
      <div className="code__bar">
        <span>{label}</span>
        <button type="button" className="text-button" onClick={copy} aria-live="polite">
          {ui[status]}
        </button>
      </div>
      <pre tabIndex={0}>{code}</pre>
    </div>
  );
}
