import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import {
  footerTranslations,
  posterCreditsTranslations,
} from "../data/translations";


const credits = [
  {
    title: "Titanic",
    creator: "Francis Godolphin Osbourne Stuart (1912 ship photograph)",
    source: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
    license: "Public domain (U.S.)",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
    changes: "photoCropped",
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
    title: "The Man from Earth",
    creator: "Lisa Redfern (woodland cabin, thematic cover)",
    source: "https://commons.wikimedia.org/wiki/File:Log_cabin_at_dusk_Public_Domain.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    changes: "displayCrop",
  },
  {
    title: "Arcane",
    creator: "© Thomas Wolf, www.foto-tw.de (Zollverein mine, thematic cover)",
    source: "https://commons.wikimedia.org/wiki/File:Zeche_Zollverein_abends.jpg",
    license: "CC BY-SA 3.0 DE",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
    changes: "displayCrop",
  },
  {
    title: "Cyberpunk: Edgerunners",
    creator: "Marco Togni - www.marcotogni.it (Shinjuku at night, thematic cover)",
    source: "https://commons.wikimedia.org/wiki/File:Shinjuku-Kabukicho-Tokyo.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    changes: "displayCrop",
  },
  {
    title: "Laborer’s Love",
    creator: "Zhang Shichuan (frame of Carpenter Zheng assembling a staircase)",
    source:
      "https://commons.wikimedia.org/wiki/File:Zheng_Zhegu_as_Carpenter_Zheng_assembling_a_staircase_in_Labourer's_Love_(1922).jpg",
    license: "Public domain",
    licenseUrl:
      "https://commons.wikimedia.org/wiki/File:Zheng_Zhegu_as_Carpenter_Zheng_assembling_a_staircase_in_Labourer's_Love_(1922).jpg",
    changes: "displayCrop",
  },
  {
    title: "The Internet’s Own Boy: The Story of Aaron Swartz",
    creator: "Peacearth (MIT Great Dome campus photograph)",
    source: "https://commons.wikimedia.org/wiki/File:Great_dome_of_MIT%2C_Feb_2021.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    changes: "displayCrop",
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
