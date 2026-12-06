import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import {
  footerTranslations,
  licensingTranslations,
} from "../data/translations";

const films = [
  {
    title: "Fight Club",
    provider: "Apple TV",
    url: "https://tv.apple.com/az/movie/fight-club/umc.cmc.70dbl3043tb6ealg0u12k1pih",
  },
  {
    title: "Titanic",
    provider: "Apple TV",
    url: "https://tv.apple.com/az/movie/titanic/umc.cmc.2xfg89gkgo2469x0985e0eqq7",
  },
  {
    title: "John Wick",
    provider: "Apple TV",
    url: "https://tv.apple.com/az/movie/john-wick/umc.cmc.7bztxfm8c2y0g5888tox6ed3u",
  },
  {
    title: "The Great Gatsby",
    provider: "Apple TV",
    url: "https://tv.apple.com/az/movie/the-great-gatsby/umc.cmc.6g93mscp6hq913vboblz5oxz6",
  },
  {
    title: "Wake Up Dead Man: A Knives Out Mystery",
    provider: "Netflix",
    url: "https://www.netflix.com/title/81458424",
  },
  {
    title: "Rebel Ridge",
    provider: "Netflix",
    url: "https://www.netflix.com/title/81157729",
  },
  {
    title: "The Killer",
    provider: "Netflix",
    url: "https://www.netflix.com/title/80234448",
  },
];

films.sort((a, b) => a.title.localeCompare(b.title));

export default function Licensing() {
  const { language } = useContext(LanguageContext)!;
  const text = licensingTranslations[language];

  return (
    <main className="mx-auto w-9/10 py-8 lg:py-14">
      <h1 className="mb-6 text-5xl font-bold leading-none tracking-tight lg:text-6xl xl:text-7xl">
        {footerTranslations[language].licensing}
      </h1>

      <section
        aria-label={text.label}
        className="flex flex-col gap-2 text-[13px] leading-5 text-description-text transition-colors duration-200"
      >
        <p>
          {text.intro}
        </p>

        <ul className="list-disc flex flex-col gap-2 pl-4.5">
          {films.map((film) => (
            <li key={film.title}>
              <strong>{film.title}</strong>
              {" · "}
              <a
                href={film.url}
                target="_blank"
                className="underline underline-offset-2"
              >
                {film.provider}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
