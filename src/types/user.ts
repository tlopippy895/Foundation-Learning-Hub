export type UserRole = 'pupil' | 'parent' | 'teacher' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  phoneNumber?: string;
  state?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ParentProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  stateOfResidence: string;
  childrenCount: number;
  activePlan: 'FREE_TRIAL' | 'TERMLY_ALL_ACCESS' | 'ANNUAL_FAMILY';
  registeredAt: string;
}
