import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home as HomeIcon } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <span className="orbit-spin pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/[0.06]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-lime/70" />
      </span>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-[11px] tracking-[0.3em] text-lime"
      >
        ERROR 404 — SIGNAL LOST
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7 }}
        className="mt-6 font-grotesk font-bold leading-[0.85] tracking-tighter"
      >
        <span className="block text-[26vw] text-cream md:text-[16rem]">404</span>
        <span className="outline-text-lime block text-[8vw] md:text-5xl">PAGE OUT OF ORBIT</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-8 max-w-md leading-relaxed text-cream/60"
      >
        This coordinate does not exist in the universe. The route may have been moved, renamed,
        or never plotted at all.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-4"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-forest transition-colors duration-300 hover:bg-cream"
        >
          <HomeIcon size={15} /> RETURN HOME
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
        >
          REPORT ANOMALY
        </Link>
      </motion.div>
    </div>
  );
}
