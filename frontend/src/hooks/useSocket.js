import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

const useSocket = (userId) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);
    if (userId) newSocket.emit('join_user', userId);
    return () => newSocket.close();
  }, [userId]);

  return socket;
};

export default useSocket;
