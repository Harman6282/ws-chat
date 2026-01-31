import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { prisma } from "./prisma.ts";
const app = express();
const server = createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

let clients = 0;

app.use(express.json());

io.on("connection", (socket) => {
  clients += 1;
  console.log(`total clients: ${clients}`);
  console.log(`ws connected ${socket.id}`);

  socket.on("message", (message) => {
    console.log(message);
    io.emit("message", message);
  });
});

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Working fine 👌",
  });
});

app.post("/user", async (req, res) => {
  const { name } = req.body;

  if (name === "" && !name) {
    res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  const user = await prisma.user.create(name);

  if (!user) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }

  res.status(200).json({
    success: true,
    message: "user created successfully",
    data: user,
  });
});

server.listen(8080, () => {
  console.log("Server started on port 8080...");
});
