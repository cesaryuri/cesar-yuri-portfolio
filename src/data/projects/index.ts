import { ProjectCartridge } from '../../types/portfolio';
import { AI_PROJECTS } from './ai';
import { BACKEND_PROJECTS } from './backend';
import { EMBEDDED_PROJECTS } from './embedded';

// Ordered by cartridge code (CY-01 .. CY-09) for balanced multi-module showcase
export const PROJECTS: ProjectCartridge[] = [
  ...AI_PROJECTS,
  ...BACKEND_PROJECTS,
  ...EMBEDDED_PROJECTS,
].sort((a, b) => a.code.localeCompare(b.code));
