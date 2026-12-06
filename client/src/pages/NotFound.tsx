import { Link } from "react-router";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { notFoundTranslations } from "../data/translations";

export default function NotFound() {
  const { language } = useContext(LanguageContext)!;
  const notFoundLabels = notFoundTranslations[language];

  return (
    <main className="mx-auto w-9/10 py-12 flex flex-col items-center justify-center gap-3">
      <h1 className="text-3xl font-bold">404 · {notFoundLabels.title}</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg px-5 py-3 font-bold bg-main-button-background text-main-button-text transition-colors duration-200"
      >
        {notFoundLabels.backHome}
      </Link>
    </main>
  );
}