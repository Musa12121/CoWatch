import { Link, NavLink } from "react-router";
import { ChevronDown, Moon, Ticket } from "lucide-react";

const moviePicks = ["Coherence", "Turbo Kid", "Sintel"];

export default function App() {
  return (
    <div className="min-h-screen bg-[#141311] text-[#fbf3e5] font-sans">
      <header className="w-full border-b border-[#4b473e] flex justify-center">
        <div className="flex flex-wrap w-[90%] items-center justify-between py-5 h-full">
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
            className="nav-links flex h-full flex-1 justify-center gap-8 sm:gap-3 lg:gap-9 xl:gap-12 font-nav font-extrabold"
          >
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center border-b-2 ${
                  isActive
                    ? "border-[#f4be68]"
                    : "border-transparent text-[#cbc0ad]"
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
                    ? "border-[#f4be68]"
                    : "border-transparent text-[#cbc0ad]"
                }`
              }
            >
              Catalog
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `flex items-center border-b-2 ${
                  isActive
                    ? "border-[#f4be68]"
                    : "border-transparent text-[#cbc0ad]"
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/*Bura qeder yoxladim . bir dene navlinks classina baxmaq qaldi */}

          <div className="nav-controls flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="join-room flex h-10 items-center gap-2.25 rounded-[7px] border border-[#706a60] bg-[#1d1b16] px-4 text-[13px] font-[650] whitespace-nowrap"
            >
              <Ticket size={17} aria-hidden="true" className="hidden sm:block"/>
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

      <main className="mx-auto w-[90%] py-8 sm:py-12">
        <section className="grid items-center gap-8 rounded-lg bg-[#211d18] p-6 grid-cols-1 md:grid-cols-2 md:p-10">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Choose a movie together.
            </h1>

            <p className="mt-4 text-lg text-[#cbc0ad]">
              Everyone picks a movie. Then you vote and watch the winner.
            </p>

            <button
              type="button"
              className="mt-6 rounded-lg bg-[#f4be68] px-5 py-3 font-bold text-[#21170a]"
            >
              Create Room
            </button>
          </div>

          <div className="rounded-xl bg-[#2a261e] p-5">
            <h2 className="text-xl font-bold">Friday Movie Night</h2>

            <ul className="mt-4 grid gap-2">
              {moviePicks.map((title) => (
                <li key={title} className="rounded-lg bg-[#141311] px-4 py-3">
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-bold">How it works</h2>

          <ol className="mt-4 list-decimal text-[#cbc0ad] flex flex-col gap-2 pl-5">
            <li>Create a room and invite your friends.</li>
            <li>Everyone suggests one movie.</li>
            <li>Vote, then watch the winner together.</li>
          </ol>
        </section>
      </main>
    </div>
  );
}
