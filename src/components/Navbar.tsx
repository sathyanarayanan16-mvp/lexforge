import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Scale, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'How It Works', href: '#pipeline' },
  { label: 'Features', href: '#features' },
  { label: 'Conflict Matrix', href: '#matrix' },
  { label: 'Architecture', href: '#architecture' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong border-b border-white/20' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="LexForge home">
          <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-gold">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-wide text-cream-soft">
            Lex<span className="text-gold">Forge</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-cream-soft/80 transition-colors duration-200 hover:bg-white/10 hover:text-cream-soft"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className="ml-3 rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-olive-900 shadow-glass-soft transition-all duration-300 hover:bg-gold-soft hover:shadow-glass-gold"
          >
            Analyze a Feature
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="glass-ghost flex h-10 w-10 items-center justify-center rounded-xl text-cream-soft md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="glass-strong overflow-hidden border-t border-white/15 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-cream-soft/85 transition-colors hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gold px-5 py-3 text-center text-sm font-semibold text-olive-900"
              >
                Analyze a Feature
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
