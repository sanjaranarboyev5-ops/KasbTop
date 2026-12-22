export interface CategoryTheme {
  slug: string;
  name_uz: string;
  description_uz: string;
  color_hex: string;
  soft_bg: string;
  icon_name: string;
}

export const CATEGORY_THEMES: CategoryTheme[] = [
  {
    slug: 'it',
    name_uz: 'IT va texnologiya',
    description_uz: "Dasturlash, kiberxavfsizlik, sun'iy intellekt va o'yinlar",
    color_hex: '#2563EB',
    soft_bg: '#EFF6FF',
    icon_name: 'Code2',
  },
  {
    slug: 'tibbiyot',
    name_uz: 'Tibbiyot',
    description_uz: "Inson salomatligini asrash, davolash va g'amxo'rlik",
    color_hex: '#E11D48',
    soft_bg: '#FFF1F2',
    icon_name: 'HeartPulse',
  },
  {
    slug: 'ijod',
    name_uz: 'Ijod va dizayn',
    description_uz: "Tasvir, hikoya, dizayn, foto va video san'ati",
    color_hex: '#F59E0B',
    soft_bg: '#FFFBEB',
    icon_name: 'Palette',
  },
  {
    slug: 'muhandislik',
    name_uz: 'Muhandislik',
    description_uz: 'Binolar, qurilmalar, elektr tizimlari va robototexnika',
    color_hex: '#0D9488',
    soft_bg: '#F0FDFA',
    icon_name: 'Wrench',
  },
  {
    slug: 'talim',
    name_uz: "Ta'lim",
    description_uz: "Bilim ulashish, tarbiya, tillar va yo'l ko'rsatish",
    color_hex: '#7C3AED',
    soft_bg: '#F5F3FF',
    icon_name: 'GraduationCap',
  },
  {
    slug: 'biznes',
    name_uz: 'Biznes va moliya',
    description_uz: "Loyiha boshqaruvi, marketing, iqtisod va hisob-kitob",
    color_hex: '#059669',
    soft_bg: '#ECFDF5',
    icon_name: 'Briefcase',
  },
  {
    slug: 'huquq',
    name_uz: 'Huquq va xavfsizlik',
    description_uz: 'Adolat, qonun ustuvorligi va insonlarni himoya qilish',
    color_hex: '#DC2626',
    soft_bg: '#FEF2F2',
    icon_name: 'ShieldCheck',
  },
  {
    slug: 'tabiat',
    name_uz: 'Tabiat va xizmat',
    description_uz: 'Ekologiya, oshpazlik, parvoz va sayohat xizmatlari',
    color_hex: '#65A30D',
    soft_bg: '#F7FEE7',
    icon_name: 'Leaf',
  },
];
