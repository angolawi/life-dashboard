import { describe, it, expect } from 'vitest';
import { FORCA_NO_TATAME_PROGRAMS, KEY_MOVEMENTS_GUIDE } from './forcaNoTatamePlan';
import { resolveExerciseMedia } from './exerciseMedia';

describe('exerciseMedia', () => {
  it('resolves every exercise in FORCA_NO_TATAME_PROGRAMS without falling back to generic placeholder', () => {
    for (const program of FORCA_NO_TATAME_PROGRAMS) {
      for (const session of program.sessions) {
        for (const ex of session.exercises) {
          const media = resolveExerciseMedia(ex.name);
          expect(media.canonicalId, `Missing mapping for: ${ex.name}`).not.toBe('fallback');
          expect(media.primaryMuscles.length).toBeGreaterThan(0);
          expect(media.steps.length).toBeGreaterThan(0);
          if (media.kind === 'frames') {
            expect(media.frameUrls).toHaveLength(2);
            expect(media.frameUrls?.[0]).toMatch(/^https:\/\//);
            expect(media.frameUrls?.[1]).toMatch(/^https:\/\//);
          }
          if (media.kind === 'gif') {
            expect(media.gifUrl).toBeTruthy();
          }
        }
      }
    }
  });

  it('resolves all 4 key movements guide entries', () => {
    for (const mv of KEY_MOVEMENTS_GUIDE) {
      const media = resolveExerciseMedia(mv.name);
      expect(media.canonicalId).not.toBe('fallback');
    }
  });
});
