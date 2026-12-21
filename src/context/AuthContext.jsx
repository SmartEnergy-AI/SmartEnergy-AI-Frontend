import { createContext, useContext, useState } from "react";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateUserProfile,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());

  function register(name, email, password) {
    return registerUser(name, email, password);
  }

  function login(email, password) {
    const loggedInUser = loginUser(email, password);
    setUser(loggedInUser);
    return loggedInUser;
  }

  function logout() {
    logoutUser();
    setUser(null);
  }

  function updateProfile(updates) {
    const updatedUser = updateUserProfile(updates);
    setUser(updatedUser);
    return updatedUser;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}