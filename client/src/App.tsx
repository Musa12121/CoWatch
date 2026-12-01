import { Link, NavLink } from "react-router";
import { ChevronDown, Film, Moon, Ticket, Vote } from "lucide-react";

const moviePicks = [
  { title: "Coherence", author: "Mia" },
  { title: "Turbo Kid", author: "Alex" },
  { title: "Sintel", author: null },
];

const steps = [
  {
    title: "Create a room",
    text: "Choose your group size and share the invite link.",
  },
  {
    title: "Suggest a movie",
    text: "Pick one movie. Your choice stays secret until voting starts.",
  },
  {
    title: "Vote & watch",
    text: "Vote for a friend’s pick. The winner is tonight’s movie.",
  },
];

export default function App() {
  const movieLines =
    "h-4 border-y-4 border-[#2a261e] bg-[#2a261e] bg-[repeating-linear-gradient(90deg,transparent_0_12px,#cbc0ad66_12px_24px,transparent_24px_32px)]";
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

          <div className="nav-controls flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="join-room flex h-10 items-center gap-2.25 rounded-[7px] border border-[#706a60] bg-[#1d1b16] px-4 text-[13px] font-[650] whitespace-nowrap"
            >
              <Ticket
                size={17}
                aria-hidden="true"
                className="hidden sm:block"
              />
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
        <div className="overflow-hidden w-full h-full rounded-xl border border-[#4b473e]">
          <div aria-hidden="true" className={movieLines} />
          <section className="grid items-center gap-8 bg-[#211d18] p-6 grid-cols-1 md:grid-cols-2 md:p-10">
            <div>
              <h1 className="text-4xl font-editorial font-semibold leading-tight md:text-5xl">
                Choose a <br /> movie together.
              </h1>

              <p className="mt-4 text-lg text-[#cbc0ad]">
                The winning pick is tonight’s movie.{" "}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="rounded-lg bg-[#f4be68] px-5 py-3 font-bold text-[#21170a]"
                >
                  Create Room
                </button>
                <span className="text-sm text-[#cbc0ad]">No sign-up</span>
              </div>
            </div>

            <section className="rounded-xl border border-[#4b473e] bg-[#2a261e] p-4 sm:p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#463b28] text-[#f4be68]">
                  <Vote size={20} aria-hidden="true" />
                </span>
                <h2 className="text-2xl lg:text-3xl">Friday Movie Night</h2>
              </div>

              <ul className="flex flex-col gap-2">
                {moviePicks.map((pick) => (
                  <li
                    key={pick.title}
                    className="flex items-center gap-2 rounded-lg border border-[#4b473e] bg-[#1d1b16] px-3 py-2"
                  >
                    <span className="hidden sm:grid size-8 shrink-0 place-items-center rounded-md bg-[#463b28] text-[#f4be68]">
                      <Film size={17} aria-hidden="true" />
                    </span>

                    <div className="flex-1">
                      <h3 className="font-editorial text-lg">{pick.title}</h3>
                      {pick.author && (
                        <p className="text-xs text-[#cbc0ad]">
                          Suggested by {pick.author}
                        </p>
                      )}
                    </div>

                    {pick.author ? (
                      <span className="rounded-md border border-[#715b38] bg-[#463b28] px-3 py-2 text-sm font-semibold text-[#f4be68]">
                        Vote
                      </span>
                    ) : (
                      <span className="text-xs whitespace-nowrap text-[#cbc0ad]">
                        Your pick
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-xs text-[#cbc0ad]">One vote per person</p>
            </section>
          </section>
          <div aria-hidden="true" className={movieLines} />
        </div>
        <section id="how-it-works" className="mt-8 lg:mt-12">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-6 w-1 rounded-sm bg-[#f4be68]"
            />
            <h2 className="text-3xl tracking-tight lg:text-4xl">
              How it works
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-[#4b473e]" />
          </div>

          <ol className="mt-5 grid gap-3 md:grid-cols-3 lg:gap-4">
            {steps.map(({ title, text }, index) => (
              <li
                key={title}
                className="flex rounded-xl border border-[#4b473e] bg-[#2a261e]"
              >
                <div className="flex-1 p-5">
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <span className="shrink-0 text-base text-[#cbc0ad]">
                      {String(index + 1).padStart(2, "0")} ·
                    </span>
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#cbc0ad]">
                    {text}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="relative w-4 shrink-0 border-l border-dashed border-[#4b473e] lg:w-5"
                >
                  <span className="absolute -top-px left-0 h-1.5 w-3 -translate-x-1/2 rounded-b-full border border-t-0 border-[#4b473e] bg-[#141311]" />
                  <span className="absolute -bottom-px left-0 h-1.5 w-3 -translate-x-1/2 rounded-t-full border border-b-0 border-[#4b473e] bg-[#141311]" />
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer className="mx-auto flex w-9/10 flex-wrap justify-between gap-4 border-t border-[#4b473e] py-5 text-sm text-[#cbc0ad]">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-4">
          <a href="#how-it-works" className="hover:underline underline-offset-4">
            About
          </a>
          <Link to="/legal" className="hover:underline underline-offset-4">
            Terms &amp; privacy
          </Link>
          <Link to="/credits/posters" className="hover:underline underline-offset-4">
            Poster credits
          </Link>
          <Link to="/credits/licensing" className="hover:underline underline-offset-4">
            Licensing
          </Link>
        </nav>

        <small className="text-sm cursor-default">© {new Date().getFullYear()} CoWatch</small>
      </footer>
    </div>
  );
}
