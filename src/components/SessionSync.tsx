"use client";

import { useEffect } from "react";
import { useFlux } from "@/lib/store";

/**
 * Rehydrates the persisted Flux session (localStorage) once on mount.
 *
 * The store is created with `skipHydration: true`, so the server-rendered
 * HTML and the first client render both start from the default state
 * (no hydration mismatch, no console errors). Right after mount this
 * component pulls the persisted session in — if the user already signed
 * up, `authed` becomes true and the landing/login/signup guards route
 * them straight into the app.
 */
export function SessionSync() {
  useEffect(() => {
    void useFlux.persist.rehydrate();
  }, []);
  return null;
}
