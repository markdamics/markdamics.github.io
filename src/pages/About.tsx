import { Link } from 'react-router-dom';
import { RowItem, Rows, Section } from '../components/Blocks';
import { ButtonLink } from '../components/ButtonLink';
import { CvButton } from '../components/CvButton';
import { PageHeading, SectionHeading } from '../components/Heading';
import { Window } from '../components/Window';
import { portraitPath } from '../data/site';
import { useTexts } from '../i18n';

export function About() {
  const t = useTexts();
  const { command, title, text, experience, experienceLink, skills, education } = t.about;
  return (
    <Window path={[{ label: t.pages.about.name }]} action={{ label: t.ui.close, to: '/' }} spacious>
      <section className="about-intro">
        <div className="about-intro__text">
          <PageHeading command={command} title={title}>
            {text}
          </PageHeading>
          <div className="actions">
            <ButtonLink to="/contact">{t.ui.startProject}</ButtonLink>
            <CvButton />
          </div>
        </div>
        <img className="portrait" src={portraitPath} alt={t.portraitAlt} width={675} height={900} />
      </section>

      <Section>
        <SectionHeading command={experience.command} title={experience.title} />
        <dl className="rows">
          {t.experience.jobs.map((job) => (
            <RowItem key={job.period} label={job.period}>
              <strong>{job.title}</strong>
              <div>{job.text}</div>
            </RowItem>
          ))}
        </dl>
        <p>
          <Link to="/experience">{experienceLink}</Link>
        </p>
      </Section>

      <Section>
        <SectionHeading command={skills.command} title={skills.title} />
        <Rows rows={skills.rows} />
      </Section>

      <Section>
        <SectionHeading command={education.command} title={education.title} />
        <Rows rows={education.rows} />
      </Section>
    </Window>
  );
}
