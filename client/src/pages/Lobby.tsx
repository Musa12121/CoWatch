import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Link2, Copy, Armchair, Trash2 } from "lucide-react";

type Member = {
  nickname: string;
  isAdmin: boolean;
  isYou: boolean;
};

type Room = {
  roomId: string;
  name: string;
  capacity: number;
  members: Member[];
};

export default function Lobby() {
  const { roomId } = useParams();
  const [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    let timerId: number | undefined;
    function infoFetch() {
      const token = sessionStorage.getItem(`memberToken-room-${roomId}`);
      fetch(`http://localhost:3001/api/rooms/${roomId}`, {
        headers: token ? { Authorization: "Bearer " + token } : {},
      })
        .then((response) => response.json())
        .then((data) => {
          if (!active) return;
          if (data.message) {
            throw new Error(data.message);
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

  const admin = room?.members.find((member) => member.isAdmin);

  function copyInvite() {
    navigator.clipboard
      .writeText(inviteLink)
      .then(() => setCopied(true))
      .catch(() => {
        setCopied(false);
      });
  }

  if (error) {
    return (
      <p role="alert" className="text-red-500">
        {error}
      </p>
    );
  }

  if (!room) {
    return <p>Loading room...</p>;
  }

  const inviteLink = `${window.location.origin}/room/${room.roomId}/join`;
  const joinedPercentage = (room.members.length / room.capacity) * 100;
  return (
    <main className="mx-auto w-9/10 py-8">
      <h1 className="text-3xl font-bold">{room.name}</h1>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-default-border bg-home-card-background p-6 sm:p-8 lg:p-10">
          <div className="grid size-11 place-items-center rounded-lg border border-catalog-selected-tab-border bg-catalog-selected-tab-background text-page-link">
            <Link2 size={22} aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            Invite your crew
          </h2>

          <p className="mt-2 text-description-text">
            Share this link with your friends. Suggestions open as soon as
            everyone joins.
          </p>

          <label
            htmlFor="invite-link"
            className="mt-7 mb-2 block text-sm font-semibold"
          >
            Invitation link
          </label>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="invite-link"
              className="room-input h-11.5 py-0 text-sm"
              value={inviteLink}
              onFocus={(event) => event.currentTarget.select()}
              readOnly
            />

            <button
              type="button"
              onClick={copyInvite}
              className="inline-flex h-11.5 shrink-0 items-center justify-center gap-2 rounded-md border border-navbar-control-border bg-navbar-control-background px-3.5 text-sm font-semibold hover:bg-catalog-selected-tab-background"
            >
              <Copy size={17} aria-hidden="true" />
              {copied ? "Copied" : "Copy Link"}
            </button>
          </div>
        </section>

        <aside className="rounded-xl border border-default-border bg-home-card-background p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Armchair size={20} className="text-page-link" aria-hidden="true" />
            Your crew
          </h2>
          <p className="mt-3 text-sm text-description-text">
            {room.members.length}/{room.capacity} members joined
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
            {room.members.map((member, index) => (
              <li
                key={index}
                className="flex items-center gap-2.5 py-3 text-sm"
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-catalog-selected-tab-background font-semibold text-page-link"
                  aria-hidden="true"
                >
                  {Array.from(member.nickname)[0]}
                </span>

                <div>
                  <strong>{member.nickname}</strong>
                  {member.isYou && (
                    <small className="ml-1 text-description-text">(you)</small>
                  )}
                  {member.isAdmin && <span> · Admin</span>}
                </div>
              </li>
            ))}
          </ul>
          {admin?.isYou && (
            <button
              type="button"
              className="mt-4 flex h-11.5 w-full items-center justify-center gap-2 rounded-md border border-navbar-control-border bg-navbar-control-background px-4 text-sm font-semibold text-page-link"
            >
              <Trash2 size={16} aria-hidden="true" />
              Delete Room
            </button>
          )}
        </aside>
      </div>
    </main>
  );
}
