import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const VideoContext = createContext();

/** Global video list; cleared on logout to avoid cross tenant data in UI */
export const VideoProvider = ({ children }) => {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    if (!user) setVideos([]);
  }, [user]);

  return (
    <VideoContext.Provider value={{ videos, setVideos }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => useContext(VideoContext);
