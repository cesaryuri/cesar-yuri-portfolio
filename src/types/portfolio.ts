export type Lang = 'pt' | 'en';
export type Theme = 'light' | 'dark';
export type ModuleId = 'mod-01' | 'mod-02' | 'mod-03';
export type TrayFilter = 'all' | ModuleId | 'secret';
export type PageId = 'home' | 'engineering' | 'lab' | 'contact';
export type CartridgeShellColor =
  | 'default'
  | 'orange'
  | 'red'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'gold'
  | 'translucent';

export interface ArchNode {
  label: string;
  sub?: string;
  accent?: boolean;
}

export interface ArchDiagram {
  input: ArchNode;
  core: ArchNode;
  branches: ArchNode[];
  output: ArchNode;
}

export interface ModuleMetadata {
  code: string;
  buttonLetter: string;
  colorVar: string;
  softVar: string;
  name: Record<Lang, string>;
  shortName: Record<Lang, string>;
  tags: string;
  stack: string[];
}

export interface ProjectMedia {
  src: string;
  alt?: Record<Lang, string>;
  caption?: Record<Lang, string>;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
  title?: Record<Lang, string>;
  caption?: Record<Lang, string>;
  kind?: 'video' | 'embed';
}

export interface ProjectCartridge {
  id: string;
  code: string;
  module: ModuleId;
  featured?: boolean;
  wide?: boolean;
  shellColor?: CartridgeShellColor;
  isSecret?: boolean;
  title: Record<Lang, string>;
  badge: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  decisionTitle: Record<Lang, string>;
  decision: Record<Lang, string>;
  context: Record<Lang, string>;
  problem?: Record<Lang, string>;
  architectureNotes?: Record<Lang, string[]>;
  engineeringHighlights?: Record<Lang, string[]>;
  results: Record<Lang, string>;
  resultEvidences?: Record<Lang, string[]>;
  learnings?: Record<Lang, string[]>;
  stack: string[];
  githubUrl?: string;
  externalLinks?: { label: Record<Lang, string>; url: string }[];
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  video?: ProjectVideo;
  diagram: Record<Lang, ArchDiagram>;
}

export interface PrincipleItem {
  ch: string;
  title: string;
  desc: string;
}

export interface QuestItem {
  tag: string;
  title: string;
  desc: string;
  tags?: string[];
  credentialUrl?: string;
}

export interface QuestGroup {
  title: string;
  entries: QuestItem[];
  linkLabel?: string;
  linkUrl?: string;
}

export interface LabItem {
  code: string;
  status?: string;
  title: string;
  desc: string;
}

export interface UiCopy {
  status: string;
  nav: {
    home: string;
    engineering: string;
    lab: string;
    contact: string;
  };
  heroTag: string;
  heroTitle: string;
  heroSub: string;
  heroBio: string;
  ctaPrimary: string;
  ctaGithub: string;
  consoleHeader: string;
  consoleHint: string;
  consoleSpecs: { k: string; v: string }[];
  projectsKicker: string;
  projectsTitle: string;
  projectsSub: string;
  filterAll: string;
  activeSlotLabel: string;
  inspectCase: string;
  insertLabel: string;
  pluggedLabel: string;
  trayLabel: string;
  paginationPrev: string;
  paginationNext: string;
  paginationBank: string;
  patchbayKicker: string;
  patchbayTitle: string;
  viewModuleProjects: string;
  principles: PrincipleItem[];
  questKicker: string;
  questTitle: string;
  quests: QuestGroup[];
  credentialLinkLabel: string;
  labKicker: string;
  labTitle: string;
  labs: LabItem[];
  offDutyTitle: string;
  offDutyText: string;
  offDutyBadges: string[];
  contactKicker: string;
  contactTitle: string;
  contactSub: string;
  footerNote: string;
  modalContext: string;
  modalDecision: string;
  modalResults: string;
  modalArch: string;
  modalClose: string;
}
