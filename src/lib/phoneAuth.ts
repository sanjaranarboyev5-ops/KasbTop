/**
 * Telefon raqamini tozalaydi va +998XXXXXXXXX formatiga keltiradi.
 * Foydalanuvchi faqat 9 ta raqam (masalan, 90 123 45 67) yoki +998901234567 kiritishi mumkin.
 */
export function normalizeUzPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('998') && digits.length === 12) {
    return `+${digits}`;
  }
  if (digits.length === 9) {
    return `+998${digits}`;
  }
  return digits ? `+${digits}` : '';
}

/**
 * O'zbekiston telefon raqami to'liq +998 va 9 ta raqamdan iboratligini tekshiradi.
 */
export function isValidUzPhone(raw: string): boolean {
  const normalized = normalizeUzPhone(raw);
  return /^\+998[0-9]{9}$/.test(normalized);
}

/**
 * +998901234567 -> +998 90 123 45 67 ko'rinishida chiroyli formatlaydi.
 */
export function formatUzPhoneDisplay(phone: string): string {
  const normalized = normalizeUzPhone(phone);
  if (!isValidUzPhone(normalized)) return phone;
  const local = normalized.slice(4);
  return `+998 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5, 7)} ${local.slice(7, 9)}`;
}

/**
 * SMS ishlatmasdan Supabase Email Auth orqali kirish uchun
 * telefon raqamini ichki email manziliga aylantiradi.
 */
export function phoneToInternalEmail(rawPhone: string): string {
  const normalized = normalizeUzPhone(rawPhone);
  if (!isValidUzPhone(normalized)) {
    throw new Error('Telefon raqami +998 va 9 ta raqamdan iborat bo\'lishi kerak');
  }
  const digits = normalized.slice(1); // 998XXXXXXXXX
  return `${digits}@phone.kasbtop.uz`;
}

/**
 * Supabase Auth xato xabarlarini o'quvchi uchun tushunarli o'zbek tiliga o'giradi.
 */
export function mapAuthErrorMessage(message: string): string {
  const lower = message.toLowerCase();

  if (
    lower.includes('user already registered') ||
    lower.includes('already been registered') ||
    lower.includes('duplicate key')
  ) {
    return "Bu raqam ro'yxatdan o'tgan";
  }

  if (lower.includes('invalid login credentials')) {
    return "Parol noto'g'ri yoki bu raqam ro'yxatdan o'tmagan";
  }

  if (lower.includes('email not confirmed')) {
    return "Hisob tasdiqlanmagan. Supabase sozlamalarida email tasdiqlashni o'chiring.";
  }

  if (lower.includes('password should be at least')) {
    return "Parol kamida 8 ta belgidan iborat bo'lishi kerak";
  }

  if (lower.includes('too many requests') || lower.includes('rate limit')) {
    return "Juda ko'p urinish bo'ldi. Biroz kutib qayta urinib ko'ring";
  }

  if (lower.includes('failed to fetch') || lower.includes('network')) {
    return "Internet bilan aloqa yo'q yoki Supabase manzili noto'g'ri";
  }

  return "Xatolik yuz berdi. Ma'lumotlarni tekshirib qayta urinib ko'ring";
}
