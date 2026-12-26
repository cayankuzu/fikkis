"use client";

import { useSyncExternalStore } from "react";

const querySubscribers = new Map<string, (onChange: () => void) => () => void>();

// Aynı sorgu için sabit bir abone fonksiyonu döndürür; böylece her render'da
// yeniden abone olunmaz.
function subscribeToQuery(query: string) {
  let subscribe = querySubscribers.get(query);

  if (!subscribe) {
    subscribe = (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    };
    querySubscribers.set(query, subscribe);
  }

  return subscribe;
}

function useMediaQuery(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    subscribeToQuery(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

/** Masaüstü deneyimleri için yetersiz cihaz: dar ekran ya da yalnızca dokunmatik. */
export function useIsLimitedDevice() {
  const hasFinePointer = useMediaQuery(
    "(any-pointer: fine) and (any-hover: hover)",
    true,
  );
  const isNarrow = useMediaQuery("(max-width: 959px)", false);
  return isNarrow || !hasFinePointer;
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
