import { MODULES_META } from './modules';
import {
  SECRET_MARIO_ID,
  SECRET_SYNTH_ID,
} from './projects/secret';
import { ProjectCartridge } from '../types/portfolio';

export interface CartridgePresentation {
  borderColor: string;
  pillStyle: { background: string; color?: string };
  shortCode: string;
  ovalText: string;
  screenActionCode: string;
}

export function getCartridgePresentation(
  project: ProjectCartridge
): CartridgePresentation {
  if (project.id === SECRET_MARIO_ID) {
    return {
      borderColor: '#dc4c4c',
      pillStyle: { background: '#b82c2c', color: '#ffffff' },
      shortCode: '1-UP',
      ovalText: '1-UP PAK',
      screenActionCode: 'RUN',
    };
  }

  if (project.id === SECRET_SYNTH_ID) {
    return {
      borderColor: '#6e7c92',
      pillStyle: { background: '#4b5a73', color: '#ffffff' },
      shortCode: '♪ 8B',
      ovalText: 'SYNTH PAK',
      screenActionCode: 'SYNTH',
    };
  }

  if (project.isSecret) {
    return {
      borderColor: 'var(--mod-lab)',
      pillStyle: { background: 'var(--mod-lab)', color: '#181816' },
      shortCode: 'SYS',
      ovalText: 'GOLD PAK',
      screenActionCode: 'SYS',
    };
  }

  const meta = MODULES_META[project.module];
  return {
    borderColor: meta.colorVar,
    pillStyle: { background: meta.colorVar },
    shortCode: meta.code,
    ovalText: 'CY-16 PAK',
    screenActionCode: meta.code,
  };
}
