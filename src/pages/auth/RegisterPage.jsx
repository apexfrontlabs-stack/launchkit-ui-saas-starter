import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { authCopy } from "../../data/starterData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const copy = authCopy.register;

/** 0–4: length ≥ 8, mixed case, number, symbol. */
function score(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const levelFor = (pw, s) =>
  !pw ? null : s <= 1 ? { label: "Weak", bar: "bg-red-500", text: "text-red-400" }
  : s <= 3 ? { label: "Medium", bar: "bg-amber-400", text: "text-amber-300" }
  : { label: "Strong", bar: "bg-emerald-400", text: "text-emerald-300" };

function StrengthMeter({ password }) {
  const s = score(password);
  const level = levelFor(password, s);
  const filled = password ? Math.max(s, 1) : 0;
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${n <= filled ? level.bar : "bg-zinc-800"}`} />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-zinc-500">
        {level ? <>Password strength: <span className={`font-medium ${level.text}`}>{level.label}</span></> : "Use 8+ characters with upper & lower case, numbers, and symbols."}
      </p>
    </div>
  );
}

export default function RegisterPage({ onNavigate }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: "" })); };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.password.length < 8 || score(form.password) < 2) next.password = "Use at least 8 characters with a mix of letters, numbers, or symbols.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    // Replace this timeout with your real sign-up call.
    setTimeout(() => onNavigate("twofactor"), 500);
  };

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={<>{copy.toLogin[0]}{" "}<button type="button" onClick={() => onNavigate("login")} className="rounded font-medium text-brand-400 hover:text-brand-300">{copy.toLogin[1]}</button></>}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Input label="Full name" icon={User} autoComplete="name" value={form.name} onChange={set("name")} error={errors.name} placeholder="Jordan Blake" />
        <Input label="Email" type="email" icon={Mail} autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="you@company.com" />
        <div>
          <Input
            label="Password" type={show ? "text" : "password"} icon={Lock} autoComplete="new-password"
            value={form.password} onChange={set("password")} error={errors.password}
            right={
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
                      className="grid h-8 w-8 place-items-center rounded-md text-zinc-500 hover:text-zinc-200">
                {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
              </button>
            }
          />
          <StrengthMeter password={form.password} />
        </div>
        <Button type="submit" size="lg" className="w-full" loading={loading}>{copy.submit}</Button>
      </form>
    </AuthLayout>
  );
}
