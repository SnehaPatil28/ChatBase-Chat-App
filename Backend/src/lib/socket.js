import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

export function getReceiverSocketId(userId) {
  return useSocketMap[userId];
}

const useSocketMap = {};

io.on("connection", (socket) => {
  console.log("User disconnected", socket.id);

  const userId = socket.handshake.query.userId;
  if (userId) {
    useSocketMap[userId] = socket.id;
  }

  io.emit("getOnlineUsers", Object.keys(useSocketMap));

  socket.on("disconnect", (socket) => {
    console.log("User disconnected", socket.id);
    if (userId) {
      delete useSocketMap[userId];
    }
  });
});

export { io, app, server };
