import { Search } from "lucide-react";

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
}: CatalogControlsProps) {
  return (
    <div className="flex flex-col gap-4">
      <label className="grid w-full gap-1.5 sm:w-115">
        <span className="text-sm font-semibold">Search titles</span>

        <span className="relative">
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#cbc0ad]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter a title"
            className="py-2.5 w-full rounded-md border border-[#706a60] bg-[#1d1b16] pr-3 pl-10 text-base placeholder:text-[#cbc0ad]"
          />
        </span>
      </label>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">Country</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-md border border-[#706a60] bg-[#1d1b16] px-3 py-2.5 text-base"
          >
            <option value="">All countries</option>
            {countries.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">Genre</span>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-md border border-[#706a60] bg-[#1d1b16] px-3 py-2.5 text-base"
          >
            <option value="">All genres</option>
            {genres.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">Duration</span>
          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className="rounded-md border border-[#706a60] bg-[#1d1b16] px-3 py-2.5 text-base"
          >
            <option value="">Any duration</option>
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Long</option>
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-[#706a60] bg-[#1d1b16] px-3 py-2.5 text-base"
          >
            <option value="">Popular first</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="shortest">Shortest first</option>
            <option value="longest">Longest first</option>
          </select>
        </label>
      </div>
    </div>
  );
}
