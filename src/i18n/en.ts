import type { Texts } from './types';

/** English. Every text on the site is here; the Hungarian version is in hu.ts. */
export const en: Texts = {
  name: 'Mark Damics',
  metaDescription:
    'Freelance full stack developer. I build web apps, desktop tools and the connections between your systems.',
  pages: {
    home: { name: 'home', title: 'Mark Damics, freelance full stack developer', hint: 'Type help to see every command.' },
    projects: { name: 'projects', title: 'Projects', hint: 'Try open logic or open devscribe.' },
    logic: { name: 'logic', title: 'Logic', hint: 'Next: open devscribe. Back: cd ..' },
    devscribe: { name: 'devscribe', title: 'DevScribe', hint: 'Next: open logic. Back: cd ..' },
    experience: { name: 'experience', title: 'Experience', hint: 'Type contact to write to me.' },
    about: { name: 'about', title: 'About', hint: 'Type cv to open my CV.' },
    contact: { name: 'contact', title: 'Contact', hint: 'Type mail to write to me.' },
  },

  ui: {
    open: 'Open',
    close: 'Close',
    home: 'Home',
    siteMenu: 'Site',
    language: 'Language',
    light: 'Light',
    dark: 'Dark',
    available: 'Available now',
    startProject: 'Start a project',
    downloadCv: 'Download CV',
    viewOnGithub: 'View on GitHub',
    latestRelease: 'Get the latest release',
    askAboutProject: 'Ask about it',
    openProject: (name) => `Open ${name}`,
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select the text to copy it',
  },

  loading: {
    label: 'Loading',
    command: 'open markdamics',
    skip: 'Skip',
    steps: ['waking up', 'loading projects', 'loading skills', 'almost there', 'ready'],
  },

  commandBar: {
    label: 'Type a command',
    placeholder: 'type a command',
    help: (pages) => `Go to: ${pages}. Also: build, status, theme, en, hu, cv, mail, github, ls, cd ..`,
    theme: { light: 'Theme set to light.', dark: 'Theme set to dark.' },
    language: 'Language set to English.',
    available: 'Available now for new projects.',
    booked: 'Fully booked at the moment.',
    buildElsewhere: 'Build runs on the home page. Type home.',
    building: 'Building the stack.',
    alreadyHome: 'You are already home.',
    alreadyIn: (page) => `You are already in ${page}.`,
    opening: (name) => `Opening ${name}.`,
    unknown: (command) => `Command not found: ${command}. Type help to see every command.`,
  },

  hero: {
    title: 'Software built around your work.',
    text: 'I am Mark, a freelance full stack developer. I build web apps, desktop tools and the connections between your systems. You talk directly to the person who writes the code.',
    seeWork: 'See my work',
    factsLabel: 'Track record',
    facts: [
      '5+ years building software professionally',
      'Two products of my own, both open source',
      'Telephony, CRM, chat and call center systems',
      'Platforms with thousands of active users',
    ],
  },
  animation: {
    alt: 'Animation of an app with three layers: the screens, the logic and your data. A click travels down through them and the chart on the screen updates.',
    data: 'Your data',
    logic: 'The logic',
    screens: 'The screens',
  },
  home: {
    projects: {
      command: 'ls projects',
      title: 'What I have built.',
      text: 'Two products that I designed, wrote and released myself.',
    },
    experience: {
      command: 'cat experience',
      title: 'My company experience.',
      text: 'Almost five years at Geomant, building software for the teams that talk to customers.',
    },
    services: { path: 'services', command: 'ls services', title: 'What I can do for you.' },
    price: {
      title: 'Every project gets its own price.',
      text: 'Every project is different, so there is no price list. Tell me what you need, and I will work out a price for your project.',
      action: 'Ask for a price',
    },
    about: {
      command: 'whoami',
      title: 'You work with me directly.',
      text: 'I spent almost five years at Geomant building software for large platforms, and I still build tools I use every day. I like software that helps people in their daily life.',
      more: 'More about me',
    },
  },

  portraitAlt: 'Mark Damics on a rooftop terrace above a city, in a dark blue shirt',
  services: [
    { title: 'Web applications', text: 'A tool your team or your customers open in the browser.', tech: 'React · TypeScript · Java · Spring Boot' },
    { title: 'Connected systems', text: 'Your customer records, phone system and database share the same data.', tech: 'APIs · Kafka · Salesforce · Avaya' },
    { title: 'Desktop software', text: 'A fast app for a job your team does every day.', tech: 'Rust · JavaFX' },
    { title: 'Safer releases', text: 'Automatic testing and delivery for software you already have.', tech: 'Docker · Linux · CI/CD · Azure' },
    { title: 'Old systems, renewed', text: 'I upgrade the software you rely on, move it to modern technology, or connect it to your newer tools.', tech: 'Java · Spring Boot · PostgreSQL · MSSQL · Docker' }
  ],
  process: {
    path: 'process',
    command: 'cat process',
    title: 'How I work.',
    steps: [
      { title: '1. Talk', text: 'You describe the problem in your own words. I ask questions and tell you honestly if I can help.' },
      { title: '2. Plan', text: 'You get a written scope, a timeline and a price made for your project.' },
      { title: '3. Build', text: 'You see working software early and often, so you can still change your mind.' },
      { title: '4. Hand over', text: 'You get the code, the documentation and a release that runs.' },
    ],
  },

  projectsPage: {
    command: 'ls projects',
    title: 'Things I have built.',
    text: 'Two open source tools that I design, write and maintain. Each has its own page.',
    source: 'The source for both is on',
  },
  projectPage: {
    open: 'open',
    overview: { command: 'cat overview', title: 'At a glance.' },
    features: { command: 'ls features', title: 'What it does.' },
    screenshots: { command: 'ls screenshots', title: 'More screens.' },
  },
  projects: {
    logic: {
      desc: 'A log analyzer that searches, groups and alerts on your logs in real time.',
      lede: 'A lightweight log analyzer. Register your log sources, search them, and get an alert when something changes.',
      hero: { image: 'logicStream', alt: 'The Logic log stream: a searchable table of log lines with levels, files and messages' },
      story: [
        { title: 'The problem', text: 'When software breaks, the reason is somewhere in thousands of log lines, often spread over several machines.' },
        { title: 'My part', text: 'The whole product: the idea, the design, the search engine, the screens and the desktop build.' },
        { title: 'The result', text: 'One place to follow, search and group logs, with an alert when something changes.' },
      ],
      overview: [
        ['Type', 'Full-stack web app, with a Linux desktop build'],
        ['Back end', 'Java, Spring Boot, embedded H2 and Apache Lucene'],
        ['Front end', 'TypeScript and React'],
        ['Runs as', 'One container, no external services needed'],
        ['License', 'MIT'],
      ],
      features: [
        { title: 'Live log stream', text: 'New lines arrive as they are written, from local files, SFTP, HTTP or an upload.' },
        { title: 'Search in three languages', text: 'Query with Lucene, SPL or LogQL. Aggregations are drawn as a bar chart.' },
        { title: 'Patterns', text: 'Similar messages are grouped into templates, so one noisy line does not hide the rest.' },
        { title: 'Alerts', text: 'Rules watch for a threshold, an anomaly or a new pattern, and can call a signed webhook.' },
        { title: 'Redaction', text: 'Sensitive text is masked before it is cached, indexed or shown.' },
        { title: 'Audit log', text: 'Every change to a source or rule is recorded, and the record cannot be edited.' },
      ],
      samples: [
        { code: 'logicQuery', command: 'query', title: 'One question, three ways to ask.', label: 'Errors that mention a timeout' },
        { code: 'logicRun', command: 'run', title: 'Try it.', label: 'Docker', note: 'Logic then opens on localhost:8080.' },
      ],
      screenshots: [
        { image: 'logicDashboard', alt: 'The Logic dashboard with source activity and recent issues', caption: 'Dashboard' },
        { image: 'logicSources', alt: 'The Logic sources screen with four connected log sources', caption: 'Sources' },
      ],
    },
    devscribe: {
      desc: 'A lightweight, keyboard-friendly code editor written entirely in Rust.',
      lede: 'A lightweight, keyboard-friendly code editor written entirely in Rust. Small and fast, and still enough for daily work.',
      hero: { image: 'devscribeEditor', alt: 'The DevScribe editor with a Rust file open and a file explorer beside it' },
      story: [
        { title: 'The problem', text: 'Code editors have grown heavy. I wanted one that stays small and still covers daily work.' },
        { title: 'My part', text: 'The whole product: the interface, the text engine, code intelligence, git and the AI assistant.' },
        { title: 'The result', text: 'A released editor for Linux, packaged for the major distributions, with a separate notes app.' },
      ],
      overview: [
        ['Type', 'Native desktop editor, plus a separate Markdown notes app'],
        ['Written in', 'Rust'],
        ['Interface', 'iced, with the text area drawn on a canvas'],
        ['Code intelligence', 'tree-sitter and language servers over LSP'],
        ['Platform', 'Linux, x86_64 and ARM64'],
        ['License', 'MIT'],
      ],
      features: [
        { title: 'Editing', text: 'Tabs, split panes, a code outline, and find and replace.' },
        { title: 'Language support', text: 'Diagnostics, completion, go to definition and rename. Language servers install themselves.' },
        { title: 'Git and search', text: 'Diffs, commits, file history and merge conflicts, with search across the whole project.' },
        { title: 'AI assist', text: 'Chat with Claude or GitHub Copilot, and review each proposed change before it lands.' },
        { title: 'Safe by default', text: 'Unsaved work survives a crash, and closing asks before discarding it.' },
        { title: 'DevScribe Notes', text: 'A quiet Markdown app with live preview, wikilinks and a notes folder.' },
      ],
      samples: [
        { code: 'devscribeRun', command: 'run', title: 'Build it from source.', label: 'Needs Rust 1.96 or newer' },
      ],
      screenshots: [
        { image: 'devscribeAi', alt: 'The DevScribe AI assist panel asking permission to edit a file', caption: 'AI assist' },
        { image: 'devscribeNotes', alt: 'DevScribe Notes with Markdown source beside its preview', caption: 'DevScribe Notes, split view' },
      ],
    },
  },

  experience: {
    command: 'cat experience',
    title: 'My company experience.',
    text: 'Almost five years at Geomant, building software for the teams that talk to customers: on the phone, in chat and in the CRM.',
    areas: {
      command: 'ls areas',
      title: 'What I worked on.',
      items: [
        { title: 'Telephony', text: 'Phone systems connected to the tools a team already works in.', tech: 'Avaya · Cisco' },
        { title: 'CRM', text: 'Customer records and support tickets kept in step with every call.', tech: 'Salesforce · ServiceNow' },
        { title: 'Chat applications', text: 'Live customer chat, so people can reach support without a phone call.', tech: 'Websockets · React · Java' },
        { title: 'Call center solutions', text: 'Software that call center teams rely on through the working day.', tech: 'Microservices · PostgreSQL · MSSQL' },
      ],
    },
    architecture: { command: 'cat architecture', title: 'How it fits together.' },
    overview: {
      command: 'cat overview',
      title: 'At a glance.',
      rows: [
        ['Company', 'Geomant'],
        ['Role', 'Full stack developer'],
        ['Period', 'Sep 2021 to Jun 2026'],
        ['Telephony', 'Avaya · Cisco'],
        ['CRM', 'Salesforce · ServiceNow'],
        ['Built with', 'Java · React · PostgreSQL · MSSQL'],
        ['Delivery', 'CI/CD pipelines in Azure'],
        ['Scale', 'Platforms with thousands of active users'],
      ],
    },
    earlier: { command: 'cat earlier', title: 'Before that.' },
    jobs: [
      {
        period: 'Sep 2021 to Jun 2026',
        title: 'Full stack developer, Geomant',
        text: 'Designed and deployed microservices that connect CRM and telephony systems, including Avaya, Salesforce and ServiceNow, on platforms with thousands of active users. Built features with Java, React, PostgreSQL and MSSQL, and maintained CI/CD pipelines in Azure.',
      },
      {
        period: 'May to Sep 2021',
        title: 'Web application project',
        text: 'Built a full-stack web application with Java, JavaScript and MSSQL.',
      },
    ],
  },
  diagram: {
    label: 'How the systems connect: customer records, phone calls and chat meet in one service',
    records: 'Customer records',
    tickets: 'Support tickets',
    calls: 'Phone calls',
    chat: 'Customer chat',
    messages: 'Messages',
    center: 'The services I built',
    centerNote: 'Keep both sides in step',
  },

  about: {
    command: 'whoami',
    title: 'I am Mark.',
    text: 'A full stack developer with 5+ years of experience designing, developing and deploying software. I like to build software that helps people in their daily life, and I keep shipping small tools I use myself.',
    experience: { command: 'cat experience', title: 'Experience.' },
    experienceLink: 'See what I built at Geomant',
    skills: {
      command: 'tree skills',
      title: 'What I work with.',
      rows: [
        ['languages/', 'Java · TypeScript · JavaScript · Rust · Shell Script'],
        ['frameworks/', 'Spring Boot · JavaFX · React'],
        ['systems/', 'Microservices · Websockets · APIs · Kafka'],
        ['data/', 'PostgreSQL · MSSQL'],
        ['delivery/', 'Linux · Docker · DevOps · CI/CD · AI tools'],
      ],
    },
    education: {
      command: 'cat education',
      title: 'Education and languages.',
      rows: [
        ['Since 2018', 'BSc in Computer Science, expected 2027'],
        ['Languages', ['Hungarian, native', 'English, B2']],
      ],
    },
  },

  contact: {
    command: 'mail mark',
    title: 'Tell me about your project.',
    text: 'A few sentences are enough. I read every message myself.',
    hiring: 'Hiring for a team?',
    hiringLink: 'See my experience and CV',
    links: { command: 'ls links', title: 'Elsewhere.' },
  },
  form: {
    name: 'Your name',
    email: 'Your email',
    project: 'What do you need?',
    placeholder: 'The problem, who it is for, and when you need it',
    send: 'Send',
    sending: 'Sending',
    note: 'Your message is delivered to my inbox by Web3Forms.',
    sent: 'Thank you. Your message was sent.',
    failed: (email) => `Your message was not sent. Please write to ${email}.`,
    subject: (name) => `New project from ${name}`,
  },
};
