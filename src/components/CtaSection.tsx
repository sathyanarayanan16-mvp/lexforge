import { motion } from 'framer-motion';
import { ArrowRight, Scale } from 'lucide-react';

export default function CtaSection() {
  return (
    <section id="cta" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="glass-strong relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-16"
      >
        <div
          aria-hidden="true"
          className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-olive-500/30 blur-3xl"
        />
        <div className="relative">
          <span className="glass mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl text-gold">
            <Scale className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="font-serif text-3xl font-semibold text-cream-soft sm:text-4xl md:text-5xl">
            Bring Legal Precision to Your Next Feature
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-soft/80 sm:text-lg">
            Submit a feature spec and watch the pipeline map frameworks, prove
            conflicts with verbatim citations, and draft an architecture your
            counsel can actually defend.
          </p>
          <a
            href="#top"
            className="group mt-8 inline-flex items-center gap-2 rounded-2xl bg-gold px-8 py-4 text-base font-semibold text-olive-900 shadow-glass-gold transition-all duration-300 hover:bg-gold-soft hover:shadow-xl"
          >
            Analyze a Feature
            <ArrowRight
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
