import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("day25-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("day25-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("day25-user");
    }
  }, [user]);

  const signup = (name, email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("day25-users") || "[]");

    const existingUser = savedUsers.find((item) => item.email === email);

    if (existingUser) {
      return { success: false, message: "Email already registered." };
    }

    const newUser = { name, email, password };

    localStorage.setItem(
      "day25-users",
      JSON.stringify([...savedUsers, newUser]),
    );

    setUser({ name, email });

    return { success: true };
  };

  const login = (email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("day25-users") || "[]");

    const foundUser = savedUsers.find(
      (item) => item.email === email && item.password === password,
    );

    if (!foundUser) {
      return { success: false, message: "Invalid email or password." };
    }

    setUser({ name: foundUser.name, email: foundUser.email });

    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
