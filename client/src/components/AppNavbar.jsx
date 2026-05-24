import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ROUTES } from "../utils/constants";
import { t } from "../data/translations";

/* ══════════════════════════════════════════════════
   COLOR COLLECTION  —  single source of truth for all UI colors
   Every page pulls from this object so colours stay in sync.
   ══════════════════════════════════════════════════ */
const NAV_THEME = {
  brand: {
    primary:     "#10B981",   // main accent (emerald)
    primaryHover:"#059669",
    primaryDark: "#047857",
    primaryBg:   "#064E3B",   // subtle bg for active states
    primaryLight:"#A7F3D0",
  },
  surface: {
    pageBg:      "#030712",   // darkest page background
    navBg:       "#020617",   // navigation background
    cardBg:      "#111827",   // card / elevated surface
    border:      "#1F2937",   // default border
    divider:     "#374151",   // subtle divider
  },
  text: {
    white:       "#FFFFFF",
    high:        "#F8F9FA",   // high emphasis
    medium:      "#9CA3AF",   // medium emphasis
    low:         "#6B7280",   // low emphasis
    muted:       "#4B5563",   // muted
  },
  alert: {
    red:         "#EF4444",
    redBg:       "#7F1D1D",
    redBorder:   "#991B1B",
  },
  accent: {
    orange:      "#F97316",
    amber:       "#F59E0B",
    amberBg:     "#78350F",
    amberBorder: "#92400E",
  },
};

export { NAV_THEME };

/* ══════════════════════════════════
   SHARED NAVBAR COMPONENT
   Identical header used across major pages.
   Keeps nav-links, language switcher, profile and logout in sync
   across all pages.
   ══════════════════════════════════ */
const AppNavbar = ({ onReport }) => {
  const { lang, setLang } = useLanguage();

  return (
    <header className="border-b" style={{ backgroundColor: NAV_THEME.surface.navBg, borderColor: NAV_THEME.surface.border }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Left: logo ── */}
          <div className="flex items-center space-x-3">

            <span className="relative flex items-center justify-center w-8 h-8">
              <span className="text-lg">🌍</span>
              <span className="absolute inset-0 rounded-full"
                style={{ border: "1px solid", borderColor: NAV_THEME.brand.primaryLight }} />
            </span>
            <span className="text-sm font-bold hidden sm:block"
              style={{ color: NAV_THEME.text.high }}>
              {t("Climate Rwanda Shield", lang)}
            </span>
          </div>

          {/* ── Centre: nav links  ──
              Desktop: Home / Weather / Learning
              Active link  → primary text + primary bg + bottom bar
              Inactive     → medium text hover:high          */}
          <nav className="hidden md:flex items-center space-x-1">
            {[
              { path: ROUTES.HOME, label: t("Home", lang) },
              { path: ROUTES.WEATHER,   label: t("Weather", lang) },
              { path: ROUTES.LEARN,     label: t("Learning", lang) },
            ].map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-emerald-400 bg-emerald-900/40"
                      : "text-gray-400 hover:text-gray-200"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full"
                        style={{ backgroundColor: NAV_THEME.brand.primary }} />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ── Right: lang + actions ── */}
          <div className="flex items-center space-x-2">
            {/* Language switcher */}
            <div className="flex rounded-lg border overflow-hidden"
              style={{ borderColor: NAV_THEME.surface.border }}>
              <button onClick={() => setLang("EN")}
                className="px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: lang === "EN" ? NAV_THEME.brand.primary   : "transparent",
                  color:           lang === "EN" ? "#FFFFFF"                  : NAV_THEME.text.medium,
                }}>
                EN
              </button>
              <button onClick={() => setLang("KIN")}
                className="px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: lang === "KIN" ? NAV_THEME.brand.primary   : "transparent",
                  color:           lang === "KIN" ? "#FFFFFF"                  : NAV_THEME.text.medium,
                }}>
                KIN
              </button>
            </div>

            {/* Report button */}
            {onReport && (
              <button onClick={onReport}
                className="hidden sm:inline-flex items-center space-x-1.5 text-white px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{ backgroundColor: NAV_THEME.brand.primary }}>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15" /></svg>
                <span>{t("Report", lang)}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile secondary nav ── */}
      <nav className="md:hidden overflow-x-auto"
        style={{ backgroundColor: NAV_THEME.surface.navBg, borderTop: `1px solid ${NAV_THEME.surface.border}` }}>
        <div className="max-w-7xl mx-auto px-4 flex items-center space-x-1">
          {[
            { path: ROUTES.HOME, label: t("Home", lang) },
            { path: ROUTES.WEATHER,   label: t("Weather", lang) },
            { path: ROUTES.LEARN,     label: t("Learning", lang) },
          ].map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `relative px-3 py-2.5 whitespace-nowrap text-sm font-medium ${
                  isActive
                    ? "text-emerald-400"
                    : "text-gray-400 hover:text-gray-200"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{ backgroundColor: NAV_THEME.brand.primary }} />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

/* ══════════════════════════════════
   SHARED ALERT STATE BANNER
   ══════════════════════════════════ */
const AlertBanner = ({ textEn, textRw }) => {
  const { lang } = useLanguage();
  return (
    <div className="px-4 py-3 flex items-center justify-between gap-3 text-sm mx-4 sm:mx-0 rounded-xl mt-4"
      style={{
        backgroundColor: NAV_THEME.alert.redBg,
        border:           `1px solid ${NAV_THEME.alert.redBorder}`,
        color:            NAV_THEME.alert.red,
      }}>
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
        <span style={{ color: NAV_THEME.text.high }}>
          {lang === "KIN" ? textRw : textEn}
        </span>
      </div>
    </div>
  );
};

export default AppNavbar;
export { AlertBanner };
