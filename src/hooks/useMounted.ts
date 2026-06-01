import { useSyncExternalStore } from "react";

/** No-op subscribe — mount status never changes after the first client render. */
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Returns true only after the component has mounted on the client. Used to
 * gate UI that depends on persisted (localStorage) store state, avoiding
 * server/client hydration mismatches. Implemented with `useSyncExternalStore`
 * so the client/server snapshots differ without a state-in-effect update.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
}
