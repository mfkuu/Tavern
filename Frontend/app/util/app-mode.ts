/** Whether Koala runs as an installed app instead of in a browser tab. */
export function isRunningAsApp(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches === true ||
    window.matchMedia?.("(display-mode: fullscreen)").matches === true ||
    // iOS Safari's own flag for home screen apps.
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/**
 * Turns off pinch zooming in the installed app, so it feels like an app. In a
 * browser tab zooming stays on. Double-tap zooming is turned off in `app.css`.
 */
export function disableZoomInApp(): void {
  if (!isRunningAsApp()) return;

  document
    .querySelector('meta[name="viewport"]')
    ?.setAttribute(
      "content",
      "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
    );
  // iOS ignores user-scalable=no, so pinch zooming is blocked here.
  document.addEventListener("gesturestart", (event) => event.preventDefault());
}
