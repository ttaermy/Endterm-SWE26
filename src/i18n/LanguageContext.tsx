import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ru' | 'kz';

const en = {
  nav: {
    home: 'HOME',
    about: 'ABOUT',
    projects: 'PROJECTS',
    skills: 'SKILLS',
    experience: 'PATH',
    blog: 'LOG',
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
      { value: '3+', label: 'years studying information systems' },
      { value: '12+', label: 'datasets explored & visualized' },
      { value: '4', label: 'languages spoken' },
      { value: '∞', label: 'curiosity coefficient' },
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
      'Beyond the screen: I read science fiction, collect maps of places I\'ve never been, and believe the best models are the ones a grandmother could understand.',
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
      { year: '2007', event: 'Launched in Almaty, Kazakhstan.' },
      { year: '2022', event: 'First line of code. First bug. First all-nighter.' },
      { year: '2024', event: 'Enrolled at KBTU — Information Systems.' },
      { year: '2025', event: 'First data analysis project. First real dataset, first real mess.' },
      { year: 'NOW', event: 'Deep in data science. Training for the future.' },
    ],
  },
  projects: {
    title: 'ARTIFACTS FROM THE LAB',
    lead: 'Experiments, builds and analyses — each one taught me something the textbook couldn\'t.',
    items: [
      {
        num: '001',
        name: 'CITYPULSE ALMATY',
        tags: ['PYTHON', 'PANDAS', 'FOLIUM'],
        year: '2024-25',
        desc: 'Geo-visual analysis of urban traffic and air quality patterns across Almaty, rendered as interactive maps from open city data.',
      },
      {
        num: '002',
        name: 'STUDENTFLOW',
        tags: ['SQL', 'REACT', 'POSTGRESQL'],
        year: '2024-25',
        desc: 'A university course-scheduling analyzer that mines enrollment data to predict registration bottlenecks before they happen.',
      },
      {
        num: '003',
        name: 'SENTIMENT ORBIT',
        tags: ['NLP', 'SCIKIT-LEARN', 'D3.JS'],
        year: '2025',
        desc: 'Clustering thousands of product reviews into an interactive constellation of opinions — sentiment mapped as star fields.',
      },
      {
        num: '004',
        name: 'PERSONAL FINANCE MODEL',
        tags: ['EXCEL', 'PYTHON', 'STATS'],
        year: '2023',
        desc: 'A forecasting engine for student budgets: regression on spending habits with what-if scenario simulation.',
      },
      {
        num: '005',
        name: 'THIS UNIVERSE',
        tags: ['REACT', 'TYPESCRIPT', 'FRAMER MOTION'],
        year: '2025',
        desc: 'The site you are standing in. A portfolio built as an immersive space, because a CV is too small for a universe.',
      },
    ],
  },
  skills: {
    title: 'WEAPONS OF MASS COMPUTATION',
    lead: 'The toolkit is growing. Mastery is a direction, not a destination.',
    groups: [
      {
        name: 'DATA SCIENCE',
        items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Statistics', 'SQL'],
      },
      {
        name: 'VISUALIZATION',
        items: ['Matplotlib', 'Seaborn', 'Tableau', 'D3.js', 'Figma'],
      },
      {
        name: 'SYSTEMS & WEB',
        items: ['React', 'TypeScript', 'PostgreSQL', 'Git', 'Linux', 'REST APIs'],
      },
      {
        name: 'HUMAN LAYER',
        items: ['English', 'Russian', 'Kazakh', 'Presentation design', 'Teamwork', 'Teaching'],
      },
    ],
    quote: 'A tool is only as honest as the hand that holds it.',
  },
  experience: {
    title: 'FLIGHT PATH',
    lead: 'Every stop on the route left a mark on the navigation system.',
    items: [
      {
        period: '2024 — NOW',
        role: 'BSc Information Systems',
        org: 'KBTU, Almaty',
        desc: 'Core focus: databases, analytics, systems architecture. Dean\'s list, data science study group lead.',
      },
      {
        period: '2025 — NOW',
        role: 'Data Science Trainee',
        org: 'Student Research Lab',
        desc: 'Exploratory analysis and ML prototyping on real university datasets — from raw CSV chaos to dashboards people actually use.',
      },
      {
        period: '2024',
        role: 'Data Analytics Intern',
        org: 'Tech internship, Almaty',
        desc: 'Built reporting pipelines and automated a weekly analytics digest, cutting manual reporting time by 60%.',
      },
      {
        period: '2023',
        role: 'Hackathon Finalist',
        org: 'National student hackathon',
        desc: 'Placed in the top 3 with a public-transport optimization prototype built in 48 caffeine-fueled hours.',
      },
      {
        period: 'NEXT',
        role: 'Aspiring Data Scientist',
        org: 'Your team, possibly',
        desc: 'Looking for a place where curiosity is a feature, not a bug. The trajectory is set.',
      },
    ],
  },
  blog: {
    title: 'TRANSMISSION LOG',
    lead: 'Notes from the journey — things I learned the hard way, so you don\'t have to.',
    readMore: 'READ ENTRY',
    items: [
      {
        date: 'NOV 2025',
        title: 'What 10,000 rows of city data taught me about my hometown',
        excerpt: 'I thought I knew Almaty. Then I plotted its traffic on a map and realized I had been living in a theory.',
        tag: 'ANALYSIS',
      },
      {
        date: 'OCT 2025',
        title: 'The art of the honest chart',
        excerpt: 'Truncated axes, cherry-picked timeframes, misleading colors — a field guide to lying with data, and how not to.',
        tag: 'VISUALIZATION',
      },
      {
        date: 'SEP 2025',
        title: 'My first machine learning model was a disaster. Here is the post-mortem.',
        excerpt: '98% accuracy on training data, 51% in reality. A love letter to the validation set I ignored.',
        tag: 'MACHINE LEARNING',
      },
      {
        date: 'AUG 2025',
        title: 'SQL is a superpower disguised as homework',
        excerpt: 'Everyone wants neural networks. Almost everyone will spend their career in a JOIN. This is why I stopped rushing.',
        tag: 'FOUNDATIONS',
      },
    ],
  },
  contact: {
    title: 'INITIATE CONTACT',
    lead: 'The universe is large, but my inbox is small and welcoming.',
    formTitle: 'SEND A SIGNAL',
    fields: {
      name: 'YOUR NAME',
      email: 'YOUR EMAIL',
      message: 'YOUR MESSAGE',
    },
    submit: 'TRANSMIT',
    success: 'SIGNAL RECEIVED. I\'ll get back to you soon.',
    directTitle: 'DIRECT CHANNELS',
    socials: [
      { name: 'EMAIL', value: 'tomiris@universe.kz' },
      { name: 'GITHUB', value: 'github.com/tomiris' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/tomiris' },
      { name: 'LOCATION', value: 'Almaty, Kazakhstan' },
    ],
  },
  footer: {
    tagline: 'Built with curiosity, code and too much coffee.',
    rights: '© 2025 TOMIRIS.EXE — ALL SIGNALS RESERVED',
  },
};

const ru: typeof en = {
  nav: {
    home: 'ГЛАВНАЯ',
    about: 'ОБО МНЕ',
    projects: 'ПРОЕКТЫ',
    skills: 'НАВЫКИ',
    experience: 'ПУТЬ',
    blog: 'ЖУРНАЛ',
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
      { value: '3+', label: 'года изучения информационных систем' },
      { value: '12+', label: 'датасетов исследовано и визуализировано' },
      { value: '4', label: 'языка в активе' },
      { value: '∞', label: 'коэффициент любопытства' },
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
      'Помимо экрана: читаю научную фантастику, коллекционирую карты мест, где никогда не была, и верю, что лучшие модели — те, что поймёт даже бабушка.',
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
      { year: '2004', event: 'Запуск в Алматы, Казахстан.' },
      { year: '2022', event: 'Первая строка кода. Первый баг. Первая бессонная ночь.' },
      { year: '2023', event: 'Поступление в KBTU — информационные системы.' },
      { year: '2024', event: 'Первый аналитический проект. Первый настоящий датасет, первый настоящий хаос.' },
      { year: 'СЕЙЧАС', event: 'В глубине data science. Тренируюсь ради будущего.' },
    ],
  },
  projects: {
    title: 'АРТЕФАКТЫ ИЗ ЛАБОРАТОРИИ',
    lead: 'Эксперименты, сборки и анализы — каждый научил меня тому, чего не было в учебнике.',
    items: [
      {
        num: '001',
        name: 'CITYPULSE ALMATY',
        tags: ['PYTHON', 'PANDAS', 'FOLIUM'],
        year: '2024',
        desc: 'Геовизуальный анализ городского трафика и качества воздуха Алматы на основе открытых данных города — в виде интерактивных карт.',
      },
      {
        num: '002',
        name: 'STUDENTFLOW',
        tags: ['SQL', 'REACT', 'POSTGRESQL'],
        year: '2024',
        desc: 'Анализатор расписания университета: прогнозирует узкие места регистрации на курсы до того, как они случатся.',
      },
      {
        num: '003',
        name: 'SENTIMENT ORBIT',
        tags: ['NLP', 'SCIKIT-LEARN', 'D3.JS'],
        year: '2023',
        desc: 'Кластеризация тысяч отзывов в интерактивное созвездие мнений — тональность как звёздное небо.',
      },
      {
        num: '004',
        name: 'PERSONAL FINANCE MODEL',
        tags: ['EXCEL', 'PYTHON', 'STATS'],
        year: '2023',
        desc: 'Прогнозный движок студенческого бюджета: регрессия привычек трат и симуляция сценариев «что если».',
      },
      {
        num: '005',
        name: 'THIS UNIVERSE',
        tags: ['REACT', 'TYPESCRIPT', 'FRAMER MOTION'],
        year: '2025',
        desc: 'Сайт, в котором вы находитесь. Портфолио как иммерсивное пространство — ведь вселенная не уместится в резюме.',
      },
    ],
  },
  skills: {
    title: 'ОРУДИЯ МАССОВЫХ ВЫЧИСЛЕНИЙ',
    lead: 'Набор инструментов растёт. Мастерство — это направление, а не точка назначения.',
    groups: [
      { name: 'DATA SCIENCE', items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Статистика', 'SQL'] },
      { name: 'ВИЗУАЛИЗАЦИЯ', items: ['Matplotlib', 'Seaborn', 'Tableau', 'D3.js', 'Figma'] },
      { name: 'СИСТЕМЫ И ВЕБ', items: ['React', 'TypeScript', 'PostgreSQL', 'Git', 'Linux', 'REST API'] },
      { name: 'ЧЕЛОВЕЧЕСКИЙ СЛОЙ', items: ['Английский', 'Русский', 'Казахский', 'Дизайн презентаций', 'Командная работа', 'Наставничество'] },
    ],
    quote: 'Инструмент честен ровно настолько, насколько честна рука, которая его держит.',
  },
  experience: {
    title: 'ТРАЕКТОРИЯ ПОЛЁТА',
    lead: 'Каждая точка маршрута оставила след в навигационной системе.',
    items: [
      { period: '2023 — СЕЙЧАС', role: 'Бакалавриат, информационные системы', org: 'KBTU, Алматы', desc: 'Фокус: базы данных, аналитика, архитектура систем. Список декана, лид группы по data science.' },
      { period: '2024 — СЕЙЧАС', role: 'Стажёр-исследователь DS', org: 'Студенческая лаборатория', desc: 'Разведочный анализ и ML-прототипы на реальных данных университета — от хаоса CSV до дашбордов, которыми пользуются.' },
      { period: '2024', role: 'Стажёр аналитики данных', org: 'Технологическая стажировка, Алматы', desc: 'Построила отчётные конвейеры и автоматизировала еженедельную аналитику, сократив ручной труд на 60%.' },
      { period: '2023', role: 'Финалистка хакатона', org: 'Национальный студенческий хакатон', desc: 'Топ-3 с прототипом оптимизации общественного транспорта за 48 часов на чистом кофеине.' },
      { period: 'ДАЛЬШЕ', role: 'Будущий Data Scientist', org: 'Возможно, ваша команда', desc: 'Ищу место, где любопытство — это фича, а не баг. Курс проложен.' },
    ],
  },
  blog: {
    title: 'ЖУРНАЛ ПЕРЕДАЧ',
    lead: 'Заметки с маршрута — то, чему я научилась сложным путём, чтобы вы так не делали.',
    readMore: 'ЧИТАТЬ ЗАПИСЬ',
    items: [
      { date: 'НОЯ 2025', title: 'Чему 10 000 строк городских данных научили меня о родном городе', excerpt: 'Я думала, что знаю Алматы. Потом нанесла его трафик на карту и поняла, что жила в теории.', tag: 'АНАЛИЗ' },
      { date: 'ОКТ 2025', title: 'Искусство честного графика', excerpt: 'Обрезанные оси, вырванные временные отрезки, вводящие в заблуждение цвета — гайд по лжи с данными и о том, как не лгать.', tag: 'ВИЗУАЛИЗАЦИЯ' },
      { date: 'СЕН 2025', title: 'Моя первая ML-модель была катастрофой. Посмертный разбор.', excerpt: '98% точности на обучении, 51% в реальности. Любовное письмо валидационной выборке, которую я игнорировала.', tag: 'MACHINE LEARNING' },
      { date: 'АВГ 2025', title: 'SQL — суперспособность, замаскированная под домашку', excerpt: 'Все хотят нейросети. Почти всю карьеру все проведут в JOIN. Вот почему я перестала спешить.', tag: 'ОСНОВЫ' },
    ],
  },
  contact: {
    title: 'ВЫЙТИ НА СВЯЗЬ',
    lead: 'Вселенная огромна, но мой почтовый ящик мал и гостеприимен.',
    formTitle: 'ОТПРАВИТЬ СИГНАЛ',
    fields: { name: 'ВАШЕ ИМЯ', email: 'ВАШ EMAIL', message: 'ВАШЕ СООБЩЕНИЕ' },
    submit: 'ПЕРЕДАТЬ',
    success: 'СИГНАЛ ПОЛУЧЕН. Скоро отвечу.',
    directTitle: 'ПРЯМЫЕ КАНАЛЫ',
    socials: [
      { name: 'EMAIL', value: 'tomiris@universe.kz' },
      { name: 'GITHUB', value: 'github.com/tomiris' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/tomiris' },
      { name: 'ЛОКАЦИЯ', value: 'Алматы, Казахстан' },
    ],
  },
  footer: {
    tagline: 'Собрано из любопытства, кода и слишком большого количества кофе.',
    rights: '© 2025 TOMIRIS.EXE — ВСЕ СИГНАЛЫ ЗАЩИЩЕНЫ',
  },
};

const kz: typeof en = {
  nav: {
    home: 'БАСЫ',
    about: 'МЕН ТУРАЛЫ',
    projects: 'ЖОБАЛАР',
    skills: 'ДАҒДЫЛАР',
    experience: 'ЖОЛ',
    blog: 'КҮНДЕЛІК',
    contact: 'БАЙЛАНЫС',
  },
  hero: {
    greeting: 'Сәлем, мен Томироспын.',
    subtitle: 'Қызығушы ой. Деректерге негізделген болашақ.',
    description: 'KBTU-дағы ақпараттық жүйелер студенті және болашақ Data Scientist.',
    cta: 'ӘЛЕМДІ ЗЕРТТЕУ',
    status: 'ЖҮЙЕ ЖҰМЫС ІСТЕЙДІ — СКРОЛЛ РҰҚСАТ ЕТІЛГЕН',
  },
  home: {
    marquee: 'ДЕРЕКТЕР · ЖҮЙЕЛЕР · ҚЫЗЫҒУШЫЛЫҚ · КОД · ҮЛГІЛЕР · ИНСАЙТ · ',
    statsTitle: 'ЖҮЙЕ КӨРСЕТКІШТЕРІ',
    stats: [
      { value: '3+', label: 'жыл ақпараттық жүйелерді оқу' },
      { value: '12+', label: 'деректер жиыны зерттелді' },
      { value: '4', label: 'тіл' },
      { value: '∞', label: 'қызығушылық коэффициенті' },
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
      'Экраннан тыс: ғылыми фантастика оқимын, ешқашан болмаған жерлердің карталарын жинаймын және ең жақсы модель — оны тіпті әжем түсінетін модель деп ойлаймын.',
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
      { year: '2004', event: 'Алматы, Қазақстанда ұшырылды.' },
      { year: '2022', event: 'Алғашқы код жолы. Алғашқы қате. Алғашқы ұйықтамаған түн.' },
      { year: '2023', event: 'KBTU-ға түсу — ақпараттық жүйелер.' },
      { year: '2024', event: 'Алғашқы талдау жобасы. Алғашқы нақты датасет, алғашқы нақты хаос.' },
      { year: 'ҚАЗІР', event: 'Data science тереңінде. Болашаққа дайындалу.' },
    ],
  },
  projects: {
    title: 'ЗЕРТХАНАДАН ШЫҚҚАН АРТЕФАКТІЛЕР',
    lead: 'Тәжірибелер, жобалар мен талдаулар — әрқайсысы оқулықта жоқ нәрсені үйретті.',
    items: [
      { num: '001', name: 'CITYPULSE ALMATY', tags: ['PYTHON', 'PANDAS', 'FOLIUM'], year: '2024', desc: 'Ашық қалалық деректер негізінде Алматы көлігі мен ауа сапасының гео-визуалды талдауы — интерактивті карталар түрінде.' },
      { num: '002', name: 'STUDENTFLOW', tags: ['SQL', 'REACT', 'POSTGRESQL'], year: '2024', desc: 'Университет сабақ кестесін талдағыш: тіркелу таршылықтарын болмай тұрып болжайды.' },
      { num: '003', name: 'SENTIMENT ORBIT', tags: ['NLP', 'SCIKIT-LEARN', 'D3.JS'], year: '2023', desc: 'Мыңдаған пікірді интерактивті жұлдызды аспан түріндегі пікірлер шоқжұлдызына топтастыру.' },
      { num: '004', name: 'PERSONAL FINANCE MODEL', tags: ['EXCEL', 'PYTHON', 'STATS'], year: '2023', desc: 'Студенттік бюджетті болжағыш: шығын әдеттеріне регрессия және «не болса» сценарийлерді модельдеу.' },
      { num: '005', name: 'THIS UNIVERSE', tags: ['REACT', 'TYPESCRIPT', 'FRAMER MOTION'], year: '2025', desc: 'Сіз тұрған сайт. Портфолио — иммерсивті кеңістік ретінде, өйткені түлек кітапшасына әлем сыймайды.' },
    ],
  },
  skills: {
    title: 'ЖАППЫЙ ЕСЕПТЕУ ҚҰРАЛДАРЫ',
    lead: 'Құрал-жабдық өсіп келеді. Шеберлік — бағыт, орын емес.',
    groups: [
      { name: 'DATA SCIENCE', items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Статистика', 'SQL'] },
      { name: 'ВИЗУАЛИЗАЦИЯ', items: ['Matplotlib', 'Seaborn', 'Tableau', 'D3.js', 'Figma'] },
      { name: 'ЖҮЙЕЛЕР ЖӘНЕ ВЕБ', items: ['React', 'TypeScript', 'PostgreSQL', 'Git', 'Linux', 'REST API'] },
      { name: 'АДАМИ ҚАБАТ', items: ['Ағылшынша', 'Орысша', 'Қазақша', 'Презентация дизайны', 'Топтық жұмыс', 'Ұстаздық'] },
    ],
    quote: 'Құрал адалдығы — оны ұстаған қолдың адалдығымен өлшенеді.',
  },
  experience: {
    title: 'ҰШУ ТРАЕКТОРИЯСЫ',
    lead: 'Маршруттағы әр аялдама навигациялық жүйеде із қалдырды.',
    items: [
      { period: '2023 — ҚАЗІР', role: 'Ақпараттық жүйелер бакалавры', org: 'KBTU, Алматы', desc: 'Фокус: дерекқорлар, аналитика, жүйе архитектурасы. Декан тізімі, data science топ жетекшісі.' },
      { period: '2024 — ҚАЗІР', role: 'Data Science зерттеушісі', org: 'Студенттік зертхана', desc: 'Университеттің нақты деректері бойынша талдау және ML-прототиптер — CSV хаосынан жұмыс істейтін дашбордтарға дейін.' },
      { period: '2024', role: 'Деректер аналитикасы әдіскері', org: 'Технологиялық стажировка, Алматы', desc: 'Есеп конвейерлерін құрып, апталық аналитиканы автоматтандырдым — қол еңбегін 60% қысқарттым.' },
      { period: '2023', role: 'Хакатон финалисті', org: 'Ұлттық студенттік хакатон', desc: '48 сағат ішінде жасалған қоғамдық көлікті оңтайландыру прототипімен топ-3-ке кірдім.' },
      { period: 'КЕЛЕСІ', role: 'Болашақ Data Scientist', org: 'Мүмкін, сіздің команда', desc: 'Қызығушылық — қате емес, мүмкіндік деген жерді іздеймін. Бағыт белгіленді.' },
    ],
  },
  blog: {
    title: 'ХАБАРЛАР КҮНДЕЛІГІ',
    lead: 'Жолдан жазылған жазбалар — қиналып үйренгенім, сіз қиналмаңыз.',
    readMore: 'ЖАЗБАНЫ ОҚУ',
    items: [
      { date: 'ҚАЗ 2025', title: '10 000 қала деректері маған туған қалам туралы не үйретті', excerpt: 'Алматыны білемін деп ойлағанмын. Көлігін картага түсіргенде теорияда өмір сүріппін деп түсіндім.', tag: 'ТАЛДАУ' },
      { date: 'ҚЫР 2025', title: 'Адал график өнері', excerpt: 'Қиық осьтер, таңдап алынған кезеңдер, алдамшы түстер — деректермен өтірік айту бойынша нұсқаулық және қалай айтпау керек.', tag: 'ВИЗУАЛИЗАЦИЯ' },
      { date: 'МҰҚ 2025', title: 'Алғашқы ML-моделім апат болды. Пост-мортем талдау.', excerpt: 'Оқыту деректерінде 98% дәлдік, шында 51%. Еленбеген валидациялық жиынға махаббат хаты.', tag: 'MACHINE LEARNING' },
      { date: 'ТАМ 2025', title: 'SQL — үй тапсырмасына жасырылған суперкүш', excerpt: 'Әркім нейрожелілерді қалайды. Көпшілік мансабын JOIN-де өткізеді. Сондықтан асықпайтын болдым.', tag: 'НЕГІЗДЕР' },
    ],
  },
  contact: {
    title: 'БАЙЛАНЫСҚА ШЫҒУ',
    lead: 'Әлем үлкен, бірақ пошта жәшігім кішкентай әрі қонақжай.',
    formTitle: 'СИГНАЛ ЖІБЕРУ',
    fields: { name: 'СІЗДІҢ АТЫҢЫЗ', email: 'EMAILІҢІЗ', message: 'ХАБАРЫҢЫЗ' },
    submit: 'ЖІБЕРУ',
    success: 'СИГНАЛ ҚАБЫЛДАНДЫ. Жақында жауап беремін.',
    directTitle: 'ТІКЕЛЕЙ АРНАЛАР',
    socials: [
      { name: 'EMAIL', value: 'tomiris@universe.kz' },
      { name: 'GITHUB', value: 'github.com/tomiris' },
      { name: 'LINKEDIN', value: 'linkedin.com/in/tomiris' },
      { name: 'ОРНАЛАСУЫ', value: 'Алматы, Қазақстан' },
    ],
  },
  footer: {
    tagline: 'Қызығушылық, код және тым көп кофе арқылы жасалды.',
    rights: '© 2025 TOMIRIS.EXE — БАРЛЫҚ СИГНАЛДАР ҚОРҒАЛҒАН',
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
