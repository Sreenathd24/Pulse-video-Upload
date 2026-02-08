import { createContext, useContext, useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import { useAuth } from "./AuthContext";
import { AUTH_STORAGE_KEYS } from "../utils/authStorage";

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

/** Socket connects only after auth; joins user room; disconnects on logout/unmount */
export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user?.id) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setSocket(null);
      }
      return;
    }

    const baseUrl = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem(AUTH_STORAGE_KEYS.token);
    const newSocket = io(baseUrl, { auth: { token } });
    socketRef.current = newSocket;

    const room = `user:${user.id}`;
    newSocket.emit("join", room);

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
      socketRef.current = null;
      setSocket(null);
    };
  }, [user?.id]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
