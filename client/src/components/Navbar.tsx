import { ChevronDown, Moon, Sun, Ticket } from "lucide-react";
import { Link, NavLink } from "react-router";
import Contact from "./Contact";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { isDark, setIsDark } = useContext(ThemeContext)!;

  return (
    <header className="w-full border-b border-default-border flex justify-center transition-colors duration-200">
      <div className="flex flex-wrap md:flex-nowrap w-9/10 items-center justify-between gap-x-2 pt-1.5 md:h-18">
        <Link
          to="/"
          aria-label="CoWatch home"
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
          aria-label="Main navigation"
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
            Home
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
            Catalog
          </NavLink>
          <Contact />
        </nav>

        <div className="nav-controls flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="join-room flex h-10 items-center gap-2.25 rounded-sm border border-navbar-control-border bg-navbar-control-background px-4 text-[13px] font-[650] whitespace-nowrap transition-colors duration-200"
          >
            <Ticket size={17} aria-hidden="true" className="hidden sm:block" />
            Join Room
          </button>

          <button
            type="button"
            aria-label="Language: English"
            className="flex h-10.5 w-11.5 items-center justify-center gap-0.5 rounded-md border border-navbar-control-border bg-navbar-control-background text-xs font-semibold transition-colors duration-200"
          >
            EN <ChevronDown size={13} aria-hidden="true" />
          </button>

          <label className="relative grid size-10 place-items-center rounded-full border border-default-border bg-navbar-control-background transition-colors duration-200">
            <input
              type="checkbox"
              aria-label="Dark mode"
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
