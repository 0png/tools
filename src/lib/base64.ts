export const MAX_BASE64_INPUT_CHARACTERS = 1_000_000;

const BASE64_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64_VALUE_BY_CHARACTER = new Map(
  Array.from(BASE64_ALPHABET, (character, index) => [character, index]),
);

export type Base64Action = "decode" | "encode";

type Base64ErrorCode =
  | "empty-input"
  | "input-too-large"
  | "invalid-base64"
  | "invalid-unicode"
  | "invalid-utf8";

export type Base64Failure = {
  code: Base64ErrorCode;
  ok: false;
};

export type Base64Success = {
  action: Base64Action;
  ok: true;
  output: string;
  summary: {
    inputBytes: number;
    inputCharacters: number;
    outputBytes: number;
    outputCharacters: number;
  };
};

export type Base64Result = Base64Failure | Base64Success;

const textEncoder = new TextEncoder();

export function runBase64(input: string, action: Base64Action): Base64Result {
  if (input.length === 0) {
    return { code: "empty-input", ok: false };
  }

  if (input.length > MAX_BASE64_INPUT_CHARACTERS) {
    return { code: "input-too-large", ok: false };
  }

  if (action === "encode") {
    if (hasUnpairedSurrogate(input)) {
      return { code: "invalid-unicode", ok: false };
    }

    const inputBytes = textEncoder.encode(input);
    const output = encodeBase64Bytes(inputBytes);

    return {
      action,
      ok: true,
      output,
      summary: {
        inputBytes: inputBytes.length,
        inputCharacters: input.length,
        outputBytes: textEncoder.encode(output).length,
        outputCharacters: output.length,
      },
    };
  }

  const decoded = decodeBase64Bytes(input);

  if (!decoded) {
    return { code: "invalid-base64", ok: false };
  }

  let output: string;

  try {
    output = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      decoded,
    );
  } catch {
    return { code: "invalid-utf8", ok: false };
  }

  return {
    action,
    ok: true,
    output,
    summary: {
      inputBytes: textEncoder.encode(input).length,
      inputCharacters: input.length,
      outputBytes: decoded.length,
      outputCharacters: output.length,
    },
  };
}

export function encodeBase64Bytes(bytes: Uint8Array): string {
  const chunks: string[] = [];

  for (let index = 0; index < bytes.length; index += 3) {
    const first = bytes[index] ?? 0;
    const second = bytes[index + 1] ?? 0;
    const third = bytes[index + 2] ?? 0;
    const combined = (first << 16) | (second << 8) | third;
    const remaining = bytes.length - index;

    chunks.push(
      BASE64_ALPHABET[(combined >> 18) & 63],
      BASE64_ALPHABET[(combined >> 12) & 63],
      remaining > 1 ? BASE64_ALPHABET[(combined >> 6) & 63] : "=",
      remaining > 2 ? BASE64_ALPHABET[combined & 63] : "=",
    );
  }

  return chunks.join("");
}

export function decodeBase64Bytes(input: string): Uint8Array | null {
  const compact = input.replace(/[\t\n\f\r ]+/g, "");

  if (
    !compact ||
    compact.length % 4 === 1 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(compact)
  ) {
    return null;
  }

  const firstPaddingIndex = compact.indexOf("=");
  if (firstPaddingIndex >= 0 && compact.length % 4 !== 0) {
    return null;
  }

  const padded = compact.padEnd(Math.ceil(compact.length / 4) * 4, "=");
  const paddingLength = padded.endsWith("==")
    ? 2
    : padded.endsWith("=")
      ? 1
      : 0;
  const outputLength = (padded.length / 4) * 3 - paddingLength;
  const output = new Uint8Array(outputLength);
  let outputIndex = 0;

  for (let index = 0; index < padded.length; index += 4) {
    const values = [
      padded[index],
      padded[index + 1],
      padded[index + 2],
      padded[index + 3],
    ].map((character) =>
      character === "=" ? 0 : BASE64_VALUE_BY_CHARACTER.get(character),
    );

    if (values.some((value) => typeof value !== "number")) {
      return null;
    }

    const combined =
      ((values[0] as number) << 18) |
      ((values[1] as number) << 12) |
      ((values[2] as number) << 6) |
      (values[3] as number);

    if (outputIndex < output.length) {
      output[outputIndex++] = (combined >> 16) & 255;
    }
    if (outputIndex < output.length) {
      output[outputIndex++] = (combined >> 8) & 255;
    }
    if (outputIndex < output.length) {
      output[outputIndex++] = combined & 255;
    }
  }

  const canonicalInput = compact.replace(/=+$/, "");
  const canonicalOutput = encodeBase64Bytes(output).replace(/=+$/, "");

  return canonicalInput === canonicalOutput ? output : null;
}

function hasUnpairedSurrogate(input: string): boolean {
  for (let index = 0; index < input.length; index += 1) {
    const code = input.charCodeAt(index);

    if (code >= 0xd800 && code <= 0xdbff) {
      const next = input.charCodeAt(index + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) {
        return true;
      }
      index += 1;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      return true;
    }
  }

  return false;
}
