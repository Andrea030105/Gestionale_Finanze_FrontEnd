"use client";

import { createContext, useContext } from "react";

const UserContext = createContext(null);

export function UserProvider({ user, logout, handleApiError, children }) {
  return (
    <UserContext value={{ user, logout, handleApiError }}>
      {children}
    </UserContext>
  );
}

export function useUser() {
  return useContext(UserContext);
}
