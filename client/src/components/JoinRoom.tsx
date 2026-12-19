import { Ticket, X, Link2 } from "lucide-react";
import { useRef } from "react";
import { translations } from "../data/translations";
import { useContext, useState,type SubmitEvent } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { useNavigate } from "react-router";

export default function JoinRoom() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { language } = useContext(LanguageContext)!;
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const text = translations[language];

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const invite = String(form.get("invite") || "").trim();

    const linkStart = window.location.origin + "/room/";
    const roomId = invite.replace(linkStart, "").replace("/join", "");

    if (roomId.length !== 36 || roomId.includes("/")) {
      setError("Enter a valid room link or ID.");
      return;
    }

    dialogRef.current?.close();
    navigate(`/room/${encodeURIComponent(roomId)}/join`);
    setError("");
  }

  return (
    <>
      <button
        type="button"
        className="flex h-10 items-center gap-2 rounded-sm border border-navbar-control-border bg-navbar-control-background px-4 text-sm font-semibold transition-colors duration-100 hover:bg-catalog-selected-tab-background"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Ticket size={17} aria-hidden="true" className="hidden sm:block" />
        {text.joinRoom}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={text.joinTitle}
        className="relative m-auto w-11/12 sm:w-108 rounded-xl border border-default-border bg-catalog-card-background p-8 text-page-text shadow-[0_6px_20px_#0002] backdrop:backdrop-blur-xs"
      >
        <button
          type="button"
          aria-label={text.close}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-md text-description-text hover:bg-[#e9dfcd] dark:hover:bg-[#3d3830]"
          onClick={() => dialogRef.current?.close()}
        >
          <X aria-hidden="true" />
        </button>

        <div className="mb-4.5 grid size-11.25 place-items-center rounded-[3px] border border-catalog-selected-tab-border bg-catalog-selected-tab-background text-page-link dark:border-[#805b35] dark:bg-[#4b3522]">
          <Ticket aria-hidden="true" />
        </div>

        <h2 className="font-sans text-3xl sm:text-4xl xl:text-5xl leading-tight tracking-tighter">
          {text.joinTitle}
        </h2>
        <p className="mt-2.5 leading-relaxed text-description-text">
          {text.joinHint}
        </p>

        <form
          className="mt-6.5 grid gap-5"
          onSubmit={e=>handleSubmit(e)}
        >
          <label className="grid gap-2 text-sm font-semibold">
            {text.inviteLabel}
            <input
              required
              placeholder={text.invitePlaceholder}
              className="w-full rounded-md border border-catalog-filter-border bg-catalog-filter-background px-3 py-3 text-base font-normal placeholder:text-description-text focus:outline-2 focus:outline-page-link"
              name="invite"
            />
          </label>

          {error && <p role="alert" className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="flex h-11.5 w-full items-center justify-center gap-2 rounded-sm bg-main-button-background px-5 text-sm font-semibold text-main-button-text hover:bg-[#69400f] dark:hover:bg-[#dfac5f]"
          >
            <Link2 size={18} aria-hidden="true" />
            {text.openRoom}
          </button>
        </form>
      </dialog>
    </>
  );
}
