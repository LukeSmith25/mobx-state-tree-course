import { types, Instance } from "mobx-state-tree";

export const RootStore = types.model("RootStore", {});

export type RootStoreInstance = Instance<typeof RootStore>;

let store: RootStoreInstance | undefined;

export function initializeStore(snapshot?: any) {
  const _store = store ?? RootStore.create(snapshot || {});
  
  // For SSR/SSG, create a new store for each request
  if (typeof window === 'undefined') return _store;
  
  // For client-side, reuse the store
  if (!store) store = _store;
  return store;
}

