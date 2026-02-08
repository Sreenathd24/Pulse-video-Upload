/**
 * Video status state machine: uploaded → processing → ready (SAFE) | FLAGGED.
 * Spec "ready" = SAFE. Block playback unless status is SAFE (or Admin override for FLAGGED).
 */
export const VIDEO_STATUS = Object.freeze({
  UPLOADING: "UPLOADING",
  PROCESSING: "PROCESSING",
  SAFE: "SAFE",
  FLAGGED: "FLAGGED",
});

export const PROCESSING_STATES = [VIDEO_STATUS.UPLOADING, VIDEO_STATUS.PROCESSING];

/** Ready for playback: SAFE only; Admin may override for FLAGGED in UI */
export function isPlayable(status, isAdmin) {
  if (status === VIDEO_STATUS.SAFE) return true;
  if (status === VIDEO_STATUS.FLAGGED && isAdmin) return true;
  return false;
}
/* // prevent videos above 200MB from uploading to keep it simp;le in the dataBase  */
export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024; 

/* Allowed Format for Video uploading */
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/ogg"];
