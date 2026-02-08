import { useState } from "react";
import { uploadVideo } from "../api/video.api";
import { getApiErrorMessage } from "../api/axios";
import { ALLOWED_VIDEO_TYPES, MAX_UPLOAD_BYTES } from "../utils/video";
import ProgressBar from "./ProgressBar";

const SUCCESS_MESSAGE_DURATION_MS = 3000;

export default function UploadVideo({ onSuccess }) {
  const [progress, setProgress] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  function validateFile(file) {
    if (!file) return "Please select a file.";
    const type = file.type?.toLowerCase();
    const allowed = ALLOWED_VIDEO_TYPES.some((t) => type === t || type.startsWith("video/"));
    if (!allowed) return "Invalid file type. Use MP4, WebM, or Ogg.";
    if (file.size > MAX_UPLOAD_BYTES) return "File too large. Maximum size is 200MB.";
    return null;
  }

  const uploadFile = async (file) => {
    const err = validateFile(file);
    if (err) {
      setUploadError(err);
      return;
    }
    setUploadError("");
    setIsUploading(true);
    setProgress(0);

    const form = new FormData();
    form.append("video", file);

    try {
      const { data } = await uploadVideo(form, (e) => {
        const pct = e.total ? Math.round((e.loaded * 100) / e.total) : 0;
        setProgress(pct);
      });
      setUploadError("");
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), SUCCESS_MESSAGE_DURATION_MS);
      if (onSuccess) onSuccess(data);
      setProgress(0);
    } catch (error) {
      setUploadError(getApiErrorMessage(error));
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isUploading) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (isUploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = "";
  };

  return (
    <div className="upload-container">
      <label
        className={`upload-drop-zone ${isDragOver ? "drag-over" : ""} ${isUploading ? "upload-disabled" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-disabled={isUploading}
      >
        <input
          type="file"
          accept={ALLOWED_VIDEO_TYPES.join(",")}
          onChange={handleFileSelect}
          className="file-input"
          disabled={isUploading}
        />
        <div className="upload-content">
          <div className="upload-icon-wrapper">
            <svg
              className="upload-svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div className="upload-text">
            <span className="upload-highlight">Click to browse</span> or drag and drop video here
          </div>
          <div className="upload-subtext">MP4, WebM, Ogg — max 200MB</div>
        </div>
      </label>

      {uploadError && <div className="error-message" style={{ marginTop: "1rem" }}>{uploadError}</div>}
      {uploadSuccess && (
        <div className="success-message" style={{ marginTop: "1rem" }} role="status">
          Video uploaded successfully. Processing started.
        </div>
      )}

      {isUploading && (
        <div style={{ marginTop: "1rem" }}>
          <ProgressBar value={progress} />
          <p style={{ textAlign: "center", marginTop: "0.5rem", color: "var(--text-secondary)" }}>
            Uploading… {progress}%
          </p>
        </div>
      )}
    </div>
  );
}
