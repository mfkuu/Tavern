import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { disableZoomInApp, isRunningAsApp } from "~/util/app-mode";

const DEFAULT_VIEWPORT = "width=device-width, initial-scale=1";

const runAsApp = (standalone: boolean) =>
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      matches: standalone && query === "(display-mode: standalone)",
    }),
  });

describe("app mode", () => {
  beforeEach(() => {
    document.head.innerHTML = `<meta name="viewport" content="${DEFAULT_VIEWPORT}">`;
  });

  afterEach(() => {
    Reflect.deleteProperty(window, "matchMedia");
    vi.restoreAllMocks();
  });

  const viewport = () =>
    document.querySelector('meta[name="viewport"]')?.getAttribute("content");

  it("turns off zooming in the installed app", () => {
    runAsApp(true);
    const addListener = vi.spyOn(document, "addEventListener");

    disableZoomInApp();

    expect(isRunningAsApp()).toBe(true);
    expect(viewport()).toContain("user-scalable=no");
    expect(addListener).toHaveBeenCalledWith(
      "gesturestart",
      expect.any(Function),
    );
  });

  it("keeps zooming on in a browser tab", () => {
    runAsApp(false);

    disableZoomInApp();

    expect(isRunningAsApp()).toBe(false);
    expect(viewport()).toBe(DEFAULT_VIEWPORT);
  });
});
