import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { Trash2 } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";
import { roomActionTranslations } from "../data/translations";

export default function DeleteRoomButton({ roomId }: { roomId: string }) {
  const navigator = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { language } = useContext(LanguageContext)!;
  const text = roomActionTranslations[language];

  function deleteRoom() {
    const token = sessionStorage.getItem(`memberToken-room-${roomId}`);

    if (!token) {
      setError(text.mustBeAdminToDelete);
      return;
    }

    setError("");
    setDeleting(true);

    fetch(`/api/rooms/${roomId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          throw new Error(data.message);
        }

        sessionStorage.removeItem(`memberToken-room-${roomId}`);
        sessionStorage.removeItem(`votedMember-room-${roomId}`);
        navigator("/");
      })
      .catch((error) => setError(error.message))
      .finally(() => setDeleting(false));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          dialogRef.current!.showModal();
        }}
        className="group mt-4 px-4 flex h-11.5 w-full items-center justify-center gap-2 rounded-md border border-navbar-control-border bg-navbar-control-background  text-sm font-semibold text-page-link hover:border-red-500 hover:text-red-700 dark:hover:text-red-400 transition-transform duration-300 active:scale-97"
      >
        <Trash2
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 pointer-fine:group-hover:-rotate-12"
        />
        {text.deleteRoom}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={text.confirmRoomDeletion}
        onCancel={(event) => {
          if (deleting) event.preventDefault();
        }}
        className="w-full h-full max-h-none max-w-none bg-transparent backdrop:bg-black/45"
      >
        <div className="grid h-full place-items-center">
          <div className="w-9/10 rounded-xl border border-default-border bg-catalog-card-background p-6 text-page-text sm:w-100">
            <h2 className="text-xl font-semibold">{text.areYouSure}</h2>
            <p className="mt-2 text-sm text-description-text">
              {text.deleteRoomDescription}
            </p>

            {error && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => dialogRef.current!.close()}
                className="rounded-md border border-default-border px-4 py-2 text-sm font-semibold transition-colors enabled:hover:bg-page-text/10 disabled:opacity-70"
              >
                {text.cancel}
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={deleteRoom}
                className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-all enabled:hover:bg-red-800 disabled:opacity-70"
              >
                {deleting ? text.deletingRoom : text.deleteRoom}
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
