import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ROUTES } from "../utils/constants";
import { t } from "../data/translations";

const fullLinks = [
  { to: "/", key: "Home" },
  { to: ROUTES.WEATHER, key: "Weather" },
  { to: ROUTES.LEARN, key: "Learning" },
];

const publicLinks = [
  { to: "/", key: "Home" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const { pathname } = useLocation();
  const isAbout = pathname === ROUTES.ABOUT;
  const isInSystem = pathname.startsWith(ROUTES.DASHBOARD) || pathname.startsWith(ROUTES.WEATHER) || pathname.startsWith(ROUTES.LEARN);
  const navLinks = isInSystem ? fullLinks : publicLinks;

  return (
    <nav className="bg-[#030712]/90 backdrop-blur-md border-b border-white/[0.06] fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2.5">
            <span className="relative flex items-center justify-center w-8 h-8">
              <span className="text-lg">🌍</span>
              <span className="absolute inset-0 rounded-full border border-emerald-400/40 animate-[spin_8s_linear_infinite]" style={{ clipPath: "inset(0 0 50% 0)" }} />
            </span>
            <span className="text-base font-bold tracking-wide text-white">Climate Rwanda Shield</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ to, key }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {t(key, lang)}
              </NavLink>
            ))}
            {!isInSystem && !isAbout && (
              <Link
                to={ROUTES.DASHBOARD}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              >
                Access System
              </Link>
            )}
            <div className="ml-4 pl-4 border-l border-white/10 flex items-center space-x-2">
              <div className="flex rounded-lg border border-white/10 overflow-hidden">
                <button
                  onClick={() => setLang("EN")}
                  className={`px-3 py-1.5 text-xs font-medium transition-all ${
                    lang === "EN" ? "bg-emerald-500 text-white" : "text-gray-500 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("KIN")}
                  className={`px-3 py-1.5 text-xs font-medium transition-all ${
                    lang === "KIN" ? "bg-emerald-500 text-white" : "text-gray-500 hover:text-white"
                  }`}
                >
                  KIN
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md hover:bg-white/10 text-gray-400"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-[#030712] border-t border-white/10">
          {navLinks.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive ? "text-white bg-white/10" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`
              }
            >
              {t(key, lang)}
            </NavLink>
          ))}
          <div className="pt-2 space-y-2">
            {!isInSystem && !isAbout && (
              <Link
                to={ROUTES.DASHBOARD}
                onClick={() => setMobileOpen(false)}
                className="block text-center bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                Access System
              </Link>
            )}
            <div className="flex space-x-2">
              <button
                onClick={() => setLang("EN")}
                className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-center ${
                  lang === "EN" ? "bg-emerald-500 text-white" : "bg-white/10 text-gray-400"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("KIN")}
                className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-center ${
                  lang === "KIN" ? "bg-emerald-500 text-white" : "bg-white/10 text-gray-400"
                }`}
              >
                KIN
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
