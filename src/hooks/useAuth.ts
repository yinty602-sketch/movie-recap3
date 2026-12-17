import { useAuthStore } from '../store/auth.store';

export const useAuth = () => {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const logout = () => setUser(null);

  return { user, isAuthenticated: Boolean(user), setUser, logout };
};
