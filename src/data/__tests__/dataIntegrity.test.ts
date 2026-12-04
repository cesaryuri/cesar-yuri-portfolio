import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  MODULES_META,
  PROJECTS,
  SECRET_MARIO_PROJECT,
  SECRET_SHELL_PROJECT,
  SECRET_SYNTH_PROJECT,
  UI_COPY,
} from '../portfolio';
import { getCartridgePresentation } from '../cartridgePresentation';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

describe('Portfolio data integrity', () => {
  it('has unique IDs and codes across all regular and secret cartridges', () => {
    const all = [
      ...PROJECTS,
      SECRET_SHELL_PROJECT,
      SECRET_MARIO_PROJECT,
      SECRET_SYNTH_PROJECT,
    ];
    const ids = new Set(all.map((p) => p.id));
    const codes = new Set(all.map((p) => p.code));

    expect(ids.size).toBe(all.length);
    expect(codes.size).toBe(all.length);
  });

  it('orders regular cartridges consecutively from CY-01 to CY-NN with valid modules', () => {
    PROJECTS.forEach((proj, idx) => {
      const expectedCode = `CY-${String(idx + 1).padStart(2, '0')}`;
      expect(proj.code).toBe(expectedCode);
      expect(MODULES_META[proj.module]).toBeDefined();
    });
  });

  it('maintains PT/EN parity for every project and UI_COPY section', () => {
    for (const proj of PROJECTS) {
      expect(proj.title.pt.trim().length).toBeGreaterThan(0);
      expect(proj.title.en.trim().length).toBeGreaterThan(0);
      expect(proj.shortDesc.pt.trim().length).toBeGreaterThan(0);
      expect(proj.shortDesc.en.trim().length).toBeGreaterThan(0);
      expect(proj.diagram.pt.branches.length).toBe(proj.diagram.en.branches.length);

      if (proj.architectureNotes) {
        expect(proj.architectureNotes.pt.length).toBe(proj.architectureNotes.en.length);
      }
      if (proj.engineeringHighlights) {
        expect(proj.engineeringHighlights.pt.length).toBe(
          proj.engineeringHighlights.en.length
        );
      }
      if (proj.resultEvidences) {
        expect(proj.resultEvidences.pt.length).toBe(proj.resultEvidences.en.length);
      }
      if (proj.learnings) {
        expect(proj.learnings.pt.length).toBe(proj.learnings.en.length);
      }
    }

    expect(UI_COPY.pt.quests.length).toBe(UI_COPY.en.quests.length);
    expect(UI_COPY.pt.labs.length).toBe(UI_COPY.en.labs.length);
    expect(UI_COPY.pt.principles.length).toBe(UI_COPY.en.principles.length);
    expect(UI_COPY.pt.offDutyBadges.length).toBe(UI_COPY.en.offDutyBadges.length);
  });

  it('verifies every referenced local media asset and CV PDF exists in public/', () => {
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'cv/cv-cesar-yuri-geral.pdf'))).toBe(true);

    for (const proj of PROJECTS) {
      if (proj.media?.src.startsWith('/')) {
        expect(fs.existsSync(path.join(PUBLIC_DIR, proj.media.src.slice(1)))).toBe(true);
      }
      for (const item of proj.gallery ?? []) {
        if (item.src.startsWith('/')) {
          expect(fs.existsSync(path.join(PUBLIC_DIR, item.src.slice(1)))).toBe(true);
        }
      }
    }
  });

  it('has no malformed ?lang query params in credential URLs', () => {
    for (const lang of ['pt', 'en'] as const) {
      for (const group of UI_COPY[lang].quests) {
        for (const item of group.entries) {
          if (item.credentialUrl) {
            expect(item.credentialUrl.endsWith('?lang')).toBe(false);
          }
        }
      }
    }
  });

  it('resolves distinct cartridge presentation metadata for regular and secret cartridges', () => {
    expect(getCartridgePresentation(PROJECTS[0]).ovalText).toBe('CY-16 PAK');
    expect(getCartridgePresentation(SECRET_SHELL_PROJECT).shortCode).toBe('SYS');
    expect(getCartridgePresentation(SECRET_MARIO_PROJECT).shortCode).toBe('1-UP');
    expect(getCartridgePresentation(SECRET_SYNTH_PROJECT).shortCode).toBe('♪ 8B');
  });
});
