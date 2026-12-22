import { useRef } from "react";
import { useContext, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import { LanguageContext } from "../context/LanguageContext";
import {
  createRoomTranslations,
  joinRoomPageTranslations,
  translations,
} from "../data/translations";

export default function JoinRoomPage() {
  const nicknameInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext)!;
  const text = joinRoomPageTranslations[language];

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const nickname = form.get("nickname");

    fetch(`/api/rooms/${roomId}/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nickname }),
    })
      .then((response) => response.json())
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
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }

  return (
    <main className="mx-auto my-8 w-11/12 rounded-xl border border-default-border bg-home-card-background p-6 sm:w-108">
      <h1 className="text-3xl font-bold">{translations[language].joinTitle}</h1>

      <form className="mt-6 grid gap-4" onSubmit={(e) => handleSubmit(e)}>
        <label className="grid gap-2 text-sm font-semibold">
          {createRoomTranslations[language].nickname}
          <input
            className="room-input"
            name="nickname"
            autoComplete="nickname"
            maxLength={32}
            required
            ref={nicknameInput}
          />
        </label>

        {error && (
          <p role="alert" className="text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="rounded-md bg-main-button-background px-5 py-3 font-semibold text-main-button-text transition-all enabled:hover:bg-main-button-background/85 enabled:hover:scale-[1.02] disabled:opacity-70"
          disabled={loading}
        >
          {loading ? text.joiningRoom : text.joinRoom}
        </button>
      </form>
    </main>
  );
}
