import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  KOALA_ART,
  printConsoleSignature,
  resetConsoleSignature,
  SIGNATURE_COLOR,
  SIGNATURE_KEYS,
  SIGNATURE_NAME,
} from "~/util/signature.util";

const english: Record<string, string> = {
  [SIGNATURE_KEYS.madeBy]: "MADE BY",
  [SIGNATURE_KEYS.title1]: "Commissioner of Internal Affairs",
  [SIGNATURE_KEYS.title2]: "of the 20th Board of Study Association Sticky",
};
const t = (key: string) => english[key] ?? key;

describe("printConsoleSignature", () => {
  let logSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    resetConsoleSignature();
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("prints the koala, the maker's name and their title", () => {
    printConsoleSignature(t);

    expect(logSpy).toHaveBeenCalledTimes(1);
    const [message] = logSpy.mock.calls[0] as string[];
    for (const line of KOALA_ART.split("\n")) {
      expect(message).toContain(line);
    }
    expect(message).toContain(SIGNATURE_NAME);
    for (const text of Object.values(english)) {
      expect(message).toContain(text);
    }
  });

  it("passes one style per %c segment, in the signature colour", () => {
    printConsoleSignature(t);

    const [message, ...styles] = logSpy.mock.calls[0] as string[];
    expect(styles).toHaveLength(message.split("%c").length - 1);
    expect(styles[0]).toContain(`color: ${SIGNATURE_COLOR}`);
  });

  it("draws every line of the koala at the same width", () => {
    const widths = new Set(KOALA_ART.split("\n").map((l) => [...l].length));
    expect(widths.size).toBe(1);
  });

  it("prints the name on the same row as a koala line", () => {
    printConsoleSignature(t);

    const [message] = logSpy.mock.calls[0] as string[];
    const nameRow = message
      .split("\n")
      .find((row) => row.includes(SIGNATURE_NAME));
    expect(nameRow).toBeDefined();
    expect(KOALA_ART.split("\n").some((line) => nameRow?.includes(line))).toBe(
      true,
    );
  });

  it("prints the texts in the language of the given translator", () => {
    printConsoleSignature((key) => `nl:${key}`);

    const [message] = logSpy.mock.calls[0] as string[];
    for (const key of Object.values(SIGNATURE_KEYS)) {
      expect(message).toContain(`nl:${key}`);
    }
    expect(message).not.toContain("MADE BY");
  });

  it("only prints once per page load", () => {
    printConsoleSignature(t);
    printConsoleSignature(t);

    expect(logSpy).toHaveBeenCalledTimes(1);
  });
});
