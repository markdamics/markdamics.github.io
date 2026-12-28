import { useState, type FormEvent } from 'react';
import { contact, formKey } from '../data/site';
import { useTexts } from '../i18n';
import { Button, Field, Input } from './ds';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** GitHub Pages cannot receive messages, so Web3Forms forwards them to my inbox. */
export function ContactForm() {
  const t = useTexts().form;
  const [status, setStatus] = useState<Status>('idle');

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append('access_key', formKey);
    data.append('subject', t.subject(String(data.get('name'))));
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus('sent');
    } catch {
      // The text stays in the form, so nothing the visitor wrote is lost.
      setStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={send}>
      <Field label={t.name} htmlFor="name">
        <Input id="name" name="name" type="text" autoComplete="name" required />
      </Field>
      <Field label={t.email} htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Field label={t.project} htmlFor="project">
        <Input
          id="project"
          name="project"
          multiline
          rows={5}
          placeholder={t.placeholder}
          required
        />
      </Field>
      {/* Spam trap: people never see it, bots tick it. */}
      <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />
      <div>
        <Button type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.send}
        </Button>
      </div>
      <p className="contact-form__note" aria-live="polite">
        {status === 'sent' && t.sent}
        {status === 'error' && t.failed(contact.email)}
        {(status === 'idle' || status === 'sending') && t.note}
      </p>
    </form>
  );
}
