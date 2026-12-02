"use client";

import { createContext, useContext } from "react";

const UserContext = createContext(null);

export function UserProvider({ user, children }) {
  return <UserContext value={user}>{children}</UserContext>;
}

export function useUser() {
  return useContext(UserContext);
}
