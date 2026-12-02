import { ChevronDown, Moon, Ticket } from "lucide-react";
import { Link, NavLink } from "react-router";
import Contact from "./Contact";

export default function Navbar() {
  return (
    <header className="w-full border-b border-[#4b473e] flex justify-center">
      <div className="flex flex-wrap md:flex-nowrap w-9/10 items-center justify-between gap-x-2 pt-1.5 md:h-18">
        <Link
          to="/"
          aria-label="CoWatch home"
          className="flex items-center gap-2"
        >
          <img
            src="/cowatch-icon.png"
            alt="CoWatch-logo"
            width={44}
            height={44}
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
                  ? "border-[#f4be68] hover:text-[#fbf3e5]"
                  : "border-transparent text-[#cbc0ad] hover:text-[#fbf3e5]"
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
                  ? "border-[#f4be68] hover:text-[#fbf3e5]"
                  : "border-transparent text-[#cbc0ad] hover:text-[#fbf3e5]"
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
            className="join-room flex h-10 items-center gap-2.25 rounded-sm border border-[#706a60] bg-[#1d1b16] px-4 text-[13px] font-[650] whitespace-nowrap"
          >
            <Ticket size={17} aria-hidden="true" className="hidden sm:block" />
            Join Room
          </button>

          <button
            type="button"
            aria-label="Language: English"
            className="flex h-10.5 w-11.5 items-center justify-center gap-0.5 rounded-md border border-[#706a60] bg-[#1d1b16] text-xs font-semibold"
          >
            EN <ChevronDown size={13} aria-hidden="true" />
          </button>

          <label className="relative grid size-10 place-items-center rounded-full border border-[#4b473e] bg-[#1d1b16]y">
            <input
              type="checkbox"
              aria-label="Dark mode"
              defaultChecked
              className="absolute inset-0 size-full opacity-0"
            />
            <Moon size={20} fill="currentColor" aria-hidden="true" />
          </label>
        </div>
      </div>
    </header>
  );
}
