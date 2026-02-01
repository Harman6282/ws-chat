import type { Request, Response } from "express";
import { db } from "./config/db.ts";
import { users, messages } from "./db/schema.ts";

export const createUser = async (req: Request, res: Response) => {
  const { name } = req.body;

  if (name === "" && !name) {
    res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  const user = await db.insert(users).values({ username: name }).returning({
    id: users.id,
    username: users.username,
  });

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
};

export const fetchChat = async (req: Request, res: Response) => {
  const chat = await db.select().from(messages);

  res.status(200).json({
    success: true,
    messages: "chat fetched successfully",
    data: chat,
  });
};
