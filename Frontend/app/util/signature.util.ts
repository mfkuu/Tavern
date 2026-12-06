/** The colour the console signature is printed in. */
export const SIGNATURE_COLOR = "#fa6b20";

/** The maker of the app, shown in the console signature. */
export const SIGNATURE_NAME = "Rens van Moorsel";

/** Translation keys of the signature's texts, in the order they are printed. */
export const SIGNATURE_KEYS = {
  madeBy: "console_signature_made_by",
  title1: "console_signature_title_1",
  title2: "console_signature_title_2",
} as const;

/** A koala drawn in braille characters, which line up in any monospace font. */
export const KOALA_ART = [
  "⠀⠀⠀⣠⠖⠚⠉⠙⠲⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠾⠋⠉⠑⠢⣄⠀⠀⠀⠀⠀",
  "⠀⢀⡞⠁⠀⠀⠀⠀⠀⠈⠓⠦⠤⠤⠴⠖⠒⠉⠉⠉⠉⠉⠉⠉⠒⠲⠦⠤⠤⠴⠟⠁⠀⠀⠀⠀⠀⠈⢷⡀⠀⠀⠀",
  "⠀⣾⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⣧⠀⠀⠀",
  "⢸⡇⢀⡴⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢦⠀⢹⣆⠀⠀",
  "⠈⢧⡞⣴⠄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣤⣶⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠠⣤⢧⡾⠙⠀⠀",
  "⠀⠈⢿⡇⠀⠀⠀⢠⠇⠀⠀⠀⠀⠀⠀⠀⠀⣾⣣⣿⣿⣿⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢳⠀⠀⠀⠀⢹⡾⠀⠀⠀⠀",
  "⠀⠀⠘⣇⠀⠀⢀⡾⠀⠀⠀⠀⣾⣿⠀⠀⢸⣯⣿⣿⣿⣿⡇⠀⠀⣿⣷⠄⠀⠀⠀⠀⠈⣷⠀⠀⠀⣼⠁⠀⠀⠀⠀",
  "⠀⠀⠀⠈⠳⠤⣼⠁⠀⠀⠀⠀⠈⠁⠀⠀⠸⣿⣿⣿⣿⣿⡇⠀⠀⠈⠉⠀⠀⠀⠀⠀⠀⠘⣧⠤⠞⠁⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠻⠿⠿⠿⠟⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣹⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⢿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠘⠲⠴⠟⠦⠴⠏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⡟⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠹⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡴⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⢦⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣶⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⠋⠁⠀⠀⠀⠀⠀⢀⡖⠚⣻⠀⠀⠀⠀⠀⠀⠀⠈⢻⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡏⠀⠀⠀⣾⠉⠙⢲⣼⡤⠞⠉⠀⠀⠀⢐⡆⠀⠀⠀⠈⣯⢧⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠇⠀⠀⠀⠈⣩⠉⠉⠙⣆⠀⠀⠀⠀⠀⣸⠇⠀⠀⠀⠀⢹⡈⢷⡄⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⣾⠀⠀⠀⠀⢰⡏⠀⠀⠀⠸⡆⠀⠀⣠⡶⠋⠀⠀⠀⠀⠀⢸⡇⠀⢿⡀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⡏⠀⠀⠀⠀⢸⡇⠀⠀⠀⢀⡿⠶⠋⠉⠀⠀⠀⠀⠀⠀⠀⣼⠃⠀⠘⣗⠲⣆⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⢠⡖⠋⠙⠲⡇⠀⠀⠀⠀⢸⠀⣰⠤⢥⣿⠤⠤⠄⠀⠀⠀⠀⠀⣀⣤⠞⠁⠀⠀⠀⢹⡆⠛⢶⡄⠀⠀⠀",
  "⠀⠀⠀⠀⡟⠀⠀⠀⠀⡇⠀⠀⠀⠀⢸⣸⠃⠀⠀⠙⢷⣖⣃⣠⡤⠴⠖⠋⠉⠀⠀⠀⠀⠀⠀⠈⣷⠀⡼⠃⠀⠀⠀",
  "⠀⠀⠀⢸⡇⠀⠀⠀⠀⡇⠀⠀⠀⠀⢸⡟⠀⠀⠀⠀⠈⢧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢹⣠⠏⠀⠀⠀⠀",
  "⠀⠀⠀⠈⣧⠀⠀⠀⠀⣷⠀⠀⠀⠀⣼⣇⠀⠀⠀⠀⠀⠈⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡿⠋⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠘⣧⠀⠀⠀⢿⣀⡀⠀⠀⡿⢻⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⡴⠟⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠈⠳⠤⠤⠼⢷⣇⣸⡾⠓⠚⠳⣄⣀⠀⠀⠀⠀⣀⣀⣀⣠⡤⠤⠴⠖⠛⠋⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⠉⠉⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
].join("\n");

const FONT = "font-family: Inter, system-ui, sans-serif;";

/**
 * Every row is printed at this height, also the rows with larger text next to
 * them, so the koala's lines stay flush against each other.
 */
const ROW_HEIGHT = "line-height: 16px;";

const KOALA_STYLE = `color: ${SIGNATURE_COLOR}; font-family: monospace; font-size: 14px; ${ROW_HEIGHT}`;

/** Blank braille characters between the koala and the text next to it. */
const GUTTER = "\u2800".repeat(4);

/**
 * The text printed to the right of the koala, keyed by the koala row it sits
 * next to, so the name and title stand beside the koala's head.
 */
const sideText = (
  t: (key: string) => string,
): Record<number, [text: string, style: string]> => ({
  7: [
    "Koala",
    `color: ${SIGNATURE_COLOR}; ${FONT} font-size: 26px; font-weight: 800; letter-spacing: -0.5px; ${ROW_HEIGHT}`,
  ],
  9: [
    t(SIGNATURE_KEYS.madeBy),
    `color: ${SIGNATURE_COLOR}; ${FONT} font-size: 10px; font-weight: 600; letter-spacing: 3px; opacity: 0.7; ${ROW_HEIGHT}`,
  ],
  10: [
    SIGNATURE_NAME,
    `color: ${SIGNATURE_COLOR}; ${FONT} font-size: 16px; font-weight: 700; ${ROW_HEIGHT}`,
  ],
  12: [
    t(SIGNATURE_KEYS.title1),
    `color: ${SIGNATURE_COLOR}; ${FONT} font-size: 12px; font-style: italic; opacity: 0.85; ${ROW_HEIGHT}`,
  ],
  13: [
    t(SIGNATURE_KEYS.title2),
    `color: ${SIGNATURE_COLOR}; ${FONT} font-size: 12px; font-style: italic; opacity: 0.85; ${ROW_HEIGHT}`,
  ],
});

let hasPrinted = false;

/**
 * Prints a signature of the app's maker to the browser console, for the
 * curious developers who open their devtools: the koala with the name and
 * title beside it. Only prints once per page load, so re-mounts (e.g. React
 * StrictMode) don't print it twice.
 *
 * @param t - Translates the signature's texts into the user's language, so
 * call this once the translations have loaded.
 */
export function printConsoleSignature(t: (key: string) => string): void {
  if (hasPrinted) return;
  hasPrinted = true;

  const side = sideText(t);

  const segments: [text: string, style: string][] = KOALA_ART.split(
    "\n",
  ).flatMap((line, row): [string, string][] => {
    const text = side[row];
    const newline: [string, string] = ["\n", ""];

    return text
      ? [[`${line}${GUTTER}`, KOALA_STYLE], text, newline]
      : [[line, KOALA_STYLE], newline];
  });

  console.log(
    segments.map(([text]) => `%c${text}`).join(""),
    ...segments.map(([, style]) => style),
  );
}

/** Resets the print-once guard. Only intended for tests. */
export function resetConsoleSignature(): void {
  hasPrinted = false;
}
