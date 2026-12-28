import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

type InputProps =
  | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
  | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Input(props: InputProps) {
  if (props.multiline) {
    const { multiline: _, ...rest } = props;
    return <textarea className="maho-input maho-input--textarea" {...rest} />;
  }
  const { multiline: _, ...rest } = props;
  return <input className="maho-input" {...rest} />;
}
