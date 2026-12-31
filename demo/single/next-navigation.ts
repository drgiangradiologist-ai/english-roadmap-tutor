import { useSyncExternalStore } from "react";

/** Stand-in for next/navigation in the single-file build: the route lives in the URL hash. */
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const getPath = () => {
  const path = window.location.hash.startsWith("#/") ? window.location.hash.slice(1).split("?")[0] : "/";
  return path.length > 1 ? path.replace(/\/+$/, "") : "/";
};

export const usePathname = () => useSyncExternalStore(subscribe, getPath);

const go = (href: string) => { window.location.hash = href; };
const router = { push: go, replace: go, refresh() {}, back: () => window.history.back() };
export const useRouter = () => router;
