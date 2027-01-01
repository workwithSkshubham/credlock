import { CLIENT_FEE_PERCENT, feeBreakdown, FREELANCER_FEE_PERCENT } from "@/lib/fees";
import { formatRupees } from "@/lib/format";

const example = feeBreakdown(10000);

const rows = [
  {
    who: "Client",
    percent: CLIENT_FEE_PERCENT,
    text: `Added to each milestone. On ${formatRupees(example.amount)}, the client pays ${formatRupees(example.clientPays)}.`,
  },
  {
    who: "Freelancer",
    percent: FREELANCER_FEE_PERCENT,
    text: `Taken from each payout. On ${formatRupees(example.amount)}, the freelancer receives ${formatRupees(example.freelancerReceives)}.`,
  },
];

export function Fees() {
  return (
    <section id="fees" data-tone="paper" className="shell section-space">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="type-section">Proposed fees</h2>
          <p className="mt-6 max-w-[32ch] text-muted">
            These are planned rates for the pilot and may change.
          </p>
        </div>
        <dl className="border-b border-hairline lg:col-span-7">
          {rows.map((row) => (
            <div
              key={row.who}
              className="grid gap-x-8 gap-y-3 border-t border-hairline py-8 md:grid-cols-[1fr_2fr] md:items-baseline"
            >
              <dt className="type-title font-display font-semibold">{row.who}</dt>
              <dd>
                <span className="type-section block font-display font-semibold">{row.percent}%</span>
                <span className="mt-4 block max-w-[42ch] text-base text-muted">{row.text}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
