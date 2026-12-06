import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

export default function Beyond() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>BEYOND.TXT</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.beyond.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65"
      >
        {t.beyond.lead}
      </motion.p>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {t.beyond.items.map((interest, i) => (
          <motion.article
            key={interest.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 2) * 0.1, duration: 0.6 }}
            className="group flex flex-col justify-between border border-cream/10 bg-pine/40 p-10 transition-colors duration-300 hover:border-lime/40"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em]">
                <span className="border border-lime/40 px-2.5 py-1 text-lime">{interest.tag}</span>
                <span className="text-cream/40">0{i + 1}</span>
              </div>
              <h2 className="mt-8 font-grotesk text-2xl font-bold leading-snug tracking-tight text-cream transition-colors group-hover:text-lime md:text-3xl">
                {interest.title}
              </h2>
              <p className="mt-4 leading-relaxed text-cream/65">{interest.desc}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
