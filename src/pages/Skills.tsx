import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

export default function Skills() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>SKILLS.SYS</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 max-w-4xl font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.skills.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65"
      >
        {t.skills.lead}
      </motion.p>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {t.skills.groups.map((g, gi) => (
          <motion.div
            key={g.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: gi * 0.1, duration: 0.6 }}
            className="relative overflow-hidden border border-cream/10 bg-pine/40 p-10 transition-colors duration-300 hover:border-lime/40"
          >
            <span className="outline-text pointer-events-none absolute -right-4 -top-8 font-grotesk text-[8rem] font-bold leading-none opacity-50">
              0{gi + 1}
            </span>
            <h2 className="font-mono text-xs tracking-[0.3em] text-lime">{g.name}</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="border border-cream/15 bg-forest/60 px-4 py-2 text-sm text-cream/80 transition-colors duration-200 hover:border-lime/50 hover:text-lime"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.blockquote
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="mx-auto mt-28 max-w-3xl text-center"
      >
        <p className="font-grotesk text-2xl font-medium italic leading-snug text-sage md:text-3xl">
          “{t.skills.quote}”
        </p>
      </motion.blockquote>
    </div>
  );
}
