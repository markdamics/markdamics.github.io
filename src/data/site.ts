/** Facts that are the same in every language. All text is in src/i18n (en.ts and hu.ts). */

const base = import.meta.env.BASE_URL;

export const contact = {
  email: 'damicsmark78@gmail.com',
  github: 'https://github.com/markdamics',
  githubLabel: 'github.com/markdamics',
  linkedin: 'https://www.linkedin.com/in/márk-dámics-23a42a183',
  linkedinLabel: 'linkedin.com/in/márk-dámics-23a42a183',
};

/** Web3Forms access key. It is public by design and only delivers to the inbox it was registered with. */
export const formKey = '31515c8c-1ebf-4e68-aa15-b98fc57cb4b1';

export const cvPdfPath = `${base}cv/CV_Mark_Damics.pdf`;
export const cvDownloadName = 'CV_Mark_Damics.pdf';
export const portraitPath = `${base}photo.jpg`;

/** Set to false when you are fully booked. It hides every "Available now" badge. */
export const available = true;

export interface Image {
  src: string;
  width: number;
  height: number;
}

const shot = (file: string, width: number, height: number): Image => ({
  src: `${base}screenshots/${file}.webp`,
  width,
  height,
});

/** Screenshots. The language files refer to them by name and add the description. */
export const images = {
  logicStream: shot('logic-stream', 1895, 1049),
  logicDashboard: shot('logic-dashboard', 1895, 1049),
  logicSources: shot('logic-sources', 1895, 1049),
  devscribeEditor: shot('devscribe-editor', 2040, 1275),
  devscribeAi: shot('devscribe-ai', 2040, 1275),
  devscribeNotes: shot('devscribe-notes', 2040, 1275),
};
export type ImageId = keyof typeof images;

/** Code samples. The language files refer to them by name and add the heading. */
export const codeSamples = {
  logicQuery: 'lucene  level:ERROR AND timeout\nspl     level=ERROR AND "timeout"\nlogql   {level="ERROR"} |= "timeout"',
  logicRun: 'git clone https://github.com/markdamics/Logic.git\ncd Logic\ndocker compose up --build',
  devscribeRun: 'git clone https://github.com/markdamics/DevScribe.git\ncd DevScribe\ncargo run --release',
};
export type CodeSampleId = keyof typeof codeSamples;

export type ProjectSlug = 'logic' | 'devscribe';
export interface Project {
  slug: ProjectSlug;
  name: string;
  tech: string;
  repo: string;
  release?: string;
}

export const projects: Project[] = [
  {
    slug: 'logic',
    name: 'Logic',
    tech: 'Java · Spring Boot · Lucene · React',
    repo: 'https://github.com/markdamics/Logic',
  },
  {
    slug: 'devscribe',
    name: 'DevScribe',
    tech: 'Rust · iced · tree-sitter · LSP',
    repo: 'https://github.com/markdamics/DevScribe',
    release: 'https://github.com/markdamics/DevScribe/releases/latest',
  },
];
