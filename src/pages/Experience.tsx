import { Panels, Rows, Section } from '../components/Blocks';
import { ButtonLink } from '../components/ButtonLink';
import { CvButton } from '../components/CvButton';
import { PageHeading, SectionHeading } from '../components/Heading';
import { SystemDiagram } from '../components/SystemDiagram';
import { Window } from '../components/Window';
import { useTexts } from '../i18n';

export function Experience() {
  const t = useTexts();
  const { command, title, text, areas, architecture, overview, earlier, jobs } = t.experience;
  return (
    <Window path={[{ label: t.pages.experience.name }]} action={{ label: t.ui.close, to: '/' }} spacious>
      <Section>
        <PageHeading command={command} title={title}>
          {text}
        </PageHeading>
        <div className="actions">
          <ButtonLink to="/contact">{t.ui.startProject}</ButtonLink>
          <CvButton />
        </div>
      </Section>

      <Section>
        <SectionHeading command={areas.command} title={areas.title} />
        <Panels items={areas.items} />
      </Section>

      <Section>
        <SectionHeading command={architecture.command} title={architecture.title} />
        <SystemDiagram />
      </Section>

      <Section>
        <SectionHeading command={overview.command} title={overview.title} />
        <Rows rows={overview.rows} />
      </Section>

      <Section>
        <SectionHeading command={earlier.command} title={earlier.title} />
        <Rows rows={jobs.slice(1).map((job) => [job.period, job.text])} />
      </Section>
    </Window>
  );
}
