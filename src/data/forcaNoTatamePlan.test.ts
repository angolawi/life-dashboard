import { describe, it, expect } from 'vitest';
import { FORCA_NO_TATAME_PROGRAMS, RPE_SCALE, PROGRESSION_RULES, KEY_MOVEMENTS_GUIDE } from './forcaNoTatamePlan';

describe('forcaNoTatamePlan', () => {
  it('contains all 6 programs from 002.pdf with unique IDs', () => {
    expect(FORCA_NO_TATAME_PROGRAMS).toHaveLength(6);
    const ids = new Set(FORCA_NO_TATAME_PROGRAMS.map((p) => p.id));
    expect(ids.size).toBe(FORCA_NO_TATAME_PROGRAMS.length);
  });

  it('has non-empty sessions and valid exercises with unique IDs inside each program', () => {
    for (const program of FORCA_NO_TATAME_PROGRAMS) {
      expect(program.sessions.length).toBeGreaterThan(0);
      const exerciseIds = new Set<string>();
      for (const session of program.sessions) {
        expect(session.exercises.length).toBeGreaterThan(0);
        for (const ex of session.exercises) {
          expect(ex.id.trim().length).toBeGreaterThan(0);
          expect(ex.name.trim().length).toBeGreaterThan(0);
          expect(ex.sets.trim().length).toBeGreaterThan(0);
          expect(ex.repsOrDuration.trim().length).toBeGreaterThan(0);
          expect(ex.rest.trim().length).toBeGreaterThan(0);
          expect(exerciseIds.has(ex.id)).toBe(false);
          exerciseIds.add(ex.id);
        }
      }
    }
  });

  it('includes reference metadata for RPE, progression and key movements', () => {
    expect(RPE_SCALE).toHaveLength(5);
    expect(PROGRESSION_RULES).toHaveLength(3);
    expect(KEY_MOVEMENTS_GUIDE).toHaveLength(4);
  });
});
