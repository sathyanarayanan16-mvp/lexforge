import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

interface ConflictRow {
  regA: string;
  clauseA: string;
  regB: string;
  clauseB: string;
  conflictType: string;
  resolution: string;
}

const CONFLICTS: ConflictRow[] = [
  {
    regA: 'GDPR Art. 17',
    clauseA:
      '"The data subject shall have the right to obtain from the controller the erasure of personal data concerning him or her without undue delay."',
    regB: 'HIPAA §164.530(j)(2)',
    clauseB:
      '"Required documentation shall be retained for six (6) years from the date of its creation or the date when last in effect, whichever is later."',
    conflictType: 'Data Deletion vs. Mandatory Retention',
    resolution:
      'Jurisdiction-scoped pseudonymization with audit trail: EU data subjects are erased from production while the retention-mandated record is irreversibly pseudonymized and access-logged.',
  },
  {
    regA: 'GDPR Art. 5(1)(c)',
    clauseA:
      '"Personal data shall be adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed."',
    regB: 'SOX §404 / SEC Rule 13a-14',
    clauseB:
      '"The registrant\u2019s principal executive officer(s) shall establish, maintain and periodically evaluate the effectiveness of internal control over financial reporting."',
    conflictType: 'Data Minimization vs. Audit Evidence Breadth',
    resolution:
      'Separate evidence plane: financial-controls telemetry is collected into an access-restricted audit ledger outside the product data store, scoped to SOX-defined purposes only.',
  },
  {
    regA: 'CCPA §1798.105(a)',
    clauseA:
      '"A consumer shall have the right to request that a business delete any personal information about the consumer which the business has collected."',
    regB: 'PCI-DSS Req. 3.2.1',
    clauseB:
      '"Render the PAN unreadable anywhere it is stored by using any of the following approaches: one-way hashes based on strong cryptography of the entire PAN."',
    conflictType: 'Consumer Deletion vs. Card-Holder Data Controls',
    resolution:
      'Tokenized card references replace raw PANs at ingestion; deletion requests purge the token map while cryptographic one-way records required by PCI-DSS remain unusable without the destroyed token.',
  },
  {
    regA: 'GDPR Ch. V (Art. 44)',
    clauseA:
      '"Personal data may be transferred... to a third country only if... adequate level of protection is ensured."',
    regB: 'US CLOUD Act §2713',
    clauseB:
      '"A provider of communication service shall... produce the contents... upon the execution of a warrant or court order issued by a court of competent jurisdiction."',
    conflictType: 'Cross-Border Transfer Restriction vs. Foreign Access Mandate',
    resolution:
      'EU-resident processing with regional key custody: data remains in-region, US legal demands are routed through the MLAT channel with warrant-scope logging.',
  },
];

const TABLE_HEADERS = [
  'Regulation A',
  'Verbatim Clause',
  'Regulation B',
  'Verbatim Clause',
  'Conflict Type',
  'Proposed Resolution',
];

export default function ConflictMatrix() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [showFull, setShowFull] = useState(false);

  return (
    <section id="matrix" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Interactive Showcase"
          title="The Conflict Matrix"
          description="Verbatim clause references — not paraphrased summaries. Click any row to expand the full statute text and the proposed compliant architecture."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass-strong overflow-hidden rounded-3xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <caption className="sr-only">
                Sample regulatory conflict matrix with verbatim statute citations
              </caption>
              <thead>
                <tr className="bg-olive-700/80 backdrop-blur-md">
                  {TABLE_HEADERS.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="border-b border-white/20 px-5 py-4 text-xs font-bold uppercase tracking-widest text-cream-soft"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CONFLICTS.slice(0, showFull ? CONFLICTS.length : 2).map((row, i) => (
                  <tr
                    key={row.regA}
                    onClick={() => setExpandedRow(expandedRow === i ? null : i)}
                    className={`cursor-pointer border-b border-white/10 transition-colors duration-200 hover:bg-white/[0.08] ${
                      i % 2 === 0 ? 'bg-cream/[0.06]' : 'bg-cream/[0.02]'
                    }`}
                  >
                    <td className="px-5 py-4 align-top">
                      <span className="font-serif text-base font-semibold text-gold">
                        {row.regA}
                      </span>
                    </td>
                    <td className="max-w-xs px-5 py-4 align-top text-sm italic leading-relaxed text-cream-soft/80">
                      {expandedRow === i ? (
                        row.clauseA
                      ) : (
                        <span>
                          {row.clauseA.slice(0, 90)}…
                          <span className="ml-2 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-bold uppercase not-italic tracking-wider text-gold">
                            Verbatim
                          </span>
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span className="font-serif text-base font-semibold text-gold">
                        {row.regB}
                      </span>
                    </td>
                    <td className="max-w-xs px-5 py-4 align-top text-sm italic leading-relaxed text-cream-soft/80">
                      {expandedRow === i ? (
                        row.clauseB
                      ) : (
                        <span>
                          {row.clauseB.slice(0, 90)}…
                          <span className="ml-2 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-bold uppercase not-italic tracking-wider text-gold">
                            Verbatim
                          </span>
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span className="inline-block rounded-full bg-olive-500/25 px-3 py-1 text-xs font-semibold text-gold-soft">
                        {row.conflictType}
                      </span>
                    </td>
                    <td className="max-w-xs px-5 py-4 align-top text-sm leading-relaxed text-cream-soft/85">
                      {expandedRow === i ? (
                        row.resolution
                      ) : (
                        <span>{row.resolution.slice(0, 80)}…</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 bg-white/[0.04] px-6 py-5 sm:flex-row">
            <p className="text-xs text-cream-soft/60">
              {showFull ? CONFLICTS.length : 2} of {CONFLICTS.length} rows shown · Click a row for full clause text
            </p>
            <button
              type="button"
              onClick={() => setShowFull((v) => !v)}
              className="glass-ghost inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-cream-soft"
            >
              <BookOpenCheck className="h-4 w-4 text-gold" aria-hidden="true" />
              {showFull ? 'Collapse Analysis' : 'View Full Analysis'}
            </button>
          </div>
        </motion.div>

        {showFull && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-cream-soft/70"
          >
            Each resolution above is a compliance-engineering draft. Under
            LexForge&apos;s hard constraints, no resolution may weaken or omit a
            mandatory statutory right — safeguards are preserved in every
            proposal.
          </motion.div>
        )}
      </div>
    </section>
  );
}
