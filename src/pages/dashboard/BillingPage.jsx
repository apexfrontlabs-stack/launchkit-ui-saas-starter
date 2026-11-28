import { Download, Check } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card, { CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useToast } from "../../components/ui/Toast";
import { billing, statusTones } from "../../data/starterData";

function UsageBar({ label, used, total }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="text-zinc-400">{label}</span>
        <span className="text-zinc-200">{used.toLocaleString()} / {total.toLocaleString()}</span>
      </div>
      <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div className={`h-full rounded-full ${pct > 85 ? "bg-amber-400" : "bg-brand-500"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** Pure-CSS virtual card: no images. */
function VisaCard() {
  const c = billing.card;
  return (
    <div className="relative aspect-[1.586] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 via-brand-700 to-zinc-900 p-6 text-white shadow-2xl shadow-brand-500/20 ring-1 ring-white/10">
      <span aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
      <span aria-hidden="true" className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-black/20" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <span aria-hidden="true" className="grid h-8 w-11 grid-cols-2 gap-px overflow-hidden rounded-md bg-amber-200/90 p-0.5">
            <span className="rounded-sm bg-amber-300/80" /><span className="rounded-sm bg-amber-300/80" /><span className="rounded-sm bg-amber-300/80" /><span className="rounded-sm bg-amber-300/80" />
          </span>
          <span className="text-xl font-black italic tracking-wider">{c.brand}</span>
        </div>
        <p className="font-mono text-xl tracking-[0.2em] sm:text-2xl"><span className="sr-only">Card ending in </span>•••• •••• •••• {c.last4}</p>
        <div className="flex items-end justify-between text-xs">
          <div><p className="text-white/60">Card holder</p><p className="mt-0.5 text-sm font-medium tracking-wide">{c.holder}</p></div>
          <div className="text-right"><p className="text-white/60">Expires</p><p className="mt-0.5 text-sm font-medium">{c.expires}</p></div>
        </div>
      </div>
    </div>
  );
}

export default function BillingPage({ onNavigate }) {
  const [toast, notify] = useToast();
  const { plan, card, invoices } = billing;
  const demo = (msg) => () => notify(msg, "info");

  return (
    <DashboardLayout active="billing" title="Billing" onNavigate={onNavigate} onLogout={() => onNavigate("login")}>
      {toast}
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* plan */}
          <div className="rounded-xl bg-gradient-to-br from-brand-400 via-brand-500/50 to-brand-500/10 p-px shadow-[0_0_50px_-20px_rgba(139,92,246,0.6)] lg:col-span-3">
            <div className="h-full rounded-[calc(0.75rem-1px)] bg-zinc-900 p-5 sm:p-6">
              <Badge tone="brand">{plan.badge}</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-50">{plan.name} <span className="text-zinc-500">—</span> {plan.price}</h2>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-400"><Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />{plan.renewal}</p>
              <div className="mt-6 space-y-4">{plan.usage.map((u) => <UsageBar key={u.label} {...u} />)}</div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={demo("Plan changes are disabled in this demo.")}>{plan.change}</Button>
                <Button variant="ghost" onClick={demo("Cancellation is disabled in this demo.")}>{plan.cancel}</Button>
              </div>
            </div>
          </div>

          {/* card */}
          <Card className="flex flex-col items-center justify-center gap-5 p-5 sm:p-6 lg:col-span-2">
            <VisaCard />
            <Button variant="secondary" size="sm" onClick={demo("Payment methods are read-only in this demo.")}>{card.update}</Button>
          </Card>
        </div>

        {/* invoices */}
        <Card>
          <CardHeader title="Billing invoices" description="Download past invoices for your records." />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Billing invoices</caption>
              <thead>
                <tr className="border-b border-zinc-800 text-xs text-zinc-500">
                  <th scope="col" className="px-5 py-3 font-medium sm:px-6">Invoice</th>
                  <th scope="col" className="px-3 py-3 font-medium">Date</th>
                  <th scope="col" className="px-3 py-3 font-medium">Amount</th>
                  <th scope="col" className="px-3 py-3 font-medium">Status</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium sm:px-6"><span className="sr-only">Download</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-zinc-800/30">
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-zinc-100 sm:px-6">{inv.id}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-zinc-400">{inv.date}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-zinc-100">{inv.amount}</td>
                    <td className="px-3 py-3.5"><Badge tone={statusTones[inv.status]}>{inv.status}</Badge></td>
                    <td className="px-5 py-3.5 text-right sm:px-6">
                      <button type="button" aria-label={`Download invoice ${inv.id}`} onClick={demo(`${inv.id} downloaded (demo).`)}
                              className="inline-grid h-8 w-8 place-items-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100">
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
