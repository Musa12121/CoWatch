import { Link } from "react-router";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import {
  footerTranslations,
  legalBody,
  legalHeadings,
  translations,
} from "../data/translations";

const updatedDates = {
  en: "December 21, 2026",
  az: "21 dekabr 2026",
  tr: "21 Aralık 2026",
  ru: "21 декабря 2026",
};

export default function Legal() {
  const { language } = useContext(LanguageContext)!;
  const legalLabels = legalHeadings[language];
  const footerLabels = footerTranslations[language];
  const legalBodyLabels = legalBody[language];

  return (
    <main className="mx-auto w-9/10 flex flex-col gap-y-8 py-8 md:w-3/4 xl:w-1/2">
      <header className="flex flex-col gap-y-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {footerLabels.terms}
        </h1>
        <p className="text-sm text-description-text transition-colors duration-200">
          {legalLabels.updated}{" "}
          <time dateTime="2026-12-21">{updatedDates[language]}</time>
        </p>
        <nav className="flex flex-wrap gap-4 text-sm">
          <a href="#terms" className="underline">
            {legalLabels.terms}
          </a>
          <a href="#privacy" className="underline">
            {legalLabels.privacy}
          </a>
          <a href="#contact" className="underline">
            {translations[language].contact}
          </a>
        </nav>
      </header>

      <section
        id="terms"
        className="flex flex-col gap-4 border-t border-default-border pt-6"
      >
        <h2 className="text-2xl font-semibold">{legalLabels.terms}</h2>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.usingRooms}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.usingRooms}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.roomAdmins}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.roomAdmins}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.filmRights}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.filmRights}
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              to="/credits/licensing"
              className="underline underline-offset-4"
            >
              {legalLabels.filmLicensing}
            </Link>
            <Link
              to="/credits/posters"
              className="underline underline-offset-4"
            >
              {footerLabels.posterCredits}
            </Link>
          </div>
        </div>
      </section>

      <section
        id="privacy"
        className="flex flex-col gap-4 border-t border-default-border pt-6"
      >
        <h2 className="text-2xl font-semibold">{legalLabels.privacy}</h2>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.roomInfo}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.roomInfo}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.roomSession}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.roomSession}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.hosting}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.hosting}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{legalLabels.retention}</h3>
          <p className="leading-relaxed text-description-text">
            {legalBodyLabels.retention}
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="flex flex-col gap-4 border-t border-default-border pt-6"
      >
        <h2 className="text-2xl font-semibold">
          {translations[language].contact}
        </h2>
        <p className="leading-relaxed text-description-text">
          {legalBodyLabels.contact}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-page-text">
          <a
            href="https://mail.google.com/mail/?extsrc=mailto&url=mailto%3Amusabudaqov6%40gmail.com"
            target="_blank"
            className="underline underline-offset-4 hover:text-page-link"
          >
            musabudaqov6@gmail.com
          </a>
          <a
            href="https://wa.me/994504753403"
            target="_blank"
            className="underline underline-offset-4 hover:text-page-link"
          >
            WhatsApp +994 50 475 34 03
          </a>
        </div>
      </section>
    </main>
  );
}
