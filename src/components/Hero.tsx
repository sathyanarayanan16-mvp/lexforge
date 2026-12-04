import { motion } from 'framer-motion';
import { ArrowRight, Bot, ChevronDown, Play, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onDemoClick: () => void;
}

export default function Hero({ onDemoClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-24 pt-32 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-olive-950/60 via-transparent to-olive-900/80"
      />
      {/* floating glass orbs */}
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-[18%] h-40 w-40 rounded-full border border-white/20 bg-white/[0.07] backdrop-blur-md animate-float-slow hidden md:block"
      />
      <div
        aria-hidden="true"
        className="absolute right-[10%] top-[28%] h-24 w-24 rounded-full border border-white/20 bg-gold/10 backdrop-blur-md animate-float-slower hidden md:block"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[14%] right-[22%] h-56 w-56 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-sm animate-float-slow hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[22%] left-[16%] h-16 w-16 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-md animate-float-slower hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2 animate-pulse-badge"
        >
          <Bot className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft sm:text-sm">
            Multi-Agent Legal Engineering System
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-6xl font-bold tracking-tight text-cream-soft sm:text-7xl md:text-8xl"
        >
          Lex<span className="italic text-gold">Forge</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-lg font-medium uppercase tracking-[0.14em] text-cream-soft/85 sm:text-xl md:text-2xl"
        >
          Cross-Jurisdictional Regulatory Conflict Resolver
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-base italic leading-relaxed text-cream-soft/75 sm:text-lg"
        >
          “Where legal complexity meets engineering precision.”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#cta"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-8 py-4 text-base font-semibold text-olive-900 shadow-glass-gold transition-all duration-300 hover:bg-gold-soft hover:shadow-glass-gold hover:shadow-xl sm:w-auto"
          >
            Analyze a Feature
            <ArrowRight
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <button
            type="button"
            onClick={onDemoClick}
            className="glass-ghost inline-flex w-full items-center justify-center gap-2 rounded-2xl px-8 py-4 text-base font-semibold text-cream-soft sm:w-auto"
          >
            <Play className="h-5 w-5 text-gold" aria-hidden="true" />
            View Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass mt-12 inline-flex items-center gap-2 rounded-full px-4 py-2"
        >
          <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-xs text-cream-soft/80">
            Zero fabricated citations — every claim is bound to a retrieved statute
          </span>
        </motion.div>
      </div>

      <motion.a
        href="#problem"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-soft/60 hover:text-gold"
      >
        <ChevronDown className="h-7 w-7" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
