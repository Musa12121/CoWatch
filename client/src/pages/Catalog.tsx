import MovieCard from "../components/MovieCard";
import CatalogControls from "../components/CatalogControls";
import { useState } from "react";

const movies = [
  {
    name: "Fight Club",
    year: 1999,
    country: "USA",
    description:
      "An insomniac and a soap salesman start an underground fight club that grows beyond their control.",
    duration: 139,
    genres: ["Drama", "Thriller"],
    imageUrl: "/posters/fight-club-1999.jpg",
  },
  {
    name: "Titanic",
    year: 1997,
    country: "USA",
    description:
      "Jack and Rose fall for each other aboard the Titanic on its first and only voyage.",
    duration: 194,
    genres: ["Drama", "Romance"],
    imageUrl: "/posters/titanic-1997.jpg",
  },
  {
    name: "John Wick",
    year: 2014,
    country: "USA",
    description:
      "A retired hitman returns to the underworld after an attack takes away the last gift from his wife.",
    duration: 101,
    genres: ["Action", "Crime", "Thriller"],
    imageUrl: "/posters/john-wick-2014.jpg",
  },
  {
    name: "The Great Gatsby",
    year: 2013,
    country: "USA",
    description:
      "Nick Carraway moves next door to a millionaire whose extravagant parties mask a private obsession.",
    duration: 143,
    genres: ["Drama", "Romance"],
    imageUrl: "/posters/the-great-gatsby-2013.jpg",
  },
  {
    name: "KPop Demon Hunters",
    year: 2025,
    country: "USA",
    description:
      "Three K-pop stars defend their fans from demons when a rival boy band turns out to be their toughest enemy.",
    duration: 95,
    genres: ["Animation", "Fantasy", "Music"],
    imageUrl: "/posters/kpop-demon-hunters-2025.jpg",
  },
  {
    name: "Wake Up Dead Man: A Knives Out Mystery",
    year: 2025,
    country: "USA",
    description:
      "Benoit Blanc and a young priest investigate a death that seems impossible inside a small-town church.",
    duration: 146,
    genres: ["Mystery", "Drama"],
    imageUrl: "/posters/wake-up-dead-man-2025.jpg",
  },
  {
    name: "Rebel Ridge",
    year: 2024,
    country: "USA",
    description:
      "When police seize his cousin’s bail money, a former Marine challenges the people who run the town.",
    duration: 131,
    genres: ["Action", "Drama", "Thriller"],
    imageUrl: "/posters/rebel-ridge-2024.jpg",
  },
  {
    name: "The Killer",
    year: 2023,
    country: "USA",
    description:
      "A contract killer misses his target and tracks down the people who try to clean up his mistake.",
    duration: 118,
    genres: ["Crime", "Thriller"],
    imageUrl: "/posters/the-killer-2023.jpg",
  },
];

const genres = [...new Set(movies.flatMap((movie) => movie.genres))].sort();

const countries = [...new Set(movies.map((movie) => movie.country))].sort(
  (a, b) => a.localeCompare(b),
);

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [durationFilter, setDurationFilter] = useState("");
  const [sort, setSort] = useState("");
  const [country, setCountry] = useState("");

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
      countryMatch = movie.country === country;
    }

    if (filterMatch && genreMatch && durationMatch && countryMatch) {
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
  return (
    <main className="mx-auto w-9/10 py-8 flex flex-col gap-6 sm:py-12">
      <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
        Catalog
      </h1>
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
      />
      {filteredMovies.length !== 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.imageUrl} {...movie} />
          ))}
        </div>
      ) : (
        <p className="text-lg text-[#cbc0ad]">No movies found</p>
      )}
    </main>
  );
}
