import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Logo } from "@/components/layout/logo";
import { StatusBadge } from "@/components/project/status-badge";
import { demoFreelancers, demoProject } from "@/data/demo";
import { formatRupees } from "@/lib/format";
import { milestoneTotals } from "@/lib/status";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  const totals = milestoneTotals(demoProject.milestones);
  const totalRows = [
    { label: "Locked", amount: totals.locked },
    { label: "Released", amount: totals.released },
    { label: "Still to fund", amount: totals.toFund },
  ];

  return (
    <>
      <header className="shell type-small flex h-20 shrink-0 items-center justify-between gap-4">
        <Logo />
        <p className="rounded-full bg-yellow px-4 py-2 font-semibold">Demo data</p>
      </header>

      <main id="main" className="shell pt-8 pb-24 text-base">
        <h1 className="type-title">{demoProject.title}</h1>

        <dl className="mt-8 grid border-y border-hairline md:grid-cols-3">
          {totalRows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4 border-hairline py-5 not-first:border-t md:block md:px-6 md:first:pl-0 md:not-first:border-t-0 md:not-first:border-l"
            >
              <dt className="type-small text-muted">{row.label}</dt>
              <dd className="type-title font-display font-semibold tabular-nums md:mt-1">
                {formatRupees(row.amount)}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12">
          <section aria-labelledby="milestones" className="lg:col-span-7">
            <h2 id="milestones" className="type-title">
              Milestones
            </h2>
            <ol className="mt-6 border-b border-hairline">
              {demoProject.milestones.map((milestone) => (
                <li
                  key={milestone.id}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-hairline py-5"
                >
                  <div>
                    <h3 className="font-sans font-semibold">{milestone.title}</h3>
                    <p className="text-muted tabular-nums">{formatRupees(milestone.amount)}</p>
                  </div>
                  <StatusBadge status={milestone.status} />
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="matches" className="lg:col-span-5">
            <h2 id="matches" className="type-title">
              Matched freelancers
            </h2>
            <ul className="mt-6 border-b border-hairline">
              {demoFreelancers.map((freelancer) => (
                <li key={freelancer.id} className="border-t border-hairline py-5">
                  <h3 className="font-sans font-semibold">{freelancer.name}</h3>
                  <p className="text-muted">{freelancer.role}</p>
                  <p className="type-small mt-2">{freelancer.matchReasons.join(". ")}.</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
