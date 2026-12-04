import SectionHeading from '@/components/SectionHeading';

const FRAMEWORKS = [
  'GDPR', 'CCPA', 'HIPAA', 'SOX', 'PCI-DSS', 'LGPD', 'PDPA', 'PIPL',
  'NIS2', 'AI Act', 'DORA', 'FedRAMP', 'ISO 27001', 'GLBA', 'COPPA',
  'PSD2', 'PSS Law', 'CAN-SPAM', 'CASL', 'APRA CPS 234',
];

function Badge({ label }: { label: string }) {
  return (
    <span className="glass inline-flex shrink-0 items-center rounded-full px-6 py-3 font-serif text-base font-medium tracking-wide text-cream-soft transition-colors duration-300 hover:border-gold/50 hover:text-gold-soft">
      {label}
    </span>
  );
}

export default function Frameworks() {
  const doubled = [...FRAMEWORKS, ...FRAMEWORKS];

  return (
    <section id="frameworks" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Coverage"
          title="Regulatory Frameworks Covered"
          description="One mapping pass, twenty-plus frameworks — and the corpus grows with every amendment cycle."
        />
      </div>

      <div
        className="relative mt-4"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="marquee-track flex w-max gap-4 py-2" aria-hidden="true">
          {doubled.map((label, i) => (
            <Badge key={`a-${i}`} label={label} />
          ))}
        </div>
        <div className="marquee-track flex w-max gap-4 py-2 [animation-direction:reverse]">
          {doubled.map((label, i) => (
            <Badge key={`b-${i}`} label={label} />
          ))}
        </div>
        <ul className="sr-only">
          {FRAMEWORKS.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
