import { Navigate } from 'react-router-dom'; import { useAuth } from '../context/AuthContext';
export function RequireAuth({children}){const {isLoggedIn}=useAuth();return isLoggedIn?children:<Navigate to="/dang-nhap" replace/>}
export function RequireAdmin({children}){const {isAdmin}=useAuth();return isAdmin?children:<Navigate to="/" replace/>}
