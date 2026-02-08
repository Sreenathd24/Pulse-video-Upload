import VideoPlayer from "./VideoPlayer";
import StatusBadge from "./StatusBadge";

export default function VideoCard({ video }) {
  return (
    <div className="card">
      <h3>{video.title}</h3>
      <StatusBadge status={video.status} />
      {video.status === "SAFE" && <VideoPlayer id={video._id} />}
    </div>
  );
}
