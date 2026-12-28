import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { available, images, projects } from '../data/site';
import { useTexts } from '../i18n';
import type { PanelItem, PictureText, Row, TextItem } from '../i18n/types';
import { Badge } from './ds';

/** Small building blocks that several pages share. */

export function Section({ children }: { children: ReactNode }) {
  return <section className="section">{children}</section>;
}

export function AvailableBadge() {
  const t = useTexts();
  if (!available) return null;
  return (
    <Badge tone="success" dot>
      {t.ui.available}
    </Badge>
  );
}

export function Panels({ items }: { items: PanelItem[] }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <div key={item.title} className="panel">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <p className="panel__tech">{item.tech}</p>
        </div>
      ))}
    </div>
  );
}

export function TextGrid({ items, accent, narrow }: { items: TextItem[]; accent?: boolean; narrow?: boolean }) {
  return (
    <div className={narrow ? 'grid grid--narrow' : 'grid'}>
      {items.map((item) => (
        <div key={item.title} className={accent ? 'text-item text-item--accent' : 'text-item'}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function Steps() {
  const { steps } = useTexts().process;
  return (
    <ol className="grid">
      {steps.map((step) => (
        <li key={step.title} className="text-item text-item--accent">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function RowItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rows__row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="rows">
      {rows.map(([label, value]) => (
        <RowItem key={label} label={label}>
          {Array.isArray(value) ? value.map((line) => <div key={line}>{line}</div>) : value}
        </RowItem>
      ))}
    </dl>
  );
}

export function Picture({ picture, eager }: { picture: PictureText; eager?: boolean }) {
  const image = images[picture.image];
  return (
    <figure className="picture">
      <img
        src={image.src}
        alt={picture.alt}
        width={image.width}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
      />
      {picture.caption && <figcaption>{picture.caption}</figcaption>}
    </figure>
  );
}

export function ProjectCards() {
  const t = useTexts();
  return (
    <div className="grid">
      {projects.map((project) => {
        const text = t.projects[project.slug];
        const image = images[text.hero.image];
        return (
          <Link key={project.slug} to={`/projects/${project.slug}`} className="project-card">
            <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" />
            <div className="project-card__body">
              <h3>{project.name}</h3>
              <p>{text.desc}</p>
              <p className="project-card__tech">{project.tech}</p>
              <span className="project-card__open">{t.ui.openProject(project.name)}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
