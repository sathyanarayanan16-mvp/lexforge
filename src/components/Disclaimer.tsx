import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function Disclaimer() {
  return (
    <section
      id="disclaimer"
      aria-labelledby="disclaimer-heading"
      className="relative px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border-2 border-gold/45 bg-gradient-to-br from-gold/[0.16] via-gold/[0.09] to-gold/[0.05] shadow-glass-gold backdrop-blur-2xl"
        >
          <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-start sm:p-10">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold text-olive-900 shadow-glass-gold">
              <ShieldAlert className="h-8 w-8" aria-hidden="true" />
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Read Before Relying on Any Output
              </p>
              <h2
                id="disclaimer-heading"
                className="font-serif text-3xl font-semibold text-cream-soft sm:text-4xl"
              >
                Important Legal Disclaimer
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream-soft/90 sm:text-lg">
                LexForge outputs are compliance-engineering drafts intended to
                assist legal and engineering teams. They do not constitute formal
                legal counsel. All outputs must be reviewed by qualified legal
                professionals before implementation. LexForge is strictly
                prohibited from modifying or omitting mandatory statutory rights —
                including but not limited to the right to erasure, breach
                notification windows, and data subject access rights — for
                business convenience or any other reason.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  'Right to erasure: immutable',
                  'Breach notification windows: immutable',
                  'Data subject access rights: immutable',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-soft"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
