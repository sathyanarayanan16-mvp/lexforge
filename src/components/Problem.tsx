import { motion } from 'framer-motion';
import { AlertTriangle, Globe2, Layers } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const STATS = [
  {
    icon: Globe2,
    title: '195+ Jurisdictions',
    subtitle: 'Overlapping Laws.',
    description:
      'Every market entry touches dozens of legal systems at once — privacy, health, financial, and sector rules all applying to the same product decision.',
  },
  {
    icon: Layers,
    title: 'Contradictory Regulations',
    subtitle: 'Across Sectors.',
    description:
      'A clause that satisfies one framework can violate another. Data-localization mandates collide with cross-border audit obligations by design, not by accident.',
  },
  {
    icon: AlertTriangle,
    title: 'One Wrong Clause',
    subtitle: '= Enterprise Liability.',
    description:
      'A single non-compliant clause can trigger regulatory fines, forced feature rollbacks, and class-action exposure measured in millions.',
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Problem"
          title="The Global Compliance Crisis"
          description="Global enterprises face overlapping — and sometimes directly contradictory — laws across regions and sectors. Legal teams review documents line by line; engineering ships weekly. LexForge exists to close that gap."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="glass group rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.15]"
            >
              <div className="glass mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-gold transition-colors duration-300 group-hover:text-gold-soft">
                <stat.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-cream-soft">
                {stat.title}
              </h3>
              <p className="mt-1 font-serif text-xl italic text-gold">{stat.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-cream-soft/75">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
