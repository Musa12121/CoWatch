import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { translations } from "../data/translations";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const contactButton = useRef<HTMLButtonElement>(null);
  const { language } = useContext(LanguageContext)!;
  const text = translations[language];

  useEffect(() => {
    if (!isOpen) return;

    const app = document.getElementById("root");
    if (!app) return;

    app.inert = true;

    const button = contactButton.current;

    return () => {
      app.inert = false;
      button?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={contactButton}
        type="button"
        className="cursor-pointer text-navbar-link hover:text-page-text transition-colors duration-200"
        onClick={() => setIsOpen(true)}
      >
        {text.contact}
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-black/60"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setIsOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-label={text.contact}
              className="w-9/10 sm:w-96 rounded-xl border border-default-border bg-contact-popup-background p-6 font-nav font-extrabold text-contact-popup-text"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-[28px] font-bold">{text.contact}</h2>
                <button
                  autoFocus
                  type="button"
                  aria-label={text.close}
                  className="cursor-pointer text-sm text-contact-close-icon hover:text-contact-popup-text transition-colors duration-150"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-3 text-sm sm:text-base md:text-lg text-contact-link">
                <a
                  href="https://mail.google.com/mail/?extsrc=mailto&url=mailto%3Amusabudaqov6%40gmail.com"
                  target="_blank"
                  className="hover:underline"
                >
                  musabudaqov6@gmail.com
                </a>
                <a
                  href="https://wa.me/994504753403"
                  target="_blank"
                  className="hover:underline"
                >
                  WhatsApp +994 50 475 34 03
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
