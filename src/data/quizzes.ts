export interface InterestQuestion {
  id: string;
  question_uz: string;
  options: {
    id: string;
    label_uz: string;
    categorySlugs: string[];
  }[];
}

export interface MiniQuizQuestion {
  id: string;
  question_uz: string;
  options: {
    id: string;
    label_uz: string;
    points: number; // 2 = kuchli mos, 1 = o'rtacha, 0 = kamroq
  }[];
}

export const INTEREST_QUESTIONS: InterestQuestion[] = [
  {
    id: 'iq1',
    question_uz: 'Bo‘sh vaqtingizda qaysi mashg‘ulot sizni ko‘proq o‘ziga tortadi?',
    options: [
      { id: 'a', label_uz: 'Kompyuterda dastur, o‘yin yoki sayt tuzib ko‘rish', categorySlugs: ['it'] },
      { id: 'b', label_uz: 'Rasm chizish, poster bezash yoki video montaj qilish', categorySlugs: ['ijod'] },
      { id: 'c', label_uz: 'Odamlarning holini so‘rab, ularga yordam berish', categorySlugs: ['tibbiyot', 'talim'] },
      { id: 'd', label_uz: 'Biror mexanizm yoki buyumni qismlarga ajratib tuzatish', categorySlugs: ['muhandislik'] },
    ],
  },
  {
    id: 'iq2',
    question_uz: 'Maktabda qaysi fanlar sizga qiziqarliroq tuyuladi?',
    options: [
      { id: 'a', label_uz: 'Matematika va informatika', categorySlugs: ['it', 'biznes'] },
      { id: 'b', label_uz: 'Biologiya va kimyo', categorySlugs: ['tibbiyot', 'tabiat'] },
      { id: 'c', label_uz: 'Tasviriy san’at, adabiyot va musiqa', categorySlugs: ['ijod', 'talim'] },
      { id: 'd', label_uz: 'Tarix, huquq va jamiyatshunoslik', categorySlugs: ['huquq'] },
    ],
  },
  {
    id: 'iq3',
    question_uz: 'Maktab tadbiri tashkil qilinyapti. Qaysi vazifani tanlardingiz?',
    options: [
      { id: 'a', label_uz: 'Tadbir afisasi va chiroyli taklifnomalarini yasash', categorySlugs: ['ijod'] },
      { id: 'b', label_uz: 'Byudjet, mehmonlar ro‘yxati va vaqt jadvalini tuzish', categorySlugs: ['biznes'] },
      { id: 'c', label_uz: 'Mikrofon, proyektor va texnik jihozlarni ulash', categorySlugs: ['muhandislik', 'it'] },
      { id: 'd', label_uz: 'Ishtirokchilarni kutib olish va tartib-xavfsizlikka qarash', categorySlugs: ['huquq', 'tabiat'] },
    ],
  },
  {
    id: 'iq4',
    question_uz: 'Do‘stingiz sizga qaysi masalada ko‘proq murojaat qiladi?',
    options: [
      { id: 'a', label_uz: 'Telefon yoki kompyuterdagi muammoni hal qilishda', categorySlugs: ['it'] },
      { id: 'b', label_uz: 'Qiyin mavzuni sodda tilda tushuntirib berishda', categorySlugs: ['talim'] },
      { id: 'c', label_uz: 'Maslahat so‘rab, ichidagi dardini bo‘lishishda', categorySlugs: ['tibbiyot'] },
      { id: 'd', label_uz: 'Tortishuvda kim haq ekanini adolatli hal qilishda', categorySlugs: ['huquq'] },
    ],
  },
  {
    id: 'iq5',
    question_uz: 'Qanday muhitda ishlash sizga yoqadi?',
    options: [
      { id: 'a', label_uz: 'Zamonaviy ofis yoki uyda noutbuk qarshisida', categorySlugs: ['it', 'biznes'] },
      { id: 'b', label_uz: 'Tabiat qo‘ynida, sayohatda yoki ochiq havoda', categorySlugs: ['tabiat'] },
      { id: 'c', label_uz: 'Ustaxona, laboratoriya yoki qurilish maydonida', categorySlugs: ['muhandislik'] },
      { id: 'd', label_uz: 'Klinika, maktab yoki ko‘p odamlar orasida', categorySlugs: ['tibbiyot', 'talim'] },
    ],
  },
  {
    id: 'iq6',
    question_uz: 'Yangi loyiha boshlasangiz, birinchi nimadan boshlaysiz?',
    options: [
      { id: 'a', label_uz: 'Uning chizmasi yoki vizual ko‘rinishini tasavvur qilaman', categorySlugs: ['ijod', 'muhandislik'] },
      { id: 'b', label_uz: 'Qancha xarajat va foyda bo‘lishini hisoblayman', categorySlugs: ['biznes'] },
      { id: 'c', label_uz: 'Qadam-baqadam algoritm va reja yozaman', categorySlugs: ['it'] },
      { id: 'd', label_uz: 'Qonun-qoidasi va xavfsizlik tomonini tekshiraman', categorySlugs: ['huquq'] },
    ],
  },
  {
    id: 'iq7',
    question_uz: 'Quyidagi hujjatli filmlardan qaysi biri sizga qiziqroq?',
    options: [
      { id: 'a', label_uz: 'Inson tanasi va shifokorlar qanday hayot saqlashi haqida', categorySlugs: ['tibbiyot'] },
      { id: 'b', label_uz: 'Osmono‘par binolar va robotlar qanday qurilishi haqida', categorySlugs: ['muhandislik'] },
      { id: 'c', label_uz: 'Oddiy g‘oyadan katta kompaniya yaratganlar haqida', categorySlugs: ['biznes'] },
      { id: 'd', label_uz: 'Hayvonot olami, tog‘lar va ekologiya haqida', categorySlugs: ['tabiat'] },
    ],
  },
  {
    id: 'iq8',
    question_uz: 'Qiyin masala chiqsa, uni qanday yechasiz?',
    options: [
      { id: 'a', label_uz: 'Mayda qismlarga bo‘lib, har birini mantiqan tekshiraman', categorySlugs: ['it', 'muhandislik'] },
      { id: 'b', label_uz: 'Kitob yoki maqoladan o‘qib, boshqalarga ham o‘rgataman', categorySlugs: ['talim'] },
      { id: 'c', label_uz: 'Yangicha, hech kim o‘ylamagan ijodiy yo‘l qidiraman', categorySlugs: ['ijod'] },
      { id: 'd', label_uz: 'Barcha dalil va faktlarni stolga qo‘yib solishtiraman', categorySlugs: ['huquq', 'biznes'] },
    ],
  },
  {
    id: 'iq9',
    question_uz: 'Siz uchun eng katta quvonch nima?',
    options: [
      { id: 'a', label_uz: 'Bemor tuzalib, rahmat aytishi', categorySlugs: ['tibbiyot'] },
      { id: 'b', label_uz: 'O‘quvchi tushunmagan narsani tushunib ko‘zlari yonishi', categorySlugs: ['talim'] },
      { id: 'c', label_uz: 'O‘zingiz yasagan narsa ishga tushib ketishi', categorySlugs: ['it', 'muhandislik'] },
      { id: 'd', label_uz: 'Odamlar siz tayyorlagan rasm, film yoki taomdan zavqlanishi', categorySlugs: ['ijod', 'tabiat'] },
    ],
  },
  {
    id: 'iq10',
    question_uz: 'Chet tillarini o‘rganishga munosabatingiz qanday?',
    options: [
      { id: 'a', label_uz: 'Juda yoqadi — tarjima qilish va muloqot qilishni xohlayman', categorySlugs: ['talim', 'tabiat'] },
      { id: 'b', label_uz: 'Texnologiya va dasturlash uchun kerak deb o‘rganaman', categorySlugs: ['it'] },
      { id: 'c', label_uz: 'Xalqaro biznes va hamkorlar bilan ishlash uchun foydali', categorySlugs: ['biznes'] },
      { id: 'd', label_uz: 'Ko‘proq amaliy fanlar yoki ijod menga yaqinroq', categorySlugs: ['muhandislik', 'ijod'] },
    ],
  },
  {
    id: 'iq11',
    question_uz: 'Qaysi xislatingizni eng kuchli deb bilasiz?',
    options: [
      { id: 'a', label_uz: 'Mayda detallarga ham e’tiborli va sabrli ekanimni', categorySlugs: ['tibbiyot', 'biznes'] },
      { id: 'b', label_uz: 'Jasorat va qat’iyat bilan tartib o‘rnata olishimni', categorySlugs: ['huquq'] },
      { id: 'c', label_uz: 'Tasavvurim boyligi va rang-shakl hissimni', categorySlugs: ['ijod'] },
      { id: 'd', label_uz: 'Tabiat va tirik jonzotlarga mehrimni', categorySlugs: ['tabiat'] },
    ],
  },
  {
    id: 'iq12',
    question_uz: 'Jamoaviy o‘yinda qaysi rolni olasiz?',
    options: [
      { id: 'a', label_uz: 'Strategiya tuzuvchi sardor', categorySlugs: ['biznes', 'huquq'] },
      { id: 'b', label_uz: 'Asosiy ijrochi va texnik tayanch', categorySlugs: ['it', 'muhandislik'] },
      { id: 'c', label_uz: 'Jamoani ruhlantiruvchi va birlashtiruvchi', categorySlugs: ['talim', 'tibbiyot'] },
      { id: 'd', label_uz: 'Kutilmagan g‘oya beruvchi ijodkor', categorySlugs: ['ijod'] },
    ],
  },
  {
    id: 'iq13',
    question_uz: 'Qaysi asbob yoki qurol qo‘lingizda bo‘lsa o‘zingizni erkin his qilasiz?',
    options: [
      { id: 'a', label_uz: 'Klaviatura va kod muharriri', categorySlugs: ['it'] },
      { id: 'b', label_uz: 'Planshet, qalam yoki fotoapparat', categorySlugs: ['ijod'] },
      { id: 'c', label_uz: 'Mikroskop, lupa yoki tibbiy asbob', categorySlugs: ['tibbiyot', 'tabiat'] },
      { id: 'd', label_uz: 'Chizg‘ich, multimetrdan tortib konstruktorlargacha', categorySlugs: ['muhandislik'] },
    ],
  },
  {
    id: 'iq14',
    question_uz: 'Kelajakda qanday muammoni hal qilishni xohlardingiz?',
    options: [
      { id: 'a', label_uz: 'Odamlarning hayotini osonlashtiradigan aqlli ilova yaratish', categorySlugs: ['it'] },
      { id: 'b', label_uz: 'Toza havo, suv va yashil tabiatni saqlab qolish', categorySlugs: ['tabiat'] },
      { id: 'c', label_uz: 'Adolatni tiklash va insonlarni xavfdan asrash', categorySlugs: ['huquq'] },
      { id: 'd', label_uz: 'Sifatli ta’lim va yangi ish o‘rinlari ochish', categorySlugs: ['talim', 'biznes'] },
    ],
  },
  {
    id: 'iq15',
    question_uz: 'Agar ertaga bir kun haqiqiy ishga chiqish imkoni bo‘lsa, qayerga borardingiz?',
    options: [
      { id: 'a', label_uz: 'IT kompaniya yoki robototexnika laboratoriyasiga', categorySlugs: ['it', 'muhandislik'] },
      { id: 'b', label_uz: 'Zamonaviy klinika yoki stomatologiya markaziga', categorySlugs: ['tibbiyot'] },
      { id: 'c', label_uz: 'Dizayn studiyasi yoki kino suratga olish maydoniga', categorySlugs: ['ijod'] },
      { id: 'd', label_uz: 'Sud zali, bank yoki katta biznes ofisiga', categorySlugs: ['huquq', 'biznes'] },
    ],
  },
];

// Har bir toifaga 5 savoldan iborat mini-testlar (8 x 5 = 40 ta savol)
export const CATEGORY_MINI_QUIZZES: Record<string, MiniQuizQuestion[]> = {
  it: [
    {
      id: 'mit1',
      question_uz: 'Dasturda xato chiqsa va 30 daqiqa ishlamasa, o‘zingizni qanday tutasiz?',
      options: [
        { id: 'a', label_uz: 'Sabr bilan qator-qator tekshirib sababini topaman', points: 2 },
        { id: 'b', label_uz: 'Biroz asabiylashaman, lekin yordam so‘rab davom etaman', points: 1 },
        { id: 'c', label_uz: 'Tez zerikib boshqa ishga o‘tib ketaman', points: 0 },
      ],
    },
    {
      id: 'mit2',
      question_uz: 'Mantiqiy jumboqlar va algoritm masalalarini yechish sizga yoqadimi?',
      options: [
        { id: 'a', label_uz: 'Ha, juda qiziq — o‘yin kabi ko‘rinadi', points: 2 },
        { id: 'b', label_uz: 'O‘rtacha, unchalik qiyin bo‘lmasa', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, menga ko‘proq jonli suhbat yoqadi', points: 0 },
      ],
    },
    {
      id: 'mit3',
      question_uz: 'Kuniga 4–5 soat diqqatni jamlab kompyuterda ishlashga tayyormisiz?',
      options: [
        { id: 'a', label_uz: 'Ha, tanaffuslar bilan bemalol ishlay olaman', points: 2 },
        { id: 'b', label_uz: 'Ba’zida charchayman, lekin uddalayman', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, ko‘p harakatda bo‘lishni xohlayman', points: 0 },
      ],
    },
    {
      id: 'mit4',
      question_uz: 'IT da texnologiyalar har yili yangilanadi. Doim o‘qib turish sizga qanday?',
      options: [
        { id: 'a', label_uz: 'Zo‘r! Yangi narsalarni sinab ko‘rishni yaxshi ko‘raman', points: 2 },
        { id: 'b', label_uz: 'Zarur bo‘lganda o‘rganaman', points: 1 },
        { id: 'c', label_uz: 'Bir marta o‘rganib, o‘zgarmas ish qilishni ma’qul ko‘raman', points: 0 },
      ],
    },
    {
      id: 'mit5',
      question_uz: 'Ingliz tilidagi qisqa ko‘rsatmalarni o‘qib tushunishga harakat qilasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, hozirdan o‘rganib boryapman', points: 2 },
        { id: 'b', label_uz: 'Tarjimon yordamida o‘qiyman', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, ingliz tilini umuman xohlamayman', points: 0 },
      ],
    },
  ],
  tibbiyot: [
    {
      id: 'mtib1',
      question_uz: 'Biologiya va inson tanasi qanday ishlashini o‘rganish sizga qiziqmi?',
      options: [
        { id: 'a', label_uz: 'Ha, eng sevimli mavzularimdan biri', points: 2 },
        { id: 'b', label_uz: 'Yomon emas, lekin ko‘p yodlash kerak', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, qiziqmayman', points: 0 },
      ],
    },
    {
      id: 'mtib2',
      question_uz: 'Tibbiyotda o‘qish odatda 5–8 yil davom etadi. Bunga sabringiz yetadimi?',
      options: [
        { id: 'a', label_uz: 'Ha, haqiqiy mutaxassis bo‘lish uchun tayyorman', points: 2 },
        { id: 'b', label_uz: 'O‘ylab ko‘rishim kerak', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, tezroq ishga kirishni xohlayman', points: 0 },
      ],
    },
    {
      id: 'mtib3',
      question_uz: 'Kasallangan yoki qo‘rqqan odamni xotirjam tinglab yupata olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, odamlarga mehr bilan qarash tabiatimda bor', points: 2 },
        { id: 'b', label_uz: 'Harakat qilaman', points: 1 },
        { id: 'c', label_uz: 'Odamlar shikoyatini ko‘p eshitish og‘irlik qiladi', points: 0 },
      ],
    },
    {
      id: 'mtib4',
      question_uz: 'Qon yoki jarohatni ko‘rganda o‘zingizni qanday his qilasiz?',
      options: [
        { id: 'a', label_uz: 'Xotirjam qolib yordam bera olaman', points: 2 },
        { id: 'b', label_uz: 'Biroz noqulay bo‘ladi, lekin ko‘nikaman', points: 1 },
        { id: 'c', label_uz: 'Umuman ko‘ra olmayman', points: 0 },
      ],
    },
    {
      id: 'mtib5',
      question_uz: 'Kichik detallarda ham o‘ta aniq va tartibli bo‘lish sizga mosmi?',
      options: [
        { id: 'a', label_uz: 'Ha, aniqlik menga xos', points: 2 },
        { id: 'b', label_uz: 'Ba’zida shoshilib qolaman', points: 1 },
        { id: 'c', label_uz: 'Mayda detallar meni charchatadi', points: 0 },
      ],
    },
  ],
  ijod: [
    {
      id: 'mij1',
      question_uz: 'Atrofdagi ranglar, shriftlar yoki kiyim uslublariga e’tibor berasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, har doim chiroyli uyg‘unlikni sezaman', points: 2 },
        { id: 'b', label_uz: 'Ba’zida e’tibor beraman', points: 1 },
        { id: 'c', label_uz: 'Deyarli ahamiyat bermayman', points: 0 },
      ],
    },
    {
      id: 'mij2',
      question_uz: 'Buyurtmachi sizning ishingizni 3 marta o‘zgartirishni so‘rasa nima qilasiz?',
      options: [
        { id: 'a', label_uz: 'Sabr bilan yaxshiroq variantini yarataman', points: 2 },
        { id: 'b', label_uz: 'Biroz ranjiyman, lekin tugataman', points: 1 },
        { id: 'c', label_uz: 'G‘azablanib ishni tashlab qo‘yaman', points: 0 },
      ],
    },
    {
      id: 'mij3',
      question_uz: 'Oddiy mavzudan yangi g‘oya yoki hikoya o‘ylab topish osonmi?',
      options: [
        { id: 'a', label_uz: 'Ha, miyamga darhol bir nechta g‘oya keladi', points: 2 },
        { id: 'b', label_uz: 'Namuna ko‘rsam o‘ylab topaman', points: 1 },
        { id: 'c', label_uz: 'Aniq qoida bo‘yicha ishlash osonroq', points: 0 },
      ],
    },
    {
      id: 'mij4',
      question_uz: 'Ishingizni boshqalarga ko‘rsatish va tanqid eshitishga tayyormisiz?',
      options: [
        { id: 'a', label_uz: 'Ha, foydali tanqid meni kuchaytiradi', points: 2 },
        { id: 'b', label_uz: 'Biroz hayajonlanaman, lekin tinglayman', points: 1 },
        { id: 'c', label_uz: 'Tanqidni yoqtirmayman', points: 0 },
      ],
    },
    {
      id: 'mij5',
      question_uz: 'Dizayn, foto yoki video dasturlarini mustaqil sinab ko‘rganmisiz?',
      options: [
        { id: 'a', label_uz: 'Ha, muntazam qiziqib yasab turaman', points: 2 },
        { id: 'b', label_uz: 'Bir-ikki marta urinib ko‘rganman', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, qiziqmaganman', points: 0 },
      ],
    },
  ],
  muhandislik: [
    {
      id: 'mmuh1',
      question_uz: 'Buzilgan narsa ichida nima borligini ko‘rib tuzatish sizni qiziqtiradimi?',
      options: [
        { id: 'a', label_uz: 'Ha, bolalikdan ochib ko‘rishni yaxshi ko‘raman', points: 2 },
        { id: 'b', label_uz: 'Ba’zan qiziqaman', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, texnikaga qo‘l urmayman', points: 0 },
      ],
    },
    {
      id: 'mmuh2',
      question_uz: 'Fizika va geometriya masalalarini chizma chizib tushunish osonmi?',
      options: [
        { id: 'a', label_uz: 'Ha, tasavvurimda darhol jonlanadi', points: 2 },
        { id: 'b', label_uz: 'Tushuntirib berilsa uddalayman', points: 1 },
        { id: 'c', label_uz: 'Chizma va formulalar menga qiyin', points: 0 },
      ],
    },
    {
      id: 'mmuh3',
      question_uz: 'Qurilish maydoni yoki ustaxonada amaliy ishlashga munosabatingiz qanday?',
      options: [
        { id: 'a', label_uz: 'Qo‘lim bilan real natija yaratish yoqadi', points: 2 },
        { id: 'b', label_uz: 'Ko‘proq loyiha chizish qulayroq', points: 1 },
        { id: 'c', label_uz: 'Faqat toza ofisda ishlashni xohlayman', points: 0 },
      ],
    },
    {
      id: 'mmuh4',
      question_uz: 'O‘lcham va hisob-kitoblarda millimetr aniqlikni saqlay olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, o‘lchab keyin kesish qoidam', points: 2 },
        { id: 'b', label_uz: 'Diqqat qilsam bo‘ladi', points: 1 },
        { id: 'c', label_uz: 'Taxminan qilishni yoqtiraman', points: 0 },
      ],
    },
    {
      id: 'mmuh5',
      question_uz: 'Xavfsizlik qoidalariga qat’iy amal qilishga tayyormisiz?',
      options: [
        { id: 'a', label_uz: 'Albatta, xavfsizlik birinchi o‘rinda', points: 2 },
        { id: 'b', label_uz: 'Ha, o‘rganib olaman', points: 1 },
        { id: 'c', label_uz: 'Qoidalar menga cheklovdek tuyuladi', points: 0 },
      ],
    },
  ],
  talim: [
    {
      id: 'mtal1',
      question_uz: 'Biror kishi mavzuni 3 marta tushunmasa ham, boshqacha yo‘l bilan tushuntira olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, misol topib sodda qilib tushuntiraman', points: 2 },
        { id: 'b', label_uz: 'Sabr qilishga urinaman', points: 1 },
        { id: 'c', label_uz: 'Tez jahlim chiqadi', points: 0 },
      ],
    },
    {
      id: 'mtal2',
      question_uz: 'Kichik yoshdagi bolalar yoki sinfdoshlar bilan til topishish osonmi?',
      options: [
        { id: 'a', label_uz: 'Ha, hamma bilan tez do‘stlashaman', points: 2 },
        { id: 'b', label_uz: 'Faqat yaqinlarim bilan erkinman', points: 1 },
        { id: 'c', label_uz: 'Yolg‘iz ishlash menga qulayroq', points: 0 },
      ],
    },
    {
      id: 'mtal3',
      question_uz: 'Yangi kitob o‘qib, undan olgan bilimingizni bo‘lishishni yoqtirasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, bilganimni aytib berish zavq beradi', points: 2 },
        { id: 'b', label_uz: 'Ba’zida ulashaman', points: 1 },
        { id: 'c', label_uz: 'O‘zim bilib qo‘ya qolaman', points: 0 },
      ],
    },
    {
      id: 'mtal4',
      question_uz: 'Ko‘pchilik oldida chiqib gapirish sizga qanday?',
      options: [
        { id: 'a', label_uz: 'Erkin va ishonch bilan gapira olaman', points: 2 },
        { id: 'b', label_uz: 'Boshida hayajon bo‘ladi, keyin o‘tib ketadi', points: 1 },
        { id: 'c', label_uz: 'Auditoriya oldida gapirishni istamayman', points: 0 },
      ],
    },
    {
      id: 'mtal5',
      question_uz: 'Boshqalarning muvaffaqiyatidan o‘zingiznikidek quvonib ketasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, shogirdim yutsa juda faxrlanaman', points: 2 },
        { id: 'b', label_uz: 'Albatta, xursand bo‘laman', points: 1 },
        { id: 'c', label_uz: 'Ko‘proq o‘z natijamga qarayman', points: 0 },
      ],
    },
  ],
  biznes: [
    {
      id: 'mbiz1',
      question_uz: 'Maktabda kichik yarmarka yoki loyiha qilib daromad/foyda hisoblaganmisiz?',
      options: [
        { id: 'a', label_uz: 'Ha, sotish va tashkil qilish menga yoqadi', points: 2 },
        { id: 'b', label_uz: 'Qatnashganman, lekin rahbarlik qilmaganman', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, qiziqmaganman', points: 0 },
      ],
    },
    {
      id: 'mbiz2',
      question_uz: 'Odamlarni bir g‘oyaga ishontirish va muzokara olib borish sizga yoqadimi?',
      options: [
        { id: 'a', label_uz: 'Ha, kelishuv topishda chaqqonman', points: 2 },
        { id: 'b', label_uz: 'Kerak bo‘lsa gaplashaman', points: 1 },
        { id: 'c', label_uz: 'Muzokara menga yoqimsiz tuyuladi', points: 0 },
      ],
    },
    {
      id: 'mbiz3',
      question_uz: 'Raqamlar, jadvallar va xarajat-foyda hisobiga qiziqasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, pul va raqamlar tartibini yaxshi ko‘raman', points: 2 },
        { id: 'b', label_uz: 'Oddiy hisob-kitobni uddalayman', points: 1 },
        { id: 'c', label_uz: 'Raqamlardan uzoqroq yurishni xohlayman', points: 0 },
      ],
    },
    {
      id: 'mbiz4',
      question_uz: 'Rejangiz birinchi urinishda o‘xshamasa nima qilasiz?',
      options: [
        { id: 'a', label_uz: 'Xatoni tahlil qilib, yangi usulda qayta urinib ko‘raman', points: 2 },
        { id: 'b', label_uz: 'Biroz tanaffus olib o‘ylab ko‘raman', points: 1 },
        { id: 'c', label_uz: 'Tavakkal qilishni istamayman', points: 0 },
      ],
    },
    {
      id: 'mbiz5',
      question_uz: 'Jamoa ishini taqsimlab, hamma vaqtida ulgurishiga boshchilik qila olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, tashkilotchilik menga juda mos', points: 2 },
        { id: 'b', label_uz: 'Kichik guruhda eplayman', points: 1 },
        { id: 'c', label_uz: 'Faqat o‘z qismim uchun javob berish yaxshi', points: 0 },
      ],
    },
  ],
  huquq: [
    {
      id: 'mhuq1',
      question_uz: 'Noqonuniy yoki adolatsiz holatni ko‘rsangiz darhol himoyaga turasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, adolat va qoidalar buzilishiga jim turolmayman', points: 2 },
        { id: 'b', label_uz: 'Vaziyatga qarab harakat qilaman', points: 1 },
        { id: 'c', label_uz: 'Aralashmaslikni ma’qul ko‘raman', points: 0 },
      ],
    },
    {
      id: 'mhuq2',
      question_uz: 'Katta matnli hujjatlar va qonunlarni diqqat bilan o‘qish sizga qanday?',
      options: [
        { id: 'a', label_uz: 'Qiziq — mayda bandlardagi ma’noni topishni bilaman', points: 2 },
        { id: 'b', label_uz: 'Zarur bo‘lsa o‘qiyman', points: 1 },
        { id: 'c', label_uz: 'Uzoq matn o‘qish meni zeriktiradi', points: 0 },
      ],
    },
    {
      id: 'mhuq3',
      question_uz: 'Stressli vaziyatda hissiyotga berilmay xolis qaror chiqara olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, sovuqqonlik bilan faktlarga qarayman', points: 2 },
        { id: 'b', label_uz: 'Harakat qilaman', points: 1 },
        { id: 'c', label_uz: 'Tez hayajonga tushaman', points: 0 },
      ],
    },
    {
      id: 'mhuq4',
      question_uz: 'Fikringizni dalillar bilan chiroyli isbotlab bera olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, bahs va munozarada kuchliman', points: 2 },
        { id: 'b', label_uz: 'Yozma ravishda yaxshiroq tushuntiraman', points: 1 },
        { id: 'c', label_uz: 'Tortishishni yoqtirmayman', points: 0 },
      ],
    },
    {
      id: 'mhuq5',
      question_uz: 'Qat’iy intizom va xizmat mas’uliyatiga tayyormisiz?',
      options: [
        { id: 'a', label_uz: 'Ha, tartib va intizom meni kuchaytiradi', points: 2 },
        { id: 'b', label_uz: 'Ha, moslasha olaman', points: 1 },
        { id: 'c', label_uz: 'Erkin jadvalni xohlayman', points: 0 },
      ],
    },
  ],
  tabiat: [
    {
      id: 'mtab1',
      question_uz: 'O‘simliklar, hayvonlar yoki atrof-muhitga g‘amxo‘rlik qilish sizga zavq beradimi?',
      options: [
        { id: 'a', label_uz: 'Ha, tabiat bilan ishlash menga kuch beradi', points: 2 },
        { id: 'b', label_uz: 'Yoqadi, lekin hobbi sifatida', points: 1 },
        { id: 'c', label_uz: 'Qiziqmayman', points: 0 },
      ],
    },
    {
      id: 'mtab2',
      question_uz: 'Kuningizni ofisda emas, harakatda, sayohatda yoki dalada o‘tkazish qanday?',
      options: [
        { id: 'a', label_uz: 'Ajoyib! Bir joyda o‘tirish menga emas', points: 2 },
        { id: 'b', label_uz: 'Aralash bo‘lsa yaxshi', points: 1 },
        { id: 'c', label_uz: 'Issiq-sovuqda ko‘chada yurish qiyin', points: 0 },
      ],
    },
    {
      id: 'mtab3',
      question_uz: 'Odamlarga xizmat ko‘rsatish (taom, sayohat, parvarish) sizga yoqadimi?',
      options: [
        { id: 'a', label_uz: 'Ha, mehmonlarni xursand qilish yoqadi', points: 2 },
        { id: 'b', label_uz: 'O‘rtacha', points: 1 },
        { id: 'c', label_uz: 'Yo‘q, boshqacha ish izlayman', points: 0 },
      ],
    },
    {
      id: 'mtab4',
      question_uz: 'Geografiya, biologiya yoki pazandalik kabi yo‘nalishlar sizga yaqinmi?',
      options: [
        { id: 'a', label_uz: 'Ha, bu sohalarda ko‘p narsa bilaman', points: 2 },
        { id: 'b', label_uz: 'Qiziqib o‘qib turaman', points: 1 },
        { id: 'c', label_uz: 'Unchalik emas', points: 0 },
      ],
    },
    {
      id: 'mtab5',
      question_uz: 'Ob-havo yoki kutilmagan vaziyat o‘zgarganda tez moslasha olasizmi?',
      options: [
        { id: 'a', label_uz: 'Ha, har qanday sharoitda yechim topaman', points: 2 },
        { id: 'b', label_uz: 'Vaqt kerak bo‘ladi, lekin moslashaman', points: 1 },
        { id: 'c', label_uz: 'Doimiy bir xil sharoitni afzal ko‘raman', points: 0 },
      ],
    },
  ],
};

export function calculateTopCategories(answers: Record<string, string[]>): {
  categorySlug: string;
  count: number;
}[] {
  const counts = new Map<string, number>();
  Object.values(answers).forEach((slugs) => {
    slugs.forEach((slug) => {
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    });
  });

  return Array.from(counts.entries())
    .map(([categorySlug, count]) => ({ categorySlug, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
}
