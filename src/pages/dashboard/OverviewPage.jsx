import { useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card, { CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import { kpis, chart, transactions, statusTones } from "../../data/starterData";

function KpiCard({ label, value, delta, icon: Icon }) {
  const up = delta >= 0;
  const Trend = up ? TrendingUp : TrendingDown;
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/10 text-brand-400"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-zinc-50">{value}</p>
      <p className={`mt-2 inline-flex items-center gap-1 text-sm ${up ? "text-emerald-400" : "text-red-400"}`}>
        <Trend className="h-4 w-4" aria-hidden="true" />
        {up ? "+" : ""}{delta}% <span className="text-zinc-500">vs last month</span>
      </p>
    </Card>
  );
}

/** Pure-CSS bar chart: no chart library. */
function WeeklyChart() {
  const [metric, setMetric] = useState("revenue");
  const { label, values, prefix } = chart.metrics[metric];
  const max = Math.max(...values);
  const total = values.reduce((a, b) => a + b, 0);
  const fmt = (v) => `${prefix}${v.toLocaleString()}`;

  return (
    <Card className="lg:col-span-3">
      <CardHeader
        title="Last 7 days"
        description={`${label} total: ${fmt(total)}`}
        action={
          <div role="group" aria-label="Chart metric" className="flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
            {Object.entries(chart.metrics).map(([key, m]) => (
              <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}
                      className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${metric === key ? "bg-brand-500 text-white" : "text-zinc-400 hover:text-zinc-200"}`}>
                {m.label}
              </button>
            ))}
          </div>
        }
      />
      <div className="p-5 sm:p-6">
        <div className="relative h-56">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-7 top-6 flex flex-col justify-between">
            {[0, 1, 2, 3].map((n) => <span key={n} className="border-t border-dashed border-zinc-800" />)}
          </div>
          <ul className="relative flex h-full items-end gap-2 sm:gap-4">
            {values.map((v, i) => (
              <li key={chart.days[i]} tabIndex={0} aria-label={`${chart.days[i]}: ${fmt(v)}`} className="group flex h-full flex-1 flex-col items-center rounded-md">
                <div className="relative flex w-full flex-1 items-end justify-center pt-6">
                  <span className="pointer-events-none absolute -top-0 z-10 -translate-y-1 whitespace-nowrap rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-100 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        style={{ bottom: `calc(${(v / max) * 100}% - 0.5rem)`, top: "auto" }}>
                    {fmt(v)}
                  </span>
                  <div className={`w-full max-w-10 rounded-t-md bg-gradient-to-t transition-[height] duration-500 ${v === max ? "from-brand-600 to-brand-400" : "from-brand-600/40 to-brand-500/60 group-hover:from-brand-600/70 group-hover:to-brand-400/80"}`}
                       style={{ height: `${(v / max) * 100}%` }} />
                </div>
                <span className="mt-2 text-xs text-zinc-500">{chart.days[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

function ActivityTable() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader title="Recent transactions" description="Latest payments across all plans." />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Recent transactions</caption>
          <thead>
            <tr className="border-b border-zinc-800 text-xs text-zinc-500">
              <th scope="col" className="px-5 py-3 font-medium sm:px-6">Customer</th>
              <th scope="col" className="px-3 py-3 font-medium">Description</th>
              <th scope="col" className="px-3 py-3 font-medium">Date</th>
              <th scope="col" className="px-3 py-3 text-right font-medium">Amount</th>
              <th scope="col" className="px-5 py-3 text-right font-medium sm:px-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {transactions.map((t) => (
              <tr key={t.email} className="hover:bg-zinc-800/30">
                <td className="px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-3">
                    <Avatar name={t.name} size="sm" />
                    <div className="min-w-0"><p className="truncate font-medium text-zinc-100">{t.name}</p><p className="truncate text-xs text-zinc-500">{t.email}</p></div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 text-zinc-400">{t.description}</td>
                <td className="whitespace-nowrap px-3 py-3.5 text-zinc-400">{t.date}</td>
                <td className="whitespace-nowrap px-3 py-3.5 text-right font-medium text-zinc-100">{t.amount}</td>
                <td className="px-5 py-3.5 text-right sm:px-6"><Badge tone={statusTones[t.status]}>{t.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default function OverviewPage({ onNavigate }) {
  return (
    <DashboardLayout active="overview" title="Overview" onNavigate={onNavigate} onLogout={() => onNavigate("login")}>
      <div className="mx-auto max-w-6xl space-y-6">
        <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
        </section>
        <div className="grid gap-6 lg:grid-cols-3">
          <WeeklyChart />
          <ActivityTable />
        </div>
      </div>
    </DashboardLayout>
  );
}
