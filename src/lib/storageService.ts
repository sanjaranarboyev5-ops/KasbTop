import { isSupabaseConfigured, supabase } from './supabase';

export interface LocalSimulationAttempt {
  id: string;
  userId: string;
  professionSlug: string;
  status: 'in_progress' | 'completed';
  currentStep: number;
  timeRemainingSeconds: number;
  draftState: Record<string, unknown>;
  score: number | null;
  wentWell: string[];
  wasHard: string[];
  enjoyment: 'juda_yoqdi' | 'ortacha' | 'yoqmadi' | null;
  likedAspects: string[];
  startedAt: string;
  completedAt: string | null;
  updatedAt: string;
}

const ATTEMPTS_KEY = 'kasbtop_attempts_v1';
const SAVED_KEY = 'kasbtop_saved_professions_v1';

function readAttempts(): LocalSimulationAttempt[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    return raw ? (JSON.parse(raw) as LocalSimulationAttempt[]) : [];
  } catch {
    return [];
  }
}

function writeAttempts(items: LocalSimulationAttempt[]) {
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

function readSavedMap(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

function writeSavedMap(map: Record<string, string[]>) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export async function getUserAttempts(userId: string): Promise<LocalSimulationAttempt[]> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('simulation_attempts')
      .select('*, professions(slug)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (!error && data) {
      return data.map((row) => ({
        id: row.id as string,
        userId: row.user_id as string,
        professionSlug:
          ((row.professions as { slug?: string } | null)?.slug ??
            (row.draft_state as { professionSlug?: string } | null)?.professionSlug ??
            ''),
        status: row.status as 'in_progress' | 'completed',
        currentStep: (row.current_step as number) ?? 0,
        timeRemainingSeconds: (row.time_remaining_seconds as number) ?? 600,
        draftState: (row.draft_state as Record<string, unknown>) ?? {},
        score: (row.score as number | null) ?? null,
        wentWell: (row.went_well as string[]) ?? [],
        wasHard: (row.was_hard as string[]) ?? [],
        enjoyment: (row.enjoyment as LocalSimulationAttempt['enjoyment']) ?? null,
        likedAspects: (row.liked_aspects as string[]) ?? [],
        startedAt: row.started_at as string,
        completedAt: (row.completed_at as string | null) ?? null,
        updatedAt: row.updated_at as string,
      }));
    }
  }

  return readAttempts()
    .filter((a) => a.userId === userId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getAttemptById(
  userId: string,
  attemptId: string,
): Promise<LocalSimulationAttempt | null> {
  const all = await getUserAttempts(userId);
  return all.find((a) => a.id === attemptId) ?? null;
}

export async function saveAttempt(attempt: LocalSimulationAttempt): Promise<LocalSimulationAttempt> {
  const all = readAttempts();
  const idx = all.findIndex((a) => a.id === attempt.id);
  const updated: LocalSimulationAttempt = {
    ...attempt,
    updatedAt: new Date().toISOString(),
  };

  if (idx >= 0) {
    all[idx] = updated;
  } else {
    all.unshift(updated);
  }
  writeAttempts(all);

  if (isSupabaseConfigured) {
    const { data: prof } = await supabase
      .from('professions')
      .select('id')
      .eq('slug', attempt.professionSlug)
      .maybeSingle();

    if (prof?.id) {
      await supabase.from('simulation_attempts').upsert({
        id: attempt.id,
        user_id: attempt.userId,
        profession_id: prof.id,
        status: updated.status,
        current_step: updated.currentStep,
        time_remaining_seconds: updated.timeRemainingSeconds,
        draft_state: { ...updated.draftState, professionSlug: attempt.professionSlug },
        score: updated.score,
        went_well: updated.wentWell,
        was_hard: updated.wasHard,
        enjoyment: updated.enjoyment,
        liked_aspects: updated.likedAspects,
        started_at: updated.startedAt,
        completed_at: updated.completedAt,
      });
    }
  }

  return updated;
}

export async function getSavedProfessionSlugs(userId: string): Promise<string[]> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('saved_professions')
      .select('professions(slug)')
      .eq('user_id', userId);
    if (!error && data) {
      return data
        .map((r) => (r.professions as { slug?: string } | null)?.slug)
        .filter((s): s is string => Boolean(s));
    }
  }

  const map = readSavedMap();
  return map[userId] ?? [];
}

export async function toggleSavedProfession(
  userId: string,
  professionSlug: string,
): Promise<string[]> {
  const map = readSavedMap();
  const current = map[userId] ?? [];
  const exists = current.includes(professionSlug);
  const next = exists ? current.filter((s) => s !== professionSlug) : [...current, professionSlug];
  map[userId] = next;
  writeSavedMap(map);

  if (isSupabaseConfigured) {
    const { data: prof } = await supabase
      .from('professions')
      .select('id')
      .eq('slug', professionSlug)
      .maybeSingle();

    if (prof?.id) {
      if (exists) {
        await supabase
          .from('saved_professions')
          .delete()
          .eq('user_id', userId)
          .eq('profession_id', prof.id);
      } else {
        await supabase.from('saved_professions').upsert({
          user_id: userId,
          profession_id: prof.id,
        });
      }
    }
  }

  return next;
}

export interface LocalQuizAttempt {
  id: string;
  userId: string;
  quizType: 'interest' | 'category_mini';
  categorySlug?: string;
  topCategorySlugs: string[];
  scorePercent?: number;
  createdAt: string;
}

export interface LocalBadge {
  code: string;
  title_uz: string;
  description_uz: string;
  earnedAt: string;
}

const QUIZ_KEY = 'kasbtop_quiz_attempts_v1';
const BADGE_KEY = 'kasbtop_badges_v1';

function readQuizAttempts(): LocalQuizAttempt[] {
  try {
    const raw = localStorage.getItem(QUIZ_KEY);
    return raw ? (JSON.parse(raw) as LocalQuizAttempt[]) : [];
  } catch {
    return [];
  }
}

export function getUserQuizAttempts(userId: string): LocalQuizAttempt[] {
  return readQuizAttempts()
    .filter((q) => q.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveQuizAttempt(
  attempt: Omit<LocalQuizAttempt, 'id' | 'createdAt'>,
): Promise<LocalQuizAttempt> {
  const all = readQuizAttempts();
  const entry: LocalQuizAttempt = {
    ...attempt,
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `quiz-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  all.unshift(entry);
  try {
    localStorage.setItem(QUIZ_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }

  if (isSupabaseConfigured) {
    await supabase.from('quiz_attempts').insert({
      id: entry.id,
      user_id: entry.userId,
      quiz_type: entry.quizType,
      score: entry.scorePercent ?? null,
    });
  }

  return entry;
}

export function getUserBadges(userId: string): LocalBadge[] {
  try {
    const raw = localStorage.getItem(BADGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, LocalBadge[]>) : {};
    return map[userId] ?? [];
  } catch {
    return [];
  }
}

export async function awardBadge(
  userId: string,
  badge: Omit<LocalBadge, 'earnedAt'>,
): Promise<LocalBadge[]> {
  try {
    const raw = localStorage.getItem(BADGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, LocalBadge[]>) : {};
    const list = map[userId] ?? [];
    if (list.some((b) => b.code === badge.code)) return list;

    const next = [...list, { ...badge, earnedAt: new Date().toISOString() }];
    map[userId] = next;
    localStorage.setItem(BADGE_KEY, JSON.stringify(map));

    if (isSupabaseConfigured) {
      await supabase.from('user_badges').upsert(
        {
          user_id: userId,
          badge_code: badge.code,
          title_uz: badge.title_uz,
        },
        { onConflict: 'user_id,badge_code' },
      );
    }

    return next;
  } catch {
    return [];
  }
}
