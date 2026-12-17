import { useState } from "react";
import { useNavigate } from "react-router";

type LeaveRoomButtonProps = {
  roomId: string;
  isAdmin: boolean;
};

export default function LeaveRoomButton({
  roomId,
  isAdmin,
}: LeaveRoomButtonProps) {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState("");

  function leaveRoom() {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setError("Your room session is missing.");
      return;
    }

    setError("");
    setLeaving(true);

    fetch(`http://localhost:3001/api/rooms/${roomId}/members/me`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) throw new Error(data.message);

        sessionStorage.removeItem(`memberToken-room-${roomId}`);
        sessionStorage.removeItem(`votedMember-room-${roomId}`);
        navigate("/");
      })
      .catch((error) => setError(error.message))
      .finally(() => setLeaving(false));
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={leaveRoom}
        disabled={isAdmin || leaving}
        className="w-full rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition enabled:hover:bg-red-100 enabled:active:scale-95 disabled:opacity-50 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300 dark:enabled:hover:bg-red-950/70"
      >
        {leaving ? "Leaving..." : "Leave Room"}
      </button>

      {isAdmin && (
        <p className="mt-2 text-sm text-description-text">
          Transfer admin status before leaving.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
