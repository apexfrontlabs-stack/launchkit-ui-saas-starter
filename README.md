# LaunchKit UI: React SaaS & Auth Starter Kit

React (Vite) + Tailwind CSS 3 + lucide-react. Zero images, zero router.

    npm install
    npm run dev
    npm run build

## Customize
- **All dummy data** (user, nav, KPIs, chart, transactions, plan, card, invoices, auth copy): `src/data/starterData.js`
- **Brand color:** `brand` in `tailwind.config.js` (default violet)
- **Pages:** `src/pages/auth/*` and `src/pages/dashboard/*`. Register new ones in `PAGES` in `src/App.jsx`
- **Layouts:** `AuthLayout.jsx` and `DashboardLayout.jsx` (sidebar, mobile drawer, header)
- **Template View Switcher:** the floating pill in `App.jsx`. Delete `<ViewSwitcher />` for production
- **Real auth:** replace the `setTimeout` calls in Login / Register / TwoFactor / Settings with your API
- **Want real URLs later?** Swap `setView` for React Router; each page already takes `onNavigate(id)`
