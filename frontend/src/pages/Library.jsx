import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import { deleteVideo } from "../api/video.api";
import { getApiErrorMessage } from "../api/axios";
import VideoPlayer from "../components/VideoPlayer";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import { hasPermission, CAN_MANAGE_VIDEOS, CAN_DELETE_VIDEOS } from "../utils/hasPermission";
import { VIDEO_STATUS, isPlayable, PROCESSING_STATES } from "../utils/video";

const FILTER_ALL = "all";
const FILTER_PROCESSING = "processing";
const FILTER_SAFE = "safe";
const FILTER_FLAGGED = "flagged";

export default function Library() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(FILTER_ALL);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const { user } = useAuth();
  const socket = useSocket();
  const canManage = hasPermission(user?.role, CAN_MANAGE_VIDEOS);
  const canDelete = hasPermission(user?.role, CAN_DELETE_VIDEOS);
  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/videos")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        // Defensive: Viewer must only see SAFE videos
        const safe = user?.role === "VIEWER" ? list.filter((v) => v.status === VIDEO_STATUS.SAFE) : list;
        setVideos(safe);
      })
      .catch((err) => {
        setVideos([]);
        setError(getApiErrorMessage(err));
      })
      .finally(() => setLoading(false));
  }, [user?.role]);

  useEffect(() => {
    if (!socket) return;
    const onComplete = (newVideo) => {
      setVideos((prev) => {
        if (prev.some((v) => v._id === newVideo._id)) return prev;
        if (!canManage && newVideo.status !== VIDEO_STATUS.SAFE) return prev;
        return [...prev, newVideo];
      });
    };
    socket.on("video-complete", onComplete);
    return () => socket.off("video-complete", onComplete);
  }, [socket, canManage]);

  const filteredVideos = useMemo(() => {
    if (filter === FILTER_PROCESSING) return videos.filter((v) => PROCESSING_STATES.includes(v.status));
    if (filter === FILTER_SAFE) return videos.filter((v) => v.status === VIDEO_STATUS.SAFE);
    if (filter === FILTER_FLAGGED) return videos.filter((v) => v.status === VIDEO_STATUS.FLAGGED);
    return videos;
  }, [videos, filter]);

  const canPlaySelected = selectedVideo && isPlayable(selectedVideo.status, isAdmin);

  const handleDelete = async (e, videoId) => {
    e.stopPropagation();
    if (!canDelete || !videoId) return;
    if (!window.confirm("Delete this video? This cannot be undone.")) return;
    setDeletingId(videoId);
    setError("");
    try {
      await deleteVideo(videoId);
      setVideos((prev) => prev.filter((v) => v._id !== videoId));
      if (selectedVideo?._id === videoId) setSelectedVideo(null);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="library">
      <h1>Video Library</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="library-toolbar">
        <span className="library-filter-label">Filter:</span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="library-filter-select"
          aria-label="Filter videos"
        >
          <option value={FILTER_ALL}>All</option>
          <option value={FILTER_PROCESSING}>Processing</option>
          <option value={FILTER_SAFE}>Safe</option>
          <option value={FILTER_FLAGGED}>Flagged</option>
        </select>
      </div>

      {selectedVideo && (
        <div className="player-wrapper">
          <button type="button" onClick={() => setSelectedVideo(null)}>Close Player</button>
          <h2>Now Playing: {selectedVideo.title}</h2>
          {canPlaySelected ? (
            <VideoPlayer id={selectedVideo._id} />
          ) : (
            <div className="alert-box">
              <p style={{ color: "var(--danger)" }}>
                This content is not available for playback.
              </p>
            </div>
          )}
        </div>
      )}

      {loading ? (
        <p className="library-loading">Loading…</p>
      ) : (
        <div className="video-grid">
          {filteredVideos.map((video) => (
            <div
              key={video._id}
              className="video-card"
              onClick={() => setSelectedVideo(video)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedVideo(video)}
            >
              <div className="video-card-header">
                <h3>{video.title}</h3>
                {canDelete && (
                  <button
                    type="button"
                    className="video-card-delete"
                    onClick={(e) => handleDelete(e, video._id)}
                    disabled={deletingId === video._id}
                    title="Delete video"
                    aria-label={`Delete ${video.title}`}
                  >
                    {deletingId === video._id ? "…" : "Delete"}
                  </button>
                )}
              </div>
              <div className="status-bar">
                <StatusBadge status={video.status} />
              </div>
              {PROCESSING_STATES.includes(video.status) && (
                <div className="progress-container">
                  <div
                    className="progress-fill"
                    style={{ width: `${video.progress ?? 0}%` }}
                  />
                </div>
              )}
              {canManage && (
                <p className="video-meta">
                  Sensitivity: {video.sensitivityScore != null ? video.sensitivityScore.toFixed(2) : "N/A"}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
