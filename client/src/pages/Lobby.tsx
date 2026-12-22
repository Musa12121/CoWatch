import { useEffect, useState, useContext, type SubmitEvent } from "react";
import { useParams, Link } from "react-router";
import { Link2, Copy, Armchair, CircleCheck, LoaderCircle } from "lucide-react";
import movies from "../data/movies";
import DeleteRoomButton from "../components/DeleteRoomButton";
import LeaveRoomButton from "../components/LeaveRoomButton";
import confetti from "canvas-confetti";
import { LanguageContext } from "../context/LanguageContext";
import { lobbyTranslations } from "../data/translations";

type Member = {
  id: string;
  nickname: string;
  isAdmin: boolean;
  isYou: boolean;
  hasSuggested: boolean;
};

type Room = {
  roomId: string;
  name: string;
  capacity: number;
  members: Member[];
  phase: "waiting" | "suggesting" | "voting" | "result";
  suggestions: Suggestion[];
  winnerMovieId: number | null;
  isPlaying: boolean;
  playbackPosition: number;
};

type Suggestion = {
  memberId: string;
  movieId: number;
  nickname: string;
  isOwnPick: boolean;
};

const roomSteps = ["waiting", "suggesting", "voting", "result"] as const;

const suggestionMovies = movies.filter((movie) => movie.isHosted);

export default function Lobby() {
  const { roomId } = useParams();
  const [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [pickError, setPickError] = useState("");
  const [loading, setLoading] = useState(false);
  const [voteError, setVoteError] = useState("");
  const [votedMemberId, setVotedMemberId] = useState<string | null>(
    sessionStorage.getItem(`votedMember-room-${roomId}`),
  );
  const [pendingVoteId, setPendingVoteId] = useState<string | null>(null);
  const [loadingAdminTransfer, setLoadingAdminTransfer] = useState(false);
  const [transferError, setTransferError] = useState("");
  const [kickError, setKickError] = useState("");
  const [kickingMemberId, setKickingMemberId] = useState<string | null>(null);
  const loadingKick = kickingMemberId !== null;
  const { language } = useContext(LanguageContext)!;
  const text = lobbyTranslations[language];

  useEffect(() => {
    let active = true;
    let timerId: number | undefined;
    function infoFetch() {
      const token = sessionStorage.getItem(`memberToken-room-${roomId}`);
      fetch(`/api/rooms/${roomId}`, {
        headers: token ? { Authorization: "Bearer " + token } : {},
      })
        .then((response) => response.json())
        .then((data) => {
          if (!active) return;
          if (data.message) {
            throw new Error(data.message);
          }

          if (data.phase === "waiting" || data.phase === "suggesting") {
            sessionStorage.removeItem(`votedMember-room-${roomId}`);
            setVotedMemberId(null);
          }

          setRoom(data);
          setError("");
        })
        .catch((error) => {
          if (active) {
            setError(error.message);
          }
        })
        .finally(() => {
          if (active) {
            timerId = setTimeout(infoFetch, 2000);
          }
        });
    }

    infoFetch();

    return () => {
      active = false;
      clearTimeout(timerId);
    };
  }, [roomId]);

  const phase = room?.phase;

  useEffect(() => {
    if (phase === "result") {
      confetti({ particleCount: 50 });
    }
  }, [phase]);

  function transferAdmin(memberId: string) {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setTransferError("Your need to join a room.");
      return;
    }

    setLoadingAdminTransfer(true);
    setTransferError("");

    fetch(`/api/rooms/${roomId}/admin`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ memberId }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);
      })
      .catch((error) => {
        setTransferError(error.message ?? text.transferAdminFailed);
      })
      .finally(() => setLoadingAdminTransfer(false));
  }

  function kickMember(memberId: string) {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setKickError(text.missingRoomSession);
      return;
    }

    setKickingMemberId(memberId);
    setKickError("");

    fetch(`/api/rooms/${roomId}/members/${memberId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);
      })
      .catch((error) => setKickError(error.message))
      .finally(() => setKickingMemberId(null));
  }

  function copyInvite() {
    navigator.clipboard
      .writeText(inviteLink)
      .then(() => setCopied(true))
      .catch(() => {
        setCopied(false);
      });
  }

  function submitPick(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setPickError("");

    const form = new FormData(e.currentTarget);
    const movieId = Number(form.get("movieId"));
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setPickError(text.joinBeforeSubmittingPick);
      return;
    }

    setLoading(true);

    fetch(`/api/rooms/${roomId}/suggestions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ movieId }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          throw new Error(data.message);
        }
      })
      .catch((error) => setPickError(error.message))
      .finally(() => setLoading(false));
  }

  function submitVote(memberId: string) {
    setVoteError("");

    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setVoteError(text.joinBeforeVoting);
      return;
    }

    setPendingVoteId(memberId);

    fetch(`/api/rooms/${roomId}/votes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ memberId }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          throw new Error(data.message);
        }

        sessionStorage.setItem(`votedMember-room-${roomId}`, memberId);
        setVotedMemberId(memberId);
      })
      .catch((error) => setVoteError(error.message))
      .finally(() => setPendingVoteId(null));
  }

  if (error) {
    return (
      <p role="alert" className="text-red-500">
        {error}
      </p>
    );
  }

  if (!room) {
    return (
      <div role="status" className="flex justify-center py-16">
        <LoaderCircle
          size={40}
          className="animate-spin text-page-link"
          aria-hidden="true"
        />
        <span className="sr-only">{text.loadingRoom}</span>
      </div>
    );
  }

  const winningMovie = movies.find((movie) => movie.id === room.winnerMovieId);
  const movieUrl = winningMovie?.watchUrl[0];

  const currentMember = room.members.find((member) => member.isYou);
  if (!currentMember) return <p>{text.joinThisRoom}</p>;

  const admin = room?.members.find((member) => member.isAdmin);

  const inviteLink = `${window.location.origin}/room/${room.roomId}/join`;
  const joinedPercentage = (room.members.length / room.capacity) * 100;

  return (
    <main className="mx-auto w-9/10 py-8">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {room.name}
      </h1>
      <ol
        aria-label={text.roomProgress}
        className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-b border-default-border pb-5 text-sm"
      >
        {roomSteps.map((step, index) => {
          const isActive = room.phase === step;

          return (
            <li
              key={step}
              aria-current={isActive ? "step" : undefined}
              className={`flex items-center gap-2 ${
                isActive ? "text-page-link" : "text-description-text"
              }`}
            >
              <span
                className={`grid size-5 place-items-center rounded-full border text-xs ${
                  isActive
                    ? "border-catalog-selected-tab-border bg-catalog-selected-tab-background"
                    : "border-navbar-control-border"
                }`}
              >
                {index + 1}
              </span>

              {text.steps[step]}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        {room.phase === "waiting" && (
          <section className="rounded-xl border border-default-border bg-home-card-background p-6 sm:p-8 lg:p-10">
            <div className="grid size-11 place-items-center rounded-lg border border-catalog-selected-tab-border bg-catalog-selected-tab-background text-page-link">
              <Link2 size={22} aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              {text.inviteTitle}
            </h2>

            <p className="mt-2 text-description-text">
              {text.inviteDescription}
            </p>

            <label
              htmlFor="invite-link"
              className="mt-7 mb-2 block text-sm font-semibold"
            >
              {text.invitationLink}
            </label>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="invite-link"
                className="room-input h-11.5 py-0 text-sm"
                value={inviteLink}
                onFocus={(e) => e.currentTarget.select()}
                readOnly
              />

              <button
                type="button"
                onClick={copyInvite}
                className="inline-flex h-11.5 shrink-0 items-center justify-center gap-2 rounded-md border border-navbar-control-border bg-navbar-control-background px-3.5 text-sm font-semibold hover:bg-catalog-selected-tab-background"
              >
                <Copy size={17} aria-hidden="true" />
                {copied ? text.copied : text.copyLink}
              </button>
            </div>
          </section>
        )}

        {room.phase === "suggesting" && (
          <section className="rounded-xl border border-default-border bg-home-card-background p-6 sm:p-8 lg:px-10 lg:py-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {text.suggestMovie}
            </h2>
            {currentMember?.hasSuggested && (
              <div
                role="status"
                className="mt-5 flex items-center gap-3 rounded-lg border border-[#bdcebd] bg-[#e8f2e9] p-4.5 text-[#274f37] dark:border-[#314737] dark:bg-[#19251f] dark:text-[#a1d3b3]"
              >
                <CircleCheck
                  size={22}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <strong>{text.suggestionSubmitted}</strong>
                  <p className="mt-1 text-sm text-[#315c43] dark:text-[#b3c2b8]">
                    {text.waitingForSuggestions}
                  </p>
                </div>
              </div>
            )}

            {!currentMember?.hasSuggested && (
              <>
                <p className="mt-2 text-description-text">
                  {text.suggestionInstructions}
                </p>
                <form className="mt-8 grid gap-5" onSubmit={submitPick}>
                  <label className="grid gap-2 text-sm font-semibold">
                    {text.movie}
                    <select
                      name="movieId"
                      className="room-input"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        {text.chooseMovie}
                      </option>
                      {suggestionMovies.map((movie) => (
                        <option key={movie.id} value={movie.id}>
                          {movie.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  {pickError && (
                    <p role="alert" className="text-sm text-red-500">
                      {pickError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="justify-self-start rounded-md bg-main-button-background px-4 py-3 text-sm font-semibold text-main-button-text in-button-text transition-all enabled:hover:bg-main-button-background/85 enabled:hover:scale-[1.02] disabled:opacity-70 enabled:active:scale-95"
                    disabled={loading}
                  >
                    {loading ? text.submittingPick : text.submitPick}
                  </button>
                </form>
              </>
            )}
          </section>
        )}

        {room.phase === "voting" && (
          <section className="rounded-xl border border-default-border bg-home-card-background p-6 sm:p-8 lg:p-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {text.voteForMovie}
            </h2>
            {voteError && (
              <p role="alert" className="mt-2 text-red-500">
                {voteError}
              </p>
            )}

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {room.suggestions.map((suggestion) => {
                const suggestedMovie = movies.find(
                  (movie) => movie.id === suggestion.movieId,
                );

                if (!suggestedMovie) return null;
                const isVotedPick = votedMemberId === suggestion.memberId;

                return (
                  <li
                    key={suggestion.memberId}
                    className={`rounded-lg border p-4 ${
                      isVotedPick
                        ? "border-[#bdcebd] bg-[#e8f2e9] text-[#274f37] dark:border-[#314737] dark:bg-[#19251f] dark:text-[#a1d3b3]"
                        : "border-default-border bg-navbar-control-background"
                    }`}
                  >
                    <h3 className="text-lg font-semibold">
                      {suggestedMovie.name}
                    </h3>
                    <p className="mt-1 text-sm text-description-text">
                      {text.suggestedBy} {suggestion.nickname}{" "}
                    </p>
                    {suggestion.isOwnPick && (
                      <p className="mt-2 text-sm font-semibold text-page-link">
                        {text.yourPick}
                      </p>
                    )}
                    {!suggestion.isOwnPick && (
                      <button
                        type="button"
                        onClick={() => submitVote(suggestion.memberId)}
                        disabled={
                          pendingVoteId !== null || votedMemberId !== null
                        }
                        className={`mt-3 rounded-md px-4 py-2 text-sm font-semibold ${
                          isVotedPick
                            ? "bg-emerald-700 text-white dark:bg-emerald-300 dark:text-emerald-950"
                            : "bg-main-button-background text-main-button-text transition-all enabled:hover:bg-main-button-background/85 disabled:opacity-70"
                        }`}
                      >
                        {isVotedPick
                          ? text.voted
                          : pendingVoteId === suggestion.memberId
                            ? text.submittingVote
                            : text.vote}{" "}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {room.phase === "result" && (
          <section className="rounded-xl border border-default-border bg-home-card-background p-6 sm:p-8">
            <p className="text-sm font-semibold text-page-link">
              {text.winner}
            </p>
            <h2 className="mt-2 text-3xl font-bold">{winningMovie?.name}</h2>
            {movieUrl && (
              <Link
                to={`/room/${room.roomId}/watch`}
                className="mt-4 inline-block rounded-md bg-main-button-background px-4 py-2 font-semibold text-main-button-text"
              >
                {text.startWatching}
              </Link>
            )}
          </section>
        )}

        <aside className="rounded-xl border border-default-border bg-home-card-background p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Armchair size={20} className="text-page-link" aria-hidden="true" />
            {text.crew}
          </h2>
          <p className="mt-3 text-sm text-description-text">
            {room.members.length}/{room.capacity} {text.membersJoined}
          </p>

          <div
            className="mt-2 h-1 overflow-hidden rounded-full bg-default-border"
            aria-hidden="true"
          >
            <div
              className="h-full bg-main-button-background"
              style={{ width: `${joinedPercentage}%` }}
            />
          </div>

          <ul className="mt-3 divide-y divide-default-border">
            {room.members.map((member) => (
              <li
                key={member.id}
                className="grid grid-cols-[1fr_auto] items-center gap-2.5 py-3 text-sm "
              >
                <div className="flex items-center gap-4">
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-catalog-selected-tab-background font-semibold text-page-link"
                    aria-hidden="true"
                  >
                    {member.nickname[0].toUpperCase()}
                  </span>
                  <strong className="break-all">
                    {member.nickname}{" "}
                    {member.isYou && (
                      <small className="ml-1 text-description-text">
                        ({text.you})
                      </small>
                    )}
                  </strong>

                  {member.isAdmin && <span> · {text.admin}</span>}
                </div>

                <div className="flex items-center gap-2">
                  {member.hasSuggested && (
                    <CircleCheck
                      size={16}
                      className="ml-1 text-emerald-700 dark:text-emerald-300"
                      role="img"
                      aria-label={text.suggestionSubmitted}
                    />
                  )}

                  {currentMember?.isAdmin && !member.isYou && (
                    <>
                      <button
                        type="button"
                        disabled={loadingAdminTransfer || loadingKick}
                        onClick={() => transferAdmin(member.id)}
                        className="rounded-md border border-navbar-control-border px-3 py-2 font-semibold text-page-link hover:bg-navbar-control-background disabled:opacity-50"
                      >
                        {text.makeAdmin}
                      </button>
                      <button
                        type="button"
                        disabled={loadingKick || loadingAdminTransfer}
                        onClick={() => kickMember(member.id)}
                        className="rounded-md border border-navbar-control-border px-3 py-2 text-red-600 transition-colors enabled:hover:bg-red-500/10 disabled:opacity-50"
                      >
                        {kickingMemberId === member.id
                          ? text.kicking
                          : text.kick}
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {transferError && <p role="alert">{transferError}</p>}
          {kickError && <p role="alert">{kickError}</p>}
          <LeaveRoomButton
            roomId={room.roomId}
            isAdmin={currentMember.isAdmin}
          />
          {admin?.isYou && <DeleteRoomButton roomId={room.roomId} />}
        </aside>
      </div>
    </main>
  );
}
