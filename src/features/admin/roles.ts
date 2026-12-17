// Admin panel uchun rollar ro'yxati va oddiy tekshiruv funksiyasi.
export const ADMIN_ROLES = ['SUPERADMIN', 'ADMIN'];
export const PANEL_ROLES = ['SUPERADMIN', 'ADMIN', 'TEACHER'];

export function isAdmin(role: string) {
  return ADMIN_ROLES.includes(role);
}

export const ALL_ROLES = ['SUPERADMIN', 'ADMIN', 'TEACHER', 'STUDENT'];

export const ROLE_COLORS: Record<string, string> = {
  SUPERADMIN: '#F0D98B',
  ADMIN: '#F2B8A8',
  TEACHER: '#AFC8E6',
  STUDENT: '#BFD1B8',
};
