import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  getLocalDemoSession,
  localDemoDeleteAccount,
  localDemoSignIn,
  localDemoSignOut,
  localDemoSignUp,
} from '../lib/localDemoAuth';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { mapAuthErrorMessage, normalizeUzPhone, phoneToInternalEmail } from '../lib/phoneAuth';
import type { Profile } from '../types/database';

interface SignUpInput {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  parentConsent: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isDemoMode: boolean;
  loading: boolean;
  profileError: string | null;
  signIn: (phone: string, password: string) => Promise<{ error?: string }>;
  signUp: (input: SignUpInput) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<{ error?: string }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function makeLocalUser(profile: Profile): User {
  return {
    id: profile.id,
    app_metadata: {},
    user_metadata: {
      first_name: profile.first_name,
      last_name: profile.last_name,
      phone: profile.phone,
    },
    aud: 'authenticated',
    created_at: profile.created_at,
  } as User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [profileError, setProfileError] = useState<string | null>(null);

  const loadProfile = useCallback(async (userId: string) => {
    setProfileError(null);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      setProfileError("Profil ma'lumotlarini yuklab bo'lmadi. Qayta urinib ko'ring.");
      setProfile(null);
      return;
    }

    setProfile(data as Profile);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!isSupabaseConfigured) {
      const localProfile = getLocalDemoSession();
      setProfile(localProfile);
      setUser(localProfile ? makeLocalUser(localProfile) : null);
      return;
    }
    if (user) {
      await loadProfile(user.id);
    }
  }, [user, loadProfile]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      const localProfile = getLocalDemoSession();
      if (localProfile) {
        setProfile(localProfile);
        setUser(makeLocalUser(localProfile));
      }
      setLoading(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      const currentSession = data.session ?? null;
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      if (currentSession?.user) {
        await loadProfile(currentSession.user.id);
      }
      if (active) setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        loadProfile(nextSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signIn = useCallback(async (rawPhone: string, password: string) => {
    if (!isSupabaseConfigured) {
      const res = await localDemoSignIn(rawPhone, password);
      if (res.error || !res.profile) {
        return { error: res.error ?? "Kirishda xatolik yuz berdi" };
      }
      setProfile(res.profile);
      setUser(makeLocalUser(res.profile));
      return {};
    }

    try {
      const email = phoneToInternalEmail(rawPhone);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        return { error: mapAuthErrorMessage(error.message) };
      }
      return {};
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Kirishda xatolik yuz berdi" };
    }
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    if (!input.parentConsent) {
      return { error: "Davom etish uchun ota-ona ruxsatini tasdiqlang" };
    }

    if (!isSupabaseConfigured) {
      const res = await localDemoSignUp(input);
      if (res.error || !res.profile) {
        return { error: res.error ?? "Ro'yxatdan o'tishda xatolik yuz berdi" };
      }
      setProfile(res.profile);
      setUser(makeLocalUser(res.profile));
      return {};
    }

    try {
      const phone = normalizeUzPhone(input.phone);
      const email = phoneToInternalEmail(phone);
      const { data, error } = await supabase.auth.signUp({
        email,
        password: input.password,
        options: {
          data: {
            first_name: input.firstName.trim(),
            last_name: input.lastName.trim(),
            phone,
            parent_consent: true,
          },
        },
      });

      if (error) {
        return { error: mapAuthErrorMessage(error.message) };
      }

      if (!data.session) {
        return {
          error:
            "Hisob yaratildi, lekin avtomatik kirmadi. Supabase Authentication sozlamasida 'Confirm email' bandini o'chiring.",
        };
      }

      return {};
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Ro'yxatdan o'tishda xatolik yuz berdi",
      };
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) {
      localDemoSignOut();
      setProfile(null);
      setSession(null);
      setUser(null);
      return;
    }
    await supabase.auth.signOut();
    setProfile(null);
    setSession(null);
    setUser(null);
  }, []);

  const deleteAccount = useCallback(async () => {
    if (!isSupabaseConfigured) {
      if (profile) {
        localDemoDeleteAccount(profile.id);
      }
      setProfile(null);
      setSession(null);
      setUser(null);
      return {};
    }

    const { data, error } = await supabase.functions.invoke('delete-account', {
      method: 'POST',
    });

    if (error || data?.error) {
      return {
        error:
          data?.error ||
          "Hisobni o'chirib bo'lmadi. 'delete-account' Edge Function joylanganini tekshiring.",
      };
    }

    await supabase.auth.signOut();
    setProfile(null);
    setSession(null);
    setUser(null);
    return {};
  }, [profile]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        isDemoMode: !isSupabaseConfigured,
        loading,
        profileError,
        signIn,
        signUp,
        signOut,
        deleteAccount,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth faqat AuthProvider ichida ishlatiladi');
  }
  return ctx;
}
