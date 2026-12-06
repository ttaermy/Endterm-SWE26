import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

const GITHUB_URL = 'https://github.com/ttaermy';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ttulebayeva';

export default function Contact() {
  const { t } = useLang();

  const linkFor = (name: string) =>
    name === 'GITHUB' ? GITHUB_URL : name === 'LINKEDIN' ? LINKEDIN_URL : undefined;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>CONTACT.PING</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        {t.contact.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65"
      >
        {t.contact.lead}
      </motion.p>

      <div className="mt-20 grid gap-16 lg:grid-cols-2">
        {/* direct channels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-xs tracking-[0.3em] text-lime">{t.contact.directTitle}</h2>
          <div className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {t.contact.socials.map((s) => {
              const href = linkFor(s.name);
              return (
                <div key={s.name} className="group flex items-center justify-between py-6 transition-colors duration-200 hover:bg-pine/40">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-cream/50">{s.name}</span>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-grotesk text-lg font-medium text-cream transition-colors group-hover:text-lime"
                    >
                      {s.value}
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <span className="font-grotesk text-lg font-medium text-cream">{s.value}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative mt-12 overflow-hidden border border-cream/10 bg-pine/40 p-10">
            <span className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-lime/20" />
            <span className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rounded-full border border-lime/10" />
            <MapPin size={22} className="text-lime" />
            <p className="mt-4 font-grotesk text-2xl font-bold tracking-tight text-cream">Almaty, KZ</p>
          </div>
        </motion.div>

        {/* privacy note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h2 className="font-mono text-xs tracking-[0.3em] text-lime">{t.contact.privacyTitle}</h2>
          <p className="mt-10 max-w-xl leading-relaxed text-cream/70">{t.contact.privacy}</p>
        </motion.div>
      </div>
    </div>
  );
}
