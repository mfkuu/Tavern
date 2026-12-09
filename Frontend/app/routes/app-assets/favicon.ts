import {
  koalaMarkAdaptiveSvgString,
  koalaMarkSvgString,
} from "~/components/KoalaMark";
import { getBoardPrimaryColor } from "~/util/board-theme.server";

/** Browsers may reuse the icons this long, so a new board color shows up within minutes. */
export const ICON_CACHE_CONTROL = "public, max-age=300";

/**
 * Resource route for `/favicon.svg`: the Koala mark with the board's color,
 * rendered on the server so every browser tab, bookmark and search result
 * shows the current board color. The SVG switches to light outlines by itself
 * when the browser is in dark mode. `?theme=light` or `?theme=dark` forces one
 * of the two instead, e.g. for the offline page, which is always white.
 */
export async function loader({ request }: { request: Request }) {
  const primary = await getBoardPrimaryColor();
  const theme = new URL(request.url).searchParams.get("theme");

  const svg =
    theme === "light" || theme === "dark"
      ? koalaMarkSvgString(primary, theme === "dark")
      : koalaMarkAdaptiveSvgString(primary);

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": ICON_CACHE_CONTROL,
    },
  });
}
