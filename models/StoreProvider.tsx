"use client";

import { createContext, useContext, ReactNode, useMemo } from "react";
import { initializeStore, RootStoreInstance } from "./store";

const StoreContext = createContext<RootStoreInstance | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useMemo(() => initializeStore(), []);
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used within StoreProvider");
  return store;
}

