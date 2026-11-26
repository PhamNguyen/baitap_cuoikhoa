import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const value = localStorage.getItem('currentUser');
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = (data) => {
    const account = Array.isArray(data) ? data[0] : (data?.content || data);
    const token = account?.accessToken || account?.token || data?.accessToken;
    if (token) localStorage.setItem('accessToken', token);
    localStorage.setItem('currentUser', JSON.stringify(account));
    setUser(account);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  const isAdmin = user?.maLoaiNguoiDung === 'GV' || user?.maLoaiNguoiDung === 'AD';
  const value = useMemo(() => ({ user, login, logout, isLoggedIn: Boolean(user), isAdmin }), [user, isAdmin]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
