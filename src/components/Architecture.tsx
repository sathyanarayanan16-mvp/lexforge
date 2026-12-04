import { motion } from 'framer-motion';
import { Radio, RefreshCw } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const NODES = [
  { label: 'Input Agent', detail: 'Feature intake & scoping' },
  { label: 'Regulatory Corpus Agent', detail: 'Verbatim statute retrieval' },
  { label: 'Conflict Detection Agent', detail: 'Jurisdiction contradiction proof' },
  { label: 'Matrix Generator', detail: 'Formal conflict matrix output' },
  { label: 'Architecture Drafter', detail: 'Defensible technical workaround' },
  { label: 'Policy Writer', detail: 'Compliant policy specification' },
  { label: 'Amendment Monitor', detail: 'Mid-run re-evaluation loop' },
];

function Connector({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center ${
        mobile ? 'h-8' : 'w-full flex-1 px-2'
      }`}
    >
      <div
        className={`relative ${mobile ? 'h-full w-px' : 'h-px w-full'} overflow-hidden bg-beige/25`}
      >
        <motion.div
          className={`absolute ${mobile ? 'inset-x-0 h-4' : 'inset-y-0 w-8'}`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, transparent 0 4px, rgba(200,185,122,0.9) 4px 10px)',
          }}
          animate={mobile ? { y: ['-1rem', '1rem'] } : { x: ['-2rem', '2rem'] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        />
      </div>
      {!mobile && (
        <span className="h-2 w-2 shrink-0 rotate-45 border-r border-t border-beige/70" />
      )}
    </div>
  );
}

export default function Architecture() {
  return (
    <section id="architecture" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Under the Hood"
          title="Multi-Agent Architecture"
          description="Seven specialized agents, one verbatim-citation contract between them. The Amendment Monitor runs continuously and feeds regulatory changes back into every upstream agent."
        />

        {/* Desktop horizontal flow */}
        <div className="hidden lg:block">
          <div className="flex w-full items-stretch">
            {NODES.map((node, i) => (
              <div key={node.label} className="flex flex-1 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass relative flex w-36 shrink-0 flex-col items-center rounded-2xl bg-olive-700/60 p-4 text-center transition-all duration-300 hover:-translate-y-1.5 hover:bg-olive-600/70"
                >
                  <span className="mb-2 font-serif text-2xl font-bold text-gold">
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold leading-tight text-cream-soft">
                    {node.label}
                  </span>
                  <span className="mt-1.5 text-[11px] leading-snug text-cream-soft/65">
                    {node.detail}
                  </span>
                  {i === NODES.length - 1 && (
                    <Radio
                      className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-gold p-0.5 text-olive-900"
                      aria-hidden="true"
                    />
                  )}
                </motion.div>
                {i < NODES.length - 1 && <Connector />}
              </div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2 text-xs font-semibold tracking-wide text-gold-soft"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Amendment Monitor re-triggers Conflict Detection through Architecture Drafter on every injected change
          </motion.p>
        </div>

        {/* Mobile vertical flow */}
        <div className="flex flex-col items-stretch lg:hidden">
          {NODES.map((node, i) => (
            <div key={node.label}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="glass flex items-center gap-4 rounded-2xl bg-olive-700/60 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold font-serif text-lg font-bold text-olive-900">
                  {i + 1}
                </span>
                <div>
                  <span className="block text-sm font-semibold text-cream-soft">
                    {node.label}
                  </span>
                  <span className="text-xs text-cream-soft/65">{node.detail}</span>
                </div>
              </motion.div>
              {i < NODES.length - 1 && <Connector mobile />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
