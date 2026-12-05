import type { Lang } from './LanguageContext';

/**
 * Dedicated translation object for the Data Warehouse case study.
 * SQL keywords, table and column names stay untranslated by design.
 */
const en = {
  hero: {
    subtitle:
      'A relational data warehouse project built with PostgreSQL, using a star-schema structure to organize sales data and support analytical queries.',
    viewSql: 'VIEW SQL SOURCE',
    back: 'BACK TO PROJECTS',
  },
  architecture: {
    heading: 'A STAR-SHAPED DATA MODEL.',
    intro:
      'The warehouse uses one fact table connected to three dimension tables. FACT_SALES stores the transactions, while the dimension tables describe the products, customers and dates those transactions refer to.',
    hint: 'SELECT A TABLE TO INSPECT IT',
    legendTitle: 'RELATIONSHIPS',
    purpose: 'PURPOSE',
    columns: 'COLUMNS',
    primaryKey: 'PRIMARY KEY',
    foreignKeys: 'FOREIGN KEYS',
    none: 'none',
    factBadge: 'FACT TABLE',
    dimBadge: 'DIMENSION TABLE',
    purposes: {
      fact_sales:
        'Stores sales transactions and the measurable values of each sale — quantity, unit price and revenue — linked to the three dimensions.',
      dim_product: 'Describes the products sold: title, author, genre and list price.',
      dim_customer:
        'Describes the customers: name, contact email, loyalty tier and registration date.',
      dim_date:
        'Provides calendar attributes — year, quarter, month, weekday — for time-based analysis.',
    },
  },
  structure: {
    heading: 'THE STRUCTURE BEHIND THE DATA.',
    intro:
      'One fact table holds the measurable events; three dimension tables hold the descriptive context. Roles:',
    roles: [
      'Fact table — stores sales transactions and measurable values.',
      'Product dimension — describes products.',
      'Customer dimension — describes customers.',
      'Date dimension — provides calendar attributes for time-based analysis.',
    ],
    showColumns: 'SHOW COLUMNS',
    hideColumns: 'HIDE COLUMNS',
  },
  queries: {
    heading: 'TURNING STRUCTURE INTO INSIGHTS.',
    intro:
      'Six analytical queries run against the star schema. Each is expandable — the SQL is shown as written in the project.',
    items: [
      {
        title: 'Revenue by product genre',
        analyzes:
          'Adds up revenue per product genre to show which categories generate the most sales.',
        ops: 'Uses JOIN to connect fact_sales with dim_product, SUM to add revenue, GROUP BY genre and ORDER BY to sort descending.',
      },
      {
        title: 'Orders and revenue by customer loyalty tier',
        analyzes: 'Counts distinct orders and total revenue for each loyalty tier.',
        ops: 'Uses JOIN, COUNT(DISTINCT) for unique order IDs, SUM for revenue and GROUP BY tier.',
      },
      {
        title: 'Monthly revenue in 2024',
        analyzes: 'Shows total revenue for each month of 2024, in calendar order.',
        ops: 'Joins the date dimension, filters year = 2024 with WHERE, groups by month and orders chronologically.',
      },
      {
        title: 'Top three products by quantity sold',
        analyzes: 'Finds the three products sold in the highest total quantity.',
        ops: 'Uses JOIN, SUM on quantity, GROUP BY title, ORDER BY descending and LIMIT 3.',
      },
      {
        title: 'Average order value',
        analyzes: 'Calculates the average value of an order across the whole fact table.',
        ops: 'Divides SUM(revenue) by COUNT(DISTINCT order_id) in a single aggregate query.',
      },
      {
        title: 'High-spending customers',
        analyzes: 'Lists customers whose total spending exceeds 100.',
        ops: 'Groups revenue by customer and uses HAVING to filter groups after aggregation.',
      },
    ],
  },
  scd: {
    heading: "CUSTOMER HISTORY DOESN'T STAND STILL.",
    intro:
      "This project demonstrates Slowly Changing Dimension Type 2: instead of overwriting a customer's old loyalty tier, the change is kept as history. When C1001 — Alice Johnson — moves from Gold to Platinum, the old record is closed and a new version is inserted.",
    points: [
      'Old information is retained rather than overwritten.',
      'A new version of the customer is inserted.',
      'The current version is marked with is_current = TRUE.',
      'The validity period is represented by start_date and end_date.',
    ],
    note:
      'This page documents the SQL demonstration included in the project — not a fully automated SCD processing pipeline.',
    version: 'VERSION',
    tier: 'LOYALTY TIER',
    validThrough: 'VALID THROUGH',
    validFrom: 'VALID FROM',
    current: 'IS_CURRENT',
    transition: 'TIER CHANGE',
  },
  summary: {
    heading: 'WHAT THE PROJECT CONTAINS.',
    facts: [
      { value: '1', label: 'PostgreSQL database created — lab10' },
      { value: '3', label: 'dimension tables' },
      { value: '1', label: 'fact table' },
      { value: '4 / 4', label: 'sample products and sample customers — 4 each' },
      { value: '7 / 7', label: 'sales transactions / date records' },
      { value: '6', label: 'analytical SQL queries' },
      { value: '1', label: 'SCD Type 2 customer-history example' },
    ],
    reflectionTitle: 'WHAT I TOOK AWAY',
    reflection: [
      'Understanding fact and dimension tables.',
      'Modeling relationships with primary and foreign keys.',
      'Writing analytical SQL queries.',
      'Understanding how SCD Type 2 preserves historical changes.',
    ],
    nextCase: 'NEXT CASE',
  },
};

export type DataWarehouseContent = typeof en;

const ru: DataWarehouseContent = {
  hero: {
    subtitle:
      'Проект реляционного хранилища данных на PostgreSQL со звёздной схемой для организации данных о продажах и аналитических запросов.',
    viewSql: 'ИСХОДНЫЙ SQL',
    back: 'НАЗАД К ПРОЕКТАМ',
  },
  architecture: {
    heading: 'ЗВЕЗДНАЯ МОДЕЛЬ ДАННЫХ.',
    intro:
      'Хранилище использует одну таблицу фактов, связанную с тремя таблицами измерений. FACT_SALES хранит транзакции, а таблицы измерений описывают продукты, клиентов и даты этих транзакций.',
    hint: 'ВЫБЕРИТЕ ТАБЛИЦУ ДЛЯ ПРОСМОТРА',
    legendTitle: 'СВЯЗИ',
    purpose: 'НАЗНАЧЕНИЕ',
    columns: 'КОЛОНКИ',
    primaryKey: 'ПЕРВИЧНЫЙ КЛЮЧ',
    foreignKeys: 'ВНЕШНИЕ КЛЮЧИ',
    none: 'нет',
    factBadge: 'ТАБЛИЦА ФАКТОВ',
    dimBadge: 'ТАБЛИЦА ИЗМЕРЕНИЙ',
    purposes: {
      fact_sales:
        'Хранит транзакции продаж и измеримые значения каждой продажи — количество, цену за единицу и выручку — со ссылками на три измерения.',
      dim_product: 'Описывает продаваемые товары: название, автора, жанр и цену.',
      dim_customer:
        'Описывает клиентов: имя, email, уровень лояльности и дату регистрации.',
      dim_date:
        'Даёт календарные атрибуты — год, квартал, месяц, день недели — для анализа по времени.',
    },
  },
  structure: {
    heading: 'СТРУКТУРА ЗА ДАННЫМИ.',
    intro:
      'Одна таблица фактов хранит измеримые события; три таблицы измерений — описательный контекст. Роли:',
    roles: [
      'Таблица фактов — хранит транзакции продаж и измеримые значения.',
      'Измерение продуктов — описывает товары.',
      'Измерение клиентов — описывает клиентов.',
      'Измерение дат — даёт календарные атрибуты для анализа по времени.',
    ],
    showColumns: 'ПОКАЗАТЬ КОЛОНКИ',
    hideColumns: 'СКРЫТЬ КОЛОНКИ',
  },
  queries: {
    heading: 'ОТ СТРУКТУРЫ К ИНСАЙТАМ.',
    intro:
      'Шесть аналитических запросов выполняются на звёздной схеме. Каждый раскрывается — SQL показан так, как он написан в проекте.',
    items: [
      {
        title: 'Выручка по жанрам продуктов',
        analyzes:
          'Суммирует выручку по жанрам, показывая, какие категории приносят больше всего продаж.',
        ops: 'Использует JOIN для соединения fact_sales с dim_product, SUM для выручки, GROUP BY по жанру и ORDER BY по убыванию.',
      },
      {
        title: 'Заказы и выручка по уровням лояльности',
        analyzes: 'Считает уникальные заказы и общую выручку для каждого уровня лояльности.',
        ops: 'Использует JOIN, COUNT(DISTINCT) для уникальных номеров заказов, SUM для выручки и GROUP BY по уровню.',
      },
      {
        title: 'Выручка по месяцам за 2024 год',
        analyzes: 'Показывает общую выручку за каждый месяц 2024 года в календарном порядке.',
        ops: 'Соединяет измерение дат, фильтрует year = 2024 через WHERE, группирует по месяцам и сортирует хронологически.',
      },
      {
        title: 'Топ-3 продуктов по количеству',
        analyzes: 'Находит три продукта с наибольшим суммарным количеством продаж.',
        ops: 'Использует JOIN, SUM по количеству, GROUP BY по названию, ORDER BY по убыванию и LIMIT 3.',
      },
      {
        title: 'Средний чек',
        analyzes: 'Вычисляет среднюю стоимость заказа по всей таблице фактов.',
        ops: 'Делит SUM(revenue) на COUNT(DISTINCT order_id) в одном агрегатном запросе.',
      },
      {
        title: 'Крупные покупатели',
        analyzes: 'Выводит клиентов с суммарными тратами больше 100.',
        ops: 'Группирует выручку по клиентам и использует HAVING для фильтрации после агрегации.',
      },
    ],
  },
  scd: {
    heading: 'ИСТОРИЯ КЛИЕНТОВ НЕ СТОИТ НА МЕСТЕ.',
    intro:
      'Проект демонстрирует Slowly Changing Dimension Type 2: вместо перезаписи старого уровня лояльности изменение сохраняется как история. Когда C1001 — Алиса Джонсон — переходит с Gold на Platinum, старая запись закрывается, а новая версия вставляется.',
    points: [
      'Старая информация сохраняется, а не перезаписывается.',
      'Новая версия записи клиента вставляется.',
      'Текущая версия помечена is_current = TRUE.',
      'Период действия задан полями start_date и end_date.',
    ],
    note:
      'Эта страница документирует SQL-демонстрацию из проекта — а не полностью автоматизированный конвейер обработки SCD.',
    version: 'ВЕРСИЯ',
    tier: 'УРОВЕНЬ ЛОЯЛЬНОСТИ',
    validThrough: 'ДЕЙСТВУЕТ ДО',
    validFrom: 'ДЕЙСТВУЕТ С',
    current: 'IS_CURRENT',
    transition: 'СМЕНА УРОВНЯ',
  },
  summary: {
    heading: 'ЧТО СОДЕРЖИТ ПРОЕКТ.',
    facts: [
      { value: '1', label: 'созданная база данных PostgreSQL — lab10' },
      { value: '3', label: 'таблицы измерений' },
      { value: '1', label: 'таблица фактов' },
      { value: '4 / 4', label: 'примеров: 4 продукта и 4 клиента' },
      { value: '7 / 7', label: 'транзакции / записи дат' },
      { value: '6', label: 'аналитических SQL-запроса' },
      { value: '1', label: 'пример истории клиента SCD Type 2' },
    ],
    reflectionTitle: 'ЧТО Я ВЫНЕСЛА',
    reflection: [
      'Понимание таблиц фактов и измерений.',
      'Моделирование связей через первичные и внешние ключи.',
      'Написание аналитических SQL-запросов.',
      'Понимание того, как SCD Type 2 сохраняет исторические изменения.',
    ],
    nextCase: 'СЛЕДУЮЩИЙ КЕЙС',
  },
};

const kz: DataWarehouseContent = {
  hero: {
    subtitle:
      'PostgreSQL негізіндегі реляциялық деректер қоймасы жобасы: сатылым деректерін ұйымдастыру және аналитикалық сұрауларды қолдау үшін жұлдызды схема қолданылады.',
    viewSql: 'SQL ДЕРЕККӨЗІН КӨРУ',
    back: 'ЖОБАЛАРҒА ҚАЙТУ',
  },
  architecture: {
    heading: 'ЖҰЛДЫЗ ТӘРІЗДІ ДЕРЕКТЕР МОДЕЛІ.',
    intro:
      'Қойма үш өлшем кестесімен байланысқан бір факт кестесін қолданады. FACT_SALES транзакцияларды сақтайды, ал өлшем кестелері өнімдерді, тұтынушыларды және даталарды сипаттайды.',
    hint: 'КЕСТЕНИ ТАҢДАП КӨРІҢІЗ',
    legendTitle: 'БАЙЛАНЫСТАР',
    purpose: 'МАҚСАТЫ',
    columns: 'БАҒАНАЛАР',
    primaryKey: 'БІРІНШІЛІК КІЛТ',
    foreignKeys: 'СЫРТҚЫ КІЛТТЕР',
    none: 'жоқ',
    factBadge: 'ФАКТ КЕСТЕСІ',
    dimBadge: 'ӨЛШЕМ КЕСТЕСІ',
    purposes: {
      fact_sales:
        'Сатылым транзакцияларын және әр сатылымның өлшенетін мәндерін — санын, бірлік бағасын және түсімін — үш өлшеммен байланыстырып сақтайды.',
      dim_product: 'Сатылатын өнімдерді сипаттайды: атауы, авторы, жанры және бағасы.',
      dim_customer:
        'Тұтынушыларды сипаттайды: аты, email, адалдық деңгейі және тіркелу күні.',
      dim_date:
        'Уақыт бойынша талдау үшін күнтізбе атрибуттарын — жыл, тоқсан, ай, апта күні — береді.',
    },
  },
  structure: {
    heading: 'ДЕРЕКТЕРДІҢ АРТЫНДАҒЫ ҚҰРЫЛЫМ.',
    intro:
      'Бір факт кестесі өлшенетін оқиғаларды сақтайды; үш өлшем кестесі сипаттамалық контекстті ұстайды. Рөлдер:',
    roles: [
      'Факт кестесі — сатылым транзакцияларын және өлшенетін мәндерді сақтайды.',
      'Өнім өлшемі — өнімдерді сипаттайды.',
      'Тұтынушы өлшемі — тұтынушыларды сипаттайды.',
      'Дата өлшемі — уақыт бойынша талдауға күнтізбе атрибуттарын береді.',
    ],
    showColumns: 'БАҒАНАЛАРДЫ КӨРСЕТУ',
    hideColumns: 'ЖАСЫРУ',
  },
  queries: {
    heading: 'ҚҰРЫЛЫМДАН ИНСАЙТКА ДЕЙІН.',
    intro:
      'Жұлдызды схемаға алты аналитикалық сұрау орындалады. Әрқайсысы ашылады — SQL жобада жазылғандай көрсетілген.',
    items: [
      {
        title: 'Өнім жанры бойынша түсім',
        analyzes:
          'Қай санаттар көп сатылым әкелетінін көрсете отырып, жанр бойынша түсімді қосады.',
        ops: 'fact_sales пен dim_product-ті JOIN арқылы қосып, түсім үшін SUM, жанр бойынша GROUP BY және кему ретімен ORDER BY қолданады.',
      },
      {
        title: 'Адалдық деңгейі бойынша тапсырыстар мен түсім',
        analyzes: 'Әр адалдық деңгейі үшін бірегей тапсырыстар мен жалпы түсімді есептейді.',
        ops: 'JOIN, бірегей тапсырыс нөмірлері үшін COUNT(DISTINCT), түсім үшін SUM және деңгей бойынша GROUP BY қолданады.',
      },
      {
        title: '2024 жылғы айлық түсім',
        analyzes: '2024 жылдың әр айындағы жалпы түсімді күнтізбе ретімен көрсетеді.',
        ops: 'Дата өлшемін қосып, WHERE арқылы year = 2024 сүзеді, айлар бойынша топтайды және хронологиялық түрде сұрыптайды.',
      },
      {
        title: 'Саны бойынша топ-3 өнім',
        analyzes: 'Жалпы саны бойынша ең көп сатылған үш өнімді табады.',
        ops: 'JOIN, санына SUM, атауы бойынша GROUP BY, кему ретімен ORDER BY және LIMIT 3 қолданады.',
      },
      {
        title: 'Орташа тапсырыс құны',
        analyzes: 'Бүкіл факт кестесі бойынша тапсырыстың орташа құнын есептейді.',
        ops: 'Бір агрегаттық сұрауда SUM(revenue) мәнін COUNT(DISTINCT order_id)-ге бөледі.',
      },
      {
        title: 'Көп жұмсаған тұтынушылар',
        analyzes: 'Жалпы шығыны 100-ден асатын тұтынушыларды шығарады.',
        ops: 'Түсімді тұтынушылар бойынша топтап, агрегациядан кейін сүзу үшін HAVING қолданады.',
      },
    ],
  },
  scd: {
    heading: 'ТҰТЫНУШЫ ТАРИХЫ ОРЫНДА ТҰРМАЙДЫ.',
    intro:
      'Жоба Slowly Changing Dimension Type 2 әдісін көрсетеді: тұтынушының ескі адалдық деңгейін үстінен жазудың орнына, өзгеріс тарих ретінде сақталады. C1001 — Алиса Джонсон — Gold-дан Platinum-ға өткенде, ескі жазба жабылып, жаңа нұсқа енгізіледі.',
    points: [
      'Ескі ақпарат үстінен жазылмайды, сақталады.',
      'Тұтынушы жазбасының жаңа нұсқасы енгізіледі.',
      'Ағымдағы нұсқа is_current = TRUE деп белгіленеді.',
      'Қолданылу кезеңі start_date және end_date өрістерімен беріледі.',
    ],
    note:
      'Бұл бет жобадағы SQL демонстрациясын құжаттайды — толық автоматтандырылған SCD конвейерін емес.',
    version: 'НҰСҚА',
    tier: 'АДАЛДЫҚ ДЕҢГЕЙІ',
    validThrough: 'МЕРЗІМІ БІТТЕДІ',
    validFrom: 'МЕРЗІМІ БАСТАЛДЫ',
    current: 'IS_CURRENT',
    transition: 'ДЕҢГЕЙ АУЫСУЫ',
  },
  summary: {
    heading: 'ЖОБАНЫҢ ҚҰРАМЫ.',
    facts: [
      { value: '1', label: 'құрылған PostgreSQL дерекқоры — lab10' },
      { value: '3', label: 'өлшем кестелері' },
      { value: '1', label: 'факт кестесі' },
      { value: '4 / 4', label: 'үлгі: 4 өнім және 4 тұтынушы' },
      { value: '7 / 7', label: 'транзакциялар / дата жазбалары' },
      { value: '6', label: 'аналитикалық SQL сұраулары' },
      { value: '1', label: 'SCD Type 2 тұтынушы тарихы мысалы' },
    ],
    reflectionTitle: 'МЕН ОЙЫМДА ҚАЛДЫРҒАНЫМ',
    reflection: [
      'Факт және өлшем кестелерін түсіну.',
      'Біріншілік және сыртқы кілттер арқылы байланыстарды модельдеу.',
      'Аналитикалық SQL сұрауларын жазу.',
      'SCD Type 2 тарихи өзгерістерді қалай сақтайтынын түсіну.',
    ],
    nextCase: 'КЕЛЕСІ КЕЙС',
  },
};

export const dataWarehouseDict: Record<Lang, DataWarehouseContent> = { en, ru, kz };
