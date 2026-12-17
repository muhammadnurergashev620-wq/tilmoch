// Kirgan foydalanuvchi va "Chiqish" funksiyasini butun ilovaga beradi.
import {createContext} from "react";

export interface User {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface TokenResponse {
  accessToken: string;
}

interface AuthContextValue {
  user: User | null;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({user: null, logout: () => {}});
