import { useState, useEffect } from "react";
import UploadVideo from "../components/UploadVideo";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";
import { hasPermission, CAN_MANAGE_VIDEOS } from "../utils/hasPermission";
import { PROCESSING_STATES } from "../utils/video";
import api from "../api/axios";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [processing, setProcessing] = useState([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();
  const { user } = useAuth();
  const canManageVideos = hasPermission(user?.role, CAN_MANAGE_VIDEOS);

  useEffect(() => {
    if (!canManageVideos) {
      setLoading(false);
      return;
    }
    setLoading(true);
    api
      .get("/videos")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        const pending = list.filter((v) => PROCESSING_STATES.includes(v.status));
        setProcessing(pending);
      })
      .catch(() => setProcessing([]))
      .finally(() => setLoading(false));
  }, [canManageVideos]);

  useEffect(() => {
    if (!socket || !canManageVideos) return;
    const onProgress = ({ id, progress }) => {
      setProcessing((prev) =>
        prev.map((v) => (v._id === id ? { ...v, progress } : v))
      );
    };
    const onComplete = (video) => {
      setProcessing((prev) => prev.filter((v) => v._id !== video._id));
    };
    socket.on("video-progress", onProgress);
    socket.on("video-complete", onComplete);
    return () => {
      socket.off("video-progress", onProgress);
      socket.off("video-complete", onComplete);
    };
  }, [socket, canManageVideos]);

  const handleUploadSuccess = (video) => {
    if (PROCESSING_STATES.includes(video?.status)) {
      setProcessing((prev) => [...prev, { ...video, progress: 0 }]);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user?.name ?? "User"}</h1>
          <p>
            {canManageVideos
              ? "Manage your video content and track processing status."
              : "Browse the video library. Contact an admin for upload access."}
          </p>
        </div>
      </div>

      {canManageVideos ? (
        <div className="dashboard-grid">
          <div className="upload-section">
            <h2>Upload New Video</h2>
            <UploadVideo onSuccess={handleUploadSuccess} />
          </div>

          <div className="processing-section">
            <h2>Processing Queue</h2>
            {loading ? (
              <p className="no-tasks">Loading…</p>
            ) : processing.length === 0 ? (
              <p className="no-tasks">No active processing tasks.</p>
            ) : (
              <div className="processing-list">
                {processing.map((video) => (
                  <div key={video._id} className="processing-item">
                    <div className="processing-info">
                      <span className="processing-title">{video.title}</span>
                      <span className="processing-status">{video.status}</span>
                    </div>
                    <div className="progress-container">
                      <div
                        className="progress-fill"
                        style={{ width: `${video.progress ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="dashboard-viewer-cta">
          <p>You have viewer access. Go to the library to watch videos.</p>
          <Link to="/library" className="dashboard-cta-link">
            Open Video Library →
          </Link>
        </div>
      )}
    </div>
  );
}
