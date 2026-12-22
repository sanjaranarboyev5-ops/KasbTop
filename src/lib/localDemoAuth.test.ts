import { beforeEach, describe, expect, it } from 'vitest';
import {
  getLocalDemoSession,
  localDemoDeleteAccount,
  localDemoSignIn,
  localDemoSignOut,
  localDemoSignUp,
} from './localDemoAuth';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('localDemoAuth', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('registers, prevents duplicates, signs in, signs out, and deletes account', async () => {
    const reg = await localDemoSignUp({
      firstName: 'Aziz',
      lastName: 'Karimov',
      phone: '+998901234567',
      password: 'parol1234',
      parentConsent: true,
    });
    expect(reg.error).toBeUndefined();
    expect(reg.profile?.first_name).toBe('Aziz');
    expect(getLocalDemoSession()?.id).toBe(reg.profile?.id);

    const dup = await localDemoSignUp({
      firstName: 'Aziz',
      lastName: 'Karimov',
      phone: '901234567',
      password: 'parol1234',
      parentConsent: true,
    });
    expect(dup.error).toBe("Bu raqam ro'yxatdan o'tgan");

    localDemoSignOut();
    expect(getLocalDemoSession()).toBeNull();

    const wrong = await localDemoSignIn('+998901234567', 'notogri123');
    expect(wrong.error).toBe("Parol noto'g'ri yoki bu raqam ro'yxatdan o'tmagan");

    const ok = await localDemoSignIn('901234567', 'parol1234');
    expect(ok.error).toBeUndefined();
    expect(ok.profile?.phone).toBe('+998901234567');

    localDemoDeleteAccount(ok.profile!.id);
    expect(getLocalDemoSession()).toBeNull();
  });
});
