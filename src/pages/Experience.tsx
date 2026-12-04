import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

export default function Experience() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>PATH.LOG</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.experience.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65"
      >
        {t.experience.lead}
      </motion.p>

      <div className="relative mt-20">
        <span className="absolute left-0 top-0 hidden h-full w-px bg-cream/15 md:block" />
        <div className="space-y-4">
          {t.experience.items.map((e, i) => (
            <motion.div
              key={e.role}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.07, duration: 0.55 }}
              className="group relative border border-cream/10 bg-pine/40 p-8 transition-colors duration-300 hover:border-lime/40 hover:bg-pine/70 md:ml-12"
            >
              <span className="absolute -left-[52px] top-9 hidden h-3 w-3 rounded-full border-2 border-lime bg-forest transition-colors duration-300 group-hover:bg-lime md:block" />
              <div className="grid gap-4 md:grid-cols-12 md:items-baseline">
                <span className="font-mono text-[11px] tracking-[0.25em] text-lime md:col-span-3">
                  {e.period}
                </span>
                <div className="md:col-span-9">
                  <h2 className="font-grotesk text-2xl font-bold tracking-tight text-cream">
                    {e.role}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-sage">{e.org}</p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-cream/65">{e.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
