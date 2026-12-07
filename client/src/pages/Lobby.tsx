import { useEffect, useState } from "react";
import { useParams } from "react-router";

type Member = {
  nickname: string;
  isAdmin: boolean;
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

  useEffect(() => {
    fetch(`http://localhost:3001/api/rooms/${roomId}`)
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          throw new Error(data.message);
        }

        setRoom(data);
      })
      .catch((error) => setError(error.message));
  }, [roomId]);

  if (error) {
    return <p role="alert" className="text-red-500">
      {error}
    </p>;
  }

  if (!room) {
    return <p>Loading room...</p>;
  }

  return (
    <main className="mx-auto w-9/10 py-8">
      <h1 className="text-3xl font-bold">{room.name}</h1>

      <p>
        {room.members.length} / {room.capacity} members
      </p>

      <ul className="mt-4">
        {room.members.map((member, index) => (
          <li key={index}>
            {member.nickname} {member.isAdmin && <span>· Admin</span>}
          </li>
        ))}
      </ul>
    </main>
  );
}
