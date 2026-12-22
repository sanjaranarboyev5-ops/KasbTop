import { describe, expect, it } from 'vitest';
import { CATEGORY_THEMES } from '../constants/categories';
import {
  calculateTopCategories,
  CATEGORY_MINI_QUIZZES,
  INTEREST_QUESTIONS,
} from '../data/quizzes';
import { buildGroundedAdvisorReply } from './aiAdvisorService';

describe('Quizzes & AI Advisor', () => {
  it('has 15 interest questions and 5 mini-quiz questions per category', () => {
    expect(INTEREST_QUESTIONS).toHaveLength(15);
    CATEGORY_THEMES.forEach((cat) => {
      expect(CATEGORY_MINI_QUIZZES[cat.slug]).toHaveLength(5);
    });
  });

  it('calculates top 3 categories accurately', () => {
    const top = calculateTopCategories({
      q1: ['it'],
      q2: ['it', 'biznes'],
      q3: ['ijod'],
      q4: ['ijod'],
      q5: ['tibbiyot'],
    });
    expect(top).toHaveLength(3);
    expect(top[0].categorySlug).toBe('it');
  });

  it('handles dentist prompt with subjects, 5 years, challenges, and simulation link', () => {
    const res = buildGroundedAdvisorReply("Tish doktori bo'lmoqchiman", 'Aziz');
    expect(res.suggestedProfessionSlug).toBe('stomatolog');
    expect(res.reply).toContain('Biologiya');
    expect(res.reply).toContain('Kimyo');
    expect(res.reply).toContain('5 yil');
    expect(res.reply).toContain('rasmiy');
  });

  it('refuses medical diagnosis and never invents exam scores or salaries', () => {
    const medical = buildGroundedAdvisorReply("Boshim og'riyapti, qanday dori ichay?");
    expect(medical.reply).toContain("tashxis qo'ya olmayman");

    const scores = buildGroundedAdvisorReply('Kirish balli va oylik maoshi qancha?');
    expect(scores.reply).toContain("o'ylab topmayman");
    expect(scores.reply).toContain('rasmiy');
  });
});
