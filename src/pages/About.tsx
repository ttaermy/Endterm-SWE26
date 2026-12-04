import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

export default function About() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>ABOUT.EXE</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 max-w-4xl font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.about.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-8 max-w-3xl font-grotesk text-xl font-medium leading-relaxed text-lime md:text-2xl"
      >
        {t.about.lead}
      </motion.p>

      {/* bio */}
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="space-y-6 text-lg leading-relaxed text-cream/75">
            {t.about.bio.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        {/* flight recorder */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.25em] text-sage">{t.about.timelineLabel}</p>
          <div className="mt-6 border-l border-cream/15 pl-8">
            {t.about.timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative pb-8 last:pb-0"
              >
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border border-lime bg-forest" />
                <p className="font-mono text-xs tracking-[0.2em] text-lime">{item.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* values */}
      <div className="mt-28">
        <SectionLabel>{t.about.valuesLabel}</SectionLabel>
        <div className="mt-10 grid gap-px bg-cream/10 md:grid-cols-2">
          {t.about.values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-forest p-10 transition-colors duration-300 hover:bg-pine"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-lime">0{i + 1}</span>
              <h3 className="mt-4 font-grotesk text-2xl font-bold tracking-tight text-cream transition-colors group-hover:text-lime">
                {v.title}
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-cream/65">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
