import { Link, Navigate, useParams } from "react-router";
import movies from "../data/movies";
import { ChevronLeft } from "lucide-react";
import WatchButton from "../components/WatchButton";
import { countryTranslations, genreTranslations } from "../data/translations";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";
import { movieTranslations } from "../data/translations";
import { movieTexts } from "../data/movieTextTranslations";
import { filmCredits } from "../data/movieCredits";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const { language } = useContext(LanguageContext)!;
  const countryLabels = countryTranslations[language];
  const genreLabels = genreTranslations[language];
  const movieLabels = movieTranslations[language];
  const parsedId = Number(id);

  const movie = movies.find((movie) => movie.id === parsedId);

  if (!movie) {
    return <Navigate to="/not-found" />;
  }

  const movieTitle = movieTexts[movie.id]?.[language].title ?? movie.name;

  const hostedUrl = movie.isHosted ? movie.watchUrl[0] : undefined;
  const credit = filmCredits.find((item) => item.id === movie.id);

  return (
    <main className="mx-auto w-9/10 py-8 lg:py-14">
      <Link
        to="/catalog"
        className="mb-6 inline-flex h-11.5 items-center gap-2 rounded-sm border border-catalog-filter-border bg-catalog-filter-background px-5.5 text-sm font-semibold text-page-text transition-colors duration-200 hover:bg-[#e9dfcd] dark:hover:bg-[#3d3830]"
      >
        <ChevronLeft size={17} aria-hidden="true" />
        {movieLabels.backToCatalog}
      </Link>

      <article className="grid grid-cols-[2fr_3fr] gap-3 rounded-xl border border-default-border bg-catalog-card-background p-3 sm:gap-6 sm:p-6 md:grid-cols-[220px_1fr] lg:w-230">
        <figure>
          <img
            src={movie.imageUrl}
            alt={`${movieTitle} poster`}
            className="aspect-2/3 w-full rounded-lg object-cover"
          />
          {movie.aiGeneratedPoster && (
            <figcaption className="mt-1 text-xs leading-4 text-page-text">
              AI-generated artwork
            </figcaption>
          )}
        </figure>

        <div className="flex flex-col gap-3 sm:gap-4">
          <h1 className="font-editorial text-3xl leading-tight md:text-5xl">
            {movieTitle}
          </h1>

          <p className="text-sm text-catalog-movie-details">
            <strong>{movieLabels.year}:</strong> {movie.year}
          </p>
          {movie.ageRating && (
            <p className="text-sm text-catalog-movie-details">
              <strong>Age rating:</strong> {movie.ageRating}
            </p>
          )}
          <p className="text-sm text-catalog-movie-details">
            {movie.country
              .split(", ")
              .map((name) => countryLabels[name])
              .join(", ")}
          </p>
          <p className="text-sm leading-relaxed">
            {movieTexts[movie.id]?.[language].synopsis || movie.synopsis}
          </p>

          <ul
            className="flex flex-wrap gap-1.5"
            aria-label={movieLabels.genres}
          >
            {movie.genres.map((genre) => (
              <li
                key={genre}
                className="rounded border border-default-border bg-catalog-genre-background px-2 py-0.5 text-xs text-catalog-movie-details"
              >
                {genreLabels[genre]}
              </li>
            ))}
          </ul>

          <p className="border-t border-default-border pt-3 text-sm text-catalog-movie-details">
            {movie.duration} {movieLabels.minutes}
          </p>
          {!hostedUrl && movie.watchUrl.length > 0 && (
            <div className="self-start">
              <WatchButton
                name={movieTitle}
                watchProvider={movie.watchProvider}
                watchUrl={movie.watchUrl}
              />
            </div>
          )}
        </div>
      </article>
      {hostedUrl && (
        <video
          src={hostedUrl}
          aria-label={movieTitle}
          controls
          playsInline
          preload="metadata"
          className="mt-5 block w-full bg-black lg:w-230 aspect-video"
        />
      )}
      {hostedUrl && credit && (
        <details className="mt-4 text-sm text-description-text">
          <summary className="cursor-pointer">Credits</summary>
          <div className="mt-2">
            <a href={credit.source} className="underline">
              {credit.creditedTo}
            </a>
            {" · "}
            <a href={credit.licenseUrl} className="underline">
              {credit.license}
            </a>
          </div>
        </details>
      )}
    </main>
  );
}
