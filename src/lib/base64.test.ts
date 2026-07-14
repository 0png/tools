import { describe, expect, it } from "vitest";

import {
  MAX_BASE64_INPUT_CHARACTERS,
  decodeBase64Bytes,
  runBase64,
} from "@/lib/base64";

describe("runBase64", () => {
  it("round-trips Unicode text without lossy ASCII conversion", () => {
    const source = "Hello, 世界 👋🏽 — 0png";
    const encoded = runBase64(source, "encode");

    expect(encoded.ok).toBe(true);
    if (!encoded.ok) {
      return;
    }

    const decoded = runBase64(encoded.output, "decode");
    expect(decoded).toMatchObject({ ok: true, output: source });
  });

  it("preserves whitespace, a leading BOM, combining marks, and NUL", () => {
    const source = " \t\n\uFEFFe\u0301\0 ";
    const encoded = runBase64(source, "encode");
    expect(encoded.ok).toBe(true);
    if (encoded.ok) {
      expect(runBase64(encoded.output, "decode")).toMatchObject({
        ok: true,
        output: source,
      });
    }
  });

  it("accepts unpadded Base64 and harmless whitespace", () => {
    expect(runBase64("5L2g 5aW9\n", "decode")).toMatchObject({
      ok: true,
      output: "你好",
    });
    expect(runBase64("SGVsbG8", "decode")).toMatchObject({
      ok: true,
      output: "Hello",
    });
  });

  it("rejects malformed alphabet, padding, and non-canonical pad bits", () => {
    expect(runBase64("not_base64", "decode")).toMatchObject({
      code: "invalid-base64",
      ok: false,
    });
    expect(runBase64("SGV=sbG8=", "decode")).toMatchObject({
      code: "invalid-base64",
      ok: false,
    });
    expect(decodeBase64Bytes("AB==")).toBeNull();
    expect(runBase64("SGVsbG8\u00a0", "decode")).toMatchObject({
      code: "invalid-base64",
      ok: false,
    });
  });

  it("reports decoded binary that is not valid UTF-8", () => {
    expect(runBase64("/w==", "decode")).toMatchObject({
      code: "invalid-utf8",
      ok: false,
    });
  });

  it("rejects empty and oversized input before processing", () => {
    expect(runBase64("", "encode")).toMatchObject({
      code: "empty-input",
      ok: false,
    });
    expect(runBase64("   ", "encode")).toMatchObject({ ok: true });
    expect(runBase64("\ud800", "encode")).toMatchObject({
      code: "invalid-unicode",
      ok: false,
    });
    expect(
      runBase64("a".repeat(MAX_BASE64_INPUT_CHARACTERS + 1), "encode"),
    ).toMatchObject({ code: "input-too-large", ok: false });
  });
});
