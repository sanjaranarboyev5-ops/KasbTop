import { describe, expect, it } from 'vitest';
import {
  formatUzPhoneDisplay,
  isValidUzPhone,
  mapAuthErrorMessage,
  normalizeUzPhone,
  phoneToInternalEmail,
} from './phoneAuth';

describe('phoneAuth helpers', () => {
  it('normalizes 9-digit and +998 phone numbers', () => {
    expect(normalizeUzPhone('90 123-45-67')).toBe('+998901234567');
    expect(normalizeUzPhone('+998 (91) 555 00 11')).toBe('+998915550011');
  });

  it('validates Uzbekistan phone format strictly', () => {
    expect(isValidUzPhone('+998901234567')).toBe(true);
    expect(isValidUzPhone('901234567')).toBe(true);
    expect(isValidUzPhone('9012345')).toBe(false);
    expect(isValidUzPhone('+79001234567')).toBe(false);
  });

  it('formats phone number for display cleanly', () => {
    expect(formatUzPhoneDisplay('+998901234567')).toBe('+998 90 123 45 67');
  });

  it('converts phone to deterministic internal email without SMS', () => {
    expect(phoneToInternalEmail('+998901234567')).toBe('998901234567@phone.kasbtop.uz');
    expect(() => phoneToInternalEmail('12345')).toThrow();
  });

  it('maps Supabase auth errors to clear Uzbek messages', () => {
    expect(mapAuthErrorMessage('User already registered')).toBe("Bu raqam ro'yxatdan o'tgan");
    expect(mapAuthErrorMessage('Invalid login credentials')).toBe(
      "Parol noto'g'ri yoki bu raqam ro'yxatdan o'tmagan",
    );
    expect(mapAuthErrorMessage('Password should be at least 8 characters')).toBe(
      "Parol kamida 8 ta belgidan iborat bo'lishi kerak",
    );
  });
});
