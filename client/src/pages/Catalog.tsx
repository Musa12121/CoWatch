import MovieCard from "../components/MovieCard";
import CatalogControls from "../components/CatalogControls";
import { useState } from "react";
import movies from "../data/movies";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";
import { catalogTranslations, translations } from "../data/translations";
import { movieTexts } from "../data/movieTextTranslations";

const genres = [...new Set(movies.flatMap((movie) => movie.genres))].sort();

const countries = [
  ...new Set(movies.flatMap((movie) => movie.country.split(", "))),
].sort((a, b) => a.localeCompare(b));

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [durationFilter, setDurationFilter] = useState("");
  const [sort, setSort] = useState("");
  const [country, setCountry] = useState("");
  const [titleType, setTitleType] = useState("");
  const { language } = useContext(LanguageContext)!;

  const text = catalogTranslations[language];

  const filteredMovies = movies.filter((movie) => {
    const filterMatch = movie.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    let genreMatch: boolean;
    if (genre === "") {
      genreMatch = true;
    } else {
      genreMatch = movie.genres.includes(genre);
    }
    let durationCategory = "long";

    if (movie.duration < 30) {
      durationCategory = "short";
    } else if (movie.duration < 90) {
      durationCategory = "medium";
    }
    let durationMatch: boolean;

    if (durationFilter === "") {
      durationMatch = true;
    } else {
      durationMatch = durationCategory === durationFilter;
    }

    let countryMatch: boolean;

    if (country === "") {
      countryMatch = true;
    } else {
      countryMatch = movie.country.split(", ").includes(country);
    }

    let typeMatch: boolean;

    if (titleType === "") {
      typeMatch = true;
    } else if (titleType === "hosted") {
      typeMatch = movie.isHosted === true;
    } else {
      typeMatch = movie.type === titleType;
    }

    if (
      filterMatch &&
      genreMatch &&
      durationMatch &&
      countryMatch &&
      typeMatch
    ) {
      return true;
    } else {
      return false;
    }
  });

  if (sort === "title-asc") {
    filteredMovies.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "title-desc") {
    filteredMovies.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sort === "newest") {
    filteredMovies.sort((a, b) => b.year - a.year);
  } else if (sort === "oldest") {
    filteredMovies.sort((a, b) => a.year - b.year);
  } else if (sort === "shortest") {
    filteredMovies.sort((a, b) => a.duration - b.duration);
  } else if (sort === "longest") {
    filteredMovies.sort((a, b) => b.duration - a.duration);
  }

  const count = filteredMovies.length;
  const hasFilters = Boolean(
    search || titleType || country || genre || durationFilter,
  );

  function clearFilters() {
    setSearch("");
    setTitleType("");
    setCountry("");
    setGenre("");
    setDurationFilter("");
  }
  return (
    <main className="mx-auto w-9/10 py-8 flex flex-col gap-6 sm:py-12">
      <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
        {translations[language].catalog}
      </h1>
      <p className="text-sm text-description-text">
        {catalogTranslations[language].detailsHint}
      </p>
      <CatalogControls
        search={search}
        setSearch={setSearch}
        genre={genre}
        setGenre={setGenre}
        genres={genres}
        durationFilter={durationFilter}
        setDurationFilter={setDurationFilter}
        sort={sort}
        setSort={setSort}
        country={country}
        setCountry={setCountry}
        countries={countries}
        titleType={titleType}
        setTitleType={setTitleType}
      />
      <section className="flex flex-col gap-3 border-t border-default-border pt-3 transition-colors duration-200">
        <div className="flex items-center justify-between gap-3 py-1 text-sm">
          <p className="text-catalog-results-text">
            {(count === 1 ? text.oneResult : text.manyResults).replace(
              "{count}",
              String(count),
            )}{" "}
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer font-semibold text-page-link hover:underline"
            >
              {text.clearFilters}
            </button>
          )}
        </div>

        {count > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                name={movieTexts[movie.id]?.[language].title ?? movie.name}
                year={movie.year}
                country={movie.country}
                description={
                  movieTexts[movie.id]?.[language].description ??
                  movie.description
                }
                duration={movie.duration}
                genres={movie.genres}
                imageUrl={movie.imageUrl}
                aiGeneratedPoster={movie.aiGeneratedPoster}
                watchProvider={movie.watchProvider}
                watchUrl={movie.watchUrl}
                isHosted={movie.isHosted}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center gap-2.5 rounded-xl border border-default-border bg-catalog-card-background px-5 py-10 text-center transition-colors duration-200">
            <h2 className="text-2xl font-extrabold tracking-wide">
              {text.noMatches}
            </h2>
            <p className="text-catalog-results-text">{text.emptyHint}</p>
          </div>
        )}
      </section>
    </main>
  );
}
