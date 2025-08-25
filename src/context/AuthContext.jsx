// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem("registeredUsers");
    return saved ? JSON.parse(saved) : [];
  });

  // Save logged-in user
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  // Save registered users
  useEffect(() => {
    localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // ✅ Register
  const register = (fullName, email, password, role = "student") => {
    const emailLower = email.toLowerCase();

    // Prevent duplicate email
    const userExists = registeredUsers.some(u => u.email.toLowerCase() === emailLower);
    if (userExists) {
      return { success: false, error: "User with this email already exists" };
    }

    const newUser = { fullName, email: emailLower, password, role };
    setRegisteredUsers(prev => [...prev, newUser]);

    // Auto-login after register
    const userData = { username: fullName, email: emailLower, role };
    setUser(userData);

    return { success: true, user: userData };
  };

  // ✅ Login
  const login = (email, password) => {
    const emailLower = email.toLowerCase();

    const foundUser = registeredUsers.find(
      u => u.email === emailLower && u.password === password
    );

    if (foundUser) {
      const userData = {
        username: foundUser.fullName,
        email: foundUser.email,
        role: foundUser.role,
        phone: foundUser.phone || "",
        preferences: foundUser.preferences || ""
      };
      setUser(userData);
      return { success: true, user: userData };
    }

    return { success: false, error: "Invalid email or password" };
  };

  // ✅ Update Profile
  const updateProfile = (updates) => {
    setUser((prev) => {
      if (!prev) return prev;

      const updatedUser = { ...prev, ...updates };

      // Update registeredUsers list too
      setRegisteredUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.email === updatedUser.email
            ? { ...u, fullName: updatedUser.username, phone: updatedUser.phone, preferences: updatedUser.preferences }
            : u
        )
      );

      return updatedUser;
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, registeredUsers, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
