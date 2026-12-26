import { Plus } from "lucide-react";
import { useState, useContext, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { LanguageContext } from "../context/LanguageContext";
import {
  createRoomTranslations,
  homeHero,
  legalHeadings,
} from "../data/translations";

export default function CreateRoom() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext)!;
  const text = createRoomTranslations[language];
  const legal = legalHeadings[language];

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);

    const roomDetails = {
      name: form.get("name"),
      nickname: form.get("nickname"),
      capacity: Number(form.get("capacity")),
    };

    fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(roomDetails),
    })
      .then((response) =>
        response.json().catch(() => {
          throw new Error(
            `Could not create the room (HTTP ${response.status}).`,
          );
        }),
      )
      .then((data) => {
        if (data.message) {
          throw new Error(data.message);
        }
        sessionStorage.setItem(
          `memberToken-room-${data.roomId}`,
          data.memberToken,
        );
        navigate(`/room/${data.roomId}`);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  return (
    <main className="w-9/10 lg:w-230 mx-auto my-6 md:my-11 overflow-hidden rounded-xl border border-default-border bg-home-card-background grid md:grid-cols-[2fr_3fr]">
      <div className="relative aspect-video md:aspect-auto">
        <img
          src="/cinema-seats-close-up.png"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="p-6 sm:p-8 lg:p-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {text.title}
        </h1>
        <p className="mt-2 text-description-text">{text.description}</p>

        <form className="mt-6 grid gap-5" onSubmit={(e) => handleSubmit(e)}>
          <label className="grid gap-2 text-sm font-semibold">
            {text.roomName}
            <input
              className="room-input"
              placeholder={text.roomPlaceholder}
              maxLength={64}
              required
              name="name"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            {text.groupSize}
            <select className="room-input" defaultValue="4" name="capacity">
              {text.groupOptions.map((label, index) => (
                <option key={index + 2} value={index + 2}>
                  {label}
                </option>
              ))}
            </select>
            <small className="text-xs font-normal text-description-text">
              {text.groupHint}
            </small>
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            {text.nickname}
            <input
              className="room-input"
              placeholder={text.nicknamePlaceholder}
              autoComplete="nickname"
              maxLength={32}
              required
              name="nickname"
            />
          </label>

          <p className="text-xs text-description-text">
            {text.agreement.beforeTerms}
            <Link to="/legal#terms" className="underline">
              {legal.terms}
            </Link>
            {text.agreement.afterTerms}
            <Link to="/legal#privacy" className="underline">
              {legal.privacy}
            </Link>
            .
          </p>
          {error && (
            <p role="alert" className="text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-md bg-main-button-background px-5 py-3 text-sm font-semibold text-main-button-text enabled:hover:scale-105 enabled:active:scale-95 transition-transform duration-200 disabled:opacity-70"
            disabled={loading}
          >
            <Plus size={19} aria-hidden="true" />
            {loading ? text.creating : homeHero[language].createRoom}
          </button>
        </form>
      </div>
    </main>
  );
}
