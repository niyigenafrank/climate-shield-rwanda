import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { login as loginApi, register as registerApi, getProfile } from "../services/authApi";

const AuthContext = createContext(null);

const DEMO_USERS = {
  admin: {
    _id: "demo-admin-1",
    name: "Admin User",
    email: "admin@rema.gov.rw",
    role: "admin",
    province: "Kigali City",
    phone: "+250 788 000 001",
  },
  citizen: {
    _id: "demo-citizen-1",
    name: "Demo Citizen",
    email: "demo@example.com",
    role: "citizen",
    province: "Kigali City",
    phone: "+250 788 000 002",
  },
};

const getDemoUser = (email, role) => {
  const base = role === "admin" ? DEMO_USERS.admin : DEMO_USERS.citizen;
  return { ...base, email: email || base.email };
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("demo_user");
      const user = saved ? JSON.parse(saved) : null;
      const avatar = localStorage.getItem("avatar");
      if (user && avatar) user.avatar = avatar;
      return user;
    } catch { return null; }
  });
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const data = await getProfile(token);
      setUser(data.user);
    } catch {
      const saved = localStorage.getItem("demo_user");
      if (saved) {
        setUser(JSON.parse(saved));
      } else {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProfile();
  }, [fetchProfile]);

  const login = async (email, password, selectedRole) => {
    try {
      const data = await loginApi(email, password);
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      localStorage.removeItem("demo_user");
      return data;
    } catch {
      const role = selectedRole || (email.includes("admin") ? "admin" : "citizen");
      const demo = getDemoUser(email, role);
      localStorage.setItem("demo_user", JSON.stringify(demo));
      setUser(demo);
      return { user: demo, token: "demo-token" };
    }
  };

  const register = async (userData) => {
    try {
      const data = await registerApi(userData);
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      localStorage.removeItem("demo_user");
      return data;
    } catch {
      const demo = {
        _id: "demo-" + Date.now(),
        name: userData.name || "User",
        email: userData.email,
        role: userData.role || "citizen",
        province: userData.province || "Kigali City",
        phone: userData.phone || "",
      };
      localStorage.setItem("demo_user", JSON.stringify(demo));
      setUser(demo);
      return { user: demo, token: "demo-token" };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("demo_user");
    setToken(null);
    setUser(null);
  };

  const updateUser = (updates) => {
    setUser((prev) => {
      const next = { ...prev, ...updates };
      if (updates.avatar) localStorage.setItem("avatar", updates.avatar);
      localStorage.setItem("demo_user", JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
