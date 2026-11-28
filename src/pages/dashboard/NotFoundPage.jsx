import { ArrowLeft } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";

export default function NotFoundPage({ onNavigate }) {
  return (
    <DashboardLayout active="notfound" title="Page not found" onNavigate={onNavigate} onLogout={() => onNavigate("login")}>
      <div className="relative mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center text-center">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl" />
        <p className="relative bg-gradient-to-b from-brand-300 to-brand-600 bg-clip-text text-8xl font-black tracking-tighter text-transparent sm:text-9xl">404</p>
        <h2 className="relative mt-4 text-2xl font-bold text-zinc-50">This page doesn't exist</h2>
        <p className="relative mt-2 text-zinc-400">The link may be broken, or the page may have been moved. Head back to your dashboard to keep going.</p>
        <Button size="lg" className="relative mt-8" onClick={() => onNavigate("overview")}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to Dashboard
        </Button>
      </div>
    </DashboardLayout>
  );
}
