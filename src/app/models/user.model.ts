export type UserListScope = 'active' | 'archived';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  lastActive: string;
}
