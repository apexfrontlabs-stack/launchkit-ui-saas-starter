# 🚀 LaunchKit UI — React SaaS & Auth Starter Kit

A clean, production-ready SaaS dashboard and authentication starter kit built with **React (Vite)**, **Tailwind CSS 3**, and **Lucide Icons**. Engineered with **zero external images** and **zero routing overhead**—giving you complete auth flows, billing management, and SaaS analytics views out of the box.

![React](https://shields.io)
![Vite](https://shields.io)
![Tailwind CSS](https://shields.io)
![Zero Bloat](https://shields.io)

---

## ✨ Key Features

- 🔐 **Complete Auth Suite (`src/pages/auth/*`):** Pre-built Login, Registration, Two-Factor Authentication (`2FA`), and Password Recovery views.
- 📊 **SaaS Dashboard & Billing (`src/pages/dashboard/*`):** Includes KPI overview, revenue charts, recent transactions, subscription plan management, payment cards, and invoices.
- 🧭 **Dual Responsive Layouts:** Dedicated `AuthLayout.jsx` and `DashboardLayout.jsx` featuring a collapsible sidebar, mobile drawer, and top header.
- ⚡ **Instant View Switcher:** Built-in floating `<ViewSwitcher />` pill in `App.jsx` to preview every auth and dashboard state with one click during development.
- 🎯 **Single-File Data & Branding:** Rebrand colors, user profiles, KPIs, and auth copy from one central config.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build
```

---

## 🛠️ Customization & Architecture

| File / Directory | Purpose |
| :--- | :--- |
| `src/data/starterData.js` | Single source of truth for dummy data: user profile, navigation, KPIs, charts, transactions, plans, cards, invoices, and auth copy. |
| `tailwind.config.js` | Customize the `brand` color palette (default: `violet`). |
| `src/App.jsx` | Central view state manager and `PAGES` registry. |
| `src/components/layout/` | Contains `AuthLayout.jsx` and `DashboardLayout.jsx` (sidebar, mobile drawer, header). |

### 🔌 Production Checklist
1. **Remove Dev Switcher:** Delete `<ViewSwitcher />` inside `src/App.jsx` before deploying to production.
2. **Connect Real Auth API:** Replace the simulated `setTimeout` handlers inside `Login`, `Register`, `TwoFactor`, and `Settings` pages with your backend authentication endpoints.
3. **Upgrade to Real URLs (Optional):** Every page already accepts `onNavigate(id)`—swap the `setView` state in `App.jsx` with React Router whenever you need browser URL routing.
