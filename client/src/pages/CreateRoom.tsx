import { Clapperboard, Plus } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";

export default function CreateRoom() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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

    fetch("http://localhost:3001/api/rooms", {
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
          src="/cinema-seats.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="p-6 sm:p-8 lg:p-12">
        <div className="mb-4 hidden md:grid size-12 place-items-center rounded-lg border border-catalog-selected-tab-border bg-catalog-selected-tab-background text-page-link">
          <Clapperboard size={23} aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Create a room
        </h1>
        <p className="mt-2 text-description-text">
          Set up movie night and invite your friends.
        </p>

        <form className="mt-6 grid gap-5" onSubmit={(e) => handleSubmit(e)}>
          <label className="grid gap-2 text-sm font-semibold">
            Room name
            <input
              className="room-input"
              placeholder="Friday Night Movies"
              maxLength={64}
              required
              name="name"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Number of members (including yourself)
            <select className="room-input" defaultValue="4" name="capacity">
              {Array.from({ length: 4 }, (_, index) => {
                const count = index + 2;
                return (
                  <option key={count} value={count}>
                    {count} members
                  </option>
                );
              })}
            </select>
            <small className="text-xs font-normal text-description-text">
              Everyone must join the room before you can start picking movies.
            </small>
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Your nickname
            <input
              className="room-input"
              placeholder="What should we call you?"
              autoComplete="nickname"
              maxLength={32}
              required
              name="nickname"
            />
          </label>

          <p className="text-xs text-description-text">
            By creating a room, you agree to the{" "}
            <Link to="/legal#terms" className="underline">
              Terms of Service
            </Link>
            . Read the{" "}
            <Link to="/legal#privacy" className="underline">
              Privacy Notice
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
            {loading ? "Creating room..." : "Create Room"}
          </button>
        </form>
      </div>
    </main>
  );
}
