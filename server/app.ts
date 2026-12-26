import cors from "cors";
import express, { type NextFunction } from "express";
import { randomUUID, createHash } from "node:crypto";
import { prisma } from './db.js'; 
import movies from "../client/src/data/movies.js";
import type { ErrorRequestHandler } from "express";


const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));


function hashIt(token: string) {
    return createHash("sha256").update(token).digest("hex");
}

app.get("/api/health", async (_req, res) => {
    await prisma.room.findFirst();
    res.json({ status: "ok" });
});

app.post("/api/rooms", async (req, res) => {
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

    const room = await prisma.$transaction(async (tx) => {
        const room = await tx.room.create({
            data: { name: name.trim(), capacity },
        });

        const host = await tx.member.create({
            data: {
                roomId: room.id,
                nickname: nickname.trim(),
                tokenHash: hashIt(memberToken),
                isAdmin: true,
            },
        });

        return room;
    });

    return res.status(201).json({
        roomId: room.id,
        memberToken,
    });
});

app.post("/api/rooms/:roomId/join", async (req, res) => {
    const room = await prisma.room.findUnique({
        where: { id: req.params.roomId },
        include: { members: true },
    });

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

    const memberToken = randomUUID();

    const member = await prisma.$transaction(async (tx) => {
        const count = await tx.member.count({ where: { roomId: room.id } });

        if (count >= room.capacity) return null;

        const newMember = await tx.member.create({
            data: {
                roomId: room.id,
                nickname: nickname.trim(),
                tokenHash: hashIt(memberToken),
            },
        });

        if (count + 1 === room.capacity) {
            await tx.room.update({
                where: { id: room.id },
                data: { phase: "suggesting" },
            });
        }

        return newMember;
    });

    if (!member) {
        return res.status(409).json({ message: "This room is full." });
    }

    return res.status(201).json({
        roomId: room.id,
        memberToken: memberToken,
    });
});

app.get("/api/rooms/:roomId", async (req, res) => {
    const room = await prisma.room.findUnique({
        where: { id: req.params.roomId },
        include: {
            members: { orderBy: { isAdmin: "desc" } },
        },
    });

    if (!room) {
        return res.status(404).json({ message: "Room not found." });
    }

    const authorization = req.get("Authorization");
    let tokenHash: string | undefined;

    if (authorization?.startsWith("Bearer ")) {
        tokenHash = hashIt(authorization.slice(7));
    }

    const members = room.members.map((member) => ({
        id: member.id,
        nickname: member.nickname,
        isAdmin: member.isAdmin,
        isYou: tokenHash === member.tokenHash,
        hasSuggested: member.suggestedMovieId !== null
    }));

    if (
        members.some((member) => member.isYou) &&
        Date.now() - room.lastActiveAt.getTime() >= 60_000
    ) {
        await prisma.room.updateMany({
            where: { id: room.id, lastActiveAt: room.lastActiveAt },
            data: { lastActiveAt: new Date() },
        });
    }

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

    let passedSeconds = 0;

    if (room.isPlaying) {
        passedSeconds = (Date.now() - room.playbackUpdatedAt.getTime()) / 1000;
    }

    const currentMember = room.members.find((member) => member.tokenHash === tokenHash);
    let jumpRequest = null;

    if (currentMember && room.jumpRequestId && room.requestedJumpTime !== null) {
        jumpRequest = {
            id: room.jumpRequestId,
            requestedJumpTime: room.requestedJumpTime,
            approvedByYou: currentMember.approvedJumpRequestId === room.jumpRequestId,
        };
    }

    return res.json({
        roomId: room.id,
        name: room.name,
        capacity: room.capacity,
        members,
        phase: room.phase,
        suggestions,
        winnerMovieId: room.winnerMovieId,
        isPlaying: room.isPlaying,
        playbackPosition: room.playbackPosition + passedSeconds,
        jumpRequest
    });
});

app.post("/api/rooms/:roomId/suggestions", async (req, res) => {
    const room = await prisma.room.findUnique({
        where: { id: req.params.roomId },
        include: { members: true },
    });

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

    const { movieId } = req.body;
    const movie = movies.find((movie) => movie.id === movieId);

    if (!movie || !movie.isHosted) {
        return res.status(400).json({ message: "Choose a movie from the list." });
    }

    const suggestChange = await prisma.member.updateMany({
        where: {
            id: requestSender.id,
            roomId: room.id,
            suggestedMovieId: null,
            room: { phase: "suggesting" },
        },
        data: { suggestedMovieId: movieId },
    });

    if (suggestChange.count === 0) {
        return res.status(409).json({ message: "You already submitted a pick." });
    }

    await prisma.room.updateMany({
        where: {
            id: room.id,
            phase: "suggesting",
            members: { none: { suggestedMovieId: null } },
        },
        data: { phase: "voting" },
    });

    return res.status(201).json({});
});

app.post("/api/rooms/:roomId/votes", async (req, res) => {
    const room = await prisma.room.findUnique({
        where: { id: req.params.roomId },
        include: { members: true },
    });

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

    const saved = await prisma.member.updateMany({
        where: {
            id: voter.id,
            roomId: room.id,
            votedForMemberId: null,
            room: { phase: "voting" },
        },
        data: { votedForMemberId: chosenMember.id },
    });

    if (saved.count === 0) {
        return res.status(409).json({ message: "You already voted." });
    }

    const members = await prisma.member.findMany({
        where: { roomId: room.id },
    });

    const everyoneVoted = members.every(
        (member) => member.votedForMemberId !== null
    );

    if (!everyoneVoted) {
        return res.status(201).json({});
    }


    const voteCounts = new Map<number, number>();

    for (const member of members) {
        const pick = members.find((candidate) => candidate.id === member.votedForMemberId);
        const pickedMovieId = pick?.suggestedMovieId;

        if (typeof pickedMovieId !== "number") continue;

        voteCounts.set(pickedMovieId, (voteCounts.get(pickedMovieId) ?? 0) + 1);
    }

    const highestVote = Math.max(...voteCounts.values());
    const topMovieIds: number[] = [];

    for (const [movieId, count] of voteCounts) {
        if (count === highestVote) {
            topMovieIds.push(movieId);
        }
    }

    const index = Math.floor(Math.random() * topMovieIds.length);
    const winnerMovieId = topMovieIds[index] ?? null;

    await prisma.room.updateMany({
        where: { id: room.id, phase: "voting" },
        data: { winnerMovieId, phase: "result" },
    });

    return res.status(201).json({});
});

app.delete("/api/rooms/:roomId", async (req, res) => {
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(403).json({ message: "Only the host can delete this room." });
    }

    const deleted = await prisma.room.deleteMany({
        where: {
            id: req.params.roomId,
            members: {
                some: { isAdmin: true, tokenHash: hashIt(authorization.slice(7)) },
            },
        },
    });

    if (deleted.count === 0) {
        const room = await prisma.room.findUnique({
            where: { id: req.params.roomId }
        });

        if (!room) {
            return res.status(404).json({ message: "Room not found." });
        }

        return res.status(403).json({ message: "Only the host can delete this room." });
    }

    return res.status(200).json({ deleted: true });;
});

app.patch("/api/rooms/:roomId/playback", async (req, res) => {
    const authorization = req.get("Authorization") ?? '';

    if (!authorization.startsWith("Bearer ")) {
        return res.status(403).json({ message: "Only the host can control playback after voting ends." });
    }

    const { isPlaying, playbackPosition } = req.body ?? {};

    if (
        typeof isPlaying !== "boolean" ||
        !Number.isFinite(playbackPosition) ||
        playbackPosition < 0
    ) {
        return res.status(400).json({ message: "isPlaying must be true or false, and playbackPosition must be a finite number of seconds greater than or equal to 0." });
    }

    const updated = await prisma.room.updateMany({
        where: {
            id: req.params.roomId,
            phase: "result",
            members: {
                some: { isAdmin: true, tokenHash: hashIt(authorization.slice(7)) },
            },
            jumpRequestId: null
        },
        data: { isPlaying, playbackPosition, playbackUpdatedAt: new Date() },
    });

    if (updated.count === 0) {
        return res.status(403).json({ message: "Only the host can control playback after voting ends." });
    }

    return res.json({ updated: true });
});

app.post("/api/rooms/:roomId/jump-requests", async (req, res) => {
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(403).json({ message: "Only the admin can request a jump." });
    }

    const requestedJumpTime = req.body?.requestedJumpTime;

    if (
        typeof requestedJumpTime !== "number" ||
        !Number.isFinite(requestedJumpTime) ||
        requestedJumpTime < 0
    ) {
        return res.status(400).json({ message: "Enter a valid time in seconds." });
    }

    const tokenHash = hashIt(authorization.slice(7));

    const room = await prisma.room.findUnique({
        where: {
            id: req.params.roomId,
            phase: "result",
            members: { some: { tokenHash, isAdmin: true } },
        },
    });

    if (!room) {
        return res.status(403).json({ message: "Only the admin can request a jump after voting." });
    }

    const { isPlaying, playbackPosition, playbackUpdatedAt } = room;
    const now = new Date();
    let pausePosition = playbackPosition;

    if (isPlaying) {
        pausePosition += Math.max(0, now.getTime() - playbackUpdatedAt.getTime()) / 1000;
    }

    const jumpRequestId = randomUUID();
    const updated = await prisma.room.updateMany({
        where: {
            id: room.id,
            phase: "result",
            members: { some: { tokenHash, isAdmin: true } },
            jumpRequestId: null,
            isPlaying,
            playbackPosition,
            playbackUpdatedAt,
        },
        data: {
            jumpRequestId,
            requestedJumpTime,
            wasPlayingBeforeJumpRequest: isPlaying,
            isPlaying: false,
            playbackPosition: pausePosition,
            playbackUpdatedAt: now,
        },
    });

    if (updated.count === 0) {
        return res.status(409).json({ message: "A jump is already pending or playback changed." });
    }

    return res.status(201).json({ jumpRequestId });
});

app.post("/api/rooms/:roomId/jump-requests/:jumpRequestId/vote", async (req, res) => {
    const { roomId, jumpRequestId } = req.params;
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(403).json({ message: "You need to join a room." });
    }

    const approved = req.body?.approved;

    if (typeof approved !== "boolean") {
        return res.status(400).json({ message: "Choose Approve or Reject." });
    }

    const tokenHash = hashIt(authorization.slice(7));

    const room = await prisma.room.findUnique({
        where: {
            id: roomId,
            jumpRequestId,
            phase: "result",
            members: { some: { tokenHash, isAdmin: false } },
        },
    });

    if (!room || room.requestedJumpTime === null) {
        return res.status(409).json({
            message: "There is no active jump request you can vote on.",
        });
    }

    const clearRequest = {
        jumpRequestId: null,
        requestedJumpTime: null,
        wasPlayingBeforeJumpRequest: false,
        isPlaying: false,
    };

    if (!approved) {
        const canceled = await prisma.room.updateMany({
            where: {
                id: roomId,
                jumpRequestId,
                members: { some: { tokenHash, isAdmin: false } },
            },
            data: {
                ...clearRequest,
            },
        });

        if (canceled.count === 0) {
            return res.status(409).json({ message: "This jump request is no longer active." });
        }

        return res.json({ finished: true });
    }

    const saved = await prisma.member.updateMany({
        where: {
            roomId,
            tokenHash,
            isAdmin: false,
            room: { jumpRequestId },
        },
        data: { approvedJumpRequestId: jumpRequestId },
    });

    if (saved.count === 0) {
        return res.status(409).json({ message: "This jump request is no longer active." });
    }

    const finished = await prisma.room.updateMany({
        where: {
            id: roomId,
            jumpRequestId,
            members: {
                some: { tokenHash, isAdmin: false },
                none: {
                    isAdmin: false,
                    OR: [
                        { approvedJumpRequestId: null },
                        { approvedJumpRequestId: { not: jumpRequestId } },
                    ],
                },
            },
        },
        data: {
            ...clearRequest,
            playbackPosition: room.requestedJumpTime,
        },
    });

    return res.json({ finished: finished.count === 1 });
});

app.patch("/api/rooms/:roomId/admin", async (req, res) => {
    const { roomId } = req.params;
    const authorization = req.get("Authorization");
    const adminOnly = "Only the current admin can transfer admin access.";

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(403).json({ message: adminOnly });
    }

    const memberId = req.body?.memberId;

    if (typeof memberId !== "string" || !memberId.trim()) {
        return res.status(400).json({ message: "Choose a member to make admin." });
    }

    const admin = await prisma.member.findUnique({
        where: {
            roomId,
            tokenHash: hashIt(authorization.slice(7)),
            isAdmin: true,
        },
    });

    if (!admin) {
        return res.status(403).json({ message: adminOnly });
    }

    if (admin.id === memberId) {
        return res.status(400).json({ message: "Choose another member." });
    }

    await prisma.$transaction([
        prisma.member.update({
            where: { id: admin.id, roomId, isAdmin: true },
            data: { isAdmin: false },
        }),
        prisma.member.update({
            where: { id: memberId, roomId, isAdmin: false },
            data: { isAdmin: true },
        }),
    ]);

    return res.json({ updated: true });
});

app.delete("/api/rooms/:roomId/members/:memberId", async (req, res) => {
    const { roomId, memberId } = req.params;
    const leaving = memberId === "me";
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "You need to join a room." });
    }

    const tokenHash = hashIt(authorization.slice(7));

    const status = await prisma.$transaction(async (tx) => {
        const requester = await tx.member.findUnique({
            where: { tokenHash, roomId },
        });

        if (!requester) return 401;
        if (leaving && requester.isAdmin) return 409;
        if (!leaving && !requester.isAdmin) return 403;

        const removed = await tx.member.deleteMany({
            where: {
                id: leaving ? requester.id : memberId,
                roomId,
                isAdmin: false,
            },
        });

        if (removed.count === 0) return 404;

        await tx.member.updateMany({
            where: { roomId },
            data: {
                suggestedMovieId: null,
                votedForMemberId: null,
                approvedJumpRequestId: null,
            },
        });

        await tx.room.update({
            where: { id: roomId },
            data: {
                phase: "waiting",
                winnerMovieId: null,
                isPlaying: false,
                playbackPosition: 0,
                playbackUpdatedAt: new Date(),
                jumpRequestId: null,
                requestedJumpTime: null,
                wasPlayingBeforeJumpRequest: false,
            },
        });

        return 200;
    });

    if (status === 409) {
        return res.status(409).json({
            message: "Transfer admin status before leaving the room.",
        });
    }

    if (status === 403) {
        return res.status(403).json({ message: "Only the admin can remove members." });
    }

    if (status === 404) {
        return res.status(404).json({ message: "That member could not be removed." });
    }

    return res.json({ removed: true });
});

const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON." });
    }

    if ((err.status ?? err.statusCode ?? 500) === 500) {
        return res.status(500).json({ message: "Something went wrong." });
    }

    next(err);
};

app.use(errorHandler);

async function deleteInactiveRooms() {
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);

    try {
        await prisma.room.deleteMany({
            where: { lastActiveAt: { lt: cutoff } },
        });
    } catch (error) {
        console.error("Room cleanup failed:", error);
    }
}

export { deleteInactiveRooms };
export default app;