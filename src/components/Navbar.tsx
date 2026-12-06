import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLang, type Lang } from '@/i18n/LanguageContext';

const routes: { path: string; key: 'home' | 'about' | 'journey' | 'projects' | 'skills' | 'beyond' | 'contact' }[] = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/journey', key: 'journey' },
  { path: '/projects', key: 'projects' },
  { path: '/skills', key: 'skills' },
  { path: '/beyond', key: 'beyond' },
  { path: '/contact', key: 'contact' },
];

const langs: Lang[] = ['en', 'ru', 'kz'];

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="border-b border-cream/10 bg-forest/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link to="/" className="font-grotesk text-lg font-bold tracking-tight text-cream" onClick={() => setOpen(false)}>
            TOMIRIS<span className="text-lime">.EXE</span>
            <span className="blink text-lime">_</span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {routes.map((r) => (
              <li key={r.path}>
                <NavLink
                  to={r.path}
                  end={r.path === '/'}
                  className={({ isActive }) =>
                    `font-mono text-[11px] tracking-[0.2em] transition-colors duration-200 hover:text-lime ${
                      isActive ? 'text-lime' : 'text-cream/60'
                    }`
                  }
                >
                  {t.nav[r.key]}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 font-mono text-[11px]">
              {langs.map((l, i) => (
                <span key={l} className="flex items-center">
                  {i > 0 && <span className="mx-1 text-cream/30">/</span>}
                  <button
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`uppercase transition-colors duration-200 ${
                      lang === l ? 'text-lime underline underline-offset-4' : 'text-cream/50 hover:text-cream'
                    }`}
                  >
                    {l}
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              className="text-cream lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-b border-cream/10 bg-forest/95 backdrop-blur-md lg:hidden"
          >
            <ul className="space-y-1 px-6 py-6">
              {routes.map((r) => (
                <li key={r.path}>
                  <NavLink
                    to={r.path}
                    end={r.path === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-2 font-grotesk text-2xl font-medium tracking-tight ${
                        isActive ? 'text-lime' : 'text-cream/70'
                      }`
                    }
                  >
                    {t.nav[r.key]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
