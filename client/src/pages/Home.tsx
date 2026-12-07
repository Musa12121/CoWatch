import { Film, Vote } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { LanguageContext } from "../context/LanguageContext";
import { homeHero,homeGuide } from "../data/translations";
import { useContext } from "react";
import { Link } from "react-router";

const moviePicks = [
  { title: "Coherence", author: "Mia" },
  { title: "Turbo Kid", author: "Alex" },
  { title: "Sintel", author: null },
];

export default function Home() {
  const location = useLocation();
  const { language } = useContext(LanguageContext)!;
  const hero = homeHero[language];
  const howWorks = homeGuide[language];

  useEffect(() => {
    if (location.hash === "#how-it-works") {
      document.getElementById("how-it-works")!.scrollIntoView();
    }
  }, [location]);

  const movieLines =
    "h-4 border-y-4 border-home-card-background bg-home-card-background bg-[repeating-linear-gradient(90deg,transparent_0_12px,var(--filmstrip-hole-color)_12px_24px,transparent_24px_32px)] transition-colors duration-200";

  return (
    <main className="mx-auto w-[90%] py-8 sm:py-12">
      <div className="overflow-hidden w-full h-full rounded-xl border border-default-border">
        <div aria-hidden="true" className={movieLines} />
        <section className="grid items-center gap-8 bg-home-hero-background p-6 grid-cols-1 md:grid-cols-[55fr_45fr] md:p-10 lg:p-12 xl:p-14 2xl:p-16 transition-colors duration-200">
          <div>
            <h1 className="font-editorial font-normal leading-tight tracking-tight text-4xl md:text-6xl lg:text-7xl 2xl:text-7xl">
              {hero.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed sm:text-lg text-home-description">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/create-room"
                className="rounded-lg bg-main-button-background px-5 py-3 font-bold text-main-button-text hover:scale-105 active:scale-95 transition-transform duration-200"
              >
                {hero.createRoom}
              </Link>
              <span className="text-sm text-home-description">{hero.noSignup}</span>
            </div>
          </div>

          <section className="rounded-xl border border-default-border bg-home-card-background p-4 sm:p-5 transition-colors duration-200">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-home-vote-highlight-background text-page-link">
                <Vote size={20} aria-hidden="true" />
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold">
                {hero.previewTitle}
              </h2>
            </div>

            <ul className="flex flex-col gap-2">
              {moviePicks.map((pick) => (
                <li
                  key={pick.title}
                  className="flex items-center gap-2 rounded-lg border border-default-border bg-home-vote-row-background px-3 py-2"
                >
                  <span className="hidden sm:grid size-8 shrink-0 place-items-center rounded-md bg-home-vote-highlight-background text-page-link">
                    <Film size={17} aria-hidden="true" />
                  </span>

                  <div className="flex-1">
                    <h3 className="font-editorial text-lg">{pick.title}</h3>
                    {pick.author && (
                      <p className="text-xs text-home-description">
                        {hero.suggestedBy.replace("{name}", pick.author)}
                      </p>
                    )}
                  </div>

                  {pick.author ? (
                    <span className="rounded-md border border-home-vote-highlight-border bg-home-vote-highlight-background px-3 py-2 text-sm font-semibold text-page-link">
                      {hero.vote}
                    </span>
                  ) : (
                    <span className="text-xs whitespace-nowrap text-home-description">
                      {hero.yourPick}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <p className="mt-3 text-xs text-home-description">
              {hero.oneVote}
            </p>
          </section>
        </section>
        <div aria-hidden="true" className={movieLines} />
      </div>
      <section id="how-it-works" className="mt-8 lg:mt-12">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-6 w-1 rounded-sm bg-main-button-background"
          />
          <h2 className="text-3xl tracking-tight lg:text-4xl">{howWorks.title}</h2>
          <span aria-hidden="true" className="h-px flex-1 bg-default-border" />
        </div>

        <ol className="mt-5 grid gap-3 md:grid-cols-3 lg:gap-4">
          {howWorks.steps.map(({ title, text }, index) => (
            <li
              key={title}
              className="flex rounded-xl border border-default-border bg-home-card-background transition-colors duration-200"
            >
              <div className="flex-1 p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <span className="shrink-0 text-base text-home-description">
                    {String(index + 1).padStart(2, "0")} ·
                  </span>
                  {title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-home-description">
                  {text}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="relative w-4 shrink-0 border-l border-dashed border-default-border lg:w-5"
              >
                <span className="absolute -top-px left-0 h-1.5 w-3 -translate-x-1/2 rounded-b-full border border-t-0 border-default-border bg-page-background" />
                <span className="absolute -bottom-px left-0 h-1.5 w-3 -translate-x-1/2 rounded-t-full border border-b-0 border-default-border bg-page-background" />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
