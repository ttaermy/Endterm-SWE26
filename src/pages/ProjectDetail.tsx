import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Wrench } from 'lucide-react';
import { SectionLabel } from '@/components/Decor';
import { useLang } from '@/i18n/LanguageContext';

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const { t } = useLang();

  if (!projectId || projectId !== 'data-warehouse') {
    return (
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
        <p className="font-mono text-[11px] tracking-[0.25em] text-lime">404 — {t.notFound.label}</p>
        <h1 className="mt-6 font-grotesk text-4xl font-bold tracking-tight text-cream md:text-6xl">
          {t.projectDetail.unknownTitle}
        </h1>
        <Link
          to="/projects"
          className="mt-10 inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
        >
          <ArrowLeft size={15} /> {t.projectDetail.backToProjects}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      <SectionLabel>WAREHOUSE.DB</SectionLabel>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-6 font-grotesk text-4xl font-bold leading-tight tracking-tight text-cream md:text-6xl"
      >
        DATA WAREHOUSE
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-12 flex flex-col items-start gap-8 border border-cream/10 bg-pine/40 p-10 md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-start gap-5">
          <Wrench size={26} className="mt-1 shrink-0 text-lime" />
          <div>
            <p className="font-grotesk text-2xl font-bold tracking-tight text-cream">
              {t.projectDetail.underConstruction}
            </p>
            <p className="mt-2 max-w-xl leading-relaxed text-cream/65">
              {t.projectDetail.underConstructionDesc}
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] tracking-[0.3em] text-cream/40">STATUS: PENDING</span>
      </motion.div>

      <Link
        to="/projects"
        className="mt-12 inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.25em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
      >
        <ArrowLeft size={15} /> {t.projectDetail.allProjects}
      </Link>
    </div>
  );
}
