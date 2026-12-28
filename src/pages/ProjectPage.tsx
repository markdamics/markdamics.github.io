import { Picture, Rows, Section, TextGrid } from '../components/Blocks';
import { ButtonLink } from '../components/ButtonLink';
import { CodeBlock } from '../components/CodeBlock';
import { Button } from '../components/ds';
import { PageHeading, SectionHeading } from '../components/Heading';
import { Window } from '../components/Window';
import { codeSamples, type Project } from '../data/site';
import { useTexts } from '../i18n';

export function ProjectPage({ project }: { project: Project }) {
  const t = useTexts();
  const { open, overview, features, screenshots } = t.projectPage;
  const text = t.projects[project.slug];
  return (
    <Window
      path={[{ label: t.pages.projects.name, to: '/projects' }, { label: t.pages[project.slug].name }]}
      action={{ label: t.ui.close, to: '/projects' }}
      spacious
    >
      <Section>
        <PageHeading command={`${open} ${project.slug}`} title={project.name}>
          {text.lede}
        </PageHeading>
        <div className="actions">
          {project.release ? (
            <>
              <Button as="a" size="lg" href={project.release}>
                {t.ui.latestRelease}
              </Button>
              <Button as="a" size="lg" variant="secondary" href={project.repo}>
                {t.ui.viewOnGithub}
              </Button>
            </>
          ) : (
            <>
              <Button as="a" size="lg" href={project.repo}>
                {t.ui.viewOnGithub}
              </Button>
              <ButtonLink to="/contact" variant="secondary">
                {t.ui.askAboutProject}
              </ButtonLink>
            </>
          )}
        </div>
        <Picture picture={text.hero} eager />
      </Section>

      <TextGrid items={text.story} accent narrow />

      <Section>
        <SectionHeading command={overview.command} title={overview.title} />
        <Rows rows={text.overview} />
      </Section>

      <Section>
        <SectionHeading command={features.command} title={features.title} />
        <TextGrid items={text.features} />
      </Section>

      {text.samples.map((sample) => (
        <Section key={sample.code}>
          <SectionHeading command={sample.command} title={sample.title} />
          <CodeBlock label={sample.label} code={codeSamples[sample.code]} />
          {sample.note && <p>{sample.note}</p>}
        </Section>
      ))}

      <Section>
        <SectionHeading command={screenshots.command} title={screenshots.title} />
        <div className="grid">
          {text.screenshots.map((picture) => (
            <Picture key={picture.image} picture={picture} />
          ))}
        </div>
      </Section>
    </Window>
  );
}
