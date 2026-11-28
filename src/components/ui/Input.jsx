import { forwardRef, useId } from "react";

/**
 * Labeled input with optional left icon, right slot (e.g. show/hide button),
 * hint text, and error message wired up with aria-describedby.
 */
const Input = forwardRef(function Input({ label, error, hint, icon: Icon, right, id, className = "", ...props }, ref) {
  const auto = useId();
  const inputId = id || auto;
  const descId = `${inputId}-desc`;
  const message = error || hint;

  return (
    <div className={className}>
      {label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-zinc-300">{label}</label>}
      <div className="relative">
        {Icon && <Icon aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? descId : undefined}
          className={`h-11 w-full rounded-lg border bg-zinc-950 text-sm text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-offset-0 ${Icon ? "pl-10" : "pl-3.5"} ${right ? "pr-12" : "pr-3.5"} ${error ? "border-red-500/70" : "border-zinc-800 hover:border-zinc-700"}`}
          {...props}
        />
        {right && <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{right}</div>}
      </div>
      {message && <p id={descId} className={`mt-1.5 text-sm ${error ? "text-red-400" : "text-zinc-500"}`}>{message}</p>}
    </div>
  );
});

export default Input;
