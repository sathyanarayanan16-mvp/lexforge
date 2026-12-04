import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import GlassBackground from '@/components/GlassBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Pipeline from '@/components/Pipeline';
import Features from '@/components/Features';
import ConflictMatrix from '@/components/ConflictMatrix';
import Frameworks from '@/components/Frameworks';
import Disclaimer from '@/components/Disclaimer';
import UseCases from '@/components/UseCases';
import Architecture from '@/components/Architecture';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

function DemoModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-olive-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Conflict matrix demo"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 24 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="glass-strong relative w-full max-w-2xl rounded-3xl p-8 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo"
          className="glass-ghost absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl text-cream-soft"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <h2 className="font-serif text-2xl font-semibold text-cream-soft sm:text-3xl">
          Live Demo Walkthrough
        </h2>
        <ol className="mt-6 space-y-4 text-sm leading-relaxed text-cream-soft/80 sm:text-base">
          <li className="glass-ghost rounded-2xl p-4">
            <span className="font-semibold text-gold">1. Intake</span> — a feature
            spec enters the pipeline: cross-border patient data processing.
          </li>
          <li className="glass-ghost rounded-2xl p-4">
            <span className="font-semibold text-gold">2. Mapping</span> — HIPAA
            and GDPR corpora are retrieved verbatim, clause by clause.
          </li>
          <li className="glass-ghost rounded-2xl p-4">
            <span className="font-semibold text-gold">3. Conflict</span> — Art. 17
            erasure vs. §164.530 six-year retention is proven as a direct
            contradiction.
          </li>
          <li className="glass-ghost rounded-2xl p-4">
            <span className="font-semibold text-gold">4. Resolution</span> —
            jurisdiction-scoped pseudonymization with an audit trail, drafted for
            counsel review.
          </li>
        </ol>
        <a
          href="#matrix"
          onClick={onClose}
          className="mt-8 block rounded-2xl bg-gold px-6 py-3.5 text-center text-sm font-semibold text-olive-900 transition-colors hover:bg-gold-soft"
        >
          Open the Conflict Matrix
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <GlassBackground />
      <a
        href="#problem"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-olive-900"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero onDemoClick={() => setDemoOpen(true)} />
        <Problem />
        <Pipeline />
        <Features />
        <ConflictMatrix />
        <Frameworks />
        <Disclaimer />
        <UseCases />
        <Architecture />
        <CtaSection />
      </main>
      <Footer />
      <AnimatePresence>
        {demoOpen && <DemoModal onClose={() => setDemoOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
