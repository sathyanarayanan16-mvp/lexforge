import { motion } from 'framer-motion';
import {
  Ban,
  FileSearch,
  Grid3X3,
  Landmark,
  RadioTower,
  Wrench,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Verbatim Statute Mapping',
    description:
      'Every legal claim maps to a retrieved statute section — quoted exactly as enacted. No paraphrase, no invented section numbers.',
  },
  {
    icon: Grid3X3,
    title: 'Conflict Matrix Engine',
    description:
      'Formal proof of why two clauses conflict — e.g. data-localization mandates vs. cross-border audit requirements — cell by cell.',
  },
  {
    icon: Wrench,
    title: 'Defensible Workarounds',
    description:
      'Legally sound technical architecture proposals that satisfy every conflicting mandate, ready for engineering and counsel review.',
  },
  {
    icon: RadioTower,
    title: 'Live Amendment Injection',
    description:
      'Simulated regulatory changes are injected mid-run, triggering automatic re-evaluation of every downstream artifact.',
  },
  {
    icon: Landmark,
    title: 'Multi-Framework Coverage',
    description:
      'GDPR, CCPA, HIPAA, SOX, PCI-DSS, LGPD, PIPL, and more — mapped in a single pass against your feature spec.',
  },
  {
    icon: Ban,
    title: 'Mandatory Rights Protection',
    description:
      'LexForge is strictly prohibited from modifying or omitting mandatory statutory rights — erasure, breach notification, access — for business convenience. Non-negotiable. Immutable.',
    highlight: true,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Engineered for Legal Precision"
          description="Fabricated citations are treated as system failure, not as a rounding error. If a claim cannot be bound to a retrieved statute, it does not ship."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                feature.highlight
                  ? 'glass-gold border-gold/40 bg-gold/[0.12]'
                  : 'glass hover:bg-white/[0.15]'
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold/10 blur-2xl transition-opacity duration-300 group-hover:opacity-150"
              />
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${
                  feature.highlight
                    ? 'bg-gold text-olive-900 shadow-glass-gold'
                    : 'glass text-gold'
                }`}
              >
                <feature.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3
                className={`font-serif text-xl font-semibold sm:text-2xl ${
                  feature.highlight ? 'text-gold-soft' : 'text-cream-soft'
                }`}
              >
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-soft/75 sm:text-base">
                {feature.description}
              </p>
              {feature.highlight && (
                <p className="mt-4 inline-flex items-center rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold">
                  Non-negotiable
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
