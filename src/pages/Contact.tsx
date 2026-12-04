import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, MapPin } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { SectionLabel } from '@/components/Decor';

export default function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
  };

  const inputCls =
    'w-full border border-cream/15 bg-pine/40 px-5 py-4 text-cream placeholder:text-cream/35 outline-none transition-colors duration-200 focus:border-lime';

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
        {/* form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-xs tracking-[0.3em] text-lime">{t.contact.formTitle}</h2>

          {sent ? (
            <div className="mt-10 flex items-center gap-4 border border-lime/40 bg-lime/10 p-8">
              <CheckCircle2 size={28} className="shrink-0 text-lime" />
              <p className="font-grotesk text-lg font-medium text-lime">{t.contact.success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-6" noValidate={false}>
              <div>
                <label htmlFor="name" className="font-mono text-[10px] tracking-[0.25em] text-sage">
                  {t.contact.fields.name}
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`${inputCls} mt-2`}
                />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-[10px] tracking-[0.25em] text-sage">
                  {t.contact.fields.email}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`${inputCls} mt-2`}
                />
              </div>
              <div>
                <label htmlFor="message" className="font-mono text-[10px] tracking-[0.25em] text-sage">
                  {t.contact.fields.message}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputCls} mt-2 resize-none`}
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-lime px-10 py-4 font-mono text-xs tracking-[0.25em] text-forest transition-colors duration-300 hover:bg-cream"
              >
                {t.contact.submit}
                <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </motion.div>

        {/* direct channels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h2 className="font-mono text-xs tracking-[0.3em] text-lime">{t.contact.directTitle}</h2>
          <div className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {t.contact.socials.map((s) => (
              <div key={s.name} className="group flex items-center justify-between py-6 transition-colors duration-200 hover:bg-pine/40">
                <span className="font-mono text-[11px] tracking-[0.25em] text-cream/50">{s.name}</span>
                <span className="font-grotesk text-lg font-medium text-cream transition-colors group-hover:text-lime">
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          <div className="relative mt-12 overflow-hidden border border-cream/10 bg-pine/40 p-10">
            <span className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-lime/20" />
            <span className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rounded-full border border-lime/10" />
            <MapPin size={22} className="text-lime" />
            <p className="mt-4 font-grotesk text-2xl font-bold tracking-tight text-cream">Almaty, KZ</p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-cream/40">
              43.2389° N — 76.8897° E
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
