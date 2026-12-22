import { useContext, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  LoaderCircle,
  Play,
  Pause,
  Maximize,
  VolumeX,
  Volume1,
  Volume2,
} from "lucide-react";
import movies from "../data/movies";
import { filmCredits } from "../data/movieCredits";
import { LanguageContext } from "../context/LanguageContext";
import { lobbyTranslations, watchRoomTranslations } from "../data/translations";

type WatchRoom = {
  name: string;
  phase: string;
  winnerMovieId: number | null;
  members: { isYou: boolean; isAdmin: boolean }[];
  isPlaying: boolean;
  playbackPosition: number;
  jumpRequest: {
    id: string;
    requestedJumpTime: number;
    approvedByYou: boolean;
  } | null;
};

function formatJumpTime(seconds: number) {
  let secondsLeft = Math.floor(seconds);
  let hours = 0;
  let minutes = 0;

  while (secondsLeft >= 3600) {
    secondsLeft -= 3600;
    hours++;
  }

  while (secondsLeft >= 60) {
    secondsLeft -= 60;
    minutes++;
  }

  const hourText = String(hours).padStart(2, "0");
  const minuteText = String(minutes).padStart(2, "0");
  const secondText = String(secondsLeft).padStart(2, "0");

  return `${hourText}:${minuteText}:${secondText}`;
}

export default function WatchRoomPage() {
  const { roomId } = useParams();
  const [room, setRoom] = useState<WatchRoom | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [previousRoomId, setPreviousRoomId] = useState(roomId);
  const [jumpVoteLoading, setJumpVoteLoading] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showCenterIcon, setShowCenterIcon] = useState(true);
  const [volume, setVolume] = useState(1);
  const centerIconTimer = useRef<number | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const requestedTime = useRef<number | null>(null);
  const waitingForJumpResult = useRef(false);
  const { language } = useContext(LanguageContext)!;
  const text = watchRoomTranslations[language];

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
      const shouldSyncJump = waitingForJumpResult.current;
      fetch(`/api/rooms/${roomId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal: controller.signal,
      })
        .then((response) => response.json())
        .then((data) => {
          if (controller.signal.aborted) return;
          if (data.message) throw new Error(data.message);
          setRoom(data);
          if (shouldSyncJump) {
            const video = videoRef.current;

            if (video) {
              video.pause();
              if (video.currentTime !== data.playbackPosition) {
                video.currentTime = data.playbackPosition;
              }
            }

            waitingForJumpResult.current = Boolean(data.jumpRequest);
          }
        })
        .catch((error) => {
          if (!controller.signal.aborted) setError(error.message);
        })
        .finally(() => {
          if (controller.signal.aborted) return;
          setLoading(false);
          timerId = setTimeout(fetchFunction, 500);
        });
    }

    fetchFunction();

    return () => {
      controller.abort();
      clearTimeout(timerId);
      window.clearTimeout(centerIconTimer.current);
    };
  }, [roomId]);

  const currentMember = room?.members.find((member) => member.isYou);

  useEffect(() => {
    const video = videoRef.current;

    if (
      !video ||
      !room ||
      !currentMember ||
      currentMember.isAdmin ||
      !hasStarted
    ) {
      return;
    }

    const allowedDifference = room.isPlaying ? 1 : 0.1;

    if (
      Math.abs(video.currentTime - room.playbackPosition) > allowedDifference
    ) {
      video.currentTime = room.playbackPosition;
    }

    if (!room.isPlaying) {
      video.pause();
      return;
    }

    if (video.paused) {
      video.play().catch((error) => {
        if (error.name !== "AbortError")
          setError(text.resumeFailed);
      });
    }
  }, [room, currentMember, hasStarted, text.resumeFailed]);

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
    return <p role="alert">{error || text.roomUnavailable}</p>;

  if (!currentMember) {
    return <p>{text.joinBeforeWatching}</p>;
  }

  const winnerMovie = movies.find((movie) => movie.id === room?.winnerMovieId);
  const winnerCredit = filmCredits.find((item) => item.id === winnerMovie?.id);
  const movieUrl = winnerMovie?.watchUrl[0];

  if (!movieUrl) {
    return <p>{text.noMovieYet}</p>;
  }

  function savePlayback(isPlaying: boolean, playbackPosition: number) {
    if (!currentMember?.isAdmin) return;

    const token = sessionStorage.getItem("memberToken-room-" + roomId);
    if (!token) {
      setError(lobbyTranslations[language].missingRoomSession);
      return;
    }

    fetch(`/api/rooms/${roomId}/playback`, {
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

  function togglePlayback() {
    const video = videoRef.current;
    if (!video || jumpRequest || waitingForJumpResult.current) return;

    if (!video.paused) {
      video.pause();
      savePlayback(false, video.currentTime);
      return;
    }

    video
      .play()
      .then(() => savePlayback(true, video.currentTime))
      .catch(() => setError(text.playFailed));
  }

  const jumpRequest = room?.jumpRequest;

  function submitTimelineJump() {
    const position = requestedTime.current;
    requestedTime.current = null;

    if (position !== null) {
      requestJump(position);
    }
  }

  function requestJump(requestedJumpTime: number) {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token || jumpRequest) return;

    setError("");

    fetch(`/api/rooms/${roomId}/jump-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ requestedJumpTime }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);
        waitingForJumpResult.current = true;
        videoRef.current?.pause();
      })
      .catch((error) => setError(error.message));
  }

  function voteOnJump(approved: boolean) {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);
    if (!jumpRequest || !token) return;

    setJumpVoteLoading(true);
    setError("");

    fetch(
      `/api/rooms/${roomId}/jump-requests/${jumpRequest.id}/vote`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ approved }),
      },
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);
      })
      .catch((error) => setError(error.message))
      .finally(() => setJumpVoteLoading(false));
  }

  async function toggleFullscreen() {
    const player = videoRef.current?.parentElement;

    try {
      if (document.fullscreenElement === player) {
        await document.exitFullscreen();
      } else {
        await player!.requestFullscreen();
      }
    } catch {
      setError(text.fullscreenFailed);
    }
  }

  function showCenterIconBriefly() {
    window.clearTimeout(centerIconTimer.current);
    setShowCenterIcon(true);

    centerIconTimer.current = window.setTimeout(() => {
      setShowCenterIcon(false);
    }, 2500);
  }

  let VolumeIcon = Volume2;

  if (volume === 0) {
    VolumeIcon = VolumeX;
  } else if (volume < 0.5) {
    VolumeIcon = Volume1;
  }

  return (
    <main className="mx-auto w-9/10 py-8 sm:py-10">
      <Link
        to={`/room/${roomId}`}
        className="inline-block rounded-md border border-navbar-control-border bg-navbar-control-background px-5 py-3 text-sm font-semibold"
      >
        {text.backToRoom}
      </Link>

      <h1 className="mt-5 font-editorial text-4xl leading-tight sm:text-6xl">
        {winnerMovie.name}
      </h1>
      <p className="mt-1 text-description-text">{text.room}: {room?.name}</p>

      <div
        className="relative mt-6 aspect-video overflow-hidden rounded-lg border border-default-border bg-black [&:fullscreen]:border-0 [&:fullscreen]:rounded-none"
        onMouseMove={() => {
          if (isVideoPlaying) showCenterIconBriefly();
        }}
      >
        <video
          ref={videoRef}
          src={movieUrl}
          className="h-full w-full object-contain"
          controls={hasStarted && !currentMember.isAdmin}
          preload="none"
          playsInline
          onPlay={() => {
            setHasStarted(true);
            setIsVideoPlaying(true);
            showCenterIconBriefly();
          }}
          onPause={() => {
            setIsVideoPlaying(false);
          }}
          onDurationChange={(e) => {
            const length = e.currentTarget.duration;
            setDuration(Number.isFinite(length) ? length : 0);
          }}
          onTimeUpdate={(e) => {
            if (currentMember.isAdmin) {
              setVideoTime(e.currentTarget.currentTime);
            }
          }}
          onVolumeChange={(e) => setVolume(e.currentTarget.volume)}
        />

        {(currentMember.isAdmin || !hasStarted) && (
          <button
            type="button"
            aria-label={isVideoPlaying ? text.pauseMovie : text.playMovie}
            onClick={togglePlayback}
            disabled={Boolean(jumpRequest)}
            className="absolute inset-0 grid w-full cursor-pointer place-items-center disabled:cursor-default"
          >
            <span
              className={`grid size-14 place-items-center rounded-full bg-black/60 text-white sm:size-16 transition-opacity ${isVideoPlaying && !showCenterIcon ? "opacity-0" : "opacity-100"}`}
            >
              {isVideoPlaying ? (
                <Pause size={26} fill="white" aria-hidden="true" />
              ) : (
                <Play size={26} fill="white" aria-hidden="true" />
              )}
            </span>
          </button>
        )}

        {currentMember.isAdmin && (
          <div className="absolute left-0 bottom-0 z-10 w-full bg-black/70 px-4 py-2">
            <div className="mb-1 flex items-center gap-2 text-white">
              {hasStarted && (
                <button
                  type="button"
                  aria-label={isVideoPlaying ? text.pauseMovie : text.playMovie}
                  onClick={togglePlayback}
                  disabled={Boolean(jumpRequest)}
                  className="grid size-9 place-items-center rounded hover:bg-white/15 disabled:opacity-50"
                >
                  {isVideoPlaying ? (
                    <Pause size={18} fill="currentColor" aria-hidden="true" />
                  ) : (
                    <Play size={18} fill="currentColor" aria-hidden="true" />
                  )}
                </button>
              )}

              <input
                type="range"
                aria-label={text.requestJump}
                min={0}
                max={duration}
                step={0.1}
                value={Math.min(videoTime, duration)}
                disabled={Boolean(jumpRequest)}
                onChange={(e) => {
                  requestedTime.current = Number(e.currentTarget.value);
                }}
                onPointerUp={submitTimelineJump}
                onKeyUp={submitTimelineJump}
                onPointerCancel={() => {
                  requestedTime.current = null;
                }}
                className="flex-1"
              />

              <div className="flex shrink-0 items-center gap-1">
                <VolumeIcon size={18} aria-hidden="true" />
                <input
                  type="range"
                  aria-label={text.volume}
                  min={0}
                  max={1}
                  step={0.05}
                  defaultValue={1}
                  onChange={(e) => {
                    const video = videoRef.current;
                    if (video) video.volume = Number(e.currentTarget.value);
                  }}
                  className="w-16 accent-white"
                />
              </div>

              <button
                type="button"
                aria-label={text.toggleFullscreen}
                onClick={toggleFullscreen}
                className="grid size-9 place-items-center rounded hover:bg-white/15"
              >
                <Maximize size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {currentMember.isAdmin && (
        <div role="status">
          {jumpRequest && (
            <p className="mt-4 rounded-lg border border-default-border bg-home-card-background px-4 py-3 text-sm text-description-text">
              {text.jumpRequestSent}
            </p>
          )}
        </div>
      )}

      {jumpRequest && !currentMember.isAdmin && (
        <section className="mt-4 rounded-xl border border-default-border bg-home-card-background p-4 sm:p-6">
          <h2 className="text-lg font-semibold sm:text-xl">
            {text.jumpTo.replace("{time}", formatJumpTime(jumpRequest.requestedJumpTime))}
          </h2>

          {jumpRequest.approvedByYou ? (
            <p role="status" className="mt-2 text-sm text-description-text">
              {text.jumpAccepted}
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm text-description-text">
                {text.jumpNeedsApproval}
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  disabled={jumpVoteLoading}
                  onClick={() => voteOnJump(true)}
                  className="flex-1 rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-emerald-800 enabled:active:scale-95 disabled:opacity-50 sm:flex-none"
                >
                  {text.accept}
                </button>

                <button
                  type="button"
                  disabled={jumpVoteLoading}
                  onClick={() => voteOnJump(false)}
                  className="flex-1 rounded-md bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-red-800 enabled:active:scale-95 disabled:opacity-50 sm:flex-none"
                >
                  {text.reject}
                </button>
              </div>
              {jumpVoteLoading && (
                <p role="status" className="mt-2 text-sm text-description-text">
                  {text.sendingVote}
                </p>
              )}
            </>
          )}
        </section>
      )}

      {error && (
        <p role="alert" className="mt-3 text-red-500">
          {error}
        </p>
      )}

      {winnerCredit && (
        <details className="mt-4 text-sm text-description-text">
          <summary className="cursor-pointer">Credits</summary>
          <div className="mt-2">
            <a href={winnerCredit.source} className="underline">
              {winnerCredit.creditedTo}
            </a>
            {" · "}
            <a href={winnerCredit.licenseUrl} className="underline">
              {winnerCredit.license}
            </a>
          </div>
        </details>
      )}
    </main>
  );
}
