-- KasbTop — Boshlang'ich ma'lumotlar bazasi sxemasi va RLS siyosatlari
-- Ushbu faylni Supabase SQL Editor orqali ishga tushiring.

create extension if not exists pgcrypto;

-- 1. Yordamchi funksiyalar
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Foydalanuvchi profillari
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null check (char_length(trim(first_name)) >= 1),
  last_name text not null check (char_length(trim(last_name)) >= 1),
  phone text not null unique check (phone ~ '^\+998[0-9]{9}$'),
  parent_consent boolean not null default false check (parent_consent = true),
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Admin tekshiruvi (RLS ichida cheksiz rekursiyani oldini olish uchun SECURITY DEFINER)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Oddiy o'quvchi o'z rolini o'zgartira olmasligi uchun himoya triggeri
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    -- Faqat service_role (SQL Editor yoki Edge Function) yoki boshqa admin o'zgartirishi mumkin
    if auth.uid() is not null and not public.is_admin() then
      raise exception 'Rolni o''zgartirishga ruxsat yo''q';
    end if;
  end if;
  return new;
end;
$$;

create trigger profiles_prevent_role_change
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- Ro'yxatdan o'tganda avtomatik profil yaratish
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_first text;
  v_last text;
  v_phone text;
  v_consent boolean;
begin
  v_first := coalesce(nullif(trim(new.raw_user_meta_data ->> 'first_name'), ''), 'O''quvchi');
  v_last := coalesce(nullif(trim(new.raw_user_meta_data ->> 'last_name'), ''), 'Foydalanuvchi');
  v_phone := coalesce(new.raw_user_meta_data ->> 'phone', '');
  v_consent := coalesce((new.raw_user_meta_data ->> 'parent_consent')::boolean, false);

  insert into public.profiles (id, first_name, last_name, phone, parent_consent, role)
  values (new.id, v_first, v_last, v_phone, v_consent, 'student');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;

create policy "O'quvchi faqat o'z profilini ko'radi"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "O'quvchi faqat o'z profilini yangilaydi"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Admin profillarni yangilashi mumkin"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Toifalar (8 ta)
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_uz text not null,
  description_uz text not null,
  color_hex text not null,
  icon_name text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Ro'yxatdan o'tganlar toifalarni ko'radi"
  on public.categories for select
  using (auth.role() = 'authenticated');

create policy "Admin toifalarni boshqaradi"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Kasblar (50 ta)
create table if not exists public.professions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  slug text not null unique,
  title_uz text not null,
  short_desc_uz text not null,
  what_they_do_uz text not null,
  workday_timeline jsonb not null default '[]'::jsonb,
  skills text[] not null default '{}',
  school_subjects text[] not null default '{}',
  education_path_uz text not null,
  education_duration_uz text not null,
  challenges text[] not null default '{}',
  similar_profession_slugs text[] not null default '{}',
  is_deep_simulation boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger professions_set_updated_at
  before update on public.professions
  for each row execute function public.set_updated_at();

alter table public.professions enable row level security;

create policy "Ro'yxatdan o'tganlar kasblarni ko'radi"
  on public.professions for select
  using (auth.role() = 'authenticated');

create policy "Admin kasblarni boshqaradi"
  on public.professions for all
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Sinovlar konfiguratsiyasi
create table if not exists public.simulations (
  id uuid primary key default gen_random_uuid(),
  profession_id uuid not null unique references public.professions(id) on delete cascade,
  mode text not null check (mode in ('deep', 'standard')),
  duration_seconds int not null default 600,
  intro_uz text not null,
  steps jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger simulations_set_updated_at
  before update on public.simulations
  for each row execute function public.set_updated_at();

alter table public.simulations enable row level security;

create policy "Ro'yxatdan o'tganlar sinovlarni ko'radi"
  on public.simulations for select
  using (auth.role() = 'authenticated');

create policy "Admin sinovlarni boshqaradi"
  on public.simulations for all
  using (public.is_admin())
  with check (public.is_admin());

-- 6. O'quvchining sinov urinishlari
create table if not exists public.simulation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  profession_id uuid not null references public.professions(id) on delete cascade,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  current_step int not null default 0,
  time_remaining_seconds int not null default 600,
  draft_state jsonb not null default '{}'::jsonb,
  score int,
  went_well text[] not null default '{}',
  was_hard text[] not null default '{}',
  enjoyment text check (enjoyment in ('juda_yoqdi', 'ortacha', 'yoqmadi')),
  liked_aspects text[] not null default '{}',
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

create trigger simulation_attempts_set_updated_at
  before update on public.simulation_attempts
  for each row execute function public.set_updated_at();

alter table public.simulation_attempts enable row level security;

create policy "O'quvchi faqat o'z urinishlarini ko'radi"
  on public.simulation_attempts for select
  using (auth.uid() = user_id or public.is_admin());

create policy "O'quvchi o'z urinishini yaratadi"
  on public.simulation_attempts for insert
  with check (auth.uid() = user_id);

create policy "O'quvchi faqat o'z urinishini yangilaydi"
  on public.simulation_attempts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "O'quvchi faqat o'z urinishini o'chiradi"
  on public.simulation_attempts for delete
  using (auth.uid() = user_id or public.is_admin());

-- 7. Saqlangan kasblar
create table if not exists public.saved_professions (
  user_id uuid not null references auth.users(id) on delete cascade,
  profession_id uuid not null references public.professions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, profession_id)
);

alter table public.saved_professions enable row level security;

create policy "O'quvchi saqlangan kasblarini boshqaradi"
  on public.saved_professions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 8. Test savollari va natijalari
create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_type text not null check (quiz_type in ('interest', 'category_mini')),
  category_id uuid references public.categories(id) on delete cascade,
  question_uz text not null,
  options jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.quiz_questions enable row level security;

create policy "Ro'yxatdan o'tganlar test savollarini ko'radi"
  on public.quiz_questions for select
  using (auth.role() = 'authenticated');

create policy "Admin test savollarini boshqaradi"
  on public.quiz_questions for all
  using (public.is_admin())
  with check (public.is_admin());

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_type text not null check (quiz_type in ('interest', 'category_mini')),
  category_id uuid references public.categories(id) on delete set null,
  answers jsonb not null default '[]'::jsonb,
  top_category_ids uuid[] not null default '{}',
  score int,
  created_at timestamptz not null default now()
);

alter table public.quiz_attempts enable row level security;

create policy "O'quvchi o'z test natijalarini ko'radi"
  on public.quiz_attempts for select
  using (auth.uid() = user_id or public.is_admin());

create policy "O'quvchi test natijasi saqlaydi"
  on public.quiz_attempts for insert
  with check (auth.uid() = user_id);

-- 9. Nishonlar (Badges)
create table if not exists public.user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_code text not null,
  title_uz text not null,
  earned_at timestamptz not null default now(),
  unique (user_id, badge_code)
);

alter table public.user_badges enable row level security;

create policy "O'quvchi o'z nishonlarini ko'radi"
  on public.user_badges for select
  using (auth.uid() = user_id or public.is_admin());

create policy "O'quvchi o'z nishonini oladi"
  on public.user_badges for insert
  with check (auth.uid() = user_id);

-- 10. Hamkor kurslar
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  profession_id uuid references public.professions(id) on delete set null,
  title_uz text not null,
  provider_name text not null,
  description_uz text not null,
  duration_uz text not null,
  format_uz text not null,
  url text,
  is_partner boolean not null default true,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Ro'yxatdan o'tganlar kurslarni ko'radi"
  on public.courses for select
  using (auth.role() = 'authenticated');

create policy "Admin kurslarni boshqaradi"
  on public.courses for all
  using (public.is_admin())
  with check (public.is_admin());

-- 11. AI maslahatchi xabarlari va kunlik limit
create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.ai_messages enable row level security;

create policy "O'quvchi faqat o'z AI yozishmasini ko'radi"
  on public.ai_messages for select
  using (auth.uid() = user_id or public.is_admin());

create policy "O'quvchi AI xabar yuboradi"
  on public.ai_messages for insert
  with check (auth.uid() = user_id);

-- 12. 8 ta toifa boshlang'ich ma'lumotlari
insert into public.categories (slug, name_uz, description_uz, color_hex, icon_name, sort_order)
values
  ('it', 'IT va texnologiya', 'Dasturlash, kiberxavfsizlik, sun''iy intellekt va o''yinlar dunyosi', '#2563EB', 'Code2', 1),
  ('tibbiyot', 'Tibbiyot', 'Inson salomatligini asrash, davolash va g''amxo''rlik', '#E11D48', 'HeartPulse', 2),
  ('ijod', 'Ijod va dizayn', 'Tasvir, hikoya, musiqa, dizayn va vizual san''at', '#F59E0B', 'Palette', 3),
  ('muhandislik', 'Muhandislik', 'Binolar, qurilmalar, elektr tizimlari va robotlar yaratish', '#0D9488', 'Wrench', 4),
  ('talim', 'Ta''lim', 'Bilim ulashish, tarbiya, tillar va o''quvchilarga yo''l ko''rsatish', '#7C3AED', 'GraduationCap', 5),
  ('biznes', 'Biznes va moliya', 'G''oyalarni loyihaga aylantirish, boshqaruv, marketing va hisob-kitob', '#059669', 'Briefcase', 6),
  ('huquq', 'Huquq va xavfsizlik', 'Adolat, qonun ustuvorligi, tartib va insonlarni himoya qilish', '#DC2626', 'ShieldCheck', 7),
  ('tabiat', 'Tabiat va xizmat', 'Tabiat, oziq-ovqat, sayohat, transport va kundalik xizmatlar', '#65A30D', 'Leaf', 8)
on conflict (slug) do update set
  name_uz = excluded.name_uz,
  description_uz = excluded.description_uz,
  color_hex = excluded.color_hex,
  icon_name = excluded.icon_name,
  sort_order = excluded.sort_order;
