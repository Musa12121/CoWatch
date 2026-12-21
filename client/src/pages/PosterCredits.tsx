import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import {
  footerTranslations,
  posterCreditsTranslations,
} from "../data/translations";


const credits = [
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
    title: "The Internet’s Own Boy: The Story of Aaron Swartz",
    creator: "Peacearth (MIT Great Dome campus photograph)",
    source: "https://commons.wikimedia.org/wiki/File:Great_dome_of_MIT%2C_Feb_2021.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    changes: "displayCrop",
  },
  {
    title: "Sintel",
    creator: "Blender Foundation",
    source: "https://commons.wikimedia.org/wiki/File:Sintel_poster.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    title: "Spring",
    creator: "Blender Foundation | cloud.blender.org/spring",
    source: "https://studio.blender.org/projects/spring/5ca60d7ff6c1380028000924/?asset=909",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Sprite Fright",
    creator: "Blender Studio",
    source: "https://commons.wikimedia.org/wiki/File:Sprite_Fright-movie_poster.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Big Buck Bunny",
    creator: "Blender Foundation | www.bigbuckbunny.org",
    source: "https://commons.wikimedia.org/wiki/File:Big_buck_bunny_poster_big.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    title: "Tears of Steel",
    creator: "Blender Foundation / Project Mango",
    source: "https://commons.wikimedia.org/wiki/File:Tos-poster.png",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    changes: "resized",
  },
  {
    title: "The Adventures of Prince Achmed",
    creator: "Lotte Reiniger / Primrose Productions",
    source: "https://commons.wikimedia.org/wiki/File:Lotte_Reiniger_Prinz_Achmed_002.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    changes: "croppedAndFramed",
  },
  {
    title: "Elephants Dream",
    creator: "Bassam Kurdali, Andy Goralczyk and the Blender Foundation",
    source: "https://commons.wikimedia.org/wiki/File:ElephantsDreamPoster.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Cosmos Laundromat: First Cycle",
    creator: "Andy Goralczyk and the Blender Foundation",
    source: "https://commons.wikimedia.org/wiki/File:CosmosLaundromatPoster.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Glass Half",
    creator: "Blender Foundation",
    source: "https://commons.wikimedia.org/wiki/File:Glass_Half_-_Blender_Open_Movie-full_movie.webm",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    changes: "filmStillFramed",
  },
  {
    title: "Coffee Run",
    creator: "Blender Foundation",
    source: "https://commons.wikimedia.org/wiki/File:Coffee_Run_-_screenshot-Location_01_Outisde-Run_1-slide.png",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    changes: "filmStillFramed",
  },
  {
    title: "Charge",
    creator: "Blender Studio",
    source: "https://studio.blender.org/projects/api/assets/6234/",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Wing It!",
    creator: "Blender Studio",
    source: "https://studio.blender.org/projects/wing-it/3c402f7c9ab362/?asset=7022",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Singularity",
    creator: "Blender Studio",
    source: "https://commons.wikimedia.org/wiki/File:SINGULARITY_-_Blender_Open_Movie-full_movie.webm",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    changes: "filmStillFramed",
  },
  {
    title: "Sita Sings the Blues",
    creator: "Nina Paley (official film poster)",
    source: "https://commons.wikimedia.org/wiki/File:Sita_STB_Poster.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    changes: "framed",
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
