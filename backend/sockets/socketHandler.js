const setupSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);
    socket.on('join_user', (userId) => {
      socket.join(`user_${userId}`);
    });
    socket.on('join_admin', () => {
      socket.join('admin_room');
    });
    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};

export default setupSocket;
