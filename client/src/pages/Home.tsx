import { Film, Vote } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router";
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

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#how-it-works") {
      document.getElementById("how-it-works")!.scrollIntoView();
    }
  }, [location]);
  
  const movieLines =
    "h-4 border-y-4 border-[#2a261e] bg-[#2a261e] bg-[repeating-linear-gradient(90deg,transparent_0_12px,#cbc0ad66_12px_24px,transparent_24px_32px)]";

  return (
    <main className="mx-auto w-[90%] py-8 sm:py-12">
      <div className="overflow-hidden w-full h-full rounded-xl border border-[#4b473e]">
        <div aria-hidden="true" className={movieLines} />
        <section className="grid items-center gap-8 bg-[#181613] p-6 grid-cols-1 md:grid-cols-2 md:p-10 lg:p-12 xl:p-14 2xl:p-16">
          <div>
            <h1 className="font-editorial font-normal leading-tight tracking-tight text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl">
              Choose a <br /> movie together.
            </h1>

            <p className="mt-4 text-base leading-relaxed sm:text-lg text-[#cbc0ad]">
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
          <h2 className="text-3xl tracking-tight lg:text-4xl">How it works</h2>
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
  );
}
