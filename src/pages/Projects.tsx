import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

export default function Projects() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>PROJECTS.DAT</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.projects.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65"
      >
        {t.projects.lead}
      </motion.p>

      <div className="mt-20">
        {t.projects.items.map((p, i) => (
          <MotionLink
            to={`/projects/${p.slug}`}
            key={p.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="group relative block cursor-pointer border-t border-cream/10 py-10 transition-colors duration-300 last:border-b hover:bg-pine/30"
          >
            <div className="grid items-start gap-6 md:grid-cols-12 md:items-center">
              <span className="font-mono text-xs tracking-[0.3em] text-lime md:col-span-1">
                {p.num}
              </span>
              <h2 className="font-grotesk text-3xl font-bold tracking-tight text-cream transition-all duration-300 group-hover:translate-x-2 group-hover:text-lime md:col-span-5 md:text-4xl">
                {p.name}
              </h2>
              <p className="max-w-md leading-relaxed text-cream/65 md:col-span-4">{p.desc}</p>
              <div className="flex flex-col items-start gap-4 md:col-span-2 md:items-end">
                <span className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{p.year}</span>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-cream/15 px-2.5 py-1 font-mono text-[9px] tracking-[0.15em] text-sage"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-lime transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </div>
            <span className="absolute left-0 top-0 h-0 w-0.5 bg-lime transition-all duration-300 group-hover:h-full" />
          </MotionLink>
        ))}
      </div>
    </div>
  );
}
