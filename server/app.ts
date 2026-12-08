import cors from "cors";
import express from 'express'
import { randomUUID } from "node:crypto";

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

type Member = {
    nickname: string;
    token: string;
    isAdmin: boolean;
};

type Room = {
    id: string;
    name: string;
    capacity: number;
    members: Member[];
};

const rooms = new Map<string, Room>();

app.get('/api/health', (req, res) => {
    return res.json({ status: "ok" })
})

app.post("/api/rooms", (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Send the room details." });
    }

    const { name, nickname, capacity } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ message: "Enter a valid room name." });
    }

    if (typeof nickname !== "string" || !nickname.trim()) {
        return res.status(400).json({ message: "Enter a valid nickname." });
    }

    if (
        typeof capacity !== "number" ||
        !Number.isInteger(capacity) ||
        capacity < 2 ||
        capacity > 5
    ) {
        return res.status(400).json({ message: "Choose a number between 2 and 5." });
    }

    const host = {
        nickname: nickname.trim(),
        token: randomUUID(),
        isAdmin: true,
    };

    const room = {
        id: randomUUID(),
        name: name.trim(),
        capacity,
        members: [host],
    };

    rooms.set(room.id, room);

    return res.status(201).json({
        roomId: room.id,
        memberToken: host.token,
    });
});

app.post("/api/rooms/:roomId/join", (req, res) => {
    const room = rooms.get(req.params.roomId);

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    if (!req.body) {
        return res.status(400).json({ message: "Enter your nickname." });
    }

    const { nickname } = req.body;

    if (typeof nickname !== "string" || !nickname.trim()) {
        return res.status(400).json({ message: "Enter a valid nickname." });
    }

    if (room.members.length >= room.capacity) {
        return res.status(409).json({ message: "This room is full." });
    }

    const member = {
        nickname: nickname.trim(),
        token: randomUUID(),
        isAdmin: false,
    };

    room.members.push(member);

    return res.status(201).json({
        roomId: room.id,
        memberToken: member.token,
    });
});

app.get("/api/rooms/:roomId", (req, res) => {
    const room = rooms.get(req.params.roomId);

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    const authorization = req.get("Authorization");

    const members = room.members.map((member) => ({
        nickname: member.nickname,
        isAdmin: member.isAdmin,
        isYou: authorization === "Bearer " + member.token,
    }));

    return res.json({
        roomId: room.id,
        name: room.name,
        capacity: room.capacity,
        members,
    });
});

app.listen(3001, () => {
    console.log('server running on http://localhost:3001')
})