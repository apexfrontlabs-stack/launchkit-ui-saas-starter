import { useEffect, useState } from "react";
import { LayoutTemplate } from "lucide-react";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import TwoFactorPage from "./pages/auth/TwoFactorPage";
import OverviewPage from "./pages/dashboard/OverviewPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import BillingPage from "./pages/dashboard/BillingPage";
import NotFoundPage from "./pages/dashboard/NotFoundPage";
import { demoViews, brand } from "./data/starterData";

/**
 * Zero-router page switching: `view` is just a string key.
 * Add a page: create it, register it here, and (optionally) add it to `demoViews` in the data file.
 */
const PAGES = {
  login: LoginPage,
  register: RegisterPage,
  twofactor: TwoFactorPage,
  overview: OverviewPage,
  settings: SettingsPage,
  billing: BillingPage,
  notfound: NotFoundPage,
};

/** Floating "Template View Switcher": delete this component for production. */
function ViewSwitcher({ view, onChange }) {
  return (
    <nav aria-label="Template view switcher" className="fixed bottom-4 left-1/2 z-[70] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-900/90 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-md">
      <span className="hidden shrink-0 items-center gap-1.5 pl-3 pr-2 text-xs font-medium text-zinc-500 md:inline-flex">
        <LayoutTemplate className="h-3.5 w-3.5" aria-hidden="true" />Template view
      </span>
      <div className="flex gap-0.5 overflow-x-auto">
        {demoViews.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => onChange(v.id)}
            aria-current={view === v.id ? "page" : undefined}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-offset-0 ${view === v.id ? "bg-brand-500 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"}`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default function App() {
  const [view, setView] = useState("login");
  const Page = PAGES[view] || NotFoundPage;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${demoViews.find((v) => v.id === view)?.label ?? "404"} — ${brand.name}`;
  }, [view]);

  return (
    <>
      <Page onNavigate={setView} />
      <ViewSwitcher view={view} onChange={setView} />
    </>
  );
}
