import type { ReactNode } from 'react';

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <div className="maho-field">
      <label className="maho-field__label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}
