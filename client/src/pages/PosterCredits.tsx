import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import {
  footerTranslations,
  posterCreditsTranslations,
} from "../data/translations";


const credits = [
  {
    title: "Fight Club",
    creator: "Maggie (Brad Pitt plays Tyler Durden)",
    source: "https://commons.wikimedia.org/wiki/File:Brad_Pitt_PF.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    changes: "cropped",
  },
  {
    title: "Titanic",
    creator: "Francis Godolphin Osbourne Stuart (1912 ship photograph)",
    source: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
    license: "Public domain (U.S.)",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
    changes: "photoCropped",
  },
  {
    title: "John Wick",
    creator: "Anna Hanks (Keanu Reeves at the Fantastic Fest premiere)",
    source: "https://commons.wikimedia.org/wiki/File:Keanu_Reeves_BW_2014.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    changes: "cropped",
  },
  {
    title: "The Great Gatsby",
    creator: "Francis Cugat (1925 first-edition book cover)",
    source:
      "https://commons.wikimedia.org/wiki/File:The_Great_Gatsby_cover_1925_wikisource.jpg",
    license: "Public domain (U.S.)",
    licenseUrl:
      "https://commons.wikimedia.org/wiki/File:The_Great_Gatsby_cover_1925_wikisource.jpg",
    changes: "framed",
  },
  {
    title: "Wake Up Dead Man: A Knives Out Mystery",
    creator: "David Howard (Holy Innocents Church, exterior filming location)",
    source:
      "https://commons.wikimedia.org/wiki/File:Church_of_the_Holy_Innocents%2C_High_Beach_-_geograph.org.uk_-_6581515.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    changes: "cropped",
  },
  {
    title: "Rebel Ridge",
    creator: "Ammodramus (Leesville courthouse filming location)",
    source:
      "https://commons.wikimedia.org/wiki/File:Vernon_Parish_courthouse_from_SW_1.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    changes: "cropped",
  },
  {
    title: "The Killer",
    creator:
      "Raph_PH (David Fincher at the BFI London Film Festival screening)",
    source:
      "https://commons.wikimedia.org/wiki/File:TheKillerBFILFF051023_(8_of_22)_(53255176376)_Cropped.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    changes: "cropped",
  },
];

credits.sort((a, b) => a.title.localeCompare(b.title));

export default function PosterCredits() {
  const { language } = useContext(LanguageContext)!;
  const posterLabels = posterCreditsTranslations[language];
  const changeLabels: Record<string, string> = posterLabels.changes;

  return (
    <main className="mx-auto w-9/10 py-8 lg:py-14">
      <h1 className="mb-6 text-5xl font-bold leading-none tracking-tight lg:text-6xl xl:text-7xl">
        {footerTranslations[language].posterCredits}
      </h1>

      <section
        aria-label={posterLabels.label}
        className="flex flex-col gap-2 text-[13px] leading-5 text-description-text transition-colors duration-200"
      >
        <p>{posterLabels.intro}</p>

        <ul className="list-disc flex flex-col gap-1.5 pl-4.5">
          {credits.map((credit) => (
            <li key={credit.title}>
              <strong>{credit.title}</strong>
              {" · "}
              <a href={credit.source} className="underline underline-offset-2">
                {credit.creator}
              </a>
              {" · "}
              <a
                href={credit.licenseUrl}
                className="underline underline-offset-2"
              >
                {credit.license}
              </a>
              {credit.changes && ` · ${changeLabels[credit.changes]}`}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
