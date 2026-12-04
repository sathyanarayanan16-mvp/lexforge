import { motion } from 'framer-motion';
import { ArrowRight, Activity, Banknote, HeartPulse } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const SCENARIOS = [
  {
    icon: Activity,
    title: 'SaaS Platform Expansion',
    description:
      'Launching a new analytics feature in the EU, US, and Brazil simultaneously. GDPR consent rules, CCPA opt-out mechanics, and LGPD data-subject rights all apply on day one — with different deadlines.',
    tag: 'GDPR + CCPA + LGPD',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare Data Pipeline',
    description:
      'Cross-border patient data processing for a clinical research platform. HIPAA retention mandates collide head-on with GDPR erasure rights — and both must survive in the same architecture.',
    tag: 'HIPAA + GDPR',
  },
  {
    icon: Banknote,
    title: 'Financial Audit System',
    description:
      'Building an audit trail for a fintech product. SOX evidence breadth and SEC record-keeping pull against GDPR data-minimization — one clause out of place becomes enterprise liability.',
    tag: 'SOX + GDPR + PCI-DSS',
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Use Case Scenarios"
          title="Where Conflicts Emerge in Practice"
          description="Three representative scenarios the multi-agent pipeline resolves end to end — from intake to amendment-aware policy output."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SCENARIOS.map((scenario, i) => (
            <motion.article
              key={scenario.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="glass group flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.15]"
            >
              <div className="glass mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-gold">
                <scenario.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <span className="mb-3 w-fit rounded-full bg-olive-500/20 px-3 py-1 text-xs font-semibold tracking-wide text-gold-soft">
                {scenario.tag}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-cream-soft">
                {scenario.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-soft/75 sm:text-base">
                {scenario.description}
              </p>
              <a
                href="#matrix"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all duration-300 hover:gap-3 hover:text-gold-soft"
                aria-label={`See conflict analysis for ${scenario.title}`}
              >
                See Conflict Analysis
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
