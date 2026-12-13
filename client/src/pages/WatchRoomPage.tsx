import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { LoaderCircle, Play } from "lucide-react";
import movies from "../data/movies";
import { filmCredits } from "../data/movieCredits";

type WatchRoom = {
  name: string;
  phase: string;
  winnerMovieId: number | null;
  members: { isYou: boolean; isAdmin: boolean }[];
  isPlaying: boolean;
  playbackPosition: number;
};

export default function WatchRoomPage() {
  const { roomId } = useParams();
  const [room, setRoom] = useState<WatchRoom | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [previousRoomId, setPreviousRoomId] = useState(roomId);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (roomId !== previousRoomId) {
    setPreviousRoomId(roomId);
    setRoom(null);
    setLoading(true);
    setError("");
    setHasStarted(false);
  }

  useEffect(() => {
    if (!roomId) return;

    const controller = new AbortController();
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);
    let timerId: number | undefined;

    function fetchFunction() {
      fetch(`http://localhost:3001/api/rooms/${roomId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal: controller.signal,
      })
        .then((response) => response.json())
        .then((data) => {
          if (controller.signal.aborted) return;
          if (data.message) throw new Error(data.message);
          setRoom(data);
        })
        .catch((error) => {
          if (!controller.signal.aborted) setError(error.message);
        })
        .finally(() => {
          if (controller.signal.aborted) return;
          setLoading(false);
          timerId = setTimeout(fetchFunction, 1000);
        });
    }

    fetchFunction();

    return () => {
      controller.abort();
      clearTimeout(timerId);
    };
  }, [roomId]);

  const currentMember = room?.members.find((member) => member.isYou);

  useEffect(() => {
  const video = videoRef.current;

  if (!video || !room || !currentMember || currentMember.isAdmin || !hasStarted) {
    return;
  }

  const allowedDifference = room.isPlaying ? 1 : 0.1;

  if (Math.abs(video.currentTime - room.playbackPosition) > allowedDifference) {
    video.currentTime = room.playbackPosition;
  }

  if (!room.isPlaying) {
    video.pause();
    return;
  }

  if (video.paused) {
    video.play().catch((error) => {
      if (error.name !== "AbortError") setError("Could not resume the movie.");
    });
  }

}, [room, currentMember, hasStarted]);

  if (loading) {
    return (
      <main className="mx-auto flex w-9/10 justify-center py-16">
        <LoaderCircle
          size={40}
          className="text-page-link animate-spin"
          aria-hidden="true"
        />
      </main>
    );
  }

  if (!loading && !room)
    return <p role="alert">{error || "Room unavailable."}</p>;

  if (!currentMember) {
    return <p>Join this room before watching.</p>;
  }

  const winnerMovie = movies.find((movie) => movie.id === room?.winnerMovieId);
  const winnerCredit = filmCredits.find((item) => item.id === winnerMovie?.id);
  const movieUrl = winnerMovie?.watchUrl[0];

  if (!movieUrl) {
    return <p>The room has no movie to watch yet.</p>;
  }

  function savePlayback(isPlaying: boolean, playbackPosition: number) {
    if (!currentMember?.isAdmin) return;

    const token = sessionStorage.getItem("memberToken-room-" + roomId);
    if (!token) {
      setError("Your room session is missing.");
      return;
    }

    fetch(`http://localhost:3001/api/rooms/${roomId}/playback`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isPlaying, playbackPosition }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);
        setError("");
      })
      .catch((error) => setError(error.message));
  }

  return (
    <main className="mx-auto w-9/10 py-8 sm:py-10">
      <Link
        to={`/room/${roomId}`}
        className="inline-block rounded-md border border-navbar-control-border bg-navbar-control-background px-5 py-3 text-sm font-semibold"
      >
        Back to room
      </Link>

      <h1 className="mt-5 font-editorial text-4xl leading-tight sm:text-6xl">
        {winnerMovie.name}
      </h1>
      <p className="mt-1 text-description-text">Room: {room?.name}</p>

      <div className="relative mt-6 aspect-video overflow-hidden rounded-lg border border-default-border bg-black">
        <video
          ref={videoRef}
          src={movieUrl}
          className="h-full w-full object-contain"
          controls={hasStarted}
          preload="none"
          playsInline
          onPlay={(event) => {
            setHasStarted(true);
            setError("");
            savePlayback(true, event.currentTarget.currentTime);
          }}
          onPause={(event) => {
            savePlayback(false, event.currentTarget.currentTime);
          }}
        />

        {!hasStarted && (
          <div className="absolute h-full inset-0 grid place-items-center">
            <button
              type="button"
              aria-label="Play movie"
              onClick={() =>
                videoRef.current!.play().catch(() => {
                  setError("Could not start the movie.");
                })
              }
              className="grid size-14 place-items-center rounded-full border border-white/25 bg-black/60 text-white hover:bg-white/15 sm:size-16"
            >
              <Play size={26} fill="white" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-red-500">
          {error}
        </p>
      )}

      {winnerCredit && (
        <details className="mt-4 text-sm text-description-text">
          <summary className="cursor-pointer">Credits</summary>
          <div className="mt-2">
            © Blender Foundation ·{" "}
            <a href={winnerCredit.source} className="underline">
              Project credits
            </a>
            {" · "}
            <a
              href={`https://creativecommons.org/licenses/by/${winnerCredit.license}/`}
              className="underline"
            >
              CC BY {winnerCredit.license}
            </a>
          </div>
        </details>
      )}
    </main>
  );
}
