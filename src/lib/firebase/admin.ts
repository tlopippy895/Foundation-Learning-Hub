// Firebase Admin interface definitions and role permissions
export interface AdminPermissions {
  canManageCurriculum: boolean;
  canManageTeachers: boolean;
  canManagePupils: boolean;
  canViewDiagnostics: boolean;
}

export const ADMIN_ROLE_CONFIG = {
  admin: {
    canManageCurriculum: true,
    canManageTeachers: true,
    canManagePupils: true,
    canViewDiagnostics: true,
  },
  teacher: {
    canManageCurriculum: false,
    canManageTeachers: false,
    canManagePupils: true,
    canViewDiagnostics: true,
  },
};
