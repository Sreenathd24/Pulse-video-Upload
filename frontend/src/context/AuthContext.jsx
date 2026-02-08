import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AUTH_STORAGE_KEYS } from "../utils/authStorage";

/** preserve auth from localStorage */
function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEYS.user);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    
    if (parsed && typeof parsed.id !== "undefined" && parsed.role && parsed.tenantId) {
      return {
        id: parsed.id,
        _id: parsed._id ?? parsed.id,
        name: parsed.name ?? "",
        email: parsed.email ?? "",
        role: parsed.role,
        tenantId: parsed.tenantId,
      };
    }
    return null;
  } catch {
    return null;
  }
}

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authResolved, setAuthResolved] = useState(false);

  // Hydrate once on mount so auth persists across refresh everytime user refersh the page 
  useEffect(() => {
    const stored = readStoredUser();
    const token = localStorage.getItem(AUTH_STORAGE_KEYS.token);
    if (token && stored) {
      setUser(stored);
    } else {
      setUser(null);
    }
    setAuthResolved(true);
  }, []);

  const login = useCallback(({ token, user: userData }) => {
    const normalized = {
      id: userData.id ?? userData._id,
      _id: userData._id ?? userData.id,
      name: userData.name ?? "",
      email: userData.email ?? "",
      role: userData.role ?? "VIEWER",
      tenantId: userData.tenantId ?? "",
    };
    localStorage.setItem(AUTH_STORAGE_KEYS.token, token);
    localStorage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(normalized));
    setUser(normalized);
  }, []);

  /** Clean logout clear only auth keys and state  */
  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEYS.token);
    localStorage.removeItem(AUTH_STORAGE_KEYS.user);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, authResolved }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
