import { Clock } from "lucide-react";
import { Link } from "react-router";
import WatchButton from "./WatchButton";
import {
  countryTranslations,
  genreTranslations,
  movieTranslations,
} from "../data/translations";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";

interface MovieCardProps {
  id: number;
  name: string;
  year: number;
  country: string;
  description: string;
  duration: number;
  genres: string[];
  imageUrl: string;
  watchProvider: string[];
  watchUrl: string[];
  isHosted?: boolean;
}

export default function MovieCard({
  id,
  name,
  year,
  country,
  description,
  duration,
  genres,
  imageUrl,
  watchProvider,
  watchUrl,
  isHosted = false,
}: MovieCardProps) {
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  const minutesLabel = minutes > 0 ? ` ${minutes}m` : "";
  const durationText =
    hours > 0 ? `${hours}h${minutesLabel}` : `${duration} min`;
  const { language } = useContext(LanguageContext)!;
  const countryLabels = countryTranslations[language];
  const genreLabels = genreTranslations[language];
  const movieLabels = movieTranslations[language];

  return (
    <article className="flex gap-4 rounded-xl border border-default-border bg-catalog-card-background p-3 sm:flex-col transition-colors duration-200">
      <img
        src={imageUrl}
        alt="movie-poster"
        className="aspect-2/3 w-1/3 shrink-0 self-start rounded-lg object-cover sm:w-full"
      />

      <div className="grid grid-rows-[auto_auto_auto_1fr_auto_auto] flex-1 flex-col gap-2">
        <p className="text-xs text-catalog-movie-details">{year}</p>

        <h2 className="font-editorial text-xl sm:text-2xl leading-tight">
          <h2 className="font-editorial text-xl leading-tight sm:text-2xl">
            <Link
              to={`/catalog/${id}`}
              className="underline-offset-4 hover:underline"
            >
              {name}
            </Link>
          </h2>
        </h2>
        <p className="text-xs text-catalog-movie-details">
          {country
            .split(", ")
            .map((name) => countryLabels[name])
            .join(", ")}
        </p>
        <p className="text-sm leading-normal line-clamp-3">{description}</p>

        <ul className="flex flex-wrap gap-1.5" aria-label={movieLabels.genres}>
          {genres.map((genre) => (
            <li
              key={genre}
              className="rounded border border-default-border px-2 py-0.5 text-xs whitespace-nowrap text-catalog-movie-details bg-catalog-genre-background"
            >
              {genreLabels[genre]}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-default-border pt-2">
          <span className="flex items-center gap-1 text-xs text-catalog-movie-details">
            <Clock size={14} aria-hidden="true" />
            {durationText}
          </span>
          {isHosted ? (
            <Link
              to={`/catalog/${id}`}
              className="rounded-md bg-main-button-background px-3 py-2 text-sm font-semibold text-main-button-text"
            >
              {movieLabels.watch}
            </Link>
          ) : (
            <WatchButton
              name={name}
              watchProvider={watchProvider}
              watchUrl={watchUrl}
            />
          )}
        </div>
      </div>
    </article>
  );
}
