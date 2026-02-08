import { io } from "socket.io-client";
import { useEffect } from "react";

export default function useSocket(onUpdate) {
  useEffect(() => {
    const socket = io(import.meta.env.VITE_API_URL);
    socket.on("video-progress", onUpdate);
    return () => socket.disconnect();
  }, []);
}
