import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { db } from "./config/db.ts";
import { users, messages } from "./db/schema.ts";
import type { Message } from "./types.ts";
import cors from "cors";
import { createUser, fetchChat } from "./controllers.ts";

const app = express();
const server = createServer(app);

app.use(cors());

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
  },
});

let clients = 0;

app.use(express.json());

async function persistMessage(
  content: string,
  senderId: string,
): Promise<Message> {
  const data = await db
    .insert(messages)
    .values({ content, senderId })
    .returning();

  return data[0]!;
}

io.on("connection", (socket) => {
  clients += 1;
  socket.on("message", (payload: Message) => {
    persistMessage(payload.content, payload.senderId);
    io.emit("message", payload);
  });
});

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Working fine 👌",
  });
});

app.post("/user", createUser);

app.get("/chat", fetchChat);

server.listen(8080, () => {
  console.log("Server started on port 8080...");
});
