import type { PageId } from '../data/routes';
import type { CodeSampleId, ImageId, ProjectSlug } from '../data/site';

/**
 * The shape of a language file. `npm run build` fails when a language misses a text.
 * A `command` is the small "$ ..." line above a heading.
 */
export interface TextItem {
  title: string;
  text: string;
}
export interface PanelItem extends TextItem {
  tech: string;
}
export type Row = [label: string, value: string | string[]];
export interface HeadingText {
  command: string;
  title: string;
}
export interface HeadingWithText extends HeadingText {
  text: string;
}
export interface PageText {
  /** Name in the menu and in the command bar. One word, without a slash. */
  name: string;
  /** Title of the browser tab. */
  title: string;
  /** First message in the command bar on this page. */
  hint: string;
}
export interface PictureText {
  image: ImageId;
  alt: string;
  caption?: string;
}
export interface ProjectText {
  /** Short text on the project card. */
  desc: string;
  /** Longer text at the top of the project page. */
  lede: string;
  hero: PictureText;
  story: TextItem[];
  overview: Row[];
  features: TextItem[];
  samples: (HeadingText & { code: CodeSampleId; label: string; note?: string })[];
  screenshots: PictureText[];
}

export interface Texts {
  /** Your name, in the order this language uses. */
  name: string;
  /** Description for search engines and link previews. */
  metaDescription: string;
  pages: Record<PageId, PageText>;

  ui: {
    open: string;
    close: string;
    home: string;
    siteMenu: string;
    language: string;
    light: string;
    dark: string;
    available: string;
    startProject: string;
    downloadCv: string;
    viewOnGithub: string;
    latestRelease: string;
    askAboutProject: string;
    openProject: (name: string) => string;
    copy: string;
    copied: string;
    copyFailed: string;
  };

  loading: {
    label: string;
    command: string;
    skip: string;
    /** Shown one after the other while the intro plays. */
    steps: [string, string, string, string, string];
  };

  commandBar: {
    label: string;
    placeholder: string;
    help: (pages: string) => string;
    theme: Record<'light' | 'dark', string>;
    language: string;
    available: string;
    booked: string;
    buildElsewhere: string;
    building: string;
    alreadyHome: string;
    alreadyIn: (page: string) => string;
    opening: (name: string) => string;
    unknown: (command: string) => string;
  };

  hero: {
    title: string;
    text: string;
    seeWork: string;
    factsLabel: string;
    facts: string[];
  };
  animation: {
    alt: string;
    data: string;
    logic: string;
    screens: string;
  };
  home: {
    projects: HeadingWithText;
    experience: HeadingWithText;
    services: HeadingText & { path: string };
    price: TextItem & { action: string };
    about: HeadingWithText & { more: string };
  };

  portraitAlt: string;
  services: PanelItem[];
  process: HeadingText & { path: string; steps: TextItem[] };

  projectsPage: HeadingWithText & { source: string };
  projectPage: {
    /** The command before the project name, as in "open logic". */
    open: string;
    overview: HeadingText;
    features: HeadingText;
    screenshots: HeadingText;
  };
  projects: Record<ProjectSlug, ProjectText>;

  experience: HeadingWithText & {
    areas: HeadingText & { items: PanelItem[] };
    architecture: HeadingText;
    overview: HeadingText & { rows: Row[] };
    earlier: HeadingText;
    /** Newest first. */
    jobs: (TextItem & { period: string })[];
  };
  diagram: {
    label: string;
    records: string;
    tickets: string;
    calls: string;
    chat: string;
    messages: string;
    center: string;
    centerNote: string;
  };

  about: HeadingWithText & {
    experience: HeadingText;
    experienceLink: string;
    skills: HeadingText & { rows: Row[] };
    education: HeadingText & { rows: Row[] };
  };

  contact: HeadingWithText & {
    hiring: string;
    hiringLink: string;
    links: HeadingText;
  };
  form: {
    name: string;
    email: string;
    project: string;
    placeholder: string;
    send: string;
    sending: string;
    note: string;
    sent: string;
    failed: (email: string) => string;
    /** Subject of the email you receive. */
    subject: (name: string) => string;
  };
}
