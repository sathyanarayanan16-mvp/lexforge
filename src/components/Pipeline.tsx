import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FileSearch,
  FileText,
  GitBranch,
  Inbox,
  RefreshCw,
  Scale,
  Siren,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const STEPS = [
  {
    icon: Inbox,
    title: 'Feature Intake',
    description:
      'Submit a proposed product feature for analysis — data flows, storage choices, access rules, and target markets.',
  },
  {
    icon: FileSearch,
    title: 'Regulatory Mapping',
    description:
      'The system maps the feature against multiple regulatory frameworks: GDPR, CCPA, HIPAA, SOX, and more.',
  },
  {
    icon: GitBranch,
    title: 'Conflict Detection',
    description:
      'Identifies direct legal conflicts between jurisdictions — where satisfying one statute means violating another.',
  },
  {
    icon: Scale,
    title: 'Conflict Matrix Generation',
    description:
      'Outputs a formal conflict matrix with verbatim statute citations. Every cell is traceable to its source text.',
  },
  {
    icon: FileText,
    title: 'Compliant Architecture Draft',
    description:
      'Proposes a legally defensible technical workaround that satisfies every conflicting mandate simultaneously.',
  },
  {
    icon: FileText,
    title: 'Policy Specification',
    description:
      'Drafts a compliant policy document your legal team can review, annotate, and adopt.',
  },
  {
    icon: RefreshCw,
    title: 'Amendment Re-Evaluation',
    description:
      'When a regulatory amendment is injected mid-run, every downstream artifact is automatically re-evaluated.',
    accent: true,
  },
];

export default function Pipeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.5'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="pipeline" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How It Works"
          title="The Multi-Agent Pipeline"
          description="Seven specialized agents work in sequence — from raw feature intake to amendment-aware policy output. No step skips citation; no output skips review."
        />

        <div ref={timelineRef} className="relative">
          {/* animated timeline spine (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/15 lg:block"
          >
            <motion.div
              style={{ height: lineHeight }}
              className="w-px bg-gradient-to-b from-gold via-gold/70 to-olive-500"
            />
          </div>
          {/* animated timeline spine (mobile) */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 h-full w-px bg-white/15 lg:hidden"
          >
            <motion.div
              style={{ height: lineHeight }}
              className="w-px bg-gradient-to-b from-gold via-gold/70 to-olive-500"
            />
          </div>

          <ol className="space-y-8">
            {STEPS.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <li key={step.title} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: 0.05 }}
                    className={`flex items-start gap-5 pl-14 lg:gap-0 lg:pl-0 ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* step node */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-6 top-7 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl lg:static lg:translate-x-0 ${
                        isEven ? 'lg:order-1 lg:mr-[-1.5rem]' : 'lg:order-2 lg:ml-[-1.5rem]'
                      } ${
                        step.accent
                          ? 'bg-gold text-olive-900 shadow-glass-gold'
                          : 'glass-strong text-gold'
                      }`}
                    >
                      <step.icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div
                      className={`glass group w-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.15] sm:p-7 lg:w-[calc(50%-3rem)] ${
                        isEven ? 'lg:order-2 lg:ml-auto' : 'lg:order-1 lg:mr-auto'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold tracking-widest ${
                            step.accent
                              ? 'bg-gold/20 text-gold'
                              : 'bg-olive-500/20 text-gold-soft'
                          }`}
                        >
                          STEP {i + 1}
                        </span>
                        {step.accent && (
                          <span className="glass-gold inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-gold-soft">
                            <Siren className="h-3.5 w-3.5" aria-hidden="true" />
                            Live amendment injection
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-cream-soft sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cream-soft/75 sm:text-base">
                        {step.description}
                      </p>
                    </div>

                    <div aria-hidden="true" className="hidden lg:block lg:w-[calc(50%-3rem)]" />
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
