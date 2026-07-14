import { describe, expect, it } from "vitest";

import {
  MAX_JSON_INPUT_CHARACTERS,
  getJsonErrorLocation,
  runJsonFormatter,
} from "@/lib/json-formatter";

describe("runJsonFormatter", () => {
  it("formats valid JSON with stable indentation", () => {
    const result = runJsonFormatter('{"a":1,"b":[true,false]}', "format");

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.output).toBe(
      '{\n  "a": 1,\n  "b": [\n    true,\n    false\n  ]\n}',
    );
    expect(result.summary.rootType).toBe("object");
    expect(result.summary.rootItemCount).toBe(2);
  });

  it("minifies valid JSON", () => {
    const result = runJsonFormatter('{\n  "a": 1,\n  "b": 2\n}', "minify");

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.output).toBe('{"a":1,"b":2}');
    expect(result.summary.outputLines).toBe(1);
  });

  it("keeps original text for validate", () => {
    const input = '{\n  "a": 1\n}';
    const result = runJsonFormatter(input, "validate");

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.output).toBe(input);
  });

  it("rejects empty input", () => {
    const result = runJsonFormatter("   ", "format");

    expect(result).toMatchObject({
      code: "empty-input",
      ok: false,
    });
  });

  it("guards overly large input before parsing", () => {
    const input = "x".repeat(MAX_JSON_INPUT_CHARACTERS + 1);
    const result = runJsonFormatter(input, "format");

    expect(result).toMatchObject({
      code: "input-too-large",
      ok: false,
    });
  });

  it("extracts parse position from invalid json", () => {
    const result = runJsonFormatter('{\n  "a": 1,\n}', "format");

    expect(result.ok).toBe(false);
    if (result.ok) {
      return;
    }

    expect(result.code).toBe("invalid-json");
    expect(result.location).not.toBeNull();
    expect(result.location).toMatchObject({
      column: 1,
      line: 3,
    });
  });
});

describe("getJsonErrorLocation", () => {
  it("handles line/column based parse messages", () => {
    const location = getJsonErrorLocation(
      "{\n  bad\n}",
      "Expected property name in JSON at line 2 column 3",
    );

    expect(location).toMatchObject({
      column: 3,
      excerpt: "  bad",
      line: 2,
    });
  });

  it("locates modern V8 unexpected-token messages without a numeric position", () => {
    const location = getJsonErrorLocation(
      '{\n  "name":\n}',
      `Unexpected token '}', "{"name": }" is not valid JSON`,
    );

    expect(location).toMatchObject({
      column: 1,
      excerpt: "}",
      line: 3,
    });
  });
});
