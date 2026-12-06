import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ru' | 'kz';

const en = {
  nav: {
    home: 'HOME',
    about: 'ABOUT',
    projects: 'PROJECTS',
    skills: 'SKILLS',
    journey: 'JOURNEY',
    beyond: 'BEYOND',
    contact: 'CONTACT',
  },
  hero: {
    greeting: 'Hello, I\'m Tomiris.',
    subtitle: 'Curious mind. Data-driven future.',
    description: 'Information Systems student at KBTU and aspiring Data Scientist.',
    cta: 'EXPLORE MY UNIVERSE',
    status: 'SYSTEM ONLINE — SCROLLING AUTHORIZED',
  },
  home: {
    marquee: 'DATA · SYSTEMS · CURIOSITY · CODE · PATTERNS · INSIGHT · ',
    statsTitle: 'SYSTEM VITALS',
    stats: [
      { value: '2024', label: 'KBTU enrollment' },
      { value: '3', label: 'fluent languages' },
      { value: '2', label: 'featured projects' },
      { value: '∞', label: 'curiosity' },
    ],
    missionTitle: 'MISSION BRIEF',
    missionText:
      'I am mapping the space where data becomes decisions. Currently studying Information Systems at KBTU, teaching machines to find patterns, and building a future measured in insights — not guesses.',
    pageTriptychLabel: 'SELECTED COORDINATES',
    pageTriptych: [
      { title: 'About', desc: 'The human behind the terminal', page: 'ABOUT' },
      { title: 'Projects', desc: 'Artifacts from the lab', page: 'PROJECTS' },
      { title: 'Skills', desc: 'Weapons of mass computation', page: 'SKILLS' },
    ],
    ctaTitle: 'THE UNIVERSE IS STILL EXPANDING.',
    ctaButton: 'INITIATE CONTACT',
  },
  about: {
    title: 'THE HUMAN BEHIND THE TERMINAL',
    lead:
      'I believe data is the closest thing we have to a universal language — and I am learning to speak it fluently.',
    bio: [
      'I\'m Tomiris, an Information Systems student at KBTU in Almaty, Kazakhstan. My path into data started with a simple question: why do some decisions feel right and turn out wrong? The answer, it turned out, was hidden in numbers.',
      'Since then I\'ve been obsessed with the full pipeline — from messy raw data to clean, honest visualizations that actually change how people think. I study systems by day and explore datasets by night.',
      'Beyond the screen: I read, play video games, watch Asian dramas and anime, and learn languages — currently Mandarin. And I still believe the best models are the ones a grandmother could understand.',
    ],
    valuesLabel: 'OPERATING PRINCIPLES',
    values: [
      { title: 'Curiosity first', desc: 'Every dataset is a mystery novel. I read to the last page.' },
      { title: 'Honest numbers', desc: 'A visualization that misleads is worse than no visualization at all.' },
      { title: 'Systems thinking', desc: 'Nothing exists in isolation — not data, not people, not me.' },
      { title: 'Make it human', desc: 'Technology earns its place when it disappears into the experience.' },
    ],
    timelineLabel: 'FLIGHT RECORDER',
    timeline: [
      { year: '→ 2024', event: 'Gymnasium No. 56 named after Kanysh Satpayev.' },
      { year: '2024', event: 'Enrolled at KBTU — Information Systems.' },
      { year: 'NOW', event: 'Coursework: C++, Python, algorithms and data structures, databases, statistics, data storage and analysis, Power BI.' },
      { year: 'NEXT', event: 'Deepening data science — one dataset at a time.' },
    ],
  },
  projects: {
    title: 'ARTIFACTS FROM THE LAB',
    lead: 'Experiments, builds and analyses — each one taught me something the textbook couldn\'t.',
items: [
  {
    num: '001',
    slug: 'etl-pipeline',
    name: 'ETL PIPELINE FOR DATA PROCESSING',
    tags: ['PYTHON', 'SQL'],
    year: '—',
    desc: 'A Python and SQL project focused on data processing.',
  },
  {
    num: '002',
    slug: 'data-warehouse',
    name: 'DATA WAREHOUSE DESIGN & ANALYSIS',
    tags: ['SQL', 'POSTGRESQL'],
    year: '—',
    desc: 'A database design and analysis project using SQL and PostgreSQL.',
  },
],
  },
  skills: {
    title: 'WEAPONS OF MASS COMPUTATION',
    lead: 'The toolkit is growing. Mastery is a direction, not a destination.',
    groups: [
      {
        name: 'DATA & ANALYSIS',
        items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Statistics'],
      },
      {
        name: 'DATABASES & BI',
        items: ['MySQL', 'PostgreSQL', 'Power BI'],
      },
      {
        name: 'TOOLS & WORKFLOW',
        items: ['C++', 'Git', 'GitHub', 'Microsoft Office'],
      },
      {
        name: 'LANGUAGES',
        items: ['Kazakh', 'Russian', 'English'],
      },
      {
        name: 'CURRENTLY LEARNING',
        items: ['Tableau', 'Mandarin Chinese', 'Korean (beginner)', 'Spanish (beginner)'],
      },
    ],
    quote: 'A tool is only as honest as the hand that holds it.',
  },
  journey: {
    title: 'FLIGHT PATH',
    lead: 'Every stop on the route left a mark on the navigation system.',
    items: [
      {
        period: '2024 — NOW',
        role: 'BSc Information Systems',
        org: 'KBTU, Almaty',
        desc: 'Coursework so far: C++, Python, algorithms and data structures, databases, statistics, data storage and analysis, and Power BI.',
      },
      {
        period: '→ 2024',
        role: 'Gymnasium No. 56 named after Kanysh Satpayev',
        org: 'Secondary education',
        desc: 'School education before enrolling at KBTU.',
      },
      {
        period: '2024',
        role: 'Volunteer — APhB / NChB 2024',
        org: 'Volunteer participation',
        desc: 'Took part as a volunteer. Documented participation — no official role or outcomes claimed.',
      },
      {
        period: '2024',
        role: 'Volunteer — Almaty Tech Cup 2024',
        org: 'Volunteer participation',
        desc: 'Took part as a volunteer. Documented participation — no official role or outcomes claimed.',
      },
      {
        period: 'NOW',
        role: 'English Language Club',
        org: 'Founder',
        desc: 'Founded an English Language Club.',
      },
      {
        period: 'NEXT',
        role: 'Aspiring Data Scientist',
        org: 'Your team, possibly',
        desc: 'Looking for a place where curiosity is a feature, not a bug. The trajectory is set.',
      },
    ],
  },
  beyond: {
    title: 'BEYOND THE SCREEN',
    lead: 'Interests that keep the curiosity engine running between datasets.',
    items: [
      {
        tag: 'GAMING',
        title: 'Video games',
        desc: 'Games as interactive systems — mechanics, worlds and the design choices behind them.',
      },
      {
        tag: 'ANIME & DRAMAS',
        title: 'Asian dramas & anime',
        desc: 'Stories, pacing and cultural detail — one series at a time.',
      },
      {
        tag: 'OFFLINE',
        title: 'Reading',
        desc: 'Books as a quiet restart button.',
      },
      {
        tag: 'LANGUAGES',
        title: 'Language learning',
        desc: 'Korean and Spanish at beginner level, Mandarin currently in progress — beyond Kazakh, Russian and English.',
      },
      {
        tag: 'HORIZONS',
        title: 'Cultures & travel',
        desc: 'Learning how other people live, eat, celebrate and think.',
      },
    ],
  },
  contact: {
    title: 'INITIATE CONTACT',
    lead: 'The best way to reach me is through the channels below.',
    directTitle: 'DIRECT CHANNELS',
    socials: [
      { name: 'GITHUB', value: 'github.com/ttaermy', href: 'https://github.com/ttaermy' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/ttulebayeva', href: 'https://www.linkedin.com/in/ttulebayeva' },
      { name: 'LOCATION', value: 'Almaty, Kazakhstan' },
    ],
    privacyTitle: 'PRIVACY NOTE',
    privacy:
      'This site publishes no private contact details — no phone number, home address, grades or personal documents. The links above are the intended ways to reach me.',
  },
  footer: {
    tagline: 'Built with curiosity, code and too much coffee.',
    rights: '© 2026 TOMIRIS.EXE — ALL SIGNALS RESERVED',
  },
  notFound: {
    label: 'ERROR 404 — SIGNAL LOST',
    title: 'PAGE OUT OF ORBIT',
    desc: 'This coordinate does not exist in the universe. The route may have been moved, renamed, or never plotted at all.',
    returnHome: 'RETURN HOME',
    reportAnomaly: 'REPORT ANOMALY',
  },
  projectDetail: {
    unknownTitle: 'Unknown project.',
    backToProjects: 'BACK TO PROJECTS',
    underConstruction: 'Under construction',
    underConstructionDesc: 'Full case study for this project is being prepared. The detailed breakdown — architecture, data, results — will be transmitted here soon.',
    allProjects: 'ALL PROJECTS',
  },
};

const ru: typeof en = {
  nav: {
    home: 'ГЛАВНАЯ',
    about: 'ОБО МНЕ',
    projects: 'ПРОЕКТЫ',
    skills: 'НАВЫКИ',
    journey: 'ПУТЬ',
    beyond: 'БЕЙОНД',
    contact: 'КОНТАКТ',
  },
  hero: {
    greeting: 'Привет, я Томирис.',
    subtitle: 'Любопытный разум. Будущее в данных.',
    description: 'Студентка информационных систем в KBTU и будущий Data Scientist.',
    cta: 'ИССЛЕДОВАТЬ ВСЕЛЕННУЮ',
    status: 'СИСТЕМА АКТИВНА — ПРОКРУТКА РАЗРЕШЕНА',
  },
  home: {
    marquee: 'ДАННЫЕ · СИСТЕМЫ · ЛЮБОПЫТСТВО · КОД · ПАТТЕРНЫ · ИНСАЙТЫ · ',
    statsTitle: 'ПОКАЗАТЕЛИ СИСТЕМЫ',
    stats: [
      { value: '2024', label: 'поступление в KBTU' },
      { value: '3', label: 'языка в совершенстве' },
      { value: '2', label: 'ключевых проекта' },
      { value: '∞', label: 'любопытства' },
    ],
    missionTitle: 'МИССИЯ',
    missionText:
      'Я исследую пространство, где данные становятся решениями. Сейчас изучаю информационные системы в KBTU, учу машины находить закономерности и строю будущее, измеряемое инсайтами, а не догадками.',
    pageTriptychLabel: 'КЛЮЧЕВЫЕ КООРДИНАТЫ',
    pageTriptych: [
      { title: 'Обо мне', desc: 'Человек за терминалом', page: 'ОБО МНЕ' },
      { title: 'Проекты', desc: 'Артефакты из лаборатории', page: 'ПРОЕКТЫ' },
      { title: 'Навыки', desc: 'Орудия массовых вычислений', page: 'НАВЫКИ' },
    ],
    ctaTitle: 'ВСЕЛЕННАЯ ВСЁ ЕЩЁ РАСШИРЯЕТСЯ.',
    ctaButton: 'ВЫЙТИ НА СВЯЗЬ',
  },
  about: {
    title: 'ЧЕЛОВЕК ЗА ТЕРМИНАЛОМ',
    lead:
      'Я верю, что данные — самое близкое к универсальному языку, что у нас есть. И я учусь говорить на нём свободно.',
    bio: [
      'Я Томирис, студентка информационных систем в KBTU, Алматы, Казахстан. Мой путь в данные начался с простого вопроса: почему некоторые решения кажутся правильными, а оказываются ошибочными? Ответ, как выяснилось, был спрятан в числах.',
      'С тех пор я одержима всем конвейером — от грязных сырых данных до честных визуализаций, которые действительно меняют мышление. Днём я изучаю системы, ночью — исследую датасеты.',
      'Помимо экрана: читаю, играю в видеоигры, смотрлю азиатские дорамы и аниме, учу языки — сейчас китайский. И по-прежнему верю, что лучшие модели — те, что поймёт даже бабушка.',
    ],
    valuesLabel: 'ПРИНЦИПЫ РАБОТЫ',
    values: [
      { title: 'Любопытство прежде всего', desc: 'Каждый датасет — детектив. Я читаю до последней страницы.' },
      { title: 'Честные цифры', desc: 'Визуализация, которая вводит в заблуждение, хуже её отсутствия.' },
      { title: 'Системное мышление', desc: 'Ничего не существует изолированно — ни данные, ни люди, ни я.' },
      { title: 'Сделай человечным', desc: 'Технология оправдывает себя, когда исчезает из опыта.' },
    ],
    timelineLabel: 'БОРТОВОЙ САМОПИСЕЦ',
    timeline: [
      { year: '→ 2024', event: 'Гимназия № 56 имени Каныша Сатпаева.' },
      { year: '2024', event: 'Поступление в KBTU — информационные системы.' },
      { year: 'СЕЙЧАС', event: 'Курс: C++, Python, алгоритмы и структуры данных, базы данных, статистика, хранение и анализ данных, Power BI.' },
      { year: 'ДАЛЬШЕ', event: 'Углубляюсь в data science — по одному датасету за раз.' },
    ],
  },
  projects: {
    title: 'АРТЕФАКТЫ ИЗ ЛАБОРАТОРИИ',
    lead: 'Эксперименты, сборки и анализы — каждый научил меня тому, чего не было в учебнике.',
items: [
  {
    num: '001',
    slug: 'etl-pipeline',
    name: 'ETL PIPELINE ДЛЯ ОБРАБОТКИ ДАННЫХ',
    tags: ['PYTHON', 'SQL'],
    year: '—',
    desc: 'Проект на Python и SQL, посвящённый обработке данных.',
  },
  {
    num: '002',
    slug: 'data-warehouse',
    name: 'ПРОЕКТИРОВАНИЕ И АНАЛИЗ ХРАНИЛИЩА ДАННЫХ',
    tags: ['SQL', 'POSTGRESQL'],
    year: '—',
    desc: 'Проект по проектированию и анализу базы данных с использованием SQL и PostgreSQL.',
  },
],
  },
  skills: {
    title: 'ОРУДИЯ МАССОВЫХ ВЫЧИСЛЕНИЙ',
    lead: 'Набор инструментов растёт. Мастерство — это направление, а не точка назначения.',
    groups: [
      { name: 'ДАННЫЕ И АНАЛИЗ', items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Статистика'] },
      { name: 'БАЗЫ ДАННЫХ И BI', items: ['MySQL', 'PostgreSQL', 'Power BI'] },
      { name: 'ИНСТРУМЕНТЫ И ПРОЦЕССЫ', items: ['C++', 'Git', 'GitHub', 'Microsoft Office'] },
      { name: 'ЯЗЫКИ', items: ['Казахский', 'Русский', 'Английский'] },
      { name: 'СЕЙЧАС ИЗУЧАЮ', items: ['Tableau', 'Китайский', 'Корейский (начальный)', 'Испанский (начальный)'] },
    ],
    quote: 'Инструмент честен ровно настолько, насколько честна рука, которая его держит.',
  },
  journey: {
    title: 'ТРАЕКТОРИЯ ПОЛЁТА',
    lead: 'Каждая точка маршрута оставила след в навигационной системе.',
    items: [
      { period: '2024 — СЕЙЧАС', role: 'Бакалавриат, информационные системы', org: 'KBTU, Алматы', desc: 'Пройденные дисциплины: C++, Python, алгоритмы и структуры данных, базы данных, статистика, хранение и анализ данных, Power BI.' },
      { period: '→ 2024', role: 'Гимназия № 56 имени Каныша Сатпаева', org: 'Школьное образование', desc: 'Школьное обучение до поступления в KBTU.' },
      { period: '2024', role: 'Волонтёр — APhB / NChB 2024', org: 'Волонтёрское участие', desc: 'Участвала в качестве волонтёра. Подтверждённое участие — без заявлений об официальной роли или результатах.' },
      { period: '2024', role: 'Волонтёр — Almaty Tech Cup 2024', org: 'Волонтёрское участие', desc: 'Участвала в качестве волонтёра. Подтверждённое участие — без заявлений об официальной роли или результатах.' },
      { period: 'СЕЙЧАС', role: 'Английский языковой клуб', org: 'Основатель', desc: 'Основала английский языковой клуб.' },
      { period: 'ДАЛЬШЕ', role: 'Будущий Data Scientist', org: 'Возможно, ваша команда', desc: 'Ищу место, где любопытство — это фича, а не баг. Курс проложен.' },
    ],
  },
  beyond: {
    title: 'ЗА ЭКРАНОМ',
    lead: 'Интересы, которые поддерживают работу двигателя любопытства между датасетами.',
    items: [
      { tag: 'ИГРЫ', title: 'Видеоигры', desc: 'Игры как интерактивные системы — механики, миры и дизайн-решения за ними.' },
      { tag: 'АНИМЕ И ДОРАМЫ', title: 'Азиатские дорамы и аниме', desc: 'Истории, ритм и культурные детали — по одному сериалу за раз.' },
      { tag: 'ОФЛАЙН', title: 'Чтение', desc: 'Книги как тихая кнопка перезагрузки.' },
      { tag: 'ЯЗЫКИ', title: 'Изучение языков', desc: 'Корейский и испанский на начальном уровне, китайский — в процессе. Помимо казахского, русского и английского.' },
      { tag: 'ГОРИЗОНТЫ', title: 'Культуры и путешествия', desc: 'Узнавать, как другие люди живут, едят, празднуют и думают.' },
    ],
  },
  contact: {
    title: 'ВЫЙТИ НА СВЯЗЬ',
    lead: 'Лучший способ связаться со мной — каналы ниже.',
    directTitle: 'ПРЯМЫЕ КАНАЛЫ',
    socials: [
      { name: 'GITHUB', value: 'github.com/ttaermy', href: 'https://github.com/ttaermy' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/ttulebayeva', href: 'https://www.linkedin.com/in/ttulebayeva' },
      { name: 'ЛОКАЦИЯ', value: 'Алматы, Казахстан' },
    ],
    privacyTitle: 'О ПРИВАТНОСТИ',
    privacy:
      'Сайт не публикует личные контактные данные — ни номера телефона, ни домашнего адреса, ни оценок, ни личных документов. Ссылки выше — задуманный способ связи.',
  },
  footer: {
    tagline: 'Собрано из любопытства, кода и слишком большого количества кофе.',
    rights: '© 2026 TOMIRIS.EXE — ВСЕ СИГНАЛЫ ЗАЩИЩЕНЫ',
  },
  notFound: {
    label: 'ОШИБКА 404 — СИГНАЛ ПОТЕРЯН',
    title: 'СТРАНИЦА СБИЛАСЬ С ОРБИТЫ',
    desc: 'Такой координаты во вселенной нет. Маршрут мог быть перемещён, переименован или вообще не проложен.',
    returnHome: 'НА ГЛАВНУЮ',
    reportAnomaly: 'СООБЩИТЬ ОБ АНОМАЛИИ',
  },
  projectDetail: {
    unknownTitle: 'Неизвестный проект.',
    backToProjects: 'НАЗАД К ПРОЕКТАМ',
    underConstruction: 'В разработке',
    underConstructionDesc: 'Подробный разбор этого проекта готовится. Архитектура, данные и результаты появятся здесь вскоре.',
    allProjects: 'ВСЕ ПРОЕКТЫ',
  },
};

const kz: typeof en = {
  nav: {
    home: 'БАСЫ',
    about: 'МЕН ТУРАЛЫ',
    projects: 'ЖОБАЛАР',
    skills: 'ДАҒДЫЛАР',
    journey: 'ЖОЛ',
    beyond: 'БЕЙОНД',
    contact: 'БАЙЛАНЫС',
  },
  hero: {
    greeting: 'Сәлем, мен Томириспін.',
    subtitle: 'Қызығушы ой. Деректерге негізделген болашақ.',
    description: 'KBTU-дағы ақпараттық жүйелер студенті және болашақ Data Scientist.',
    cta: 'ӘЛЕМДІ ЗЕРТТЕУ',
    status: 'ЖҮЙЕ ЖҰМЫС ІСТЕЙДІ — СКРОЛЛ РҰҚСАТ ЕТІЛГЕН',
  },
  home: {
    marquee: 'ДЕРЕКТЕР · ЖҮЙЕЛЕР · ҚЫЗЫҒУШЫЛЫҚ · КОД · ҮЛГІЛЕР · ИНСАЙТ · ',
    statsTitle: 'ЖҮЙЕ КӨРСЕТКІШТЕРІ',
    stats: [
      { value: '2024', label: 'KBTU-ға түсу' },
      { value: '3', label: 'еркін меңгерген тіл' },
      { value: '2', label: 'тұғырлы жоба' },
      { value: '∞', label: 'қызығушылық' },
    ],
    missionTitle: 'МИССИЯ',
    missionText:
      'Мен деректер шешімге айналатын кеңістікті зерттеймін. Қазір KBTU-да ақпараттық жүйелерді оқимын, машиналарға заңдылық табуды үйретемін және болашақты болжаммен емес, інсайтпен өлшеймін.',
    pageTriptychLabel: 'БАС КООРДИНАТАЛАР',
    pageTriptych: [
      { title: 'Мен туралы', desc: 'Терминал артындағы адам', page: 'МЕН ТУРАЛЫ' },
      { title: 'Жобалар', desc: 'Зертханадан шыққан артефактілер', page: 'ЖОБАЛАР' },
      { title: 'Дағдылар', desc: 'Жаппай есептеу құралдары', page: 'ДАҒДЫЛАР' },
    ],
    ctaTitle: 'ӘЛЕМ ӘЛІ КЕҢЕЙІП КЕЛЕДІ.',
    ctaButton: 'БАЙЛАНЫСҚА ШЫҒУ',
  },
  about: {
    title: 'ТЕРМИНАЛ АРТЫНДАҒЫ АДАМ',
    lead:
      'Деректер — бізде бар ең әмбебап тілге жақын нәрсе деп сенемін. Мен оны еркін меңгеруге үйреніп жүрмін.',
    bio: [
      'Мен Томирос, Қазақстанның Алматы қаласындағы KBTU-ның ақпараттық жүйелер студентімін. Деректер жолыма қарапайым сұрақтан басталды: неге кейбір шешімдер дұрыс сезіліп, қате шығады? Жауап, анығында, сандардың ішінде жасырылған екен.',
      'Ол кезден бері бүкіл тізбекті зерттеуге құмармын — шикі деректерден адамдардың ойын өзгертетін таза визуализацияларға дейін. Күндіз жүйелерді оқимын, түнде датасеттермен жұмыс істеймін.',
      'Экраннан тыс: оқимын, видеоойын ойнаймын, азиялық дорамалар мен аниме көремін, тіл үйренемін — қазір қытай тілін. Және әлі де ең жақсы модель — оны тіпті әжем түсінетін модель деп ойлаймын.',
    ],
    valuesLabel: 'ЖҰМЫС ҚАҒИДАЛАРЫ',
    values: [
      { title: 'Қызығушылық бірінші', desc: 'Әр датасет — детектив романы. Мен соңғы бетке дейін оқимын.' },
      { title: 'Адал сандар', desc: 'Адасатын визуализация — оның жоқтығынан жаман.' },
      { title: 'Жүйелі ойлау', desc: 'Ештеңе оқшау тұрмайды — деректер де, адамдар да, мен де.' },
      { title: 'Адами ет', desc: 'Технология тәжірибеден жоғалғанда ғана өз орнын табады.' },
    ],
    timelineLabel: 'ҰШУ ЖАЗБАСЫ',
    timeline: [
      { year: '→ 2024', event: 'Қаныш Сатпаев атындағы № 56 гимназия.' },
      { year: '2024', event: 'KBTU-ға түсу — ақпараттық жүйелер.' },
      { year: 'ҚАЗІР', event: 'Курс: C++, Python, алгоритмдер және деректер құрылымдары, дерекқорлар, статистика, деректерді сақтау және талдау, Power BI.' },
      { year: 'КЕЛЕСІ', event: 'Data science тереңіне — бір датасет әр қадамда.' },
    ],
  },
  projects: {
    title: 'ЗЕРТХАНАДАН ШЫҚҚАН АРТЕФАКТІЛЕР',
    lead: 'Тәжірибелер, жобалар мен талдаулар — әрқайсысы оқулықта жоқ нәрсені үйретті.',
items: [
  {
    num: '001',
    slug: 'etl-pipeline',
    name: 'ETL ДЕРЕКТЕРДІ ӨҢДЕУ ЖОБАСЫ',
    tags: ['PYTHON', 'SQL'],
    year: '—',
    desc: 'Деректерді өңдеуге арналған Python және SQL жобасы.',
  },
  {
    num: '002',
    slug: 'data-warehouse',
    name: 'ДЕРЕКТЕР ҚОЙМАСЫН ЖОБАЛАУ ЖӘНЕ ТАЛДАУ',
    tags: ['SQL', 'POSTGRESQL'],
    year: '—',
    desc: 'SQL және PostgreSQL арқылы дерекқорды жобалау мен талдауға арналған жоба.',
  },
],
  },
  skills: {
    title: 'ЖАППЫЙ ЕСЕПТЕУ ҚҰРАЛДАРЫ',
    lead: 'Құрал-жабдық өсіп келеді. Шеберлік — бағыт, орын емес.',
    groups: [
      { name: 'ДЕРЕКТЕР ЖӘНЕ ТАЛДАУ', items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Статистика'] },
      { name: 'ДЕРЕКҚОРЛАР ЖӘНЕ BI', items: ['MySQL', 'PostgreSQL', 'Power BI'] },
      { name: 'ҚҰРАЛДАР ЖӘНЕ ЖҰМЫС ҮРДІСІ', items: ['C++', 'Git', 'GitHub', 'Microsoft Office'] },
      { name: 'ТІЛДЕР', items: ['Қазақша', 'Орысша', 'Ағылшынша'] },
      { name: 'ҚАЗІР ҮЙРЕНІП ЖҮРМІН', items: ['Tableau', 'Қытай тілі', 'Корейше (бастауыш)', 'Испанша (бастауыш)'] },
    ],
    quote: 'Құрал адалдығы — оны ұстаған қолдың адалдығымен өлшенеді.',
  },
  journey: {
    title: 'ҰШУ ТРАЕКТОРИЯСЫ',
    lead: 'Маршруттағы әр аялдама навигациялық жүйеде із қалдырды.',
    items: [
      { period: '2024 — ҚАЗІР', role: 'Ақпараттық жүйелер бакалавры', org: 'KBTU, Алматы', desc: 'Оқылған пәндер: C++, Python, алгоритмдер және деректер құрылымдары, дерекқорлар, статистика, деректерді сақтау және талдау, Power BI.' },
      { period: '→ 2024', role: 'Қаныш Сатпаев атындағы № 56 гимназия', org: 'Мектеп білімі', desc: 'KBTU-ға түсер алдындағы мектеп білімі.' },
      { period: '2024', role: 'Волонтёр — APhB / NChB 2024', org: 'Волонтёрлік қатысу', desc: 'Волонтёр ретінде қатыстым. Расталған қатысу — ресми рөл немесе нәтижелер туралы мәлімдемелерсіз.' },
      { period: '2024', role: 'Волонтёр — Almaty Tech Cup 2024', org: 'Волонтёрлік қатысу', desc: 'Волонтёр ретінде қатыстым. Расталған қатысу — ресми рөл немесе нәтижелер туралы мәлімдемелерсіз.' },
      { period: 'ҚАЗІР', role: 'Ағылшын тіл клубы', org: 'Негіздеуші', desc: 'Ағылшын тіл клубын құрдым.' },
      { period: 'КЕЛЕСІ', role: 'Болашақ Data Scientist', org: 'Мүмкін, сіздің команда', desc: 'Қызығушылық — қате емес, мүмкіндік деген жерді іздеймін. Бағыт белгіленді.' },
    ],
  },
  beyond: {
    title: 'ЭКРАННАН ТЫС',
    lead: 'Датасеттер арасындағы қызығушылық қозғалтқышын жұмыс істететін қызығушылытар.',
    items: [
      { tag: 'ОЙЫНДАР', title: 'Видеоойындар', desc: 'Ойындар — интерактивті жүйелер ретінде: механика, әлемдер және олардың артындағы дизайн шешімдері.' },
      { tag: 'АНИМЕ ЖӘНЕ ДОРАМАЛАР', title: 'Азиялық дорамалар мен аниме', desc: 'Оқиғалар, ырғақ және мәдени егжей-тегжей — бір серияға бір уақытта.' },
      { tag: 'ОФЛАЙН', title: 'Оқу', desc: 'Кітаптар — тыныш қайта қосу түймесі.' },
      { tag: 'ТІЛДЕР', title: 'Тіл үйрену', desc: 'Корейше мен испанша бастауыш деңгейде, қытайша — үйреніп жүрмін. Қазақша, орысша және ағылшыншадан бөлек.' },
      { tag: 'КӨКЖИЕК', title: 'Мәдениеттер және саяхат', desc: 'Басқа адамдар қалай өмір сүретінін, тамақтанатынын, мерекелейтінін және ойлайтынын білуді ұнатамын.' },
    ],
  },
  contact: {
    title: 'БАЙЛАНЫСҚА ШЫҒУ',
    lead: 'Менімен байланысудың ең жақсы жолы — төмендегі арналар.',
    directTitle: 'ТІКЕЛЕЙ АРНАЛАР',
    socials: [
      { name: 'GITHUB', value: 'github.com/ttaermy', href: 'https://github.com/ttaermy' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/ttulebayeva', href: 'https://www.linkedin.com/in/ttulebayeva' },
      { name: 'ОРНАЛАСУЫ', value: 'Алматы, Қазақстан' },
    ],
    privacyTitle: 'ЖЕКЕ ДЕРЕКТЕР ТУРАЛЫ',
    privacy:
      'Сайт жеке байланыс деректерін жарияламайды — телефон нөмірі де, үй мекенжайы да, бағалар да, жеке құжаттар да жоқ. Жоғарыдағы сілтемелер — байланысқа арналған негізгі жол.',
  },
  footer: {
    tagline: 'Қызығушылық, код және тым көп кофе арқылы жасалды.',
    rights: '© 2026 TOMIRIS.EXE — БАРЛЫҚ СИГНАЛДАР ҚОРҒАЛҒАН',
  },
  notFound: {
    label: 'ҚАТЕЛІК 404 — СИГНАЛ ЖОҒАЛДЫ',
    title: 'БЕТ ОРБИТАДАН ШЫҚТЫ',
    desc: 'Мұндай координата ғаламда жоқ. Маршрут жылжытылған немесе өзгертілген болуы мүмкін, тіпті мүлде жасалмаған да болуы мүмкін.',
    returnHome: 'БАСЫҒА ҚАЙТУ',
    reportAnomaly: 'АНОМАЛИЯ ТУРАЛЫ ХАБАРЛАУ',
  },
  projectDetail: {
    unknownTitle: 'Белгісіз жоба.',
    backToProjects: 'ЖОБАЛАРҒА ҚАЙТУ',
    underConstruction: 'Жасалуда',
    underConstructionDesc: 'Бұл жобаның толық шолуы дайындалуда. Архитектура, деректер мен нәтижелер жақында осында көрсетіледі.',
    allProjects: 'БАРЛЫҚ ЖОБАЛАР',
  },
};

export const dict: Record<Lang, typeof en> = { en, ru, kz };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: typeof en;
}

const LangContext = createContext<LangCtx>({
  lang: 'en',
  setLang: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
