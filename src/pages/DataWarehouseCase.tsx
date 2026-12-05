import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  Database,
  ExternalLink,
  Github,
  Hash,
  Key,
  Lightbulb,
  ListTree,
  Users,
  Warehouse,
} from 'lucide-react';
import { SectionLabel } from '@/components/Decor';
import { useLang } from '@/i18n/LanguageContext';
import { dataWarehouseDict } from '@/i18n/dataWarehouse';

const SQL_URL =
  'https://github.com/ttaermy/Data-Science/blob/main/data-warehouse-sql-project.sql';

type TableId = 'fact_sales' | 'dim_product' | 'dim_customer' | 'dim_date';

type ColumnDef = { name: string; type: string; isPk?: boolean; isFk?: boolean };

const schema: Record<
  TableId,
  { label: string; icon: typeof Database; isFact: boolean; columns: ColumnDef[]; fks: string[] }
> = {
  fact_sales: {
    label: 'FACT_SALES',
    icon: Warehouse,
    isFact: true,
    columns: [
      { name: 'sales_key', type: 'SERIAL', isPk: true },
      { name: 'order_id', type: 'INTEGER' },
      { name: 'product_key', type: 'INTEGER', isFk: true },
      { name: 'customer_key', type: 'INTEGER', isFk: true },
      { name: 'date_key', type: 'INTEGER', isFk: true },
      { name: 'quantity', type: 'INTEGER' },
      { name: 'unit_price', type: 'NUMERIC(10,2)' },
      { name: 'revenue', type: 'NUMERIC(10,2)' },
    ],
    fks: [
      'product_key → dim_product(product_key)',
      'customer_key → dim_customer(customer_key)',
      'date_key → dim_date(date_key)',
    ],
  },
  dim_product: {
    label: 'DIM_PRODUCT',
    icon: ListTree,
    isFact: false,
    columns: [
      { name: 'product_key', type: 'SERIAL', isPk: true },
      { name: 'product_id', type: 'TEXT' },
      { name: 'title', type: 'TEXT' },
      { name: 'author', type: 'TEXT' },
      { name: 'genre', type: 'TEXT' },
      { name: 'price', type: 'NUMERIC(10,2)' },
    ],
    fks: [],
  },
  dim_customer: {
    label: 'DIM_CUSTOMER',
    icon: Users,
    isFact: false,
    columns: [
      { name: 'customer_key', type: 'SERIAL', isPk: true },
      { name: 'customer_id', type: 'TEXT' },
      { name: 'name', type: 'TEXT' },
      { name: 'email', type: 'TEXT' },
      { name: 'loyalty_tier', type: 'TEXT' },
      { name: 'registration_date', type: 'DATE' },
    ],
    fks: [],
  },
  dim_date: {
    label: 'DIM_DATE',
    icon: Calendar,
    isFact: false,
    columns: [
      { name: 'date_key', type: 'SERIAL', isPk: true },
      { name: 'date', type: 'DATE' },
      { name: 'year', type: 'INTEGER' },
      { name: 'quarter', type: 'INTEGER' },
      { name: 'month', type: 'INTEGER' },
      { name: 'month_name', type: 'TEXT' },
      { name: 'day_of_week', type: 'TEXT' },
    ],
    fks: [],
  },
};

const relationshipLines = [
  'fact_sales.product_key → dim_product.product_key',
  'fact_sales.customer_key → dim_customer.customer_key',
  'fact_sales.date_key → dim_date.date_key',
];

const queriesSql: string[] = [
  `SELECT p.genre, SUM(f.revenue) AS total_revenue
FROM fact_sales f
JOIN dim_product p ON f.product_key = p.product_key
GROUP BY p.genre
ORDER BY total_revenue DESC;`,
  `SELECT c.loyalty_tier,
       COUNT(DISTINCT f.order_id) AS num_orders,
       SUM(f.revenue) AS total_revenue
FROM fact_sales f
JOIN dim_customer c ON f.customer_key = c.customer_key
GROUP BY c.loyalty_tier;`,
  `SELECT d.month_name, SUM(f.revenue) AS total_revenue
FROM fact_sales f
JOIN dim_date d ON f.date_key = d.date_key
WHERE d.year = 2024
GROUP BY d.month_name, d.month
ORDER BY d.month;`,
  `SELECT p.title, SUM(f.quantity) AS total_quantity
FROM fact_sales f
JOIN dim_product p ON f.product_key = p.product_key
GROUP BY p.title
ORDER BY total_quantity DESC
LIMIT 3;`,
  `SELECT SUM(revenue) / COUNT(DISTINCT order_id) AS avg_order_value
FROM fact_sales;`,
  `SELECT c.name, SUM(f.revenue) AS total_spent
FROM fact_sales f
JOIN dim_customer c ON f.customer_key = c.customer_key
GROUP BY c.name
HAVING SUM(f.revenue) > 100;`,
];

const scdSql = `UPDATE dim_customer_scd
SET end_date = '2024-03-31',
    is_current = FALSE
WHERE customer_id = 'C1001'
  AND is_current = TRUE;

INSERT INTO dim_customer_scd (
  customer_id, name, email, loyalty_tier,
  start_date, end_date, is_current
)
VALUES (
  'C1001',
  'Alice Johnson',
  'alice@example.com',
  'Platinum',
  '2024-04-01',
  NULL,
  TRUE
);`;

function CodePanel({ code, label }: { code: string; label: string }) {
  return (
    <div className="overflow-hidden border border-cream/15 bg-[#0d1514]">
      <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2">
        <span className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{label}</span>
        <span className="h-2 w-2 rounded-full bg-lime/60" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-sage md:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function ColumnRows({ columns }: { columns: ColumnDef[] }) {
  return (
    <ul className="space-y-1.5">
      {columns.map((c) => (
        <li key={c.name} className="flex flex-wrap items-center gap-2 text-[12px]">
          <code className="font-mono text-lime">{c.name}</code>
          <span className="font-mono text-cream/45">{c.type}</span>
          {c.isPk && (
            <span className="inline-flex items-center gap-1 border border-lime/40 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-lime">
              <Key size={9} /> PK
            </span>
          )}
          {c.isFk && (
            <span className="inline-flex items-center gap-1 border border-sage/40 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-sage">
              FK
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function DataWarehouseCase() {
  const { lang } = useLang();
  const dw = dataWarehouseDict[lang];
  const [selectedTable, setSelectedTable] = useState<TableId>('fact_sales');
  const [openQuery, setOpenQuery] = useState<number | null>(0);
  const [openStructCard, setOpenStructCard] = useState<TableId | null>(null);

  const info = schema[selectedTable];

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-10">
      {/* ============ HERO ============ */}
      <SectionLabel>PROJECT_002 / WAREHOUSE.DB</SectionLabel>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-8"
        >
          <h1 className="font-grotesk font-bold leading-[0.9] tracking-tighter">
            <span className="block text-4xl text-cream md:text-6xl">DATA WAREHOUSE</span>
            <span className="outline-text-lime block text-4xl md:text-6xl">DESIGN &amp; ANALYSIS</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/70">
            {dw.hero.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="lg:col-span-4"
        >
          <div className="flex flex-wrap gap-2">
            {['POSTGRESQL', 'SQL', 'STAR SCHEMA', 'DATA MODELING', 'SCD TYPE 2'].map((tag) => (
              <span key={tag} className="border border-lime/40 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-lime">
                {tag}
              </span>
            ))}
          </div>
          <a
            href={SQL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 bg-lime px-7 py-4 font-mono text-xs tracking-[0.2em] text-forest transition-colors duration-300 hover:bg-cream"
          >
            <Github size={15} />
            {dw.hero.viewSql}
            <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }} className="mt-14">
        <Link
          to="/projects"
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cream/50 transition-colors hover:text-lime"
        >
          <ArrowLeft size={14} /> {dw.hero.back}
        </Link>
      </motion.div>

      {/* ============ ARCHITECTURE: STAR SCHEMA ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>ARCHITECTURE.SCHEMA</SectionLabel>
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
            {dw.architecture.heading}
          </h2>
          <p className="font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.architecture.hint}</p>
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-cream/70">{dw.architecture.intro}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* diagram */}
          <div className="lg:col-span-7">
            {/* mobile: vertical stack */}
            <div className="flex flex-col items-stretch gap-2 lg:hidden">
              <SchemaNodeButton id="fact_sales" selected={selectedTable === 'fact_sales'} onSelect={() => setSelectedTable('fact_sales')} label={schema.fact_sales.label} isFact badgeFact={dw.architecture.factBadge} badgeDim={dw.architecture.dimBadge} />
              <MobileConnector />
              <SchemaNodeButton id="dim_product" selected={selectedTable === 'dim_product'} onSelect={() => setSelectedTable('dim_product')} label={schema.dim_product.label} isFact={false} badgeFact={dw.architecture.factBadge} badgeDim={dw.architecture.dimBadge} />
              <MobileConnector />
              <SchemaNodeButton id="dim_customer" selected={selectedTable === 'dim_customer'} onSelect={() => setSelectedTable('dim_customer')} label={schema.dim_customer.label} isFact={false} badgeFact={dw.architecture.factBadge} badgeDim={dw.architecture.dimBadge} />
              <MobileConnector />
              <SchemaNodeButton id="dim_date" selected={selectedTable === 'dim_date'} onSelect={() => setSelectedTable('dim_date')} label={schema.dim_date.label} isFact={false} badgeFact={dw.architecture.factBadge} badgeDim={dw.architecture.dimBadge} />
            </div>

            {/* desktop: star layout */}
            <div className="relative hidden aspect-square w-full max-w-[560px] lg:block" aria-hidden="false">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                {/* orbit ring */}
                <circle cx="50" cy="50" r="34" stroke="#B8C9A7" strokeOpacity="0.2" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
                {/* connectors fact -> dims */}
                <line x1="50" y1="50" x2="50" y2="9" stroke="#B8E58D" strokeOpacity="0.55" strokeWidth="0.7" className="dataflow-dash" />
                <line x1="50" y1="50" x2="91" y2="50" stroke="#B8E58D" strokeOpacity="0.55" strokeWidth="0.7" className="dataflow-dash" />
                <line x1="50" y1="50" x2="50" y2="91" stroke="#B8E58D" strokeOpacity="0.55" strokeWidth="0.7" className="dataflow-dash" />
                <line x1="50" y1="50" x2="9" y2="50" stroke="#B8E58D" strokeOpacity="0.55" strokeWidth="0.7" className="dataflow-dash" />
              </svg>

              {/* center fact */}
              <button
                onClick={() => setSelectedTable('fact_sales')}
                aria-pressed={selectedTable === 'fact_sales'}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border px-5 py-4 text-center transition-colors duration-200 ${
                  selectedTable === 'fact_sales'
                    ? 'border-lime bg-lime/15'
                    : 'border-lime/50 bg-pine hover:border-lime'
                }`}
              >
                <Warehouse size={20} className="mx-auto text-lime" />
                <span className="mt-2 block font-mono text-xs tracking-[0.2em] text-lime">FACT_SALES</span>
                <span className="mt-1 block font-mono text-[8px] tracking-[0.25em] text-cream/50">{dw.architecture.factBadge}</span>
              </button>

              {/* dims */}
              {(
                [
                  ['dim_product', 'top-0 left-1/2 -translate-x-1/2'],
                  ['dim_customer', 'right-0 top-1/2 -translate-y-1/2'],
                  ['dim_date', 'bottom-0 left-1/2 -translate-x-1/2'],
                  ['dim_date', 'left-0 top-1/2 -translate-y-1/2'],
                ] as [TableId, string][]
              )
                .filter(([id], idx) => !(id === 'dim_date' && idx === 3))
                .map(([id, pos]) => {
                  const node = schema[id];
                  const Icon = node.icon;
                  return (
                    <button
                      key={id}
                      onClick={() => setSelectedTable(id)}
                      aria-pressed={selectedTable === id}
                      className={`absolute ${pos} border px-4 py-3 text-center transition-colors duration-200 ${
                        selectedTable === id
                          ? 'border-lime bg-pine/90'
                          : 'border-cream/20 bg-pine/50 hover:border-lime/60'
                      }`}
                    >
                      <Icon size={16} className="mx-auto text-sage" />
                      <span className="mt-1.5 block font-mono text-[11px] tracking-[0.15em] text-cream">{node.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* info panel */}
          <motion.div layout className="lg:col-span-5">
            <div className="border border-lime/30 bg-pine/50 p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <info.icon size={20} className="text-lime" />
                  <h3 className="font-grotesk text-2xl font-bold tracking-tight text-cream">{info.label}</h3>
                </div>
                <span className={`border px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] ${info.isFact ? 'border-lime/50 text-lime' : 'border-sage/50 text-sage'}`}>
                  {info.isFact ? dw.architecture.factBadge : dw.architecture.dimBadge}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-cream/70">
                {dw.architecture.purposes[selectedTable]}
              </p>

              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.architecture.columns}</p>
              <div className="mt-3">
                <ColumnRows columns={info.columns} />
              </div>

              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.architecture.primaryKey}</p>
              <p className="mt-2 font-mono text-xs text-lime">
                {info.columns.find((c) => c.isPk)?.name} — SERIAL PRIMARY KEY
              </p>

              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.architecture.foreignKeys}</p>
              {info.fks.length > 0 ? (
                <ul className="mt-2 space-y-1.5">
                  {info.fks.map((fk) => (
                    <li key={fk} className="flex items-center gap-2 font-mono text-xs text-sage">
                      <Hash size={11} className="shrink-0 text-lime" /> {fk}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-cream/50">{dw.architecture.none}</p>
              )}
            </div>

            <div className="mt-6 border border-cream/10 bg-pine/30 p-6">
              <p className="font-mono text-[10px] tracking-[0.25em] text-sage">{dw.architecture.legendTitle}</p>
              <ul className="mt-3 space-y-1.5">
                {relationshipLines.map((r) => (
                  <li key={r} className="font-mono text-[11px] text-cream/60">{r}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ DATA STRUCTURE ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>TABLES.INDEX</SectionLabel>
        <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.structure.heading}
        </h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-cream/70">{dw.structure.intro}</p>

        <ul className="mt-8 grid max-w-3xl gap-2">
          {dw.structure.roles.map((r) => (
            <li key={r} className="flex items-start gap-3 text-sm text-cream/75">
              <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              {r}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {(Object.keys(schema) as TableId[]).map((id) => {
            const node = schema[id];
            const open = openStructCard === id;
            return (
              <div key={id} className={`border transition-colors duration-300 ${node.isFact ? 'border-lime/40' : 'border-cream/12'} bg-pine/40`}>
                <button
                  onClick={() => setOpenStructCard(open ? null : id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="flex items-center gap-3">
                    <node.icon size={18} className={node.isFact ? 'text-lime' : 'text-sage'} />
                    <span>
                      <span className={`block font-mono text-xs tracking-[0.2em] ${node.isFact ? 'text-lime' : 'text-cream'}`}>
                        {node.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] tracking-[0.2em] text-cream/40">
                        {node.isFact ? dw.architecture.factBadge : dw.architecture.dimBadge} · {node.columns.length} COL
                      </span>
                    </span>
                  </span>
                  <ChevronDown size={16} className={`text-cream/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden border-t border-cream/10 px-6 py-4">
                    <ColumnRows columns={node.columns} />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ ANALYTICAL SQL ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>QUERIES.LAB</SectionLabel>
        <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.queries.heading}
        </h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-cream/70">{dw.queries.intro}</p>

        <div className="mt-12 space-y-3">
          {dw.queries.items.map((q, i) => {
            const open = openQuery === i;
            return (
              <div key={q.title} className={`border transition-colors duration-300 ${open ? 'border-lime/50 bg-pine/60' : 'border-cream/12 bg-pine/30'}`}>
                <button
                  onClick={() => setOpenQuery(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-5 p-6 text-left"
                >
                  <span className="font-mono text-xs tracking-[0.3em] text-lime">{String(i + 1).padStart(3, '0')}</span>
                  <span className="flex-1 font-grotesk text-lg font-bold tracking-tight text-cream md:text-xl">
                    {q.title}
                  </span>
                  <ChevronDown size={17} className={`shrink-0 text-cream/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                    <div className="space-y-4 border-t border-cream/10 p-6">
                      <p className="text-sm leading-relaxed text-cream/70">{q.analyzes}</p>
                      <CodePanel code={queriesSql[i]} label={`QUERY_00${i + 1}.SQL`} />
                      <p className="text-[13px] leading-relaxed text-sage">{q.ops}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ SCD TYPE 2 ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>SCD.TYPE2</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.scd.heading}
        </h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-cream/70">{dw.scd.intro}</p>

        {/* before/after timeline */}
        <div className="mt-12 grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="border border-cream/15 bg-pine/40 p-8"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-cream/40">
              {dw.scd.version} 1 — C1001
            </p>
            <p className="mt-5 font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.scd.tier}</p>
            <p className="mt-1 font-grotesk text-3xl font-bold tracking-tight text-sage">Gold</p>
            <p className="mt-5 text-sm text-cream/60">
              {dw.scd.validThrough}: <span className="font-mono text-cream/80">2024-03-31</span>
            </p>
            <p className="mt-2 text-sm text-cream/60">
              {dw.scd.current}: <span className="font-mono text-cream/80">FALSE</span>
            </p>
          </motion.div>

          <div className="flex items-center justify-center py-2 md:py-0" aria-hidden="true">
            <svg width="60" height="24" viewBox="0 0 60 24" fill="none" className="rotate-90 md:rotate-0">
              <line x1="0" y1="12" x2="48" y2="12" stroke="#B8E58D" strokeOpacity="0.6" strokeWidth="1.5" className="dataflow-dash" />
              <path d="M46 6 L56 12 L46 18" stroke="#B8E58D" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="border border-lime/50 bg-lime/5 p-8"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-lime">
              {dw.scd.version} 2 — C1001
            </p>
            <p className="mt-5 font-mono text-[10px] tracking-[0.25em] text-cream/40">{dw.scd.tier}</p>
            <p className="mt-1 font-grotesk text-3xl font-bold tracking-tight text-lime">Platinum</p>
            <p className="mt-5 text-sm text-cream/70">
              {dw.scd.validFrom}: <span className="font-mono text-cream/90">2024-04-01</span>
            </p>
            <p className="mt-2 text-sm text-cream/70">
              end_date: <span className="font-mono text-cream/90">NULL</span> · {dw.scd.current}:{' '}
              <span className="font-mono text-lime">TRUE</span>
            </p>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-sage">SCD.SQL</p>
            <div className="mt-3">
              <CodePanel code={scdSql} label="DIM_CUSTOMER_SCD.SQL" />
            </div>
          </div>
          <div>
            <ul className="space-y-3">
              {dw.scd.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-cream/75">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-2 border-sage/50 pl-4 text-[13px] italic leading-relaxed text-cream/55">
              {dw.scd.note}
            </p>
          </div>
        </div>
      </section>

      {/* ============ SUMMARY ============ */}
      <section className="mt-28 border-t border-cream/10 pt-16">
        <SectionLabel>SUMMARY.LOG</SectionLabel>
        <h2 className="mt-6 font-grotesk text-3xl font-bold tracking-tight text-cream md:text-5xl">
          {dw.summary.heading}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-px bg-cream/10 sm:grid-cols-3 lg:grid-cols-7">
          {dw.summary.facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="bg-forest p-5"
            >
              <p className="font-grotesk text-3xl font-bold tracking-tight text-lime">{f.value}</p>
              <p className="mt-2 text-[11px] leading-snug text-cream/55">{f.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-lime">
              <Lightbulb size={13} /> {dw.summary.reflectionTitle}
            </p>
            <ul className="mt-5 space-y-3">
              {dw.summary.reflection.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-cream/75">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-7 lg:items-end lg:justify-end">
            <a
              href={SQL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-lime px-8 py-4 font-mono text-xs tracking-[0.2em] text-forest transition-colors duration-300 hover:bg-cream"
            >
              <Github size={15} /> {dw.hero.viewSql}
              <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/projects/etl-pipeline"
              className="group inline-flex items-center gap-3 border border-lime px-8 py-4 font-mono text-xs tracking-[0.2em] text-lime transition-colors duration-300 hover:bg-lime hover:text-forest"
            >
              <Database size={15} /> {dw.summary.nextCase}: ETL PIPELINE
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-cream/50 transition-colors hover:text-lime"
            >
              <ArrowLeft size={14} /> {dw.hero.back}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SchemaNodeButton(props: {
  id: TableId;
  selected: boolean;
  onSelect: () => void;
  label: string;
  isFact: boolean;
  badgeFact: string;
  badgeDim: string;
}) {
  const node = schema[props.id];
  const Icon = node.icon;
  return (
    <button
      onClick={props.onSelect}
      aria-pressed={props.selected}
      className={`flex items-center justify-between border px-5 py-4 text-left transition-colors duration-200 ${
        props.isFact ? 'border-lime/60' : 'border-cream/20'
      } ${props.selected ? 'bg-lime/15' : 'bg-pine/50 hover:border-lime/60'}`}
    >
      <span className="flex items-center gap-3">
        <Icon size={17} className={props.isFact ? 'text-lime' : 'text-sage'} />
        <span className={`font-mono text-xs tracking-[0.15em] ${props.isFact ? 'text-lime' : 'text-cream'}`}>
          {props.label}
        </span>
      </span>
      <span className="font-mono text-[8px] tracking-[0.2em] text-cream/40">
        {props.isFact ? props.badgeFact : props.badgeDim}
      </span>
    </button>
  );
}

function MobileConnector() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
        <line x1="10" y1="0" x2="10" y2="18" stroke="#B8E58D" strokeOpacity="0.5" strokeWidth="1.5" className="dataflow-dash" />
        <path d="M5 16 L10 24 L15 16" stroke="#B8E58D" strokeOpacity="0.8" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}
