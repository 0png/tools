export const MAX_JSON_INPUT_CHARACTERS = 500_000;
export const JSON_FORMATTER_INDENT = 2;

export type JsonFormatterAction = "format" | "minify" | "validate";
export type JsonFormatterRootType =
  | "array"
  | "boolean"
  | "null"
  | "number"
  | "object"
  | "string";
export type JsonFormatterErrorCode =
  | "empty-input"
  | "input-too-large"
  | "invalid-json";

export type JsonFormatterErrorLocation = {
  column: number;
  excerpt: string;
  line: number;
  position: number;
};

export type JsonFormatterSuccess = {
  action: JsonFormatterAction;
  ok: true;
  output: string;
  summary: {
    inputCharacters: number;
    inputLines: number;
    outputCharacters: number;
    outputLines: number;
    rootItemCount: number | null;
    rootType: JsonFormatterRootType;
  };
};

export type JsonFormatterError = {
  code: JsonFormatterErrorCode;
  location: JsonFormatterErrorLocation | null;
  message: string;
  ok: false;
};

export type JsonFormatterResult = JsonFormatterSuccess | JsonFormatterError;

export function runJsonFormatter(
  input: string,
  action: JsonFormatterAction,
): JsonFormatterResult {
  if (!input.trim()) {
    return {
      code: "empty-input",
      location: null,
      message: "Paste JSON before running the formatter.",
      ok: false,
    };
  }

  if (input.length > MAX_JSON_INPUT_CHARACTERS) {
    return {
      code: "input-too-large",
      location: null,
      message: `Input exceeds the ${MAX_JSON_INPUT_CHARACTERS.toLocaleString()} character guard.`,
      ok: false,
    };
  }

  try {
    const parsed = JSON.parse(input) as unknown;
    const output =
      action === "minify"
        ? JSON.stringify(parsed)
        : action === "format"
          ? JSON.stringify(parsed, null, JSON_FORMATTER_INDENT)
          : input;

    return {
      action,
      ok: true,
      output,
      summary: {
        inputCharacters: input.length,
        inputLines: countLines(input),
        outputCharacters: output.length,
        outputLines: countLines(output),
        rootItemCount: getRootItemCount(parsed),
        rootType: getRootType(parsed),
      },
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid JSON input.";

    return {
      code: "invalid-json",
      location: getJsonErrorLocation(input, message),
      message,
      ok: false,
    };
  }
}

export function getJsonErrorLocation(
  input: string,
  errorMessage: string,
): JsonFormatterErrorLocation | null {
  const positionMatch = errorMessage.match(/position\s+(\d+)/i);
  if (positionMatch) {
    const position = Number(positionMatch[1]);
    if (Number.isFinite(position)) {
      return buildLocationFromPosition(input, position);
    }
  }

  const lineColumnMatch = errorMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColumnMatch) {
    const line = Number(lineColumnMatch[1]);
    const column = Number(lineColumnMatch[2]);
    if (Number.isFinite(line) && Number.isFinite(column)) {
      return buildLocationFromLineColumn(input, line, column);
    }
  }

  const unexpectedTokenMatch = errorMessage.match(
    /Unexpected token '([^']+)'/i,
  );
  const unexpectedToken = unexpectedTokenMatch?.[1];
  if (unexpectedToken?.length === 1) {
    const position = /[}\]]/.test(unexpectedToken)
      ? input.lastIndexOf(unexpectedToken)
      : input.indexOf(unexpectedToken);
    if (position >= 0) {
      return buildLocationFromPosition(input, position);
    }
  }

  return null;
}

function buildLocationFromPosition(
  input: string,
  position: number,
): JsonFormatterErrorLocation {
  const boundedPosition = Math.max(0, Math.min(position, input.length));
  const before = input.slice(0, boundedPosition);
  const line = before.split(/\r\n|\r|\n/).length;
  const lineStart = before.lastIndexOf("\n") + 1;
  const column = boundedPosition - lineStart + 1;
  const excerpt = getLineExcerpt(input, line);

  return {
    column,
    excerpt,
    line,
    position: boundedPosition,
  };
}

function buildLocationFromLineColumn(
  input: string,
  line: number,
  column: number,
): JsonFormatterErrorLocation {
  const lines = input.split(/\r\n|\r|\n/);
  const boundedLine = Math.max(1, Math.min(line, lines.length));
  const excerpt = lines[boundedLine - 1] ?? "";
  let position = 0;

  for (let index = 0; index < boundedLine - 1; index += 1) {
    position += (lines[index]?.length ?? 0) + 1;
  }

  position += Math.max(0, Math.min(column - 1, excerpt.length));

  return {
    column,
    excerpt,
    line: boundedLine,
    position,
  };
}

function getLineExcerpt(input: string, line: number): string {
  return input.split(/\r\n|\r|\n/)[line - 1] ?? "";
}

function countLines(value: string): number {
  return value.length === 0 ? 1 : value.split(/\r\n|\r|\n/).length;
}

function getRootType(value: unknown): JsonFormatterRootType {
  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {
    return "array";
  }

  switch (typeof value) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    default:
      return "object";
  }
}

function getRootItemCount(value: unknown): number | null {
  if (Array.isArray(value)) {
    return value.length;
  }

  if (value && typeof value === "object") {
    return Object.keys(value).length;
  }

  return null;
}
