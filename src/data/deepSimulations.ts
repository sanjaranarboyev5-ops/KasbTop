// 4 ta chuqur sinov uchun ma'lumotlar va baholash mantiqi

export interface PosterConfig {
  title: string;
  subtitle: string;
  bgHex: string;
  textHex: string;
  accentHex: string;
  headingFont: 'unbounded' | 'manrope' | 'serif';
  bodyFont: 'manrope' | 'unbounded' | 'mono';
  layout: 'center' | 'left' | 'editorial';
  date: string;
  time: string;
  location: string;
}

export interface PosterEvaluation {
  score: number;
  readabilityOk: boolean;
  focalPointOk: boolean;
  infoCompleteOk: boolean;
  fontCountOk: boolean;
  wentWell: string[];
  wasHard: string[];
}

function hexLuminance(hex: string): number {
  const cleaned = hex.replace('#', '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = hexLuminance(hex1);
  const l2 = hexLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateDesignerPoster(poster: PosterConfig): PosterEvaluation {
  const contrast = getContrastRatio(poster.bgHex, poster.textHex);
  const readabilityOk = contrast >= 4.5;
  const focalPointOk = poster.title.trim().length >= 5 && poster.accentHex !== poster.bgHex;
  const infoCompleteOk =
    poster.title.trim().length >= 3 &&
    poster.date.trim().length >= 3 &&
    poster.time.trim().length >= 3 &&
    poster.location.trim().length >= 3;
  // Shriftlar soni: sarlavha va matn uchun 1–2 xil shrift mos, 3-xil aralashsa ortiqcha
  const uniqueFonts = new Set<string>([poster.headingFont, poster.bodyFont]);
  const fontCountOk = uniqueFonts.size <= 2 && poster.bodyFont !== 'mono';

  const checks = [readabilityOk, focalPointOk, infoCompleteOk, fontCountOk];
  const score = Math.round((checks.filter(Boolean).length / 4) * 100);

  const wentWell: string[] = [];
  const wasHard: string[] = [];

  if (readabilityOk) {
    wentWell.push("Fon va matn rangi o'rtasidagi kontrast yaxshi — afisa uzoqdan ham o'qiladi");
  } else {
    wasHard.push("Matn va fon rangi bir-biriga yaqin bo'lib qoldi (o'qilishi qiyinlashdi)");
  }

  if (focalPointOk) {
    wentWell.push("Asosiy sarlavha va urg'u rangi ko'zga birinchi bo'lib tashlanadi");
  } else {
    wasHard.push("Asosiy element (sarlavha yoki urg'u rangi) yetarlicha ajralib turmadi");
  }

  if (infoCompleteOk) {
    wentWell.push("Sana, vaqt va manzil to'liq kiritildi — tashrifchi adashmaydi");
  } else {
    wasHard.push("Sana, vaqt yoki manzil maydonlaridan biri to'liq yozilmadi");
  }

  if (fontCountOk) {
    wentWell.push("Shriftlar soni me'yorda (1–2 ta uyg'un shrift)");
  } else {
    wasHard.push("Shrift uslubi afisa kayfiyatiga mos tushmadi yoki ortiqcha ko'payib ketdi");
  }

  return {
    score,
    readabilityOk,
    focalPointOk,
    infoCompleteOk,
    fontCountOk,
    wentWell,
    wasHard,
  };
}

// === B) DASTURCHI ===
export interface CodeBlock {
  id: string;
  code: string;
  label_uz: string;
  isBuggy: boolean;
  bugReason_uz?: string;
}

export const DEVELOPER_BLOCKS: CodeBlock[] = [
  {
    id: 'init-count',
    code: 'let hisoblagich = 0;',
    label_uz: 'Boshlang‘ich sanoqni 0 ga tenglash',
    isBuggy: false,
  },
  {
    id: 'bug-reset',
    code: 'let hisoblagich = 100; // har bosganda 100 ga qaytadi',
    label_uz: 'Sanoqni 100 dan boshlash (noto‘g‘ri blok)',
    isBuggy: true,
    bugReason_uz: 'Sanoq 0 dan boshlanishi va bosilganda 1 taga oshishi kerak edi.',
  },
  {
    id: 'on-click',
    code: 'tugma.addEventListener("click", () => {',
    label_uz: 'Tugma bosilishini kutish',
    isBuggy: false,
  },
  {
    id: 'inc-count',
    code: '  hisoblagich = hisoblagich + 1;',
    label_uz: 'Hisoblagichni 1 taga oshirish',
    isBuggy: false,
  },
  {
    id: 'bug-bye',
    code: '  xabar.textContent = "Xayr!";',
    label_uz: 'Ekranga "Xayr!" chiqarish (noto‘g‘ri blok)',
    isBuggy: true,
    bugReason_uz: 'Vazifada "Xayr!" emas, "Salom!" yozuvi chiqishi so‘ralgan edi.',
  },
  {
    id: 'show-hello',
    code: '  xabar.textContent = "Salom!";',
    label_uz: 'Ekranga "Salom!" matnini chiqarish',
    isBuggy: false,
  },
  {
    id: 'close-click',
    code: '});',
    label_uz: 'Tugma amalini yopish',
    isBuggy: false,
  },
];

export const DEVELOPER_CORRECT_ORDER = [
  'init-count',
  'on-click',
  'inc-count',
  'show-hello',
  'close-click',
];

export function evaluateDeveloperSolution(selectedIds: string[]): {
  isWorking: boolean;
  message: string;
  wentWell: string[];
  wasHard: string[];
  score: number;
} {
  const hasBug = selectedIds.some((id) => DEVELOPER_BLOCKS.find((b) => b.id === id)?.isBuggy);
  const exactValidOrder =
    selectedIds.length === 5 &&
    selectedIds[0] === 'init-count' &&
    selectedIds[1] === 'on-click' &&
    selectedIds[4] === 'close-click' &&
    ((selectedIds[2] === 'inc-count' && selectedIds[3] === 'show-hello') ||
      (selectedIds[2] === 'show-hello' && selectedIds[3] === 'inc-count'));

  if (hasBug) {
    const bugBlock = selectedIds
      .map((id) => DEVELOPER_BLOCKS.find((b) => b.id === id))
      .find((b) => b?.isBuggy);
    return {
      isWorking: false,
      message: bugBlock?.bugReason_uz ?? 'Kod ichida noto‘g‘ri blok bor.',
      wentWell: ['Kod bloklarini yig‘ishga harakat qildingiz'],
      wasHard: [bugBlock?.bugReason_uz ?? 'Noto‘g‘ri kod blokini ajratib olish qiyin bo‘ldi'],
      score: 55,
    };
  }

  if (exactValidOrder) {
    return {
      isWorking: true,
      message: 'Ajoyib! Tugma bosilganda "Salom!" chiqadi va hisoblagich to‘g‘ri oshadi.',
      wentWell: [
        '2 ta noto‘g‘ri blokni chetga chiqardingiz',
        'O‘zgaruvchi va hodisa (click) tartibini to‘g‘ri tuzdingiz',
      ],
      wasHard: [],
      score: 100,
    };
  }

  return {
    isWorking: false,
    message:
      'Tartib to‘liq emas: avval hisoblagichni e’lon qiling, keyin click ichida matn va sanoqni yangilab, oxirida }); bilan yoping.',
    wentWell: ['To‘g‘ri bloklarni tanlashni boshladingiz'],
    wasHard: ['Kod bloklarining mantiqiy ketma-ketligini topish biroz vaqt oldi'],
    score: 65,
  };
}

// === C) SHIFOKOR va D) STOMATOLOG ===
export interface ClinicalQuestion {
  id: string;
  question_uz: string;
  patientAnswer_uz: string;
  isEssential: boolean;
  categoryLabel_uz: string;
  why_uz: string;
}

export interface ClinicalOption {
  id: string;
  label_uz: string;
  isBest: boolean;
  feedback_uz: string;
}

export interface ClinicalScenario {
  professionSlug: 'shifokor' | 'stomatolog';
  patientName: string;
  patientAge: string;
  chiefComplaint_uz: string;
  goal_uz: string;
  questions: ClinicalQuestion[];
  decisionPrompt_uz: string;
  options: ClinicalOption[];
}

export const SHIFOKOR_SCENARIO: ClinicalScenario = {
  professionSlug: 'shifokor',
  patientName: 'Jasur',
  patientAge: '16 yosh',
  chiefComplaint_uz: '3 kundan beri boshim og‘riyapti, maktabda ham darsga diqqat qilolmayapman.',
  goal_uz:
    '10 ta savoldan eng muhim 5 ta asosiy savolni tanlab bemordan so‘rang, so‘ng to‘g‘ri birinchi tavsiyani bering.',
  questions: [
    {
      id: 's1',
      question_uz: 'Og‘riq qachon va qanday boshlandi — birdanigami yoki sekin-asta?',
      patientAnswer_uz: '3 kun oldin kechqurun imtihonga tayyorlanayotganimda sekin-asta boshlandi.',
      isEssential: true,
      categoryLabel_uz: 'Boshlanishi',
      why_uz: 'Og‘riqning keskin yoki sekin boshlanishi xavfli holatlarni ajratishda muhim.',
    },
    {
      id: 's2',
      question_uz: 'Boshning aynan qayeri og‘riyapti va qanday og‘riq (siqadigan, lo‘qillaydigan)?',
      patientAnswer_uz: 'Ikkala chakkam va peshonam siqib og‘riyapti.',
      isEssential: true,
      categoryLabel_uz: 'Joyi va turi',
      why_uz: 'Og‘riq joyi va xarakteri bosh og‘rig‘i turini aniqlashga yordam beradi.',
    },
    {
      id: 's3',
      question_uz: 'Isitma, ko‘ngil aynishi yoki ko‘zingizda xiralashish bormi?',
      patientAnswer_uz: 'Yo‘q, isitmam yo‘q, ko‘nglim aynimayapti, ko‘rishim ham tiniq.',
      isEssential: true,
      categoryLabel_uz: 'Isitma / ko‘ngil aynishi / ko‘rish',
      why_uz: 'Bu "qizil bayroq" belgilarini tekshirish har doim shart.',
    },
    {
      id: 's4',
      question_uz: 'Boshga zarba tekkanmi, uyqungiz, suv ichishingiz va telefon/ekran vaqtingiz qanday?',
      patientAnswer_uz:
        'Zarba tegmagan. Lekin 3 kundan beri 5 soat uxlayapman, kam suv ichib, tuni bilan telefonda test yechyapman.',
      isEssential: true,
      categoryLabel_uz: 'Zarba, uyqu, suv, ekran',
      why_uz: 'O‘smirlarda uyqusizlik, suvsizlanish va ko‘p ekran ko‘pincha bosh og‘rig‘iga sabab bo‘ladi.',
    },
    {
      id: 's5',
      question_uz: 'Hozirgacha biror dori ichdingizmi va dorilarga allergiyangiz bormi?',
      patientAnswer_uz: 'Hali hech qanday dori ichmadim, bilishimcha allergiyam yo‘q.',
      isEssential: true,
      categoryLabel_uz: 'Dori va allergiya',
      why_uz: 'Xavfsiz yordam berishdan oldin dori va allergiya tarixi albatta so‘raladi.',
    },
    {
      id: 's6',
      question_uz: 'So‘nggi marta qachon tish shifokoriga ko‘ringansiz?',
      patientAnswer_uz: 'Taxminan yarim yil oldin, tishlarimda muammo yo‘q edi.',
      isEssential: false,
      categoryLabel_uz: 'Qo‘shimcha tarix',
      why_uz: 'Hozirgi 3 kunlik bosh og‘rig‘ini baholashda bu birinchi navbatdagi savol emas.',
    },
    {
      id: 's7',
      question_uz: 'Bolaligingizda suvchechak yoki qizamiq bilan kasallanganmisiz?',
      patientAnswer_uz: 'Ha, kichkinaligimda suvchechak chiqqan ekan.',
      isEssential: false,
      categoryLabel_uz: 'Bolalik tarixi',
      why_uz: 'Hozirgi holat uchun asosiy 5 savoldan biri emas.',
    },
    {
      id: 's8',
      question_uz: 'Oila a’zolaringiz orasida ko‘zoynak taqadiganlar bormi?',
      patientAnswer_uz: 'Ha, amakim o‘qish paytida ko‘zoynak taqadilar.',
      isEssential: false,
      categoryLabel_uz: 'Oila tarixi',
      why_uz: 'Bemorning o‘zida ko‘rish o‘zgarishi yo‘q, shuning uchun hozir ustuvor emas.',
    },
    {
      id: 's9',
      question_uz: 'Qaysi sport to‘garagiga necha oydan beri qatnaysiz?',
      patientAnswer_uz: 'Maktabda haftasiga ikki marta basketbol o‘ynayman.',
      isEssential: false,
      categoryLabel_uz: 'Turmush tarzi',
      why_uz: 'Zarba bo‘lmagandan keyin to‘garak davomiyligi hozir muhim emas.',
    },
    {
      id: 's10',
      question_uz: 'Kuz faslida vitamin D ichib turasizmi?',
      patientAnswer_uz: 'Ba’zan onam bersalar ichaman.',
      isEssential: false,
      categoryLabel_uz: 'Qo‘shimcha',
      why_uz: 'O‘tkir bosh og‘rig‘ida birlamchi diagnostik savol hisoblanmaydi.',
    },
  ],
  decisionPrompt_uz:
    'Bemor javoblariga ko‘ra (isitma/ko‘ngil aynishi/zarba yo‘q, lekin 5 soat uyqu, kam suv va ko‘p ekran), eng to‘g‘ri va xavfsiz qadam qaysi?',
  options: [
    {
      id: 'o1',
      label_uz:
        'Kun tartibini tiklash (8 soat uyqu, yetarli suv, ekrandan tanaffus) va ota-onasi bilan shifokor ko‘rigida kuzatish; xavfli belgilar chiqsa darhol shifoxonaga murojaat qilish.',
      isBest: true,
      feedback_uz:
        'To‘g‘ri yondashuv! Qizil bayroq belgilar yo‘qligini tekshirdingiz va sababga (uyqu/suv/ekran) mos xavfsiz tavsiya berdingiz.',
    },
    {
      id: 'o2',
      label_uz: 'Darhol kuchli antibiotik yozib berish va maktabdan 2 hafta ozod qilish.',
      isBest: false,
      feedback_uz: 'Bakterial infeksiya belgisi (isitma va h.k.) bo‘lmaganda antibiotik tayinlanmaydi.',
    },
    {
      id: 'o3',
      label_uz: 'Hech narsa qilmaslik — imtihon tugaguncha uxlamasdan tayyorlanaverish.',
      isBest: false,
      feedback_uz: 'Uyqusizlik davom etsa bosh og‘rig‘i kuchayib, holat yomonlashishi mumkin.',
    },
  ],
};

export const STOMATOLOG_SCENARIO: ClinicalScenario = {
  professionSlug: 'stomatolog',
  patientName: 'Malika',
  patientAge: '15 yosh',
  chiefComplaint_uz: 'Ikki kundan beri tishim bezovta qilyapti, ovqat yeyishga qiynalyapman.',
  goal_uz:
    '10 ta savoldan eng muhim 5 ta asosiy savolni tanlab bemordan so‘rang, so‘ng to‘g‘ri tashxisiy qadamni tanlang.',
  questions: [
    {
      id: 't1',
      question_uz: 'Tishingiz aynan qachondan beri og‘riyapti?',
      patientAnswer_uz: 'Kecha ertalabdan beri sezila boshladi, bugun kuchaydi.',
      isEssential: true,
      categoryLabel_uz: 'Qachondan',
      why_uz: 'Og‘riq davomiyligi jarayon o‘tkir yoki surunkali ekanini ko‘rsatadi.',
    },
    {
      id: 't2',
      question_uz: 'Qaysi tish og‘riyapti va og‘riq qanday (simillovchi, sanchuvchi, tunda kuchayadimi)?',
      patientAnswer_uz: 'Pastki o‘ng tomondagi katta tishim, shirin yesam sanchib og‘riydi.',
      isEssential: true,
      categoryLabel_uz: 'Qaysi tish va qanday og‘riq',
      why_uz: 'Og‘riq turi karies va pulpitni bir-biridan ajratishga yordam beradi.',
    },
    {
      id: 't3',
      question_uz: 'Issiq, sovuq yoki shirin narsa tekkanda og‘riq kuchayadimi?',
      patientAnswer_uz: 'Ha, sovuq suv va shirin shokolad yeganimda keskin sanchib, keyin o‘tib ketadi.',
      isEssential: true,
      categoryLabel_uz: 'Issiq / sovuq / shirin',
      why_uz: 'Ta’sirlovchidan keyin og‘riq tez o‘tib ketishi chuqur karies belgisiga xos.',
    },
    {
      id: 't4',
      question_uz: 'Milkda shish, yiring yoki isitma ko‘tarilishi bormi?',
      patientAnswer_uz: 'Yo‘q, yuzim va milkim shishmagan, isitmam ham yo‘q.',
      isEssential: true,
      categoryLabel_uz: 'Shish yoki isitma',
      why_uz: 'Shish va isitma yiringli asorat bor-yo‘qligini tekshirish uchun shart.',
    },
    {
      id: 't5',
      question_uz: 'Og‘riq qoldiruvchi dori ichdingizmi va biror doriga allergiyangiz bormi?',
      patientAnswer_uz: 'Dori ichmadim, lekin oldin og‘riq qoldiruvchilarga allergiyam bo‘lmagan.',
      isEssential: true,
      categoryLabel_uz: 'Dori va allergiya',
      why_uz: 'Og‘riqsizlantirish (anesteziya) rejalashdan oldin allergiya so‘ralishi shart.',
    },
    {
      id: 't6',
      question_uz: 'Oxirgi marta qachon qon bosimingizni o‘lchagansiz?',
      patientAnswer_uz: 'Bir necha oy oldin maktab tibbiy ko‘rigida o‘lchashgan edi.',
      isEssential: false,
      categoryLabel_uz: 'Umumiy ko‘rik',
      why_uz: 'Yosh bemorda tish og‘rig‘ini aniqlashda birlamchi 5 savoldan emas.',
    },
    {
      id: 't7',
      question_uz: 'Ko‘z shifokoriga oxirgi marta qachon borgansiz?',
      patientAnswer_uz: 'O‘tgan yili kuzda borganman.',
      isEssential: false,
      categoryLabel_uz: 'Qo‘shimcha tarix',
      why_uz: 'Tish og‘rig‘i sababini topishga bevosita aloqasi yo‘q.',
    },
    {
      id: 't8',
      question_uz: 'Bolaligingizda quloq shamollashi bo‘lganmi?',
      patientAnswer_uz: 'Ha, 5 yoshimda bir marta bo‘lgan ekan.',
      isEssential: false,
      categoryLabel_uz: 'Bolalik tarixi',
      why_uz: 'Hozirgi tish og‘rig‘ida asosiy diagnostik savol emas.',
    },
    {
      id: 't9',
      question_uz: 'Oshqozoningizda og‘riq bo‘lib turadimi?',
      patientAnswer_uz: 'Yo‘q, oshqozonim bezovta qilmaydi.',
      isEssential: false,
      categoryLabel_uz: 'Umumiy tarix',
      why_uz: 'Tish og‘rig‘ining birlamchi 5 savoli qatoriga kirmaydi.',
    },
    {
      id: 't10',
      question_uz: 'Tish ipini qaysi oydan beri ishlatasiz?',
      patientAnswer_uz: 'Ba’zida ishlataman, aniq eslay olmayman.',
      isEssential: false,
      categoryLabel_uz: 'Gigiyena odati',
      why_uz: 'Profilaktika uchun foydali bo‘lsa-da, hozirgi og‘riqni aniqlashda ustuvor emas.',
    },
  ],
  decisionPrompt_uz:
    'Bemorning tishi sovuq va shirinda qisqa sanchib og‘riyapti, shish va isitma yo‘q. Keyingi eng to‘g‘ri qadam qaysi?',
  options: [
    {
      id: 'd1',
      label_uz:
        'Tishni ko‘zgu va zond bilan ko‘rib karies chuqurligini tekshirish, kerak bo‘lsa rentgen qilish va plomba bilan davolashni rejalash.',
      isBest: true,
      feedback_uz:
        'Ajoyib! Belgi va shish yo‘qligiga qarab to‘g‘ri diagnostika va tishni saqlab qoluvchi davoni tanladingiz.',
    },
    {
      id: 'd2',
      label_uz: 'Savol-javobdan keyin darhol tishni sug‘urib tashlash.',
      isBest: false,
      feedback_uz: 'Kariesli tishni ko‘pincha davolab saqlab qolish mumkin — sug‘urish eng oxirgi chora.',
    },
    {
      id: 'd3',
      label_uz: 'Tishni tekshirmasdan faqat issiq kompress qo‘yishni tavsiya qilish.',
      isBest: false,
      feedback_uz: 'Tish og‘rig‘ida issiq kompress yallig‘lanishni kuchaytirib yuborishi mumkin.',
    },
  ],
};
