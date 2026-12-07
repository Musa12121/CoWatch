import { ExternalLink, Play, X } from "lucide-react";
import { useContext, useRef } from "react";
import { movieTranslations, translations } from "../data/translations";
import { LanguageContext } from "../context/LanguageContext";

interface WatchButtonProps {
  name: string;
  watchProvider: string[];
  watchUrl: string[];
}

export default function WatchButton({
  name,
  watchProvider,
  watchUrl,
}: WatchButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { language } = useContext(LanguageContext)!;
  const movieLabels = movieTranslations[language];

  return (
    <>
      <button
        type="button"
        aria-label={movieLabels.watchTitle.replace("{title}", name)}
        className="inline-flex items-center gap-2 rounded-md bg-main-button-background px-3 py-2 text-sm font-semibold text-main-button-text hover:bg-[#925d20] dark:hover:bg-[#dfac5f] active:scale-95 transition-transform duration-200"
        onClick={() => dialog.current?.showModal()}
      >
        <Play size={15} aria-hidden="true" />
        {movieLabels.watch}
      </button>

      <dialog
        ref={dialog}
        aria-label={movieLabels.whereToWatch}
        className="m-auto w-9/10 rounded-xl border border-default-border bg-catalog-card-background text-page-text shadow-xl backdrop:bg-black/20 backdrop:backdrop-blur-sm sm:w-108"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            aria-label={translations[language].close}
            className="absolute top-4 right-4 p-1 text-description-text"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>

          <h2 className="pr-8 text-3xl font-bold tracking-tight sm:text-4xl">
            {movieLabels.whereToWatch}
          </h2>
          <p className="mt-2 text-sm text-description-text">{name}</p>

          {watchUrl.length === 0 && (
            <p className="mt-4 text-sm text-description-text">
              {movieLabels.noWatchLink}
            </p>
          )}

          {watchUrl.map((url, index) => (
            <a
              key={url}
              href={url}
              target="_blank"
              className="mt-4 flex items-center justify-between gap-3 rounded-md border border-default-border p-3 hover:border-page-link"
              onClick={() => dialog.current?.close()}
            >
              <span className="text-sm font-semibold">
                {movieLabels.openProvider.replace(
                  "{provider}",
                  watchProvider[index],
                )}
              </span>
              <ExternalLink size={15} className="shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
