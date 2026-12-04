import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock, Database, ExternalLink, Github, Radio, Repeat, Send, Timer } from 'lucide-react';
import { SectionLabel } from '@/components/Decor';

const GITHUB_URL = 'https://github.com/ttaermy/Data-Science/blob/main/ETL.ipynb';

const techStack = ['PYTHON', 'PANDAS', 'REQUESTS', 'SQLITE', 'SCHEDULE'];

const stages = [
  {
    id: 'extract',
    num: '01',
    name: 'EXTRACT',
    icon: Radio,
    source: 'JSONPlaceholder REST API',
    library: 'requests',
    points: [
      'HTTP GET request to the public JSONPlaceholder API',
      '10-second timeout on the connection',
      'Up to 3 retry attempts when a request fails',
      'Exponential backoff: the wait starts at 2 seconds and grows after each failure',
    ],
    detail:
      'The first stage reaches out to the JSONPlaceholder REST API with a plain HTTP GET request. The connection is given 10 seconds to respond. If the request fails, it is retried up to three times, waiting 2 seconds before the first retry and doubling that wait after every failure — so a temporary network problem does not kill the whole run.',
  },
  {
    id: 'transform',
    num: '02',
    name: 'TRANSFORM',
    icon: Repeat,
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
  },
  {
    id: 'load',
    num: '03',
    name: 'LOAD',
    icon: Database,
    source: 'SQLite database',
    library: 'posts.db · table posts',
    points: [
      'Destination is a local SQLite database file: posts.db',
      'Records land in a table named posts',
      'New rows are appended with pandas to_sql',
      'Existing rows are never rewritten or duplicated',
    ],
    detail:
      'The final stage writes the surviving records into a local SQLite database file called posts.db, inside a table named posts. Appending with pandas to_sql means only genuinely new rows are inserted — anything already stored stays exactly as it was.',
  },
] as const;

const incrementalSteps = [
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
    desc: 'Anything at or below the watermark is dropped. Only genuinely new records survive the filter.',
  },
  {
    step: '05',
    title: 'Append the remaining records',
    desc: 'The survivors are appended to the posts table. On the next run, the watermark has moved — so stored records are not fetched again.',
  },
];

const features = [
  {
    icon: Repeat,
    title: 'RETRY MECHANISM',
    value: '3 attempts',
    desc: 'A failed request is not the end of the run. The pipeline tries again — up to three times in total — before giving up.',
  },
  {
    icon: Timer,
    title: 'EXPONENTIAL BACKOFF',
    value: '2s → 4s → 8s',
    desc: 'The wait between retries starts at 2 seconds and doubles after each failed request, giving an overloaded API room to recover.',
  },
  {
    icon: Clock,
    title: 'SCHEDULING',
    value: 'every 5 minutes',
    desc: 'The notebook defines a scheduler configured to run the ETL function every five minutes. The demonstrated notebook output shows one execution — not a verified continuous run.',
  },
];

function StagePanel({ open, onToggle, stage, index }: { open: boolean; onToggle: () => void; stage: (typeof stages)[number]; index: number }) {
  const Icon = stage.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="flex-1"
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full flex-col border p-8 text-left transition-colors duration-300 md:min-h-[420px] ${
          open ? 'border-lime/60 bg-pine/70' : 'border-cream/10 bg-pine/40 hover:border-lime/40'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.3em] text-lime">{stage.num}</span>
          <Icon size={22} className={open ? 'text-lime' : 'text-cream/50'} />
        </div>
        <h3 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream">{stage.name}</h3>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">SOURCE</p>
        <p className="mt-1 text-sm text-sage">{stage.source}</p>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">LIBRARY</p>
        <p className="mt-1 text-sm text-sage">{stage.library}</p>

        <ul className="mt-6 space-y-2.5">
          {stage.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-cream/70">
              <Check size={14} className="mt-0.5 shrink-0 text-lime" />
              {pt}
            </li>
          ))}
        </ul>

        <span className="mt-auto flex items-center gap-2 pt-6 font-mono text-[10px] tracking-[0.25em] text-lime/80">
          {open ? 'HIDE DETAIL' : 'SHOW DETAIL'}
          <ChevronDown size={13} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>

      {open && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="overflow-hidden border border-t-0 border-lime/30 bg-forest/80 p-6 text-sm leading-relaxed text-cream/70"
        >
          {stage.detail}
        </motion.p>
      )}
    </motion.div>
  );
}

function FlowConnector({ vertical }: { vertical: boolean }) {
  return vertical ? (
    <div className="flex justify-center py-2" aria-hidden="true">
      <svg width="20" height="44" viewBox="0 0 20 44" fill="none">
        <line x1="10" y1="0" x2="10" y2="36" stroke="#B8E58D" strokeOpacity="0.5" strokeWidth="1.5" className="dataflow-dash" />
        <path d="M5 34 L10 42 L15 34" stroke="#B8E58D" strokeOpacity="0.8" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  ) : (
    <div className="hidden items-center px-1 md:flex" aria-hidden="true">
      <svg width="52" height="20" viewBox="0 0 52 20" fill="none" className="text-lime">
        <line x1="0" y1="10" x2="42" y2="10" stroke="#B8E58D" strokeOpacity="0.5" strokeWidth="1.5" className="dataflow-dash" />
        <path d="M40 5 L48 10 L40 15" stroke="#B8E58D" strokeOpacity="0.8" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

export default function EtlPipelineCase() {
  const [openStage, setOpenStage] = useState<string | null>('extract');

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      {/* ============ A. HERO ============ */}
      <SectionLabel>PROJECT_001 / ETL.SYS</SectionLabel>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-8"
        >
          <h1 className="font-grotesk font-bold leading-[0.9] tracking-tighter">
            <span className="block text-4xl text-cream md:text-6xl">AUTOMATED</span>
            <span className="outline-text-lime block text-4xl md:text-6xl">ETL PIPELINE</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/70">
            A Python pipeline that automates the extraction, transformation and loading of data
            from a REST API into a SQLite database — from raw HTTP response to structured storage,
            with no manual step in between.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="lg:col-span-4"
        >
          <div className="flex flex-wrap gap-2">
            {techStack.map((tag) => (
              <span key={tag} className="border border-lime/40 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-lime">
                {tag}
              </span>
            ))}
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 bg-lime px-7 py-4 font-mono text-xs tracking-[0.2em] text-forest transition-colors duration-300 hover:bg-cream"
          >
            <Github size={15} />
            VIEW THE NOTEBOOK
            <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-14"
      >
        <Link
          to="/projects"
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cream/50 transition-colors hover:text-lime"
        >
          <ArrowLeft size={14} /> BACK TO PROJECTS
        </Link>
      </motion.div>

      {/* ============ B. OVERVIEW ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>OVERVIEW.TXT</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="font-grotesk text-2xl font-medium leading-snug text-cream md:text-3xl lg:col-span-7"
          >
            The pipeline retrieves post data from the JSONPlaceholder API, transforms it using
            Pandas, and stores the processed records in a local SQLite database.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="border border-lime/30 bg-pine/40 p-8">
              <p className="font-mono text-[10px] tracking-[0.3em] text-lime">MAIN CHALLENGE</p>
              <p className="mt-4 leading-relaxed text-cream/75">
                Avoiding unnecessary reprocessing. Instead of reloading everything on every run,
                the pipeline checks the highest existing record ID and loads only newer records.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border border-cream/10 bg-pine/30 px-6 py-4">
              <span className="font-mono text-[10px] tracking-[0.25em] text-cream/40">DEMONSTRATED RUN</span>
              <span className="font-grotesk text-2xl font-bold text-lime">100 ROWS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ C. PIPELINE VISUALIZATION ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>PIPELINE.FLOW</SectionLabel>
            <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
              THREE STAGES, ONE FLOW.
            </h2>
          </div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-cream/40">
            CLICK A STAGE TO OPEN ITS DETAIL
          </p>
        </div>

        {/* vertical on mobile */}
        <div className="mt-12 flex flex-col md:hidden">
          {stages.map((stage, i) => (
            <div key={stage.id}>
              {i > 0 && <FlowConnector vertical />}
              <StagePanel
                stage={stage}
                index={i}
                open={openStage === stage.id}
                onToggle={() => setOpenStage(openStage === stage.id ? null : stage.id)}
              />
            </div>
          ))}
        </div>

        {/* horizontal on desktop */}
        <div className="mt-12 hidden md:flex md:items-stretch">
          {stages.map((stage, i) => (
            <div key={stage.id} className="flex flex-1 items-stretch">
              {i > 0 && <FlowConnector vertical={false} />}
              <StagePanel
                stage={stage}
                index={i}
                open={openStage === stage.id}
                onToggle={() => setOpenStage(openStage === stage.id ? null : stage.id)}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-cream/40">
          <Send size={12} className="text-lime" />
          DATA FLOWS LEFT TO RIGHT — API RESPONSE IN, DATABASE ROWS OUT
        </div>
      </section>

      {/* ============ D. INCREMENTAL LOADING ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>WATERMARK.LOGIC</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          INCREMENTAL LOADING: FILTERING FOR NEW RECORDS.
        </h2>

        <div className="relative mt-16">
          <span className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-lime/50 via-cream/15 to-transparent" />
          <div className="space-y-10">
            {incrementalSteps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-lime bg-forest" />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-xs tracking-[0.3em] text-lime">{s.step}</span>
                  <h3 className="font-grotesk text-xl font-bold tracking-tight text-cream md:text-2xl">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-2 max-w-2xl leading-relaxed text-cream/65">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-14 border border-cream/10 bg-pine/40 p-8"
        >
          <p className="font-mono text-[10px] tracking-[0.3em] text-sage">HOW IT WORKS</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-cream/70">
            The method filters records with IDs greater than the highest stored ID — assuming IDs
            are unique and increasing, as in this example. That keeps repeat runs from inserting
            already-stored records.
          </p>
        </motion.div>
      </section>

      {/* ============ E. RELIABILITY & SCHEDULING ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>RELIABILITY.CFG</SectionLabel>
        <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          BUILT FOR SCHEDULED EXECUTION.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden border border-cream/10 bg-pine/40 p-8 transition-colors duration-300 hover:border-lime/40"
              >
                <span className="outline-text pointer-events-none absolute -right-3 -top-7 font-grotesk text-[7rem] font-bold leading-none opacity-40">
                  0{i + 1}
                </span>
                <Icon size={24} className="text-lime" />
                <h3 className="mt-6 font-mono text-[11px] tracking-[0.3em] text-cream/50">{f.title}</h3>
                <p className="mt-3 font-grotesk text-3xl font-bold tracking-tight text-lime">{f.value}</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/65">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-start justify-between gap-6 border border-lime/30 bg-lime/5 p-8 md:flex-row md:items-center"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-lime">DEMONSTRATED RESULT</p>
            <p className="mt-2 font-grotesk text-xl font-bold text-cream md:text-2xl">
              The notebook shows one execution that loaded 100 rows.
            </p>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 border border-lime px-7 py-4 font-mono text-xs tracking-[0.2em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
          >
            <Github size={15} /> OPEN ETL.IPYNB
            <ArrowRight size={13} />
          </a>
        </motion.div>

        <div className="mt-16">
          <Link
            to="/projects"
            className="inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
          >
            <ArrowLeft size={15} /> ALL PROJECTS
          </Link>
        </div>
      </section>
    </div>
  );
}
