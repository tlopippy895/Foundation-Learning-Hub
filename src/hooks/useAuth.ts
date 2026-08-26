import { useState, useEffect } from 'react';
import { UserRole } from '../types';

export function useAuth() {
  const [role, setRole] = useState<UserRole>('pupil');
  const [user, setUser] = useState<{ email: string; name: string } | null>({
    email: 'parent@brightly.ng',
    name: 'Mrs. Adeyemi',
  });

  return {
    role,
    setRole,
    user,
    isAuthenticated: !!user,
  };
}
