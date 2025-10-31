import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem("abunusUser");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        // Ignore
      }
    }
    setLoading(false);
  }, []);

  const signIn = (email, password) => {
    // Simple authentication - in production, this would call an API
    const savedUsers = JSON.parse(localStorage.getItem("abunusUsers") || "[]");
    const foundUser = savedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const userData = {
        email: foundUser.email,
        name: foundUser.name,
        id: foundUser.id,
      };
      setUser(userData);
      localStorage.setItem("abunusUser", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: "Invalid email or password" };
  };

  const signUp = (name, email, password) => {
    // Simple registration - in production, this would call an API
    const savedUsers = JSON.parse(localStorage.getItem("abunusUsers") || "[]");
    
    // Check if user already exists
    if (savedUsers.find((u) => u.email === email)) {
      return { success: false, error: "Email already registered" };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, this would be hashed
    };

    savedUsers.push(newUser);
    localStorage.setItem("abunusUsers", JSON.stringify(savedUsers));

    const userData = {
      email: newUser.email,
      name: newUser.name,
      id: newUser.id,
    };
    setUser(userData);
    localStorage.setItem("abunusUser", JSON.stringify(userData));
    return { success: true };
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("abunusUser");
  };

  const value = {
    user,
    signIn,
    signUp,
    signOut,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
