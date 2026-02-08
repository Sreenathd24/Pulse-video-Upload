/**
 * RBAC: Viewer = read only, Editor = upload & manage videos, Admin = full access.
 * Use for disabling/hiding UI actions (backend enforces separately).
 */
export const ROLES = Object.freeze({ VIEWER: "VIEWER", EDITOR: "EDITOR", ADMIN: "ADMIN" });

/** Roles that can upload and manage videos (Editor, Admin) */
export const CAN_MANAGE_VIDEOS = [ROLES.EDITOR, ROLES.ADMIN];

/***** Roles that can access admin dashboard */
export const CAN_ACCESS_ADMIN = [ROLES.ADMIN];

/** Roles that can delete videos (Admin only per spec) */
export const CAN_DELETE_VIDEOS = [ROLES.ADMIN];

export function hasPermission(role, allowedRoles) {
  if (!role || !Array.isArray(allowedRoles)) return false;
  return allowedRoles.includes(role);
}
