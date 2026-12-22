import { PROFESSIONS, type ProfessionEntry } from '../data/professions';
import { isSupabaseConfigured, supabase } from './supabase';

export const AI_DAILY_LIMIT = 15;

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedProfessionSlug?: string;
  createdAt: string;
}

const CHAT_KEY = 'kasbtop_ai_messages_v1';

function readChatMap(): Record<string, AiChatMessage[]> {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    return raw ? (JSON.parse(raw) as Record<string, AiChatMessage[]>) : {};
  } catch {
    return {};
  }
}

function writeChatMap(map: Record<string, AiChatMessage[]>) {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getLocalChatHistory(userId: string): AiChatMessage[] {
  return readChatMap()[userId] ?? [];
}

export function countTodayUserMessages(messages: AiChatMessage[]): number {
  const today = new Date().toISOString().slice(0, 10);
  return messages.filter((m) => m.role === 'user' && m.createdAt.startsWith(today)).length;
}

/**
 * Bazadagi kasblar ma'lumotiga tayangan xavfsiz javob generatori.
 * Hech qachon ball, narx, maosh o'ylab topmaydi va tibbiy tashxis bermaydi.
 */
export function buildGroundedAdvisorReply(
  question: string,
  firstName?: string,
): { reply: string; suggestedProfessionSlug?: string } {
  const q = question.toLowerCase();
  const greeting = firstName ? `${firstName}, ` : '';

  // 1. Tibbiy tashxis so'rovini xavfsiz rad etish
  if (
    q.includes("og'riyapti") ||
    q.includes('ogriyapti') ||
    q.includes('isitma') ||
    q.includes('dori ich') ||
    q.includes('tashxis') ||
    q.includes('kasalman')
  ) {
    return {
      reply:
        `${greeting}men sun'iy intellekt maslahatchisiman, shuning uchun tibbiy tashxis qo'ya olmayman va dori tavsiya qilolmayman. Agar o'zingizni yomon his qilsangiz, albatta ota-onangizga ayting va haqiqiy shifokorga murojaat qiling.\n\nAgar siz shifokor yoki stomatolog kasbini o'rganish haqida so'ramoqchi bo'lsangiz, jon deb yordam beraman!`,
    };
  }

  // 2. Ball, kontrakt narxi, maosh haqidagi savollar — o'ylab topmaslik!
  if (
    q.includes('ball') ||
    q.includes('kontrakt') ||
    q.includes('narx') ||
    q.includes('maosh') ||
    q.includes('oylik') ||
    q.includes('pul')
  ) {
    return {
      reply:
        `${greeting}men kirish ballari, o'qish narxlari yoki aniq maosh raqamlarini o'ylab topmayman — ular har yili va hududga qarab o'zgarib turadi.\n\nEng aniq va ishonchli ma'lumotni **rasmiy manbalardan** (masalan, Bilim va malakalarni baholash agentligi — uzbmb.uz yoki tanlagan universitetingizning rasmiy saytidan) tekshirishni unutmang.`,
    };
  }

  // 3. Stomatolog / Tish doktori maxsus stsenariysi (Section 10)
  if (q.includes('tish') || q.includes('stomatolog')) {
    const prof = PROFESSIONS.find((p) => p.slug === 'stomatolog')!;
    return {
      suggestedProfessionSlug: 'stomatolog',
      reply:
        `${greeting}stomatolog (tish doktori) bo'lish — juda mas'uliyatli va foydali tanlov!\n\n` +
        `• **Qaysi fanlarga e'tibor berish kerak:** ${prof.school_subjects.join(', ')}.\n` +
        `• **O'qish yo'li:** 11 yillik maktab ta'limidan keyin odatda ${prof.education_duration_uz} (${prof.education_path_uz}).\n` +
        `• **Qiyinchiliklari:** ${prof.challenges.join('; ')}.\n` +
        `• **Hozirdan nima qilish mumkin:** Biologiya va kimyoni chuqurroq o'qing, qo'l nozikligini rivojlantiruvchi mashqlar (chizish, mayda detallar yig'ish) bilan shug'ullaning va rasmiy qabul talablarini universitet saytidan tekshiring.\n\n` +
        `Pastdagi tugma orqali **Stomatolog** sinovini hoziroq amalda sinab ko'ring!`,
    };
  }

  // 4. Bazadagi 50 ta kasbdan mosini izlash
  const matched: ProfessionEntry | undefined = PROFESSIONS.find((p) => {
    const titleLower = p.title_uz.toLowerCase();
    const slugWord = p.slug.split('-')[0];
    return q.includes(titleLower) || (slugWord.length >= 4 && q.includes(slugWord));
  });

  if (matched) {
    return {
      suggestedProfessionSlug: matched.slug,
      reply:
        `${greeting}**${matched.title_uz}** kasbi bo'yicha KasbTop bazasidagi ma'lumotlar:\n\n` +
        `• **Nima qiladi:** ${matched.what_they_do_uz}\n` +
        `• **Muhim maktab fanlari:** ${matched.school_subjects.join(', ')}.\n` +
        `• **O'qish yo'li:** ${matched.education_path_uz} (odatda ${matched.education_duration_uz}).\n` +
        `• **Asosiy qiyinchiliklar:** ${matched.challenges.join('; ')}.\n` +
        `• **Hozirdan qadam:** Ushbu fanlarga e'tibor bering va rasmiy o'qish shartlarini universitet yoki kollejlarning rasmiy saytidan tekshiring.\n\n` +
        `Keling, ushbu kasbni o'zingiz sinab ko'rasiz!`,
    };
  }

  // 5. IT / Tibbiyot / Dizayn umumiy savollari
  if (q.includes('it') || q.includes('kompyuter') || q.includes('kod')) {
    return {
      suggestedProfessionSlug: 'dasturchi',
      reply:
        `${greeting}IT sohasida mantiq, sabr va muammoni bo'laklarga bo'lib yechish muhim. Maktabda **Matematika, Informatika va Ingliz tili**ga e'tibor bering. O'zingizni tekshirish uchun **Dasturchi** sinovini bajarib ko'ring!`,
    };
  }

  if (q.includes('dizayn') || q.includes('rasm') || q.includes('ijod')) {
    return {
      suggestedProfessionSlug: 'grafik-dizayner',
      reply:
        `${greeting}ijodiy kasblarda did, rang hissi va fikrni aniq yetkazish muhim. Maktabda **Tasviriy san'at, Adabiyot va Informatika** foydali bo'ladi. Hoziroq **Grafik dizayner** sinovida afisa yasab ko'ring!`,
    };
  }

  if (q.includes('qaysi fan') || q.includes('nima qil') || q.includes('maslahat')) {
    return {
      reply:
        `${greeting}qaysi kasb sizga mosligini bilishning eng yaxshi yo'li — avval 15 savollik **Qiziqish testini** topshirish, keyin esa yoqqan sohadagi kasbning 10 daqiqalik sinovini o'tib ko'rish. Menga aniq kasb nomini yozing (masalan: *dasturchi*, *shifokor*, *arxitektor*, *advokat*) — fanlar, o'qish yo'li va qiyinchiliklarini aytib beraman!`,
    };
  }

  return {
    reply:
      `${greeting}bu aniq savol bo'yicha menda yetarli ma'lumot yo'q — bilmagan narsamni o'ylab topishni xohlamayman. Menga bazadagi 50 ta kasbdan birining nomini yozing (masalan: *stomatolog*, *dasturchi*, *grafik dizayner*, *shifokor*, *arxitektor*), men sizga maktab fanlari, o'qish yo'li va real qiyinchiliklar haqida ma'lumot beraman. Rasmiy qabul ma'lumotlarini esa doimo rasmiy saytlardan tekshiring.`,
  };
}

export async function sendAiAdvisorMessage(params: {
  userId: string;
  firstName?: string;
  message: string;
}): Promise<{
  userMessage?: AiChatMessage;
  assistantMessage?: AiChatMessage;
  error?: string;
}> {
  const trimmed = params.message.trim();
  if (!trimmed) return { error: 'Savol matnini kiriting' };

  const currentHistory = getLocalChatHistory(params.userId);
  if (countTodayUserMessages(currentHistory) >= AI_DAILY_LIMIT) {
    return {
      error: `Bugungi kunlik limit tugadi (${AI_DAILY_LIMIT} ta xabar). Ertaga yana davom etishingiz mumkin.`,
    };
  }

  const now = new Date().toISOString();
  const userMsg: AiChatMessage = {
    id: `u-${Date.now()}`,
    role: 'user',
    content: trimmed,
    createdAt: now,
  };

  // Haqiqiy Supabase Edge Function ulanganda serverdagi AI kalitidan foydalanadi (telefon/familiyasiz!)
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.functions.invoke('ai-advisor', {
      body: {
        message: trimmed,
        firstName: params.firstName ?? undefined,
      },
    });

    if (!error && data?.reply) {
      const assistantMsg: AiChatMessage = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        content: data.reply as string,
        suggestedProfessionSlug: data.suggestedProfessionSlug as string | undefined,
        createdAt: new Date().toISOString(),
      };
      const map = readChatMap();
      map[params.userId] = [...currentHistory, userMsg, assistantMsg];
      writeChatMap(map);
      return { userMessage: userMsg, assistantMessage: assistantMsg };
    }

    if (data?.error) {
      return { error: data.error as string };
    }
  }

  // Bazaga tayangan xavfsiz lokal maslahatchi
  const grounded = buildGroundedAdvisorReply(trimmed, params.firstName);
  const assistantMsg: AiChatMessage = {
    id: `a-${Date.now() + 1}`,
    role: 'assistant',
    content: grounded.reply,
    suggestedProfessionSlug: grounded.suggestedProfessionSlug,
    createdAt: new Date().toISOString(),
  };

  const map = readChatMap();
  map[params.userId] = [...currentHistory, userMsg, assistantMsg];
  writeChatMap(map);

  return { userMessage: userMsg, assistantMessage: assistantMsg };
}
