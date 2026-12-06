import { Link } from "react-router";
import { footerTranslations } from "../data/translations";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";

export default function Footer() {
  const { language } = useContext(LanguageContext)!;
  const text = footerTranslations[language];
  
  return (
    <footer className="mx-auto flex w-9/10 flex-wrap justify-between gap-4 border-t border-footer-border py-5 text-sm text-footer-text transition-colors duration-200">
      <nav aria-label={text.label} className="flex flex-wrap gap-x-6 gap-y-4">
        <Link
          to="/#how-it-works"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          {text.about}
        </Link>
        <Link
          to="/legal"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          {text.terms}
        </Link>
        <Link
          to="/credits/posters"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          {text.posterCredits}
        </Link>
        <Link
          to="/credits/licensing"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          {text.licensing}
        </Link>
      </nav>

      <small className="text-sm cursor-default">
        © {new Date().getFullYear()} CoWatch
      </small>
    </footer>
  );
}
