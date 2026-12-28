import { Link } from 'react-router-dom';
import { AvailableBadge, Panels, ProjectCards, Steps } from '../components/Blocks';
import { ButtonLink } from '../components/ButtonLink';
import { ContactBlock } from '../components/ContactBlock';
import { SectionHeading } from '../components/Heading';
import { StackAnimation } from '../components/StackAnimation';
import { Window } from '../components/Window';
import { portraitPath } from '../data/site';
import { useTexts } from '../i18n';

export function Home() {
  const t = useTexts();
  const { projects, experience, services, price, about } = t.home;
  return (
    <>
      <Window>
        <div className="hero">
          <div className="hero__text">
            <AvailableBadge />
            <h1>{t.hero.title}</h1>
            <p className="lede">{t.hero.text}</p>
            <div className="actions">
              <ButtonLink to="/contact">{t.ui.startProject}</ButtonLink>
              <ButtonLink to="/projects" variant="secondary">
                {t.hero.seeWork}
              </ButtonLink>
            </div>
          </div>
          <StackAnimation />
        </div>
        <ul className="facts" aria-label={t.hero.factsLabel}>
          {t.hero.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </Window>

      <Window path={[{ label: t.pages.projects.name }]} action={{ label: t.ui.open, to: '/projects' }}>
        <SectionHeading command={projects.command} title={projects.title}>
          {projects.text}
        </SectionHeading>
        <ProjectCards />
      </Window>

      <Window path={[{ label: t.pages.experience.name }]} action={{ label: t.ui.open, to: '/experience' }}>
        <SectionHeading command={experience.command} title={experience.title}>
          {experience.text}
        </SectionHeading>
        <Panels items={t.experience.areas.items} />
      </Window>

      <Window path={[{ label: services.path }]}>
        <SectionHeading command={services.command} title={services.title} />
        <Panels items={t.services} />
        <div className="price">
          <div>
            <h3>{price.title}</h3>
            <p>{price.text}</p>
          </div>
          <ButtonLink to="/contact" variant="secondary">
            {price.action}
          </ButtonLink>
        </div>
      </Window>

      <Window path={[{ label: t.process.path }]}>
        <SectionHeading command={t.process.command} title={t.process.title} />
        <Steps />
      </Window>

      <Window path={[{ label: t.pages.about.name }]} action={{ label: t.ui.open, to: '/about' }}>
        <div className="about-teaser">
          <img className="portrait portrait--small" src={portraitPath} alt={t.portraitAlt} width={675} height={900} loading="lazy" />
          <div className="about-teaser__text">
            <SectionHeading command={about.command} title={about.title} />
            <p className="lede">{about.text}</p>
            <Link to="/about">{about.more}</Link>
          </div>
        </div>
      </Window>

      <Window path={[{ label: t.pages.contact.name }]} action={{ label: t.ui.open, to: '/contact' }}>
        <ContactBlock />
      </Window>
    </>
  );
}
