"use client";

import { useEffect } from "react";

/**
 * ServiceWorkerRegistrar
 *
 * Performance Optimization: Service Worker for Caching
 * - Registers a service worker that implements a cache-first strategy
 * - Static assets (JS, CSS, images, fonts) are cached for offline use
 * - Navigation requests use a network-first strategy with fallback
 * - This is loaded as a client component so it only runs in the browser
 */
export default function ServiceWorkerRegistrar() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("SW registered:", registration.scope);
          })
          .catch((err) => {
            console.log("SW registration failed:", err);
          });
      });
    }
  }, []);

  return null;
}
