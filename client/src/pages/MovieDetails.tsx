import { Link, Navigate, useParams } from "react-router";
import movies from "../data/movies";
import { ChevronLeft } from "lucide-react";
import WatchButton from "../components/WatchButton";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const parsedId = Number(id);

  const movie = movies.find((movie) => movie.id === parsedId);

  if (!movie) {
    return <Navigate to="/not-found" />;
  }

  return (
    <main className="mx-auto w-9/10 py-8 lg:py-14">
      <Link
        to="/catalog"
        className="mb-6 inline-flex h-11.5 items-center gap-2 rounded-sm border border-catalog-filter-border bg-catalog-filter-background px-5.5 text-sm font-semibold text-page-text transition-colors duration-200 hover:bg-[#e9dfcd] dark:hover:bg-[#3d3830]"
      >
        <ChevronLeft size={17} aria-hidden="true" />
        Back to catalog
      </Link>

      <article className="grid grid-cols-[2fr_3fr] gap-3 rounded-xl border border-default-border bg-catalog-card-background p-3 sm:gap-6 sm:p-6 md:grid-cols-[220px_1fr] lg:w-230">
        <img
          src={movie.imageUrl}
          alt={`${movie.name} poster`}
          className="aspect-2/3 w-full rounded-lg object-cover"
        />

        <div className="flex flex-col gap-3 sm:gap-4">
          <h1 className="font-editorial text-3xl leading-tight md:text-5xl">
            {movie.name}
          </h1>

          <p className="text-sm text-catalog-movie-details">
            <strong>Year:</strong> {movie.year}
          </p>
          <p className="text-sm text-catalog-movie-details">{movie.country}</p>
          <p className="text-sm leading-relaxed">{movie.synopsis}</p>

          <ul className="flex flex-wrap gap-1.5" aria-label="Genres">
            {movie.genres.map((genre) => (
              <li
                key={genre}
                className="rounded border border-default-border bg-catalog-genre-background px-2 py-0.5 text-xs text-catalog-movie-details"
              >
                {genre}
              </li>
            ))}
          </ul>

          <p className="border-t border-default-border pt-3 text-sm text-catalog-movie-details">
            {movie.duration} min
          </p>
          {movie.watchUrl.length > 0 && (
            <div className="self-start">
              <WatchButton
                name={movie.name}
                watchProvider={movie.watchProvider}
                watchUrl={movie.watchUrl}
              />
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
