import type { Lang } from './LanguageContext';

/**
 * Dedicated translation object for the ETL Pipeline case study.
 * Python/SQL code, table and column names stay untranslated by design.
 */
const en = {
  hero: {
    subtitle:
      'A Python pipeline that automates the extraction, transformation and loading of data from a REST API into a SQLite database — from raw HTTP response to structured storage, with no manual step in between.',
    viewNotebook: 'VIEW THE NOTEBOOK',
    back: 'BACK TO PROJECTS',
  },
  overview: {
    lead:
      'The pipeline retrieves post data from the JSONPlaceholder API, transforms it using Pandas, and stores the processed records in a local SQLite database.',
    challengeTitle: 'MAIN CHALLENGE',
    challenge:
      'Avoiding unnecessary reprocessing. Instead of reloading everything on every run, the pipeline checks the highest existing record ID and loads only newer records.',
    runLabel: 'DEMONSTRATED RUN',
  },
  stages: {
    hint: 'CLICK A STAGE TO OPEN ITS DETAIL',
    flowNote: 'DATA FLOWS LEFT TO RIGHT — API RESPONSE IN, DATABASE ROWS OUT',
    codeLabel: 'ACTUAL CODE',
    items: [
      {
        num: '01',
        name: 'EXTRACT',
        source: 'JSONPlaceholder REST API',
        library: 'requests',
        points: [
          'HTTP GET request to the public JSONPlaceholder API',
          '10-second timeout on the connection',
          'Up to 3 retry attempts when a request fails',
          'Exponential backoff: the wait starts at 2 seconds and doubles after each failure',
        ],
        detail:
          'The first stage reaches out to the JSONPlaceholder REST API with a plain HTTP GET request. The connection is given 10 seconds to respond, and the status is checked explicitly. If the request fails, it is retried up to three times, waiting 2 seconds before the first retry and doubling that wait after every failure.',
        code: `def fetch_data(url, retries=3):
    delay = 2

    for attempt in range(retries):
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.json()

        except requests.exceptions.RequestException as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            time.sleep(delay)
            delay *= 2

    raise Exception("API failed")`,
      },
      {
        num: '02',
        name: 'TRANSFORM',
        source: 'Pandas DataFrame',
        library: 'pandas',
        points: [
          'Convert the raw API response into a Pandas DataFrame',
          'Select the userId, id, title and body columns',
          'Filter records where id is greater than the last stored ID',
          'Convert titles to uppercase',
          'Add a load timestamp to every record',
        ],
        detail:
          'Stage two turns the JSON response into a Pandas DataFrame and keeps only the four useful columns: userId, id, title and body. It then compares every record against the highest ID already stored in the database and keeps only newer ones — the incremental filter. Finally it uppercases the titles and stamps each row with the time it was processed.',
        code: `def transform(data, last_id):
    df = pd.DataFrame(data)

    df = df[['userId', 'id', 'title', 'body']]
    df = df[df['id'] > last_id]

    df['title'] = df['title'].str.upper()
    df['timestamp'] = datetime.utcnow().isoformat()

    return df`,
      },
      {
        num: '03',
        name: 'LOAD',
        source: 'SQLite database',
        library: 'posts.db · table posts',
        points: [
          'Destination is a local SQLite database file: posts.db',
          'Records land in a table named posts',
          'New rows are appended with pandas to_sql',
          'By design, only the filtered new records are passed to the load step',
        ],
        detail:
          'The final stage writes the surviving records into a local SQLite database file called posts.db, inside a table named posts, appending with pandas to_sql. If the transform step produced nothing new, the load step reports "No new data to load." and writes nothing at all.',
        code: `def load(df, conn):
    if df.empty:
        print("No new data to load.")
        return

    df.to_sql("posts", conn, if_exists="append", index=False)
    print(f"Loaded {len(df)} rows.")`,
      },
    ],
  },
  incremental: {
    heading: 'INCREMENTAL LOADING: FILTERING FOR NEW RECORDS.',
    watermarkCodeLabel: 'WATERMARK QUERY',
    watermarkCode: `def get_last_id(conn):
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS posts (
            userId INTEGER,
            id INTEGER PRIMARY KEY,
            title TEXT,
            body TEXT,
            timestamp TEXT
        )
    """)

    cursor.execute("SELECT MAX(id) FROM posts")
    result = cursor.fetchone()[0]

    return result if result is not None else 0`,
    steps: [
      {
        step: '01',
        title: 'Connect to the SQLite database',
        desc: 'The pipeline opens a connection to posts.db — the single source of truth for what has already been processed.',
      },
      {
        step: '02',
        title: 'Retrieve MAX(id) from the posts table',
        desc: 'One query asks the database for the highest record ID it currently holds. This number is the watermark.',
      },
      {
        step: '03',
        title: 'Compare incoming record IDs with the stored maximum',
        desc: 'Every record fetched from the API is checked against that watermark: is its ID newer than what is stored?',
      },
      {
        step: '04',
        title: 'Keep only records with a larger ID',
        desc: 'Anything at or below the watermark is dropped. Only newer records survive the filter.',
      },
      {
        step: '05',
        title: 'Append the remaining records',
        desc: 'The survivors are appended to the posts table. On the next run, the watermark has moved — already-stored records fall outside the filter.',
      },
    ],
    howTitle: 'HOW IT WORKS',
    how: 'The transform step selects records with IDs greater than the stored maximum ID. This assumes IDs are unique and increasing, as in this source. It reduces repeat processing on re-runs — it is not a guarantee against duplicates for every possible data source.',
  },
  reliability: {
    heading: 'DESIGNED FOR SCHEDULED EXECUTION.',
    items: [
      {
        title: 'RETRY MECHANISM',
        value: '3 total attempts',
        desc: 'The request function allows three total attempts: the initial call plus up to two retries after failures before the run gives up.',
      },
      {
        title: 'EXPONENTIAL BACKOFF',
        value: '2s → 4s → 8s',
        desc: 'The wait between retries starts at 2 seconds and doubles after each failed request, giving an overloaded API room to recover.',
      },
      {
        title: 'SCHEDULING',
        value: 'every 5 minutes',
        desc: 'The notebook defines a scheduler configured for a five-minute interval. The scheduler function is never started in the demonstrated notebook execution — only one manual run is shown. Continuous scheduled execution has not been verified.',
      },
    ],
    resultTitle: 'DEMONSTRATED RESULT',
    result: 'The notebook shows one execution that loaded 100 rows.',
    openNotebook: 'OPEN ETL.IPYNB',
  },
  limitations: {
    heading: 'LIMITATIONS & CONSIDERATIONS.',
    intro:
      'Stated plainly, because an honest pipeline report beats an impressive one:',
    items: [
      'The incremental filter assumes record IDs are unique and strictly increasing. It is not a general guarantee against duplicates — a source with non-increasing IDs would need a different strategy.',
      'The scheduler is defined in the notebook, but only one manual run was demonstrated. Continuous execution was not verified.',
      'The notebook uses datetime.utcnow(), which newer Python versions deprecate; a timezone-aware timestamp would be the natural follow-up.',
      'Run failures are printed to the notebook output only — there is no error persistence or alerting.',
    ],
  },
  reflection: {
    heading: 'WHAT THIS PROJECT DEMONSTRATES.',
    items: [
      'How a complete ETL cycle fits together: fetch, transform, load.',
      'Why incremental loading matters, and how a MAX(id) watermark implements it.',
      'How retries with exponential backoff make API access more resilient.',
      'What changes when a one-off script is prepared for scheduled runs — idempotency stops being optional.',
    ],
    nextCase: 'NEXT CASE',
  },
};

export type EtlPipelineContent = typeof en;

const ru: EtlPipelineContent = {
  hero: {
    subtitle:
      'Python-конвейер, который автоматизирует извлечение, преобразование и загрузку данных из REST API в базу данных SQLite — от сырого HTTP-ответа до структурированного хранилища, без ручных шагов.',
    viewNotebook: 'ОТКРЫТЬ НОУТБУК',
    back: 'НАЗАД К ПРОЕКТАМ',
  },
  overview: {
    lead:
      'Конвейер получает данные постов из JSONPlaceholder API, преобразует их с помощью Pandas и сохраняет обработанные записи в локальную базу SQLite.',
    challengeTitle: 'ГЛАВНАЯ ЗАДАЧА',
    challenge:
      'Избежать лишней повторной обработки. Вместо полной перезагрузки при каждом запуске конвейер проверяет максимальный существующий ID записи и загружает только более новые.',
    runLabel: 'ДЕМОНСТРАЦИОННЫЙ ЗАПУСК',
  },
  stages: {
    hint: 'НАЖМИТЕ НА ЭТАП, ЧТОБЫ ОТКРЫТЬ ДЕТАЛИ',
    flowNote: 'ДАННЫЕ ДВИЖУТСЯ СЛЕВА НАПРАВО — ОТВЕТ API НА ВХОДЕ, СТРОКИ В БАЗЕ НА ВЫХОДЕ',
    codeLabel: 'ИСХОДНЫЙ КОД',
    items: [
      {
        num: '01',
        name: 'EXTRACT',
        source: 'JSONPlaceholder REST API',
        library: 'requests',
        points: [
          'HTTP GET-запрос к публичному API JSONPlaceholder',
          'Тайм-аут соединения — 10 секунд',
          'До 3 повторных попыток при сбое запроса',
          'Экспоненциальная задержка: ожидание начинается с 2 секунд и удваивается после каждой неудачи',
        ],
        detail:
          'Первый этап обращается к REST API JSONPlaceholder обычным HTTP GET-запросом. На ответ даётся 10 секунд, статус проверяется явно. Если запрос не удаётся, он повторяется до трёх раз: 2 секунды перед первой попыткой и удвоение ожидания после каждой следующей неудачи.',
        code: `def fetch_data(url, retries=3):
    delay = 2

    for attempt in range(retries):
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.json()

        except requests.exceptions.RequestException as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            time.sleep(delay)
            delay *= 2

    raise Exception("API failed")`,
      },
      {
        num: '02',
        name: 'TRANSFORM',
        source: 'Pandas DataFrame',
        library: 'pandas',
        points: [
          'Преобразование сырого ответа API в Pandas DataFrame',
          'Выбор колонок userId, id, title и body',
          'Фильтрация записей, где id больше последнего сохранённого ID',
          'Приведение заголовков к верхнему регистру',
          'Добавление метки времени обработки к каждой записи',
        ],
        detail:
          'Второй этап превращает JSON-ответ в Pandas DataFrame и оставляет только четыре нужные колонки: userId, id, title и body. Затем каждая запись сравнивается с максимальным ID, уже хранящимся в базе, и остаются только более новые — инкрементальный фильтр. В конце заголовки приводятся к верхнему регистру, а каждая строка получает метку времени.',
        code: `def transform(data, last_id):
    df = pd.DataFrame(data)

    df = df[['userId', 'id', 'title', 'body']]
    df = df[df['id'] > last_id]

    df['title'] = df['title'].str.upper()
    df['timestamp'] = datetime.utcnow().isoformat()

    return df`,
      },
      {
        num: '03',
        name: 'LOAD',
        source: 'База данных SQLite',
        library: 'posts.db · таблица posts',
        points: [
          'Назначение — локальный файл базы данных SQLite: posts.db',
          'Записи попадают в таблицу posts',
          'Новые строки добавляются через pandas to_sql',
          'По задумке на этап загрузки передаются только отфильтрованные новые записи',
        ],
        detail:
          'Финальный этап записывает прошедшие фильтр записи в локальный файл базы данных SQLite — posts.db, в таблицу posts — добавлением через pandas to_sql. Если этап преобразования не нашёл нового, загрузка сообщает «No new data to load.» и не пишет ничего.',
        code: `def load(df, conn):
    if df.empty:
        print("No new data to load.")
        return

    df.to_sql("posts", conn, if_exists="append", index=False)
    print(f"Loaded {len(df)} rows.")`,
      },
    ],
  },
  incremental: {
    heading: 'ИНКРЕМЕНТАЛЬНАЯ ЗАГРУЗКА: ФИЛЬТР ТОЛЬКО НОВЫХ ЗАПИСЕЙ.',
    watermarkCodeLabel: 'ЗАПРОС ВОДОЯНОГО ЗНАКА',
    watermarkCode: `def get_last_id(conn):
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS posts (
            userId INTEGER,
            id INTEGER PRIMARY KEY,
            title TEXT,
            body TEXT,
            timestamp TEXT
        )
    """)

    cursor.execute("SELECT MAX(id) FROM posts")
    result = cursor.fetchone()[0]

    return result if result is not None else 0`,
    steps: [
      {
        step: '01',
        title: 'Подключение к базе данных SQLite',
        desc: 'Конвейер открывает соединение с posts.db — единственным источником истины о том, что уже обработано.',
      },
      {
        step: '02',
        title: 'Получение MAX(id) из таблицы posts',
        desc: 'Один запрос спрашивает у базы максимальный хранимый ID записи. Это число — водяной знак.',
      },
      {
        step: '03',
        title: 'Сравнение входящих ID с сохранённым максимумом',
        desc: 'Каждая запись из API сверяется с этим знаком: её ID новее того, что уже сохранён?',
      },
      {
        step: '04',
        title: 'Отбор записей с большим ID',
        desc: 'Всё, что не выше знака, отбрасывается. Фильтр оставляет только более новые записи.',
      },
      {
        step: '05',
        title: 'Добавление оставшихся записей',
        desc: 'Прошедшие фильтр записи добавляются в таблицу posts. При следующем запуске знак уже сдвинут — сохранённые записи оказываются вне фильтра.',
      },
    ],
    howTitle: 'КАК ЭТО РАБОТАЕТ',
    how: 'Этап преобразования отбирает записи с ID больше сохранённого максимума. Это предполагает, что ID уникальны и возрастают, как в этом источнике. Такой подход сокращает повторную обработку при повторных запусках, но не гарантирует защиту от дубликатов для всех возможных источников данных.',
  },
  reliability: {
    heading: 'СПРОЕКТИРОВАН ДЛЯ ЗАПУСКА ПО РАСПИСАНИЮ.',
    items: [
      {
        title: 'ПОВТОРНЫЕ ПОПЫТКИ',
        value: '3 попытки всего',
        desc: 'Функция запроса допускает три общие попытки: первоначальный вызов плюс до двух повторов после сбоев, прежде чем запуск прекращается.',
      },
      {
        title: 'ЭКСПОНЕНЦИАЛЬНАЯ ЗАДЕРЖКА',
        value: '2с → 4с → 8с',
        desc: 'Ожидание между попытками начинается с 2 секунд и удваивается после каждого сбоя, давая перегруженному API время восстановиться.',
      },
      {
        title: 'ПЛАНИРОВЩИК',
        value: 'каждые 5 минут',
        desc: 'В ноутбуке определён планировщик с пятиминутным интервалом. В показанном выполнении функция планировщика не запускается — продемонстрирован только один ручной запуск. Непрерывная работа по расписанию не проверялась.',
      },
    ],
    resultTitle: 'ПОКАЗАННЫЙ РЕЗУЛЬТАТ',
    result: 'Ноутбук демонстрирует одно выполнение, загрузившее 100 строк.',
    openNotebook: 'ОТКРЫТЬ ETL.IPYNB',
  },
  limitations: {
    heading: 'ОГРАНИЧЕНИЯ И ОСОБЕННОСТИ РЕАЛИЗАЦИИ.',
    intro: 'Сказано прямо, потому что честный отчёт о конвейере лучше эффектного:',
    items: [
      'Инкрементальный фильтр предполагает, что ID записей уникальны и строго возрастают. Это не общая гарантия от дубликатов — источник с не возрастающими ID потребовал бы другой стратегии.',
      'Планировщик определён в ноутбуке, но продемонстрирован только один ручной запуск. Непрерывное выполнение не проверялось.',
      'Ноутбук использует datetime.utcnow(), который в новых версиях Python устарел; естественный следующий шаг — метка времени с учётом часового пояса.',
      'Сбои выполнения выводятся только в ноутбук — сохранения ошибок и оповещений нет.',
    ],
  },
  reflection: {
    heading: 'ЧТО ДЕМОНСТРИРУЕТ ПРОЕКТ.',
    items: [
      'Как складывается полный цикл ETL: извлечение, преобразование, загрузка.',
      'Почему важна инкрементальная загрузка и как её реализует водяной знак MAX(id).',
      'Как повторные попытки с экспоненциальной задержкой делают обращение к API устойчивее.',
      'Что меняется, когда разовый сценарий готовится к запуску по расписанию — идемпотентность становится обязательной.',
    ],
    nextCase: 'СЛЕДУЮЩИЙ КЕЙС',
  },
};

const kz: EtlPipelineContent = {
  hero: {
    subtitle:
      'REST API-ден деректерді алып, түрлендіріп, SQLite дерекқорына жүктейтін Python конвейері. Төменде көрсетілген бір іске қосу толық циклді көрсетеді: шикі HTTP жауабынан құрылымдық сақтағышқа дейін.',
    viewNotebook: 'НОУТБУКТІ КӨРУ',
    back: 'ЖОБАЛАРҒА ҚАЙТУ',
  },
  overview: {
    lead:
      'Конвейер JSONPlaceholder API-ден пост деректерін алып, Pandas көмегімен түрлендіреді және өңделген жазбаларды жергілікті SQLite дерекқорына сақтайды.',
    challengeTitle: 'НЕГІЗГІ МӘСЕЛЕ',
    challenge:
      'Артық қайта өңдеуден сақтану. Әр іске қосуда бәрін қайта жүктейтін орнына, конвейер сақталған ең үлкен жазба ID-ін тексеріп, тек одан жаңаларын жүктейді.',
    runLabel: 'КӨРСЕТІЛГЕН ІСКЕ ҚОСУ',
  },
  stages: {
    hint: 'КЕЗЕҢДІ БАСЫП, ТОЛЫҒЫРАҚ АҚПАРАТ АШЫҢЫЗ',
    flowNote: 'ДЕРЕКТЕР СОЛДАН ОҢҒА ҚАРАЙ ЖЫЛЖЫДЫ — КІРЕГЕ API ЖАУАБЫ, ШЫҒАРҒА ДЕРЕКҚОР ЖОБАЛАРЫ',
    codeLabel: 'ТҮПНҰСҚА КОД',
    items: [
      {
        num: '01',
        name: 'EXTRACT',
        source: 'JSONPlaceholder REST API',
        library: 'requests',
        points: [
          'Ашық JSONPlaceholder API-ге HTTP GET сұрауы',
          'Байланысқа 10 секундтық күту уақыты',
          'Сұрау сәтсіз болса, 3-ке дейін қайталау',
          'Экспоненциалды кідіріс: күту 2 секундтан басталып, әр сәтсіздіктен кейін еселенеді',
        ],
        detail:
          'Бірінші кезең JSONPlaceholder REST API-ге қарапайым HTTP GET сұрауын жібереді. Жауапқа 10 секунд беріледі, статус анық тексеріледі. Сұрау сәтсіз болса, үш ретке дейін қайталанады: бірінші қайталау алдында 2 секунд, әр кейінгі сәтсіздіктен кейін күту еселенеді.',
        code: `def fetch_data(url, retries=3):
    delay = 2

    for attempt in range(retries):
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.json()

        except requests.exceptions.RequestException as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            time.sleep(delay)
            delay *= 2

    raise Exception("API failed")`,
      },
      {
        num: '02',
        name: 'TRANSFORM',
        source: 'Pandas DataFrame',
        library: 'pandas',
        points: [
          'Шикі API жауабын Pandas DataFrame-ке айналдыру',
          'userId, id, title және body бағаналарын таңдау',
          'id соңғы сақталған ID-ден үлкен жазбаларды сүзу',
          'Тақырыптарды бас әріпке түрлендіру',
          'Әр жазбаға өңдеу уақытының белгісін қосу',
        ],
        detail:
          'Екінші кезең JSON жауабын Pandas DataFrame-ке айналдырып, төрт қажетті бағананы ғана қалдырады: userId, id, title, body. Сосын әр жазба дерекқорда сақталған ең үлкен ID-мен салыстырылып, тек жаңалары қалады — инкременттік сүзгі. Соңында тақырыптар бас әріпке түрленіп, әр жолға өңдеу уақыты белгіленеді.',
        code: `def transform(data, last_id):
    df = pd.DataFrame(data)

    df = df[['userId', 'id', 'title', 'body']]
    df = df[df['id'] > last_id]

    df['title'] = df['title'].str.upper()
    df['timestamp'] = datetime.utcnow().isoformat()

    return df`,
      },
      {
        num: '03',
        name: 'LOAD',
        source: 'SQLite дерекқоры',
        library: 'posts.db · posts кестесі',
        points: [
          'Мақсат — жергілікті SQLite дерекқор файлы: posts.db',
          'Жазбалар posts кестесіне түседі',
          'Жаңа жолдар pandas to_sql арқылы қосылады',
          'Жобада тек сүзілген жаңа жазбалар ғана жүктеу кезеңіне беріледі',
        ],
        detail:
          'Соңғы кезең сүзгіден өткен жазбаларды жергілікті SQLite дерекқор файлы posts.db-дегі posts кестесіне pandas to_sql арқылы қосып жазады. Түрлендіру кезеңі ештеңе таппаса, жүктеу «No new data to load.» деп хабарлап, ештеңе жазбайды.',
        code: `def load(df, conn):
    if df.empty:
        print("No new data to load.")
        return

    df.to_sql("posts", conn, if_exists="append", index=False)
    print(f"Loaded {len(df)} rows.")`,
      },
    ],
  },
  incremental: {
    heading: 'ИНКРЕМЕНТТІ ЖҮКТЕУ: ТЕК ЖАҢА ЖАЗБАЛАРДЫ СҮЗУ.',
    watermarkCodeLabel: 'ВАТЕРМАРК СҰРАУЫ',
    watermarkCode: `def get_last_id(conn):
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS posts (
            userId INTEGER,
            id INTEGER PRIMARY KEY,
            title TEXT,
            body TEXT,
            timestamp TEXT
        )
    """)

    cursor.execute("SELECT MAX(id) FROM posts")
    result = cursor.fetchone()[0]

    return result if result is not None else 0`,
    steps: [
      {
        step: '01',
        title: 'SQLite дерекқорына қосылу',
        desc: 'Конвейер posts.db-ге қосылады — бұрын не өңделгені туралы жалғыз сенімді дереккөз.',
      },
      {
        step: '02',
        title: 'posts кестесінен MAX(id)-ді алу',
        desc: 'Бір сұрау дерекқордағы ең үлкен жазба ID-ін сұрайды. Бұл сан — ватермарк.',
      },
      {
        step: '03',
        title: 'Келіп түскен ID-лерді сақталған максимуммен салыстыру',
        desc: 'API-ден келген әр жазба осы ватермаркпен тексеріледі: оның ID-і сақталғаннан жаңа ма?',
      },
      {
        step: '04',
        title: 'Тек үлкенірек ID-лі жазбаларды қалдыру',
        desc: 'Ватермаркке тең немесе одан кіші жазбалар түсіп қалады. Сүзгі тек жаңа жазбаларды қалдырады.',
      },
      {
        step: '05',
        title: 'Қалған жазбаларды қосу',
        desc: 'Сүзгіден өткендер posts кестесіне қосылады. Келесі іске қосуда ватермарк жылжыған болады — сақталған жазбалар сүзгіден тыс қалады.',
      },
    ],
    howTitle: 'ҚАЛАЙ ЖҰМЫС ІСТЕЙДІ',
    how: 'Түрлендіру кезеңі сақталған максимумнан үлкен ID-лі жазбаларды таңдайды. Бұл ID-лер бірегей және өсетін деп болжайды — осы дереккөздегідей. Бұл қайталанған іске қосулардағы артық өңдеуді азайтады, бірақ кез келген дереккөз үшін дубликаттарға қарсы кепілдік емес.',
  },
  reliability: {
    heading: 'КЕСТЕ БОЙЫНША ОРЫНДАУҒА ЖОБАЛАНҒАН.',
    items: [
      {
        title: 'ҚАЙТАЛАУ МЕХАНИЗМІ',
        value: 'барлығы 3 талпыныс',
        desc: 'Сұрау функциясы үш жалпы талпынысқа мүмкіндік береді: алғашқы шақыру және сәтсіздіктерден кейінгі екіге дейінгі қайталау.',
      },
      {
        title: 'ЭКСПОНЕНЦИАЛДЫ КІДІРІС',
        value: '2с → 4с → 8с',
        desc: 'Талпыныстар арасындағы күту 2 секундтан басталып, әр сәтсіздіктен кейін еселенеді — шамадан тыс жүктелген API-ге қалпына келуге уақыт береді.',
      },
      {
        title: 'ЖОСПАРЛАУЫШ',
        value: '5 минут сайын',
        desc: 'Ноутбукте бес минуттық интервалға бейімделген жоспарлауыш анықталған. Көрсетілген орындалуда жоспарлауыш функциясы іске қосылмайды — тек бір қолмен орындалған жүгірту көрсетілген. Үздіксіз жоспарлы орындалу расталмаған.',
      },
    ],
    resultTitle: 'КӨРСЕТІЛГЕН НӘТИЖЕ',
    result: 'Ноутбук 100 жолды жүктеген бір орындалуды көрсетеді.',
    openNotebook: 'ETL.IPYNB АШУ',
  },
  limitations: {
    heading: 'ШЕКТЕУЛЕР ЖӘНЕ МЫСАЛАМДЫҚ ЕРЕКШЕЛІКТЕР.',
    intro: 'Ашық айтылған, өйткені конвейер туралы адал есебі әсерлі есебінен жақсы:',
    items: [
      'Инкременттік сүзгі жазба ID-лері бірегей және қатаң өсетін деп болжайды. Бұл дубликаттарға қарсы жалпы кепілдік емес — ID-лері өспейтін дереккөз басқа стратегияны қажет етер еді.',
      'Жоспарлауыш ноутбукте анықталған, бірақ тек бір қолмен орындалған іске қосу көрсетілген. Үздіксіз орындалу тексерілмеген.',
      'Ноутбук datetime.utcnow() қолданады, ол жаңа Python нұсқаларында ескірген; табиғи келесі қадам — уақыт белдеуін ескеретін белгі.',
      'Орындау сәтсіздіктері тек ноутбук нәтижесіне шығарылады — қателерді сақтау немесе хабарландыру жоқ.',
    ],
  },
  reflection: {
    heading: 'ЖОБА НЕ КӨРСЕТЕТІНІ.',
    items: [
      'Толық ETL циклі қалай құрылады: алу, түрлендіру, жүктеу.',
      'Инкременттік жүктеу неге маңызды және оны MAX(id) ватермаркі қалай жүзеге асырады.',
      'Экспоненциалды кідіріспен қайталаулар API-ге қатынауды қалай төзімді етеді.',
      'Бір реттік сценарий жоспар бойынша іске қосуға дайындалғанда не өзгереді — идемпотенттілік міндетті болады.',
    ],
    nextCase: 'КЕЛЕСІ КЕЙС',
  },
};

export const etlPipelineDict: Record<Lang, EtlPipelineContent> = { en, ru, kz };
