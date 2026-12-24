import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connect_db } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messgaeRoutes from "./routes/message.routes.js";

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import { app, server } from "./lib/socket.js";

dotenv.config();

const PORT = process.env.PORT;

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use("/api/auth", authRoutes);
app.use("/api/messages", messgaeRoutes);

server.listen(PORT, () => {
  console.log("Backend Running on 5001");
  connect_db();
});
