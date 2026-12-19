import { ChevronDown, Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router";
import Contact from "./Contact";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import JoinRoom from "./JoinRoom";
import { LanguageContext, type Language } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Navbar() {
  const { isDark, setIsDark } = useContext(ThemeContext)!;
  const { language, setLanguage } = useContext(LanguageContext)!;

  const text = translations[language];

  return (
    <header className="w-full border-b border-default-border flex justify-center transition-colors duration-200">
      <div className="flex flex-wrap md:flex-nowrap w-9/10 items-center justify-between gap-x-2 gap-y-5 pt-1.5 md:h-18">
        <Link
          to="/"
          aria-label={`CoWatch - ${text.home}`}
          className="flex items-center gap-2"
        >
          <img
            src="/logo.png"
            alt="CoWatch-logo"
            className="block w-16 md:w-20"
          />
          <span className="hidden md:inline text-[30px] font-extrabold tracking-tighter">
            CoWatch
          </span>
        </Link>

        <nav
          aria-label={text.mainNavigation}
          className="order-last md:order-0 flex h-11 md:h-full w-full  md:flex-1 justify-center gap-8 sm:gap-3 lg:gap-9 xl:gap-12 font-nav font-extrabold"
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center border-b-2 ${
                isActive
                  ? "border-navbar-active-line hover:text-page-text"
                  : "border-transparent text-navbar-link hover:text-page-text"
              }`
            }
          >
            {text.home}
          </NavLink>
          <NavLink
            to="/catalog"
            className={({ isActive }) =>
              `flex items-center border-b-2 ${
                isActive
                  ? "border-navbar-active-line hover:text-page-text"
                  : "border-transparent text-navbar-link hover:text-page-text"
              }`
            }
          >
            {text.catalog}
          </NavLink>
          <Contact />
        </nav>

        <div className="nav-controls flex shrink-0 items-center gap-2">
          <JoinRoom />

          <div className="relative grid h-11 w-11.5 place-items-center rounded-md border border-navbar-control-border bg-navbar-control-background hover:bg-catalog-selected-tab-background transition-colors duration-100">
            <span
              aria-hidden="true"
              className="flex items-center gap-0.5 text-xs font-semibold uppercase"
            >
              {language}
              <ChevronDown size={13} />
            </span>

            <select
              aria-label={text.language}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              <option value="en" lang="en">
                English
              </option>
              <option value="az" lang="az">
                Azərbaycanca
              </option>
              <option value="tr" lang="tr">
                Türkçe
              </option>
              <option value="ru" lang="ru">
                Русский
              </option>
            </select>
          </div>

          <label className="relative grid size-10 place-items-center rounded-full border border-default-border bg-navbar-control-background transition-colors duration-200 hover:bg-catalog-selected-tab-background">
            <input
              type="checkbox"
              aria-label={text.darkMode}
              checked={isDark}
              onChange={(e) => setIsDark(e.target.checked)}
              className="peer absolute inset-0 size-full opacity-0"
            />
            <Moon
              size={20}
              fill="currentColor"
              aria-hidden="true"
              className="col-start-1 row-start-1 opacity-100 transition-opacity duration-200 peer-checked:opacity-0"
            />
            <Sun
              size={20}
              aria-hidden="true"
              className="col-start-1 row-start-1 opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
            />
          </label>
        </div>
      </div>
    </header>
  );
}
