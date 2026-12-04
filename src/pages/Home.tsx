import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { HeroUniverse, SectionLabel } from '@/components/Decor';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Home() {
  const { t } = useLang();

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
        <HeroUniverse />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-36 lg:px-10">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-lime"
          >
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-lime" />
            {t.hero.status}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-grotesk font-bold leading-[0.85] tracking-tighter"
          >
            <span className="block text-[18vw] text-cream md:text-[15vw] lg:text-[13rem]">TOMIRIS</span>
            <span className="outline-text-lime block text-[18vw] md:text-[15vw] lg:text-[13rem]">.EXE</span>
          </motion.h1>

          <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2} className="max-w-xl">
              <p className="font-grotesk text-2xl font-medium text-mist md:text-3xl">{t.hero.greeting}</p>
              <p className="mt-3 font-grotesk text-xl text-sage md:text-2xl">{t.hero.subtitle}</p>
              <p className="mt-4 leading-relaxed text-cream/70">{t.hero.description}</p>

              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-lime transition-all duration-300 hover:bg-lime hover:text-forest"
              >
                {t.hero.cta}
                <ArrowDown size={15} className="transition-transform duration-300 group-hover:translate-y-1" />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="hidden flex-col items-end gap-2 font-mono text-[10px] tracking-[0.2em] text-cream/40 md:flex"
            >
              <span>54.8917° N — 79.98° E</span>
              <span>KBTU / ALMATY / KZ</span>
              <span className="text-lime/70">DATA_SCIENCE_LOADER: 74%</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="overflow-hidden border-y border-cream/10 bg-pine/50 py-4">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        >
            {[0, 1].map((copy) => (
              <span key={copy} className="font-grotesk text-2xl font-medium tracking-tight text-cream/25 md:text-3xl">
                {t.home.marquee.repeat(3)}
              </span>
            ))}
        </motion.div>
      </div>

      {/* ============ STATS ============ */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <SectionLabel>{t.home.statsTitle}</SectionLabel>
        <div className="mt-10 grid grid-cols-1 gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-forest p-8 transition-colors duration-300 hover:bg-pine"
            >
              <p className="font-grotesk text-6xl font-bold tracking-tight text-lime">{s.value}</p>
              <p className="mt-4 max-w-[180px] text-sm leading-relaxed text-cream/60">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ MISSION ============ */}
      <section className="border-y border-cream/10 bg-pine/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <SectionLabel>{t.home.missionTitle}</SectionLabel>
            <span className="outline-text mt-8 block font-grotesk text-[7rem] font-bold leading-none md:text-[10rem]">
              01
            </span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="self-center font-grotesk text-2xl font-medium leading-snug text-cream md:text-4xl lg:col-span-8"
          >
            {t.home.missionText}
          </motion.p>
        </div>
      </section>

      {/* ============ PAGE TRIPTYCH ============ */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <SectionLabel>{t.home.pageTriptychLabel}</SectionLabel>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.home.pageTriptych.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <Link
                to={['/', '/about', '/projects', '/skills'][i + 1]}
                className="group relative flex h-64 flex-col justify-between overflow-hidden border border-cream/10 bg-pine/40 p-8 transition-colors duration-300 hover:border-lime/50"
              >
                <span className="font-mono text-[10px] tracking-[0.3em] text-cream/40">0{i + 1}</span>
                <div>
                  <h3 className="font-grotesk text-3xl font-bold tracking-tight text-cream transition-colors group-hover:text-lime">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-cream/60">{p.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-lime">
                    {p.page}
                    <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <span className="absolute -right-8 -top-8 h-24 w-24 rotate-45 border border-cream/5 transition-colors duration-300 group-hover:border-lime/30" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ BIG CTA ============ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-pine/40">
        <div className="mx-auto max-w-7xl px-6 py-32 text-center lg:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-7xl"
          >
            {t.home.ctaTitle}
          </motion.h2>
          <Link
            to="/contact"
            className="group mt-12 inline-flex items-center gap-3 bg-lime px-10 py-5 font-mono text-xs tracking-[0.25em] text-forest transition-all duration-300 hover:bg-cream"
          >
            {t.home.ctaButton}
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <span className="outline-text pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap font-grotesk text-[20vw] font-bold leading-none opacity-40">
          TOMIRIS
        </span>
      </section>
    </div>
  );
}
