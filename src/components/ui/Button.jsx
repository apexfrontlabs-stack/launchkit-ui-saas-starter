import { Loader2 } from "lucide-react";

const variants = {
  primary: "bg-brand-500 text-white shadow-[0_0_24px_-8px] shadow-brand-500/70 hover:bg-brand-400",
  secondary: "border border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-zinc-600 hover:bg-zinc-800",
  ghost: "text-zinc-300 hover:bg-zinc-800/70 hover:text-zinc-50",
  danger: "border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20",
};
const sizes = { sm: "h-9 px-3.5 text-sm", md: "h-11 px-5 text-sm", lg: "h-12 px-6 text-base" };

/** `loading` shows a spinner and disables the button. */
export default function Button({ variant = "primary", size = "md", loading = false, className = "", children, disabled, type = "button", ...props }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
