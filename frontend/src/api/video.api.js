import api from "./axios";

export const uploadVideo = (data, onProgress) =>
  api.post("/videos/upload", data, { onUploadProgress: onProgress });

export const getVideos = () => api.get("/videos");


export const deleteVideo = (id) => api.delete(`/videos/${id}`);
