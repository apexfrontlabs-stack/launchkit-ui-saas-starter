import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { authCopy, user } from "../../data/starterData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const copy = authCopy.login;

export default function LoginPage({ onNavigate }) {
  // Pre-filled so template buyers can click "Sign In" immediately.
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState(user.demoPassword);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    // Replace this timeout with your real auth call.
    setTimeout(() => onNavigate("overview"), 500);
  };

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={<>{copy.toRegister[0]}{" "}<button type="button" onClick={() => onNavigate("register")} className="rounded font-medium text-brand-400 hover:text-brand-300">{copy.toRegister[1]}</button></>}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Input label="Email" type="email" icon={Mail} autoComplete="email" value={email} error={errors.email}
               onChange={(e) => { setEmail(e.target.value); setErrors((x) => ({ ...x, email: "" })); }} placeholder="you@company.com" />
        <Input
          label="Password" type={show ? "text" : "password"} icon={Lock} autoComplete="current-password"
          value={password} error={errors.password}
          onChange={(e) => { setPassword(e.target.value); setErrors((x) => ({ ...x, password: "" })); }}
          right={
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
                    className="grid h-8 w-8 place-items-center rounded-md text-zinc-500 hover:text-zinc-200">
              {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            </button>
          }
        />
        <Button type="submit" size="lg" className="w-full" loading={loading}>{copy.submit}</Button>
      </form>

      <div className="mt-5 text-center">
        <button type="button" onClick={() => onNavigate("twofactor")} className="rounded text-sm text-zinc-400 hover:text-zinc-200">{copy.toTwoFactor}</button>
      </div>
    </AuthLayout>
  );
}
