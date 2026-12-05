import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Database,
  ExternalLink,
  Github,
  Radio,
  Repeat,
  Send,
  Timer,
} from 'lucide-react';
import { SectionLabel } from '@/components/Decor';
import { useLang } from '@/i18n/LanguageContext';
import { etlPipelineDict } from '@/i18n/etlPipeline';

const GITHUB_URL = 'https://github.com/ttaermy/Data-Science/blob/main/ETL.ipynb';

const techStack = ['PYTHON', 'PANDAS', 'REQUESTS', 'SQLITE', 'SCHEDULE'];

const stageIcons = [Radio, Repeat, Database] as const;

function CodePanel({ code, label }: { code: string; label: string }) {
  return (
    <div className="overflow-hidden border border-cream/15 bg-[#0d1514]">
      <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2">
        <span className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{label}</span>
        <span className="h-2 w-2 rounded-full bg-lime/60" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-sage md:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function StagePanel({
  open,
  onToggle,
  index,
  content,
  codeLabel,
}: {
  open: boolean;
  onToggle: () => void;
  index: number;
  content: (typeof etlPipelineDict.en.stages.items)[number];
  codeLabel: string;
}) {
  const Icon = stageIcons[index];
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
          <span className="font-mono text-xs tracking-[0.3em] text-lime">{content.num}</span>
          <Icon size={22} className={open ? 'text-lime' : 'text-cream/50'} />
        </div>
        <h3 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream">{content.name}</h3>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">SOURCE</p>
        <p className="mt-1 text-sm text-sage">{content.source}</p>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">LIBRARY</p>
        <p className="mt-1 text-sm text-sage">{content.library}</p>

        <ul className="mt-6 space-y-2.5">
          {content.points.map((pt) => (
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
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4 overflow-hidden border border-t-0 border-lime/30 bg-forest/80 p-6"
        >
          <p className="text-sm leading-relaxed text-cream/70">{content.detail}</p>
          <CodePanel code={content.code} label={codeLabel} />
        </motion.div>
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
  const { lang } = useLang();
  const dw = etlPipelineDict[lang];
  const [openStage, setOpenStage] = useState<string | null>('extract');

  const reliabilityIcons = [Repeat, Timer, Clock] as const;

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
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/70">{dw.hero.subtitle}</p>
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
            {dw.hero.viewNotebook}
            <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }} className="mt-14">
        <Link
          to="/projects"
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cream/50 transition-colors hover:text-lime"
        >
          <ArrowLeft size={14} /> {dw.hero.back}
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
            {dw.overview.lead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="border border-lime/30 bg-pine/40 p-8">
              <p className="font-mono text-[10px] tracking-[0.3em] text-lime">{dw.overview.challengeTitle}</p>
              <p className="mt-4 leading-relaxed text-cream/75">{dw.overview.challenge}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border border-cream/10 bg-pine/30 px-6 py-4">
              <span className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.overview.runLabel}</span>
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
          <p className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.stages.hint}</p>
        </div>

        {/* vertical on mobile */}
        <div className="mt-12 flex flex-col md:hidden">
          {dw.stages.items.map((stage, i) => (
            <div key={stage.num}>
              {i > 0 && <FlowConnector vertical />}
              <StagePanel
                content={stage}
                index={i}
                codeLabel={dw.stages.codeLabel}
                open={openStage === stage.name}
                onToggle={() => setOpenStage(openStage === stage.name ? null : stage.name)}
              />
            </div>
          ))}
        </div>

        {/* horizontal on desktop */}
        <div className="mt-12 hidden md:flex md:items-stretch">
          {dw.stages.items.map((stage, i) => (
            <div key={stage.num} className="flex flex-1 items-stretch">
              {i > 0 && <FlowConnector vertical={false} />}
              <StagePanel
                content={stage}
                index={i}
                codeLabel={dw.stages.codeLabel}
                open={openStage === stage.name}
                onToggle={() => setOpenStage(openStage === stage.name ? null : stage.name)}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-cream/40">
          <Send size={12} className="text-lime" />
          {dw.stages.flowNote}
        </div>
      </section>

      {/* ============ D. INCREMENTAL LOADING ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>WATERMARK.LOGIC</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.incremental.heading}
        </h2>

        <div className="relative mt-16">
          <span className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-lime/50 via-cream/15 to-transparent" />
          <div className="space-y-10">
            {dw.incremental.steps.map((s, i) => (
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

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-sage">{dw.incremental.watermarkCodeLabel}</p>
            <div className="mt-3">
              <CodePanel code={dw.incremental.watermarkCode} label="GET_LAST_ID.PY" />
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-sage">{dw.incremental.howTitle}</p>
            <p className="mt-3 max-w-3xl border-l-2 border-lime/40 pl-4 leading-relaxed text-cream/70">
              {dw.incremental.how}
            </p>
          </div>
        </div>
      </section>

      {/* ============ E. RELIABILITY & SCHEDULING ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>RELIABILITY.CFG</SectionLabel>
        <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.reliability.heading}
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {dw.reliability.items.map((f, i) => {
            const Icon = reliabilityIcons[i];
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
            <p className="font-mono text-[10px] tracking-[0.3em] text-lime">{dw.reliability.resultTitle}</p>
            <p className="mt-2 font-grotesk text-xl font-bold text-cream md:text-2xl">{dw.reliability.result}</p>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 border border-lime px-7 py-4 font-mono text-xs tracking-[0.2em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
          >
            <Github size={15} /> {dw.reliability.openNotebook}
            <ArrowRight size={13} />
          </a>
        </motion.div>
      </section>

      {/* ============ F. LIMITATIONS ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>LIMITATIONS.LOG</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.limitations.heading}
        </h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-cream/70">{dw.limitations.intro}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {dw.limitations.items.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.5 }}
              className="flex items-start gap-4 border border-cream/10 bg-pine/40 p-6"
            >
              <span className="font-mono text-xs tracking-[0.3em] text-sage">0{i + 1}</span>
              <p className="text-sm leading-relaxed text-cream/70">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ G. REFLECTION ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>REFLECTION.TXT</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.reflection.heading}
        </h2>

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {dw.reflection.items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.5 }}
              className="flex items-start gap-4 border-l-2 border-lime/40 pl-5 text-sm leading-relaxed text-cream/75"
            >
              <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              {item}
            </motion.li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-start gap-5 md:flex-row md:items-center">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-lime px-8 py-4 font-mono text-xs tracking-[0.2em] text-forest transition-colors duration-300 hover:bg-cream"
          >
            <Github size={15} /> {dw.hero.viewNotebook}
            <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <Link
            to="/projects/data-warehouse"
            className="group inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.2em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
          >
            <Database size={15} /> {dw.reflection.nextCase}: DATA WAREHOUSE
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cream/50 transition-colors hover:text-lime"
          >
            <ArrowLeft size={14} /> {dw.hero.back}
          </Link>
        </div>
      </section>
    </div>
  );
}
