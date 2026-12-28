import { RowItem, Section, Steps } from '../components/Blocks';
import { ContactBlock } from '../components/ContactBlock';
import { SectionHeading } from '../components/Heading';
import { Window } from '../components/Window';
import { contact } from '../data/site';
import { useTexts } from '../i18n';

export function Contact() {
  const t = useTexts();
  const { links } = t.contact;
  return (
    <Window path={[{ label: t.pages.contact.name }]} action={{ label: t.ui.close, to: '/' }} spacious>
      <ContactBlock as="h1" />
      <Section>
        <SectionHeading command={t.process.command} title={t.process.title} />
        <Steps />
      </Section>
      <Section>
        <SectionHeading command={links.command} title={links.title} />
        <dl className="rows">
          <RowItem label="GitHub">
            <a href={contact.github}>{contact.githubLabel}</a>
          </RowItem>
          <RowItem label="LinkedIn">
            <a href={contact.linkedin}>{contact.linkedinLabel}</a>
          </RowItem>
        </dl>
      </Section>
    </Window>
  );
}
