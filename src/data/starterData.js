// ─────────────────────────────────────────────────────────────
//  ALL DUMMY DATA LIVES HERE: brand, user, navigation, KPIs,
//  chart series, transactions, billing plan, card, invoices.
//  Colors: tailwind.config.js → `brand` (violet)
// ─────────────────────────────────────────────────────────────
import {
  LayoutDashboard, Settings as SettingsIcon, CreditCard, FileQuestion,
  Users, DollarSign, Activity, Percent,
} from "lucide-react";

export const brand = {
  name: "LaunchKit UI",
  tagline: "Production-Ready React SaaS & Auth Starter Kit",
};

export const user = {
  name: "Jordan Blake",
  email: "jordan@launchkit.io",
  role: "Product Owner",
  demoPassword: "LaunchKit#2026",
};

/** Template View Switcher (floating pill). `id` must match a key in App.jsx. */
export const demoViews = [
  { id: "login", label: "Login" },
  { id: "register", label: "Register" },
  { id: "twofactor", label: "2FA" },
  { id: "overview", label: "Dashboard" },
  { id: "settings", label: "Settings" },
  { id: "billing", label: "Billing" },
  { id: "notfound", label: "404" },
];

export const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "settings", label: "Settings", icon: SettingsIcon },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "notfound", label: "404 Demo", icon: FileQuestion },
];

export const authCopy = {
  login: {
    title: "Welcome back",
    subtitle: "Sign in to your account to continue.",
    submit: "Sign In",
    toRegister: ["Don't have an account?", "Create one"],
    toTwoFactor: "Have a verification code instead?",
  },
  register: {
    title: "Create your account",
    subtitle: "Start your 14-day free trial. No credit card required.",
    submit: "Create Account",
    toLogin: ["Already have an account?", "Sign in"],
  },
  twofactor: {
    title: "Two-factor verification",
    subtitle: "Enter the 6-digit code from your authenticator app.",
    submit: "Verify & Continue",
    hint: "Demo: any 6 digits will work.",
  },
};

export const kpis = [
  { label: "Total Users", value: "12,480", delta: 8.2, icon: Users },
  { label: "Monthly Revenue", value: "$48,920", delta: 12.5, icon: DollarSign },
  { label: "Active Sessions", value: "1,284", delta: -2.1, icon: Activity },
  { label: "Conversion Rate", value: "3.84%", delta: 0.6, icon: Percent },
];

export const chart = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  metrics: {
    revenue: { label: "Revenue", values: [4200, 5100, 4800, 6300, 7200, 5600, 6900], prefix: "$" },
    signups: { label: "Signups", values: [38, 52, 47, 61, 74, 45, 68], prefix: "" },
  },
};

export const statusTones = {
  Completed: "success", Paid: "success",
  Pending: "warning",
  Failed: "danger",
};

export const transactions = [
  { name: "Olivia Martin", email: "olivia@northwind.io", description: "Pro Plan, monthly", date: "Nov 27, 2026", amount: "$29.00", status: "Completed" },
  { name: "Liam Chen", email: "liam@brightloop.dev", description: "Team Plan, annual", date: "Nov 26, 2026", amount: "$948.00", status: "Completed" },
  { name: "Sofia Alvarez", email: "sofia@pixelcraft.co", description: "Pro Plan, monthly", date: "Nov 26, 2026", amount: "$29.00", status: "Pending" },
  { name: "Noah Williams", email: "noah@stackly.app", description: "Add-on: extra seats", date: "Nov 25, 2026", amount: "$60.00", status: "Completed" },
  { name: "Emma Johnson", email: "emma@fieldnotes.xyz", description: "Pro Plan, monthly", date: "Nov 24, 2026", amount: "$29.00", status: "Failed" },
  { name: "Mason Park", email: "mason@orbit.team", description: "Team Plan, monthly", date: "Nov 24, 2026", amount: "$99.00", status: "Completed" },
];

export const billing = {
  plan: {
    badge: "Current Plan",
    name: "Pro Plan",
    price: "$29/mo",
    renewal: "Renews on December 14, 2026",
    usage: [
      { label: "Team seats", used: 7, total: 10 },
      { label: "API calls", used: 82000, total: 100000 },
    ],
    change: "Change Plan",
    cancel: "Cancel Plan",
  },
  card: { last4: "4242", holder: "JORDAN BLAKE", expires: "08/28", brand: "VISA", update: "Update Payment Method" },
  invoices: [
    { id: "INV-2026-011", date: "Nov 14, 2026", amount: "$29.00", status: "Pending" },
    { id: "INV-2026-010", date: "Oct 14, 2026", amount: "$29.00", status: "Paid" },
    { id: "INV-2026-009", date: "Sep 14, 2026", amount: "$29.00", status: "Paid" },
    { id: "INV-2026-008", date: "Aug 14, 2026", amount: "$29.00", status: "Paid" },
    { id: "INV-2026-007", date: "Jul 14, 2026", amount: "$29.00", status: "Failed" },
  ],
};
