import { Rocket } from "lucide-react";
import { brand } from "../../data/starterData";

export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg shadow-brand-500/30">
        <Rocket className="h-4 w-4 text-white" />
      </span>
      <span className="font-bold tracking-tight text-zinc-50">{brand.name}</span>
    </span>
  );
}
