import {
  ArtworkTheme,
  CharacterCredit,
  Episode,
  MangaChapter,
  MangaCoverVolume,
  MediaTitle,
} from '../types/media';

function createAnimeEpisodes(
  prefix: string,
  count: number,
  titlesAr: string[],
  titlesEn: string[],
  titlesJp: string[],
  characterIds: string[]
): Episode[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const ar = titlesAr[idx] ?? `الفصل القرمزي ${num}`;
    const en = titlesEn[idx] ?? `Crimson Act ${num}`;
    const jp = titlesJp[idx] ?? `第${num}幕・紅の記憶`;
    const featured =
      characterIds.length > 0
        ? [characterIds[idx % characterIds.length], characterIds[(idx + 1) % characterIds.length]].filter(
            (v, i, a) => a.indexOf(v) === i
          )
        : [];
    return {
      id: `${prefix}-ep-${num}`,
      number: num,
      titleAr: ar,
      titleEn: en,
      titleJp: jp,
      durationMinutes: 24,
      releaseDate: `2025-0${Math.min(9, Math.floor(idx / 2) + 1)}-${String((idx % 20) + 10).padStart(2, '0')}`,
      synopsis: `في الحلقة ${num} بعنوان «${ar}»، تتكشف خيوط جديدة من الصراع الخفي وسط تصاعد التوتر بين العشائر والحقائق المدفونة منذ قرون، مع تحول مصيري في مسار الشخصيات الرئيسية.`,
      featuredCharacterIds: featured,
    };
  });
}

function createMangaChapters(
  prefix: string,
  count: number,
  titlesAr: string[],
  titlesEn: string[],
  titlesJp: string[]
): MangaChapter[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const ar = titlesAr[idx] ?? `أثر الحبر ${num}`;
    const en = titlesEn[idx] ?? `Ink Trace ${num}`;
    const jp = titlesJp[idx] ?? `第${num}話・墨の軌跡`;
    return {
      id: `${prefix}-ch-${num}`,
      number: num,
      titleAr: ar,
      titleEn: en,
      titleJp: jp,
      releaseDate: `2025-0${Math.min(9, Math.floor(idx / 2) + 2)}-${String((idx % 18) + 11).padStart(2, '0')}`,
      pagesCount: 28 + ((idx * 3) % 14),
      synopsis: `يستكمل الفصل ${num} «${ar}» الأحداث مباشرة عند العتبة الفاصلة بين الذاكرة والواقع، كاشفاً عن سرٍ جديد يربط المخطوطات القديمة بالشخصيات الرئيسية.`,
    };
  });
}

function buildVolumes(
  baseTitle: string,
  count: number,
  theme: ArtworkTheme,
  primaryCover?: string,
  altCover?: string
): MangaCoverVolume[] {
  const editions = ['الطبعة الأولى المحدودة', 'طبعة المقتنين', 'الطبعة القياسية', 'طبعة الذكرى الخاصة'];
  return Array.from({ length: count }, (_, idx) => {
    const vol = idx + 1;
    return {
      volumeNumber: vol,
      titleAr: `${baseTitle} — المجلد ${vol}`,
      releaseDate: `202${idx < 2 ? '4' : '5'}-0${Math.min(9, vol * 2)}-15`,
      editionLabel: editions[idx % editions.length],
      coverImage: idx === 0 ? primaryCover : idx === 1 ? altCover : undefined,
      theme,
    };
  });
}

export const ALL_GENRES = [
  'الكل',
  'أكشن',
  'فانتازيا مظلمة',
  'غموض',
  'دراما',
  'ساينين',
  'تاريخي',
  'فنون قتالية',
  'خيال علمي',
];

const CHARS_KURENAI: CharacterCredit[] = [
  {
    id: 'kenji-kurogane',
    nameAr: 'كينجي كوروغاني',
    nameJp: '黒鉄 賢治',
    role: 'رئيسي',
    briefNote: 'سيافٌ متجول يحمل نصل القيقب الملعون ويبحث عن أثر عشيرته المفقودة.',
    voiceActor: { nameAr: 'كينجيرو تسودا', nameJp: '津田健次郎', language: 'اليابانية' },
  },
  {
    id: 'aiko-shirakawa',
    nameAr: 'آيكو شيراكاوا',
    nameJp: '白川 愛子',
    role: 'رئيسي',
    briefNote: 'حارسة أرشيف المعبد الجبلي والوحيدة القادرة على قراءة نقوش الحديد القديم.',
    voiceActor: { nameAr: 'ساوري هايامي', nameJp: '早見沙織', language: 'اليابانية' },
  },
  {
    id: 'renji-tadashi',
    nameAr: 'رينجي تاداشي',
    nameJp: '正 蓮二',
    role: 'ثانوي',
    briefNote: 'حدّاد أعمى يصوغ الشفرات السرية في أعالي وادي الضباب.',
    voiceActor: { nameAr: 'هوتشو أوتسوكا', nameJp: '大塚芳忠', language: 'اليابانية' },
  },
  {
    id: 'kagura-shibata',
    nameAr: 'كاغورا شيباتا',
    nameJp: '柴田 神楽',
    role: 'ثانوي',
    briefNote: 'قائدة الحرس الإمبراطوري المكلفة بمصادرة الأنصال الأثرية.',
    voiceActor: { nameAr: 'ميوكي ساواشيرو', nameJp: '沢城みゆき', language: 'اليابانية' },
  },
];

const CHARS_ABYSS: CharacterCredit[] = [
  {
    id: 'haruto-celest',
    nameAr: 'هاروتو مينامي',
    nameJp: '南 ハルト',
    role: 'رئيسي',
    briefNote: 'ملاح سُفن السحاب الشاب الذي ورث بوصلة الأوبسيديان.',
    voiceActor: { nameAr: 'كوكي أوتشياما', nameJp: '内山昂輝', language: 'اليابانية' },
  },
  {
    id: 'lyra-solaris',
    nameAr: 'ليرا سولاريس',
    nameJp: 'リラ・ソラリス',
    role: 'رئيسي',
    briefNote: 'أمينة خرائط السماء المفقودة داخل القلعة المعلقة.',
    voiceActor: { nameAr: 'كانا هانازاوا', nameJp: '花澤香菜', language: 'اليابانية' },
  },
  {
    id: 'solomon-vael',
    nameAr: 'سليمان فايل',
    nameJp: 'ソロモン・ヴェイル',
    role: 'ثانوي',
    briefNote: 'أحد الناجين القلائل من بعثة الصعود الأولى قبل عشرين عاماً.',
    voiceActor: { nameAr: 'تاكاهيرو ساكوراي', nameJp: '櫻井孝宏', language: 'اليابانية' },
  },
];

const CHARS_NOIR: CharacterCredit[] = [
  {
    id: 'shinichi-kurosawa',
    nameAr: 'شينيتشي كوروساوا',
    nameJp: '黒沢 真一',
    role: 'رئيسي',
    briefNote: 'محقق سابق يتتبع قضايا الفوانيس الحمراء في أحياء كيوتو الممطرة.',
    voiceActor: { nameAr: 'جونيتشي سوابي', nameJp: '諏訪部順一', language: 'اليابانية' },
  },
  {
    id: 'fumiko-asagiri',
    nameAr: 'فوميكو أساغيري',
    nameJp: '朝霧 文子',
    role: 'رئيسي',
    briefNote: 'خطاطة شابة تفك رموز القصائد المشفرة المتروكة في مسارح الجرائم.',
    voiceActor: { nameAr: 'مايا ساكاموتو', nameJp: '坂本真綾', language: 'اليابانية' },
  },
  {
    id: 'goro-taniguchi',
    nameAr: 'غورو تانيغوتشي',
    nameJp: '谷口 五郎',
    role: 'ثانوي',
    briefNote: 'مخبر مسن يدير متجر الشاي في الزقاق السابع.',
    voiceActor: { nameAr: 'تشو', nameJp: 'チョー', language: 'اليابانية' },
  },
];

export const MEDIA_CATALOG: MediaTitle[] = [
  {
    id: 'kurenai-blade',
    type: 'anime',
    formatLabel: 'مسلسل أنمي',
    titleAr: 'نصل القيقب القرمزي',
    titleEn: 'Crimson Maple Blade',
    titleRomaji: 'Akane no Momiji Yaiba',
    titleJp: { romaji: 'Akane no Momiji Yaiba', native: '茜の紅葉刃' },
    synopsis:
      'في شتاء حقبة إيدو المتأخرة، يجوب سيافٌ فاقدٌ لاسمه قرى الضباب بحثاً عن الحداد الذي صاغ نصل اللعنة، ليواجه إرث عشيرته المفقودة وسط خيانات البلاط.',
    year: 2025,
    status: 'ongoing',
    rating: 9.5,
    popularityRank: 1,
    genres: ['أكشن', 'فانتازيا مظلمة', 'تاريخي', 'دراما'],
    creatorOrStudio: 'Ufotable × Studio Kurenai',
    serializationOrNetwork: 'بث حصري موسمي',
    broadcastSchedule: 'كل أحد • 23:00 JST',
    airedRange: { from: '12 يناير 2025', to: null },
    credits: {
      studio: 'Ufotable × Studio Kurenai',
      originalAuthors: ['توشيرو أوكازاكي (岡崎敏郎)'],
      mangaWriters: ['سوزوكي ميزونو (رسم)', 'توشيرو أوكازاكي (قصة)'],
    },
    characters: CHARS_KURENAI,
    mangaCovers: buildVolumes(
      'نصل القيقب القرمزي',
      4,
      'crimson_blade',
      '/src/assets/images/cover_iron_lotus_1796342946749.jpg',
      '/src/assets/images/hero_crimson_blade_1796342945420.jpg'
    ),
    coverImage: '/src/assets/images/cover_iron_lotus_1796342946749.jpg',
    bannerImage: '/src/assets/images/hero_crimson_blade_1796342945420.jpg',
    artworkTheme: 'crimson_blade',
    isFeatured: true,
    isTrending: true,
    totalCount: 12,
    episodes: createAnimeEpisodes(
      'kurenai-blade',
      12,
      [
        'جسر الضباب والقيقب',
        'رماد القرية المنسية',
        'عهد الحداد الأعمى',
        'رقصة الشفرات الفضية',
        'ثمن السكون',
        'معبد الفوانيس المنطفئة',
        'رسالة من الظل',
        'مبارزة تحت المطر',
        'انكسار الدرع الذهبي',
        'ذاكرة الدم القديم',
        'بوابة السماء القرمزية',
        'الفجر الذي لا يغيب',
      ],
      [
        'Bridge of Mist and Maple',
        'Ashes of the Forgotten Village',
        'Oath of the Blind Smith',
        'Dance of Silver Edges',
        'The Price of Stillness',
        'Shrine of Snuffed Lanterns',
        'Letter from the Shadow',
        'Duel Beneath the Rain',
        'Shattered Golden Armor',
        'Memory of Ancient Blood',
        'Gate of the Crimson Sky',
        'The Unsetting Dawn',
      ],
      [
        '霧と紅葉の橋',
        '忘れられた村の灰',
        '盲目の鍛冶師の誓い',
        '銀刃の舞',
        '静寂の代償',
        '消えた灯籠の社',
        '影からの手紙',
        '雨中の決闘',
        '砕けた黄金の鎧',
        '古き血の記憶',
        '紅空の門',
        '沈まぬ暁',
      ],
      CHARS_KURENAI.map((c) => c.id)
    ),
  },
  {
    id: 'abyss-chronicles',
    type: 'anime',
    formatLabel: 'مسلسل أنمي',
    titleAr: 'سجلات القلعة المعلقة',
    titleEn: 'Chronicles of the Obsidian Citadel',
    titleRomaji: 'Kokuen no Shiro Senki',
    titleJp: { romaji: 'Kokuen no Shiro Senki', native: '黒曜の城戦記' },
    synopsis:
      'فوق بحرٍ لا ينتهي من السحب الكهرمانية، تطفو قلعة حجرية لم يعد منها مستكشف واحد. ينطلق ملاحٌ شاب برفقة أرشيفٍ محرم لفك شفرة البرج المضيء.',
    year: 2025,
    status: 'ongoing',
    rating: 9.3,
    popularityRank: 2,
    genres: ['فانتازيا مظلمة', 'غموض', 'دراما'],
    creatorOrStudio: 'Madhouse Nocturne',
    serializationOrNetwork: 'موسم الخريف',
    broadcastSchedule: 'كل خميس • 22:30 JST',
    airedRange: { from: '6 فبراير 2025', to: null },
    credits: {
      studio: 'Madhouse Nocturne',
      originalAuthors: ['يوكي تاكاناشي (高梨勇気)'],
      mangaWriters: ['هيروشي كاميدا'],
    },
    characters: CHARS_ABYSS,
    mangaCovers: buildVolumes(
      'سجلات القلعة المعلقة',
      3,
      'abyss_citadel',
      '/src/assets/images/cover_abyss_chronicles_1796342945587.jpg'
    ),
    coverImage: '/src/assets/images/cover_abyss_chronicles_1796342945587.jpg',
    bannerImage: '/src/assets/images/cover_abyss_chronicles_1796342945587.jpg',
    artworkTheme: 'abyss_citadel',
    isFeatured: true,
    isTrending: true,
    totalCount: 12,
    episodes: createAnimeEpisodes(
      'abyss-chronicles',
      12,
      [
        'البحر الذهبي فوق الغيوم',
        'بوصلة الأوبسيديان',
        'صوت الأجراس الصامتة',
        'حارس الجسر المكسور',
        'مكتبة الرماد',
        'انعكاس الهلال',
      ],
      [
        'Golden Sea Above Clouds',
        'Compass of Obsidian',
        'Voice of Silent Bells',
        'Warden of the Broken Span',
        'Library of Ash',
        'Crescent Reflection',
      ],
      [
        '雲上の黄金海',
        '黒曜の羅針盤',
        '無音の鐘',
        '壊れた橋の番人',
        '灰の図書館',
        '三日月の映し',
      ],
      CHARS_ABYSS.map((c) => c.id)
    ),
  },
  {
    id: 'noir-rain',
    type: 'anime',
    formatLabel: 'مسلسل أنمي',
    titleAr: 'أزقة المطر القرمزي',
    titleEn: 'Rain of Crimson Lanterns',
    titleRomaji: 'Akai Ame no Tantei',
    titleJp: { romaji: 'Akai Ame no Tantei', native: '紅雨の探偵' },
    synopsis:
      'محققٌ منبوذ في أحياء كيوتو الممطرة يلاحق سلسلة جرائم غامضة ترتبط بصانعي الفوانيس الورقية القديمة، حيث كل جريمة تترك بيت شعرٍ مشفراً.',
    year: 2024,
    status: 'completed',
    rating: 9.1,
    popularityRank: 3,
    genres: ['ساينين', 'غموض', 'دراما'],
    creatorOrStudio: 'MAPPA Noir Studio',
    serializationOrNetwork: 'مكتمل — موسم واحد',
    broadcastSchedule: 'عُرض كل جمعة • 00:00 JST',
    airedRange: { from: '14 أبريل 2024', to: '23 يونيو 2024' },
    credits: {
      studio: 'MAPPA Noir Studio',
      originalAuthors: ['كينتارو موريتا'],
      mangaWriters: ['ناومي شينوزاكي', 'كينتارو موريتا'],
    },
    characters: CHARS_NOIR,
    mangaCovers: buildVolumes(
      'أزقة المطر القرمزي',
      3,
      'noir_rain',
      '/src/assets/images/cover_noir_rain_1796342946315.jpg'
    ),
    coverImage: '/src/assets/images/cover_noir_rain_1796342946315.jpg',
    bannerImage: '/src/assets/images/cover_noir_rain_1796342946315.jpg',
    artworkTheme: 'noir_rain',
    isFeatured: true,
    isTrending: true,
    totalCount: 10,
    episodes: createAnimeEpisodes(
      'noir-rain',
      10,
      [
        'المظلة السوداء في الزقاق السابع',
        'فانوس بلا لهب',
        'اعتراف تحت المطر',
        'الشاهد الذي اختفى',
        'ختم الورق المبلل',
      ],
      [
        'Black Umbrella in Alley Seven',
        'Lantern Without Flame',
        'Confession in the Rain',
        'The Vanished Witness',
        'Seal of Wet Paper',
      ],
      [
        '七番街の黒い傘',
        '炎なき提灯',
        '雨の中の告白',
        '消えた目撃者',
        '濡れた和紙の印',
      ],
      CHARS_NOIR.map((c) => c.id)
    ),
  },
  {
    id: 'silent-shrine',
    type: 'manga',
    formatLabel: 'مانجا',
    titleAr: 'بوابة المعبد الصامت',
    titleEn: 'Gate of the Silent Shrine',
    titleRomaji: 'Chinmoku no Torii',
    titleJp: { romaji: 'Chinmoku no Torii', native: '沈黙の鳥居' },
    synopsis:
      'مانجا تأملية مرسومة بالحبر الصيني والذهب؛ تروي حكاية أمينة معبد جبلي تستقبل أرواح المسافرين التائهين بين الفصول الأربعة لتعيد كتابة ذكرياتهم المفقودة.',
    year: 2025,
    status: 'ongoing',
    rating: 9.4,
    popularityRank: 4,
    genres: ['دراما', 'فانتازيا مظلمة', 'ساينين'],
    creatorOrStudio: 'هاروكا تاكاهاشي',
    serializationOrNetwork: 'مجلة أفترنون الشهرية',
    broadcastSchedule: 'نشر شهري • اليوم 25 من كل شهر',
    airedRange: { from: '25 أغسطس 2024', to: null },
    credits: {
      originalAuthors: ['هاروكا تاكاهاشي (高橋はるか)'],
      mangaWriters: ['هاروكا تاكاهاشي (كتابة ورسم)'],
    },
    characters: [
      {
        id: 'tsukiko-ama',
        nameAr: 'تسوكيكو أما',
        nameJp: '天 月子',
        role: 'رئيسي',
        briefNote: 'حارسة البوابة الجبلية التي تسجّل ذكريات العابرين بالحبر الذهبي.',
      },
      {
        id: 'souma-kiri',
        nameAr: 'سوما كيري',
        nameJp: '霧 颯真',
        role: 'رئيسي',
        briefNote: 'عازف ناي جوال يستيقظ على الدرجات الحجرية بلا ماضٍ.',
      },
      {
        id: 'elder-natsu',
        nameAr: 'الحكيم ناتسو',
        nameJp: '夏の長老',
        role: 'ثانوي',
        briefNote: 'راوي الأساطير القديمة للقرية الواقعة أسفل الضباب.',
      },
    ],
    mangaCovers: buildVolumes(
      'بوابة المعبد الصامت',
      4,
      'silent_shrine',
      '/src/assets/images/cover_silent_shrine_1796342947106.jpg'
    ),
    coverImage: '/src/assets/images/cover_silent_shrine_1796342947106.jpg',
    bannerImage: '/src/assets/images/cover_silent_shrine_1796342947106.jpg',
    artworkTheme: 'silent_shrine',
    isTrending: true,
    totalCount: 8,
    chapters: createMangaChapters(
      'silent-shrine',
      8,
      [
        'درجات الضباب الفضي',
        'زهرة الكرز في منتصف الشتاء',
        'حبر على ورق الأرز',
        'الفانوس الحجري الثالث',
        'صوت الناي البعيد',
        'عهد القمر الساكن',
        'مرآة النبع الجبلي',
        'عودة العابر الأخير',
      ],
      [
        'Steps of Silver Mist',
        'Midwinter Cherry Blossom',
        'Ink on Rice Paper',
        'The Third Stone Lantern',
        'Distant Flute Echo',
        'Vow of the Still Moon',
        'Mirror of the Mountain Spring',
        'Return of the Last Wanderer',
      ],
      [
        '銀霧の石段',
        '真冬の桜花',
        '和紙の上の墨',
        '三番目の石灯籠',
        '遠き笛の音',
        '静月の誓い',
        '山泉の鏡',
        '最後の旅人の帰還',
      ]
    ),
  },
  {
    id: 'astral-waltz',
    type: 'manga',
    formatLabel: 'مانجا',
    titleAr: 'إسطرلاب المرصد الغابر',
    titleEn: 'Astrolabe of the Hollow Observatory',
    titleRomaji: 'Seikyu no Tenmondai',
    titleJp: { romaji: 'Seikyu no Tenmondai', native: '星穹の天文台' },
    synopsis:
      'عالم فلك منبوذ يعثر داخل مرصد قوطي مهجور على إسطرلاب نحاسي يتنبأ بموت النجوم ومصير الإمبراطوريات، مما يضعه في مواجهة محاكم المعرفة السرية.',
    year: 2024,
    status: 'ongoing',
    rating: 9.2,
    popularityRank: 5,
    genres: ['ساينين', 'غموض', 'تاريخي'],
    creatorOrStudio: 'رينتارو كوروما',
    serializationOrNetwork: 'سلسلة نوار الأسبوعية',
    broadcastSchedule: 'كل ثلاثاء • إصدار أسبوعي',
    airedRange: { from: '10 يناير 2024', to: null },
    credits: {
      originalAuthors: ['رينتارو كوروما (車 凛太郎)'],
      mangaWriters: ['رينتارو كوروما', 'أكيرا ساكاكي (تظليل وخلفيات)'],
    },
    characters: [
      {
        id: 'galileo-kuro',
        nameAr: 'كوروما أرثور',
        nameJp: '黒間 アーサー',
        role: 'رئيسي',
        briefNote: 'فلكي منفي يقرأ حركة الكواكب المنطفئة.',
      },
      {
        id: 'clara-vesper',
        nameAr: 'كلارا فيسبر',
        nameJp: 'クララ・ヴェスパー',
        role: 'رئيسي',
        briefNote: 'مهندسة ميكانيك ساعات تعيد معايرة تروس الإسطرلاب النحاسي.',
      },
    ],
    mangaCovers: buildVolumes(
      'إسطرلاب المرصد الغابر',
      4,
      'astral_waltz',
      '/src/assets/images/cover_astral_waltz_1796342946546.jpg'
    ),
    coverImage: '/src/assets/images/cover_astral_waltz_1796342946546.jpg',
    bannerImage: '/src/assets/images/cover_astral_waltz_1796342946546.jpg',
    artworkTheme: 'astral_waltz',
    isTrending: true,
    totalCount: 10,
    chapters: createMangaChapters(
      'astral-waltz',
      10,
      [
        'الترس المفقود',
        'مخطوطة الكسوف',
        'حساب المدار السابع',
        'ضوء الشموع المرتجف',
        'مفتاح القبة الزجاجية',
        'سقوط النجم الحديدي',
      ],
      [
        'The Missing Gear',
        'Manuscript of the Eclipse',
        'Calculation of the Seventh Orbit',
        'Trembling Candlelight',
        'Key to the Glass Dome',
        'Fall of the Iron Star',
      ],
      [
        '失われた歯車',
        '日食の古文書',
        '第七軌道の計算',
        '揺れる蝋燭の光',
        '硝子穹窿の鍵',
        '鉄星の墜落',
      ]
    ),
  },
  {
    id: 'iron-lotus',
    type: 'anime',
    formatLabel: 'فيلم أنمي',
    titleAr: 'لوتس الجمر الحديدي',
    titleEn: 'Iron Lotus of Embers',
    titleRomaji: 'Tetsu no Hasu',
    titleJp: { romaji: 'Tetsu no Hasu', native: '鉄の蓮・熾火' },
    synopsis:
      'داخل دوجو خشبي معزول، يستعد آخر تلاميذ مدرسة القتال الصامتة لمنازلة أستاذه السابق قبل غروب الشمس الأخير على الإمبراطورية.',
    year: 2024,
    status: 'completed',
    rating: 8.9,
    popularityRank: 6,
    genres: ['فنون قتالية', 'أكشن', 'دراما'],
    creatorOrStudio: 'Studio Bones Heritage',
    serializationOrNetwork: 'عرض سينمائي خاص',
    broadcastSchedule: 'سلسلة أفلام قصيرة — مكتملة',
    airedRange: { from: '3 نوفمبر 2024', to: '8 ديسمبر 2024' },
    credits: {
      studio: 'Studio Bones Heritage',
      originalAuthors: ['تاتسويا هينو'],
      mangaWriters: ['تاتسويا هينو'],
    },
    characters: [
      {
        id: 'jin-takeda',
        nameAr: 'جين تاكيدا',
        nameJp: '武田 陣',
        role: 'رئيسي',
        briefNote: 'الوريث الأخير لتقنية لوتس الجمر.',
        voiceActor: { nameAr: 'يويتشي ناكامورا', nameJp: '中村悠一', language: 'اليابانية' },
      },
      {
        id: 'master-kuroda',
        nameAr: 'الأستاذ كورودا',
        nameJp: '黒田師範',
        role: 'ثانوي',
        briefNote: 'مؤسس مدرسة القتال الصامتة.',
        voiceActor: { nameAr: 'أكيو أوتسوكا', nameJp: '大塚明夫', language: 'اليابانية' },
      },
    ],
    mangaCovers: buildVolumes(
      'لوتس الجمر الحديدي',
      2,
      'iron_lotus',
      '/src/assets/images/cover_iron_lotus_1796342946749.jpg'
    ),
    coverImage: '/src/assets/images/cover_iron_lotus_1796342946749.jpg',
    bannerImage: '/src/assets/images/cover_iron_lotus_1796342946749.jpg',
    artworkTheme: 'iron_lotus',
    totalCount: 6,
    episodes: createAnimeEpisodes(
      'iron-lotus',
      6,
      [
        'خشب الأرز المحترق',
        'تنفس الجمر',
        'الوقفة الأولى',
        'انكسار الصمت',
        'شعاع الغسق',
        'زهرة الرماد',
      ],
      [
        'Charred Cedar',
        'Breath of Embers',
        'The First Stance',
        'Breaking the Silence',
        'Ray of Dusk',
        'Blossom of Ash',
      ],
      [
        '焦げた杉の木',
        '熾火の呼吸',
        '初めの構え',
        '沈黙の崩壊',
        '黄昏の光芒',
        '灰の花',
      ],
      ['jin-takeda', 'master-kuroda']
    ),
  },
  {
    id: 'silver-blade',
    type: 'manga',
    formatLabel: 'مانجا',
    titleAr: 'مرثية السيف الفضي',
    titleEn: 'Elegy of the Silver Edge',
    titleRomaji: 'Gin no Banka',
    titleJp: { romaji: 'Gin no Banka', native: '銀の挽歌' },
    synopsis:
      'عمل ملحمي يتبع رحلة فارسة وحيدة تحرس قوافل الملح عبر صحارى الثلج، وتكتشف أن سيفها الفضي يحمل ذاكرة الملوك المندثرين.',
    year: 2023,
    status: 'completed',
    rating: 9.0,
    popularityRank: 7,
    genres: ['فانتازيا مظلمة', 'أكشن', 'تاريخي'],
    creatorOrStudio: 'ميكاسا سوري',
    serializationOrNetwork: 'دار شويشا — مكتمل',
    broadcastSchedule: 'مكتمل — 12 فصلاً',
    airedRange: { from: '4 مارس 2023', to: '19 نوفمبر 2023' },
    credits: {
      originalAuthors: ['ميكاسا سوري'],
      mangaWriters: ['ميكاسا سوري'],
    },
    characters: [
      {
        id: 'seraphina-frost',
        nameAr: 'سيرافينا',
        nameJp: 'セラフィナ',
        role: 'رئيسي',
        briefNote: 'حارسة قوافل الشمال وحاملة السيف الفضي.',
      },
    ],
    mangaCovers: buildVolumes('مرثية السيف الفضي', 3, 'silver_blade'),
    artworkTheme: 'silver_blade',
    totalCount: 12,
    chapters: createMangaChapters(
      'silver-blade',
      12,
      ['قافلة الصقيع', 'أغنية المعدن البارد', 'رمال الملح الأبيض', 'بقايا التاج'],
      ['Caravan of Frost', 'Song of Cold Steel', 'White Salt Sands', 'Remnants of the Crown'],
      ['霜の隊商', '冷鋼の歌', '白塩の砂', '王冠の残骸']
    ),
  },
  {
    id: 'eclipse-archive',
    type: 'anime',
    formatLabel: 'مسلسل أنمي',
    titleAr: 'أرشيف الكسوف التاسع',
    titleEn: 'The Ninth Eclipse Archive',
    titleRomaji: 'Kyuubanme no Nisshoku',
    titleJp: { romaji: 'Kyuubanme no Nisshoku', native: '九番目の日食記録' },
    synopsis:
      'في مدينة مبنية تحت سطح الأرض تعمل بالطاقة الحرارية، يكلف أمناء الأرشيف السري بمحو الذكريات المحظورة، حتى يعثر أحدهم على شريط يوثق السماء الحقيقية.',
    year: 2026,
    status: 'upcoming',
    rating: 8.8,
    popularityRank: 8,
    genres: ['خيال علمي', 'غموض', 'ساينين'],
    creatorOrStudio: 'Production I.G Lab',
    serializationOrNetwork: 'قريباً — شتاء 2026',
    broadcastSchedule: 'يبدأ البث شتاء 2026 • السبت 23:30 JST',
    airedRange: { from: 'يناير 2026', to: null },
    credits: {
      studio: 'Production I.G Lab',
      originalAuthors: ['كاتسوهيرو نيشيدا'],
      mangaWriters: ['أياكو هوندا'],
    },
    characters: [
      {
        id: 'rei-arishima',
        nameAr: 'ري أريشيما',
        nameJp: '有島 レイ',
        role: 'رئيسي',
        briefNote: 'أمين أرشيف يكتشف الشريط الصوتي المحظور رقم صفر.',
        voiceActor: { nameAr: 'يوكي كاجي', nameJp: '梶裕貴', language: 'اليابانية' },
      },
    ],
    mangaCovers: buildVolumes('أرشيف الكسوف التاسع', 2, 'eclipse_archive'),
    artworkTheme: 'eclipse_archive',
    totalCount: 12,
    episodes: createAnimeEpisodes(
      'eclipse-archive',
      4,
      [
        'إعلان القادم: السماء المنسية',
        'القسم السري تحت الطبقة السابعة',
        'الشريط الصوتي رقم صفر',
        'صعود نحو السطح',
      ],
      [
        'Prologue: Forgotten Sky',
        'Vault Beneath Stratum Seven',
        'Audio Reel Zero',
        'Ascent to the Surface',
      ],
      ['忘れられた空', '第七層下の書庫', '音声リール零', '地上への浮上'],
      ['rei-arishima']
    ),
  },
  {
    id: 'porcelain-mask',
    type: 'manga',
    formatLabel: 'مانجا',
    titleAr: 'قناع الخزف الأبيض',
    titleEn: 'Mask of Pale Porcelain',
    titleRomaji: 'Hakuji no Kamen',
    titleJp: { romaji: 'Hakuji no Kamen', native: '白磁の仮面' },
    synopsis:
      'في مسرح نوه تقليدي في طوكيو القديمة، يكتشف صانع أقنعة شاب أن كل قناع ينحته يمنح مرتديه حياةً مؤقتة لا تعود إليه بعدها ملامحه.',
    year: 2025,
    status: 'ongoing',
    rating: 8.7,
    popularityRank: 9,
    genres: ['غموض', 'دراما', 'ساينين'],
    creatorOrStudio: 'كاوري موراكامي',
    serializationOrNetwork: 'مجلة هاروتا',
    broadcastSchedule: 'نشر نصف شهري • كل يوم 1 و 15',
    airedRange: { from: '1 مايو 2024', to: null },
    credits: {
      originalAuthors: ['كاوري موراكامي (村上香織)'],
      mangaWriters: ['كاوري موراكامي'],
    },
    characters: [
      {
        id: 'nao-kuroki',
        nameAr: 'ناو كوروكي',
        nameJp: '黒木 尚',
        role: 'رئيسي',
        briefNote: 'نحات أقنعة مسرح نوه الذي يطارد ملامح أخته المفقودة.',
      },
    ],
    mangaCovers: buildVolumes('قناع الخزف الأبيض', 3, 'porcelain_mask'),
    artworkTheme: 'porcelain_mask',
    totalCount: 9,
    chapters: createMangaChapters(
      'porcelain-mask',
      9,
      ['خشب السرو الأبيض', 'ابتسامة الخزف المتصدع', 'خشبة المسرح الفارغة', 'الممثل الذي نسي اسمه'],
      ['White Cypress Wood', 'Smile of Cracked Porcelain', 'Empty Noh Stage', 'The Actor Who Forgot His Name'],
      ['白檜の木', 'ひび割れた白磁の微笑', '無人の能舞台', '名を忘れた役者']
    ),
  },
  {
    id: 'sakura-clockwork',
    type: 'manga',
    formatLabel: 'مانجا',
    titleAr: 'تروس الكرز الميكانيكية',
    titleEn: 'Sakura Clockwork Requiem',
    titleRomaji: 'Kikaijikake no Sakura',
    titleJp: { romaji: 'Kikaijikake no Sakura', native: '機械仕掛けの桜' },
    synopsis:
      'ميكانيكي ساعات في مدينة تحكمها القطارات البخارية يعيد بناء دمية موسيقية من القرن الماضي، لتنطق بأسرار الثورة التي لم تكتمل.',
    year: 2023,
    status: 'completed',
    rating: 8.6,
    popularityRank: 10,
    genres: ['خيال علمي', 'دراما', 'تاريخي'],
    creatorOrStudio: 'دايسوكي أمانو',
    serializationOrNetwork: 'مكتمل — 3 مجلدات',
    broadcastSchedule: 'مكتمل — 3 مجلدات مجمعة',
    airedRange: { from: '12 فبراير 2023', to: '30 أكتوبر 2023' },
    credits: {
      originalAuthors: ['دايسوكي أمانو'],
      mangaWriters: ['دايسوكي أمانو'],
    },
    characters: [
      {
        id: 'seiji-takahashi',
        nameAr: 'سيجي تاكاهاشي',
        nameJp: '高橋 誠二',
        role: 'رئيسي',
        briefNote: 'صانع ساعات يرمم الآلات البخارية القديمة في المحطة الشرقية.',
      },
    ],
    mangaCovers: buildVolumes('تروس الكرز الميكانيكية', 3, 'sakura_clockwork'),
    artworkTheme: 'sakura_clockwork',
    totalCount: 7,
    chapters: createMangaChapters(
      'sakura-clockwork',
      7,
      ['المحطة الشرقية رقم 4', 'نبض الترس الذهبي', 'أزهار فوق البخار', 'اللحن الأخير'],
      ['Eastern Station No. 4', 'Pulse of the Golden Gear', 'Blossoms Over Steam', 'The Final Cadence'],
      ['東駅四番線', '黄金歯車の鼓動', '蒸気の上の桜', '最後の旋律']
    ),
  },
];
