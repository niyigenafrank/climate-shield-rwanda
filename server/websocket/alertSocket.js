export const setupAlertSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`WebSocket client connected: ${socket.id}`);

    socket.on("subscribe-province", (province) => {
      socket.join(`province:${province}`);
      console.log(`${socket.id} subscribed to ${province}`);
    });

    socket.on("unsubscribe-province", (province) => {
      socket.leave(`province:${province}`);
    });

    socket.on("subscribe-alerts", () => {
      socket.join("alerts");
    });

    socket.on("disconnect", () => {
      console.log(`WebSocket client disconnected: ${socket.id}`);
    });
  });
};
