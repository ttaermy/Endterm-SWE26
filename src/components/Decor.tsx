import { motion } from 'framer-motion';

/** Geometric universe composition used in the hero: orbit rings, floating shapes, satellite dot. */
export function HeroUniverse() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* orbit rings */}
      <div className="orbit-spin absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/[0.07]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-lime/80" />
      </div>
      <div className="orbit-spin-reverse absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sage/20">
        <span className="absolute -bottom-[5px] left-1/4 h-1.5 w-1.5 rounded-full bg-mist/70" />
      </div>
      <div className="orbit-spin-slow absolute left-1/2 top-1/2 h-[180vmin] w-[180vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/[0.04]">
        <span className="absolute right-[15%] top-[20%] h-2.5 w-2.5 rounded-full bg-sage/60" />
      </div>

      {/* floating geometric objects */}
      <motion.div
        className="float-slow absolute right-[8%] top-[22%] hidden h-16 w-16 rotate-12 border border-lime/40 md:block"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />
      <motion.div
        className="float-slower absolute right-[26%] top-[60%] hidden h-10 w-10 rounded-full bg-sage/20 md:block"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      />
      <motion.div
        className="float-slow absolute left-[6%] top-[30%] hidden md:block"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
          <polygon points="35,4 64,53 6,53" stroke="#B8E58D" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
          <circle cx="35" cy="37" r="6" fill="#D6E9E1" fillOpacity="0.3" />
        </svg>
      </motion.div>

      {/* crosshair marks */}
      <svg className="absolute left-[12%] top-[18%] hidden text-cream/25 lg:block" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="absolute bottom-[15%] right-[14%] hidden text-lime/40 lg:block" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Small page label used across inner pages. */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-lime">
      <span className="inline-block h-px w-8 bg-lime/60" />
      {children}
    </p>
  );
}
