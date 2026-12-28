import { Link } from 'react-router-dom';
import { contact } from '../data/site';
import { useTexts } from '../i18n';
import { AvailableBadge } from './Blocks';
import { ContactForm } from './ContactForm';
import { Command } from './Heading';

export function ContactBlock({ as: Title = 'h2' }: { as?: 'h1' | 'h2' }) {
  const t = useTexts().contact;
  return (
    <div className="contact">
      <div className="contact__text">
        <AvailableBadge />
        <div className="heading heading--page">
          <Command>{t.command}</Command>
          <Title>{t.title}</Title>
        </div>
        <p className="lede">{t.text}</p>
        <a className="lede contact__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <p className="contact__hiring">
          {t.hiring} <Link to="/about">{t.hiringLink}</Link>
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
