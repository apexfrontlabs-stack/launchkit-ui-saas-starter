import { useState } from "react";
import { KeyRound, Mail, ShieldCheck, User, Briefcase } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card, { CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useToast } from "../../components/ui/Toast";
import { user } from "../../data/starterData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function ProfileCard({ profile }) {
  return (
    <Card className="overflow-hidden">
      <div aria-hidden="true" className="h-24 bg-gradient-to-r from-brand-600/50 via-brand-500/20 to-zinc-900 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_right,rgba(124,58,237,0.5),rgba(139,92,246,0.2),transparent)] [background-size:18px_18px,100%_100%]" />
      <div className="flex flex-wrap items-end gap-4 px-5 pb-5 sm:px-6">
        <Avatar name={profile.name || "?"} size="xl" className="-mt-10 ring-4 ring-zinc-900" />
        <div className="min-w-0 pb-1">
          <p className="truncate text-lg font-semibold text-zinc-50">{profile.name || "Your name"}</p>
          <p className="truncate text-sm text-zinc-500">{profile.email}</p>
        </div>
        <Badge tone="brand" className="mb-2 sm:ml-auto">{profile.role}</Badge>
      </div>
    </Card>
  );
}

export default function SettingsPage({ onNavigate }) {
  const [toast, notify] = useToast();
  const [profile, setProfile] = useState({ name: user.name, email: user.email, role: user.role });
  const [pErrors, setPErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [wErrors, setWErrors] = useState({});
  const [updating, setUpdating] = useState(false);

  const setP = (k) => (e) => { setProfile((p) => ({ ...p, [k]: e.target.value })); setPErrors((x) => ({ ...x, [k]: "" })); };
  const setW = (k) => (e) => { setPw((p) => ({ ...p, [k]: e.target.value })); setWErrors((x) => ({ ...x, [k]: "" })); };

  const saveProfile = (e) => {
    e.preventDefault();
    const next = {};
    if (!profile.name.trim()) next.name = "Name can't be empty.";
    if (!EMAIL_RE.test(profile.email.trim())) next.email = "Enter a valid email address.";
    if (!profile.role.trim()) next.role = "Role can't be empty.";
    setPErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    // Replace this timeout with your real API call.
    setTimeout(() => { setSaving(false); notify("Profile saved successfully."); }, 500);
  };

  const updatePassword = (e) => {
    e.preventDefault();
    const next = {};
    if (!pw.current) next.current = "Enter your current password.";
    if (pw.next.length < 8) next.next = "Use at least 8 characters.";
    if (pw.confirm !== pw.next) next.confirm = "Passwords don't match.";
    setWErrors(next);
    if (Object.keys(next).length) return;
    setUpdating(true);
    setTimeout(() => { setUpdating(false); setPw({ current: "", next: "", confirm: "" }); notify("Password updated."); }, 500);
  };

  return (
    <DashboardLayout active="settings" title="Settings" onNavigate={onNavigate} onLogout={() => onNavigate("login")}>
      {toast}
      <div className="mx-auto max-w-3xl space-y-6">
        <ProfileCard profile={profile} />

        <Card as="section" aria-labelledby="profile-title">
          <CardHeader title="Profile" description="Update your personal information." />
          <form onSubmit={saveProfile} noValidate className="space-y-4 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Name" icon={User} value={profile.name} onChange={setP("name")} error={pErrors.name} autoComplete="name" />
              <Input label="Role" icon={Briefcase} value={profile.role} onChange={setP("role")} error={pErrors.role} />
            </div>
            <Input label="Email" type="email" icon={Mail} value={profile.email} onChange={setP("email")} error={pErrors.email} autoComplete="email" />
            <div className="flex justify-end"><Button type="submit" loading={saving}>Save Changes</Button></div>
          </form>
        </Card>

        <Card>
          <CardHeader title="Security" description="Manage your password and sign-in protection." />
          <form onSubmit={updatePassword} noValidate className="space-y-4 p-5 sm:p-6">
            <Input label="Current password" type="password" icon={KeyRound} autoComplete="current-password" value={pw.current} onChange={setW("current")} error={wErrors.current} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="New password" type="password" autoComplete="new-password" value={pw.next} onChange={setW("next")} error={wErrors.next} />
              <Input label="Confirm new password" type="password" autoComplete="new-password" value={pw.confirm} onChange={setW("confirm")} error={wErrors.confirm} />
            </div>
            <div className="flex justify-end"><Button type="submit" variant="secondary" loading={updating}>Update Password</Button></div>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400"><ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" /></span>
              <div><p className="text-sm font-medium text-zinc-100">Two-factor authentication</p><p className="text-xs text-zinc-500">Authenticator app is enabled.</p></div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onNavigate("twofactor")}>Manage</Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
