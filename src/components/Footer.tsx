import { Scale } from 'lucide-react';

const NAV_SECTIONS = [
  { label: 'Problem', href: '#problem' },
  { label: 'How It Works', href: '#pipeline' },
  { label: 'Features', href: '#features' },
  { label: 'Conflict Matrix', href: '#matrix' },
  { label: 'Frameworks', href: '#frameworks' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Architecture', href: '#architecture' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-olive-950/95 px-4 py-14 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5" aria-label="LexForge home">
              <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-gold">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-wide text-cream-soft">
                Lex<span className="text-gold">Forge</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-cream-soft/60">
              Cross-jurisdictional regulatory conflict resolution for teams that
              ship globally — with verbatim citations and immutable statutory
              safeguards.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
              {NAV_SECTIONS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-soft/70 transition-colors hover:text-gold-soft"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-xs">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Reminder
            </h3>
            <p className="rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm font-medium leading-relaxed text-gold-soft">
              Not legal advice. Compliance engineering drafts only — review by
              qualified legal professionals is required before implementation.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-cream-soft/50">
            © {new Date().getFullYear()} LexForge. All rights reserved.
          </p>
          <p className="text-xs text-cream-soft/50">
            Fabricated citations = system failure. Verbatim or nothing.
          </p>
        </div>
      </div>
    </footer>
  );
}
