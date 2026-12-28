import { ProjectCards } from '../components/Blocks';
import { PageHeading } from '../components/Heading';
import { Window } from '../components/Window';
import { contact } from '../data/site';
import { useTexts } from '../i18n';

export function Projects() {
  const t = useTexts();
  return (
    <Window path={[{ label: t.pages.projects.name }]} action={{ label: t.ui.close, to: '/' }} spacious>
      <PageHeading command={t.projectsPage.command} title={t.projectsPage.title}>
        {t.projectsPage.text}
      </PageHeading>
      <ProjectCards />
      <p>
        {t.projectsPage.source} <a href={contact.github}>{contact.githubLabel}</a>.
      </p>
    </Window>
  );
}
