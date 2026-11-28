import { useEffect, useState } from "react";
import { LogOut, Menu, Search, X } from "lucide-react";
import Logo from "../ui/Logo";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { navItems, user } from "../../data/starterData";

function SidebarContent({ active, onNavigate, onLogout, onClose }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <Logo />
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-lg text-zinc-400 hover:bg-zinc-800">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const current = active === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onNavigate(id)}
                  aria-current={current ? "page" : undefined}
                  className={`flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${current ? "bg-brand-500/10 text-brand-300" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />{label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 space-y-3 border-t border-zinc-800 p-4">
        <div className="flex items-center gap-3 rounded-lg bg-zinc-900 p-3">
          <Avatar name={user.name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-zinc-100">{user.name}</p>
            <p className="truncate text-xs text-zinc-500">{user.email}</p>
          </div>
        </div>
        <Button variant="secondary" size="sm" className="w-full" onClick={onLogout}>
          <LogOut className="h-4 w-4" aria-hidden="true" />Log Out
        </Button>
      </div>
    </div>
  );
}

/** Fixed sidebar on desktop, slide-in drawer on mobile. Page content goes in `children`. */
export default function DashboardLayout({ active, title, onNavigate, onLogout, children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const go = (id) => { setOpen(false); onNavigate(id); };

  return (
    <div className="min-h-screen">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-zinc-800 bg-zinc-950 lg:block">
        <SidebarContent active={active} onNavigate={go} onLogout={onLogout} />
      </aside>

      {/* mobile drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} aria-hidden="true" className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside
          aria-label="Sidebar"
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-zinc-800 bg-zinc-950 transition-[transform,visibility] duration-300 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}
        >
          <SidebarContent active={active} onNavigate={go} onLogout={onLogout} onClose={() => setOpen(false)} />
        </aside>
      </div>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-zinc-800 bg-zinc-950/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-zinc-300 hover:bg-zinc-800 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-semibold text-zinc-50">{title}</h1>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="w-36 sm:w-64">
            <Input icon={Search} type="search" aria-label="Search" placeholder="Search…" className="[&_input]:h-9" />
          </form>
          <Avatar name={user.name} size="sm" className="hidden sm:grid" />
        </header>

        <main className="px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pt-8">{children}</main>
      </div>
    </div>
  );
}
