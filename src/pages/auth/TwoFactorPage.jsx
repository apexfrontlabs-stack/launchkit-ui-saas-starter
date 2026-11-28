import { useRef, useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { authCopy } from "../../data/starterData";

const LENGTH = 6;
const copy = authCopy.twofactor;

export default function TwoFactorPage({ onNavigate }) {
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const refs = useRef([]);

  const focusAt = (i) => refs.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  const onChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, "").slice(-1);
    setError("");
    setDigits((d) => d.map((x, idx) => (idx === i ? v : x)));
    if (v) focusAt(i + 1); // auto-advance
  };

  const onKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i]) { e.preventDefault(); setDigits((d) => d.map((x, idx) => (idx === i - 1 ? "" : x))); focusAt(i - 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); focusAt(i - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); focusAt(i + 1); }
  };

  const onPaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!text) return;
    setError("");
    setDigits(Array.from({ length: LENGTH }, (_, i) => text[i] || ""));
    focusAt(text.length);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (digits.some((d) => !d)) return setError("Enter all 6 digits of your code.");
    setLoading(true);
    // Replace this timeout with your real verification call.
    setTimeout(() => onNavigate("overview"), 500);
  };

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <button type="button" onClick={() => onNavigate("login")} className="inline-flex items-center gap-1.5 rounded hover:text-zinc-300">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to sign in
        </button>
      }
    >
      <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-400">
        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
      </span>

      <form onSubmit={onSubmit} noValidate>
        <fieldset>
          <legend className="sr-only">6-digit verification code</legend>
          <div className="flex justify-between gap-2 sm:gap-3" onPaste={onPaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (refs.current[i] = el)}
                value={d}
                onChange={(e) => onChange(i, e)}
                onKeyDown={(e) => onKeyDown(i, e)}
                onFocus={(e) => e.target.select()}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                autoComplete={i === 0 ? "one-time-code" : "off"}
                aria-label={`Digit ${i + 1} of ${LENGTH}`}
                aria-invalid={error ? true : undefined}
                className={`h-12 w-full min-w-0 rounded-lg border bg-zinc-950 text-center text-xl font-semibold text-zinc-50 focus-visible:ring-offset-0 sm:h-14 ${error ? "border-red-500/70" : d ? "border-brand-500/60" : "border-zinc-800 hover:border-zinc-700"}`}
              />
            ))}
          </div>
        </fieldset>

        <p className={`mt-3 min-h-5 text-sm ${error ? "text-red-400" : "text-zinc-500"}`} aria-live="polite">
          {error || copy.hint}
        </p>

        <Button type="submit" size="lg" className="mt-4 w-full" loading={loading}>{copy.submit}</Button>
      </form>

      <p className="mt-5 text-center text-sm text-zinc-500">
        Didn't get a code?{" "}
        <button type="button" onClick={() => setResent(true)} className="rounded font-medium text-brand-400 hover:text-brand-300">
          {resent ? "Code sent!" : "Resend code"}
        </button>
      </p>
    </AuthLayout>
  );
}
