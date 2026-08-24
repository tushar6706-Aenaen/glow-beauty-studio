"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FALLBACK_DELAY_MS = 1500;

/**
 * Best-effort "WhatsApp probably didn't open" detector.
 *
 * There is no browser API that reports whether a wa.me link successfully
 * handed off to the WhatsApp app or WhatsApp Web — clicking it is a one-way
 * OS-level redirect with no success/failure callback. The heuristic here is:
 * if this tab is still visible a short moment after the click, the handoff
 * likely failed (the OS didn't switch away to an app, and no new tab took
 * focus), so WhatsApp is probably not available on this device.
 *
 * This can occasionally be wrong in either direction (a slow app launch, or
 * a background tab switch that doesn't blur this one) — call `dismiss()` to
 * hide the fallback once shown.
 */
export function useWhatsAppFallback() {
  const [showFallback, setShowFallback] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const notifyClicked = useCallback(() => {
    setShowFallback(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (document.visibilityState === "visible") {
        setShowFallback(true);
      }
    }, FALLBACK_DELAY_MS);
  }, []);

  const dismiss = useCallback(() => setShowFallback(false), []);

  return { showFallback, notifyClicked, dismiss };
}
