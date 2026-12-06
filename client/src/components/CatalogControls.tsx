import { Search } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";
import { catalogTranslations } from "../data/translations";
import { genreTranslations } from "../data/translations";
import {countryTranslations} from "../data/translations";

interface CatalogControlsProps {
  search: string;
  setSearch: (value: string) => void;
  genre: string;
  setGenre: (value: string) => void;
  genres: string[];
  durationFilter: string;
  setDurationFilter: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  country: string;
  setCountry: (value: string) => void;
  countries: string[];
  titleType: string;
  setTitleType: (value: string) => void;
}

export default function CatalogControls({
  search,
  setSearch,
  genre,
  setGenre,
  genres,
  durationFilter,
  setDurationFilter,
  sort,
  setSort,
  country,
  setCountry,
  countries,
  titleType,
  setTitleType,
}: CatalogControlsProps) {
  const { language } = useContext(LanguageContext)!;
  const text = catalogTranslations[language];
  const genreLabels = genreTranslations[language];
  const countryLabels = countryTranslations[language];

  const titleTypes = [
    { value: "", label: text.all },
    { value: "movie", label: text.movie },
    { value: "short", label: text.short },
    { value: "series", label: text.series },
    { value: "anime", label: text.anime },
  ];

  return (
    <div className="flex flex-col gap-4">
      <label className="grid w-full gap-1.5 sm:w-115">
        <span className="text-sm font-semibold">{text.searchTitles}</span>

        <span className="relative">
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-description-text transition-colors duration-200"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={text.searchPlaceholder}
            className="py-2.5 w-full rounded-md border border-catalog-filter-border bg-catalog-filter-background pr-3 pl-10 text-base transition-colors duration-200 placeholder:text-description-text placeholder:transition-colors placeholder:duration-200"
          />
        </span>
      </label>
      <div aria-label={text.titleType} className="flex flex-wrap gap-2">
        {titleTypes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={titleType === value}
            onClick={() => setTitleType(value)}
            className="h-11 rounded-md border bg-catalog-filter-background px-2.5 text-sm font-semibold text-page-text sm:px-4 border-catalog-selected-tab-border aria-pressed:bg-catalog-selected-tab-background aria-pressed:text-catalog-selected-tab-text transition-colors duration-200"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">{text.country}</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-md border border-catalog-filter-border bg-catalog-filter-background px-3 py-2.5 text-base transition-colors duration-200"
          >
            <option value="">{text.allCountries}</option>
            {countries.map((option) => (
              <option key={option} value={option}>
                {countryLabels[option]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">{text.genre}</span>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-md border border-catalog-filter-border bg-catalog-filter-background px-3 py-2.5 text-base transition-colors duration-200"
          >
            <option value="">{text.allGenres}</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genreLabels[genre]}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">{text.duration}</span>
          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className="rounded-md border border-catalog-filter-border bg-catalog-filter-background px-3 py-2.5 text-base transition-colors duration-200"
          >
            <option value="">{text.anyDuration}</option>
            <option value="short">{text.shortDuration}</option>
            <option value="medium">{text.mediumDuration}</option>
            <option value="long">{text.longDuration}</option>
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">{text.sortBy}</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-catalog-filter-border bg-catalog-filter-background px-3 py-2.5 text-base transition-colors duration-200"
          >
            <option value="">{text.popular}</option>
            <option value="title-asc">{text.titleAsc}</option>
            <option value="title-desc">{text.titleDesc}</option>
            <option value="newest">{text.newest}</option>
            <option value="oldest">{text.oldest}</option>
            <option value="shortest">{text.shortest}</option>
            <option value="longest">{text.longest}</option>
          </select>
        </label>
      </div>
    </div>
  );
}
