import cors from "cors";
import express from 'express'
import { randomUUID, createHash } from "node:crypto";
import { prisma } from './db.js'

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

type Member = {
    id: string
    nickname: string;
    tokenHash: string;
    isAdmin: boolean;
    suggestedMovieId: number | null;
    votedForMemberId: string | null
};

type Room = {
    id: string;
    name: string;
    capacity: number;
    members: Member[];
    phase: "waiting" | "suggesting" | "voting" | "result";
    winnerMovieId: number | null;
};

const rooms = new Map<string, Room>();

function hashIt(token: string) {
    return createHash("sha256").update(token).digest("hex");
}

app.get("/api/health", async (_req, res) => {
    await prisma.room.findFirst();
    res.json({ status: "ok" });
});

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

    const memberToken = randomUUID();

    const host = {
        id: randomUUID(),
        nickname: nickname.trim(),
        tokenHash: hashIt(memberToken),
        isAdmin: true,
        suggestedMovieId: null,
        votedForMemberId: null
    };

    const room: Room = {
        id: randomUUID(),
        name: name.trim(),
        capacity,
        members: [host],
        phase: "waiting",
        winnerMovieId: null
    };

    rooms.set(room.id, room);

    return res.status(201).json({
        roomId: room.id,
        memberToken: memberToken,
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

    const memberToken = randomUUID();

    const member = {
        id: randomUUID(),
        nickname: nickname.trim(),
        tokenHash: hashIt(memberToken),
        isAdmin: false,
        suggestedMovieId: null,
        votedForMemberId: null
    };

    room.members.push(member);

    if (room.members.length === room.capacity) {
        room.phase = "suggesting";
    }

    return res.status(201).json({
        roomId: room.id,
        memberToken: memberToken,
    });
});

app.get("/api/rooms/:roomId", (req, res) => {
    const room = rooms.get(req.params.roomId);

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    const authorization = req.get("Authorization");
    let tokenHash: string | undefined;

    if (authorization?.startsWith("Bearer ")) {
        tokenHash = hashIt(authorization.slice(7));
    }

    const members = room.members.map((member) => ({
        nickname: member.nickname,
        isAdmin: member.isAdmin,
        isYou: tokenHash === member.tokenHash,
        hasSuggested: member.suggestedMovieId !== null
    }));

    const suggestions = [];

    if (room.phase === "voting") {
        for (const member of room.members) {
            if (member.suggestedMovieId !== null) {
                suggestions.push({
                    memberId: member.id,
                    movieId: member.suggestedMovieId,
                    nickname: member.nickname,
                    isOwnPick: tokenHash === member.tokenHash,
                });
            }
        }
    }

    return res.json({
        roomId: room.id,
        name: room.name,
        capacity: room.capacity,
        members,
        phase: room.phase,
        suggestions,
        winnerMovieId: room.winnerMovieId
    });
});

app.post("/api/rooms/:roomId/suggestions", (req, res) => {
    const room = rooms.get(req.params.roomId);

    if (!req.body) { return res.status(400).json({ message: "You have to enter movie id." }) }

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    const authorization = req.get("Authorization");
    let tokenHash: string | undefined;

    if (authorization?.startsWith("Bearer ")) {
        tokenHash = hashIt(authorization.slice(7));
    }

    const requestSender = room.members.find(
        (member) => tokenHash === member.tokenHash)


    if (!requestSender) {
        return res.status(403).json({ message: "Join the room first." });
    }

    if (room.phase !== "suggesting") {
        return res.status(409).json({ message: "Suggestions are not open." });
    }

    if (requestSender.suggestedMovieId !== null) {
        return res.status(409).json({ message: "You already submitted a pick." });
    }

    const { movieId } = req.body;

    if (![20, 21, 23].includes(movieId)) {
        return res.status(400).json({ message: "Choose a movie from the list." });
    }

    requestSender.suggestedMovieId = movieId;
    const everyoneSuggested = room.members.every(
        (member) => member.suggestedMovieId !== null
    );

    if (everyoneSuggested) {
        room.phase = "voting";
    }
    return res.status(201).json({});
});

app.post("/api/rooms/:roomId/votes", (req, res) => {
    const room = rooms.get(req.params.roomId);

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    if (!req.body) {
        return res.status(400).json({ message: "Send the member ID." });
    }

    const authorization = req.get("Authorization");
    let tokenHash: string | undefined;

    if (authorization?.startsWith("Bearer ")) {
        tokenHash = hashIt(authorization.slice(7));
    }

    const voter = room.members.find(
        (member) => tokenHash === member.tokenHash
    );

    if (!voter) {
        return res.status(403).json({ message: "Join the room before voting." });
    }

    if (room.phase !== "voting") {
        return res.status(409).json({ message: "Voting is not open." });
    }

    if (voter.votedForMemberId !== null) {
        return res.status(409).json({ message: "You already voted." });
    }

    const { memberId } = req.body;
    const chosenMember = room.members.find((member) => member.id === memberId);

    if (!chosenMember) {
        return res.status(400).json({ message: "Choose a valid suggestion." });
    }

    if (chosenMember.id === voter.id) {
        return res.status(400).json({ message: "You cannot vote for your own pick." });
    }

    voter.votedForMemberId = chosenMember.id;

    const everyoneVoted = room.members.every(
        (member) => member.votedForMemberId !== null
    );

    if (everyoneVoted) {
        const voteCounts = new Map<number, number>();

        for (const member of room.members) {
            const chosenMember = room.members.find(
                (pick) => pick.id === member.votedForMemberId
            );

            const movieId = chosenMember?.suggestedMovieId;

            if (typeof movieId !== "number") continue;

            voteCounts.set(movieId, (voteCounts.get(movieId) ?? 0) + 1);
        }

        const highestVote = Math.max(...voteCounts.values());
        const topMovieIds: number[] = [];

        for (const [movieId, count] of voteCounts) {
            if (count === highestVote) {
                topMovieIds.push(movieId);
            }
        }

        const index = Math.floor(Math.random() * topMovieIds.length);
        room.winnerMovieId = topMovieIds[index] ?? null;
        room.phase = "result";
    }

    return res.status(201).json({});
});

app.listen(3001, () => {
    console.log('server running on http://localhost:3001')
})