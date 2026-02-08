import { useState, useRef } from "react";
import { AUTH_STORAGE_KEYS } from "../utils/authStorage";


export default function VideoPlayer({ id }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

  const token = typeof localStorage !== "undefined" ? localStorage.getItem(AUTH_STORAGE_KEYS.token) : "";
  const baseUrl = import.meta.env.VITE_API_URL ?? "";
  const src = `${baseUrl}/videos/${id}/stream${token ? `?token=${token}` : ""}`;

  return (
    <div className="video-player-wrapper">
      {loading && !error && (
        <div className="video-player-loading" aria-live="polite">
          Loading video…
        </div>
      )}
      {error && (
        <div className="video-player-error" role="alert">
          {error}
        </div>
      )}
      <video
        ref={videoRef}
        controls
        width="100%"
        preload="metadata"
        onLoadStart={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onError={(e) => {
          setLoading(false);
          const msg = e.target?.error?.message;
          setError(msg || "Playback failed.");
        }}
        src={src}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
