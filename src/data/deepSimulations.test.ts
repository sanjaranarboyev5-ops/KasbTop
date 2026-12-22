import { describe, expect, it } from 'vitest';
import {
  DEVELOPER_CORRECT_ORDER,
  evaluateDesignerPoster,
  evaluateDeveloperSolution,
  SHIFOKOR_SCENARIO,
  STOMATOLOG_SCENARIO,
} from './deepSimulations';
import { PROFESSIONS } from './professions';

describe('Professions & Deep Simulations', () => {
  it('contains all 50 professions across 8 categories with unique slugs', () => {
    expect(PROFESSIONS).toHaveLength(50);
    const uniqueSlugs = new Set(PROFESSIONS.map((p) => p.slug));
    expect(uniqueSlugs.size).toBe(50);
    expect(PROFESSIONS.filter((p) => p.is_deep_simulation)).toHaveLength(4);
  });

  it('evaluates Designer poster on 4 criteria accurately', () => {
    const good = evaluateDesignerPoster({
      title: 'Kitob yarmarkasi',
      subtitle: 'Katta kitob bayrami',
      bgHex: '#FAF8F5',
      textHex: '#1C1B29',
      accentHex: '#6C4CF1',
      headingFont: 'unbounded',
      bodyFont: 'manrope',
      layout: 'center',
      date: '15-may',
      time: '10:00',
      location: 'Yoshlar bogi',
    });
    expect(good.score).toBe(100);
    expect(good.readabilityOk).toBe(true);
    expect(good.infoCompleteOk).toBe(true);

    const lowContrast = evaluateDesignerPoster({
      title: 'Kitob yarmarkasi',
      subtitle: '...',
      bgHex: '#E5E7EB',
      textHex: '#CBD5E1',
      accentHex: '#94A3B8',
      headingFont: 'unbounded',
      bodyFont: 'mono',
      layout: 'center',
      date: '',
      time: '10:00',
      location: 'Toshkent',
    });
    expect(lowContrast.readabilityOk).toBe(false);
    expect(lowContrast.infoCompleteOk).toBe(false);
    expect(lowContrast.fontCountOk).toBe(false);
    expect(lowContrast.score).toBeLessThan(50);
  });

  it('evaluates Developer block order and detects buggy blocks', () => {
    const pass = evaluateDeveloperSolution(DEVELOPER_CORRECT_ORDER);
    expect(pass.isWorking).toBe(true);
    expect(pass.score).toBe(100);

    const buggy = evaluateDeveloperSolution([
      'init-count',
      'on-click',
      'inc-count',
      'bug-bye',
      'close-click',
    ]);
    expect(buggy.isWorking).toBe(false);
  });

  it('gives Shifokor and Stomatolog 10 questions with exactly 5 essential ones', () => {
    expect(SHIFOKOR_SCENARIO.questions).toHaveLength(10);
    expect(SHIFOKOR_SCENARIO.questions.filter((q) => q.isEssential)).toHaveLength(5);

    expect(STOMATOLOG_SCENARIO.questions).toHaveLength(10);
    expect(STOMATOLOG_SCENARIO.questions.filter((q) => q.isEssential)).toHaveLength(5);
  });
});
