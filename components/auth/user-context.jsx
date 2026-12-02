"use client";

import { createContext, useContext } from "react";

const UserContext = createContext(null);

export function UserProvider({ user, logout, children }) {
  return <UserContext value={{ user, logout }}>{children}</UserContext>;
}

export function useUser() {
  return useContext(UserContext);
}
