import { mapAuthErrorMessage, normalizeUzPhone } from './phoneAuth';
import type { Profile } from '../types/database';

const USERS_KEY = 'kasbtop_local_users_v1';
const SESSION_KEY = 'kasbtop_local_session_v1';

interface StoredLocalUser {
  id: string;
  passwordHash: string;
  profile: Profile;
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback for environments without crypto.subtle
  let hash = 2166136261;
  for (let i = 0; i < data.length; i += 1) {
    hash ^= data[i];
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readUsers(): StoredLocalUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredLocalUser[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredLocalUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getLocalDemoSession(): Profile | null {
  try {
    const activeId = localStorage.getItem(SESSION_KEY);
    if (!activeId) return null;
    const users = readUsers();
    const match = users.find((u) => u.id === activeId);
    return match?.profile ?? null;
  } catch {
    return null;
  }
}

export async function localDemoSignUp(input: {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  parentConsent: boolean;
}): Promise<{ profile?: Profile; error?: string }> {
  if (!input.parentConsent) {
    return { error: "Davom etish uchun ota-ona ruxsatini tasdiqlang" };
  }
  if (input.password.length < 8) {
    return { error: "Parol kamida 8 ta belgidan iborat bo'lishi kerak" };
  }

  const normalizedPhone = normalizeUzPhone(input.phone);
  const users = readUsers();

  if (users.some((u) => u.profile.phone === normalizedPhone)) {
    return { error: mapAuthErrorMessage('User already registered') };
  }

  const id = generateId();
  const now = new Date().toISOString();
  const passwordHash = await hashPassword(input.password, normalizedPhone);

  const profile: Profile = {
    id,
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    phone: normalizedPhone,
    parent_consent: true,
    role: 'student',
    created_at: now,
    updated_at: now,
  };

  writeUsers([...users, { id, passwordHash, profile }]);
  localStorage.setItem(SESSION_KEY, id);
  return { profile };
}

export async function localDemoSignIn(
  rawPhone: string,
  password: string,
): Promise<{ profile?: Profile; error?: string }> {
  const normalizedPhone = normalizeUzPhone(rawPhone);
  const users = readUsers();
  const user = users.find((u) => u.profile.phone === normalizedPhone);

  if (!user) {
    return { error: mapAuthErrorMessage('Invalid login credentials') };
  }

  const attemptHash = await hashPassword(password, normalizedPhone);
  if (attemptHash !== user.passwordHash) {
    return { error: mapAuthErrorMessage('Invalid login credentials') };
  }

  localStorage.setItem(SESSION_KEY, user.id);
  return { profile: user.profile };
}

export function localDemoSignOut() {
  localStorage.removeItem(SESSION_KEY);
}

export function localDemoDeleteAccount(userId: string) {
  const users = readUsers().filter((u) => u.id !== userId);
  writeUsers(users);
  localStorage.removeItem(SESSION_KEY);
}
