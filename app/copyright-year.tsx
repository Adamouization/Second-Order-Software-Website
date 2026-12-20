"use client";

import { useSyncExternalStore } from "react";

// Hydrate with the static HTML's year, then read the browser clock on mount.
const subscribe = () => () => {};

export default function CopyrightYear({ serverYear }: { serverYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => serverYear,
  );
}
