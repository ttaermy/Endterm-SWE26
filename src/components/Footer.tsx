import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-cream/10 bg-pine/40">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="font-grotesk text-2xl font-bold tracking-tight text-cream">
              TOMIRIS<span className="text-lime">.EXE</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-cream/50">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.15em] text-cream/50">
            <Link to="/journey" className="transition-colors hover:text-lime">{t.nav.journey}</Link>
            <Link to="/projects" className="transition-colors hover:text-lime">{t.nav.projects}</Link>
            <Link to="/beyond" className="transition-colors hover:text-lime">{t.nav.beyond}</Link>
            <Link to="/contact" className="inline-flex items-center gap-1 text-lime">
              {t.nav.contact} <ArrowUpRight size={13} />
            </Link>
          </nav>
        </div>
        <p className="mt-10 font-mono text-[10px] tracking-[0.2em] text-cream/30">{t.footer.rights}</p>
      </div>
    </footer>
  );
}
