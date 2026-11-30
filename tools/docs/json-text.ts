// JSON as the documentation shows it, and where the members of a JSON text are.
import type { Json } from "../schema-json.ts";

/** JSON on one line with a space after each comma and colon: `{ "a": [1, 2] }`. */
export function oneLine(v: Json): string {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(oneLine).join(", ")}]`;
  const ks = Object.keys(v);
  return ks.length === 0 ? "{}" : `{ ${ks.map((k) => `${JSON.stringify(k)}: ${oneLine(v[k])}`).join(", ")} }`;
}

/** Two-space JSON in which an array or object that fits in `width` characters stays on one line. */
export function compactJson(v: Json, width = 100, indent = ""): string {
  const flat = oneLine(v);
  if (flat.length + indent.length <= width || v === null || typeof v !== "object") return flat;
  const inner = indent + "  ";
  if (Array.isArray(v)) return `[\n${v.map((x) => inner + compactJson(x, width, inner)).join(",\n")}\n${indent}]`;
  const ks = Object.keys(v);
  return `{\n${ks.map((k) => `${inner}${JSON.stringify(k)}: ${compactJson(v[k], width, inner + " ".repeat(0))}`).join(",\n")}\n${indent}}`;
}

/** The lines (1-based, inclusive) that the value of each object member of a JSON text spans, by member path
 * ("targets.windows"). Arrays are not entered. */
export function memberLines(text: string): Map<string, [number, number]> {
  const out = new Map<string, [number, number]>();
  let i = 0;
  let line = 1;
  const ws = () => {
    while (i < text.length && /\s/.test(text[i])) {
      if (text[i] === "\n") line++;
      i++;
    }
  };
  const str = () => {
    let s = "";
    i++; // opening quote
    while (text[i] !== '"') {
      if (text[i] === "\\") {
        s += text[i] + text[i + 1];
        i += 2;
      } else s += text[i++];
    }
    i++;
    return JSON.parse(`"${s}"`) as string;
  };
  const value = (path: string) => {
    ws();
    const c = text[i];
    if (c === "{") {
      i++;
      ws();
      if (text[i] === "}") return void i++;
      for (;;) {
        ws();
        const startLine = line;
        const k = str();
        ws();
        i++; // colon
        const p = path === "" ? k : `${path}.${k}`;
        value(p);
        out.set(p, [startLine, line]);
        ws();
        if (text[i] === ",") {
          i++;
          continue;
        }
        i++; // closing brace
        return;
      }
    }
    if (c === "[") {
      i++;
      ws();
      if (text[i] === "]") return void i++;
      for (;;) {
        value("\0");
        ws();
        if (text[i] === ",") {
          i++;
          continue;
        }
        i++;
        return;
      }
    }
    if (c === '"') return void str();
    while (i < text.length && !/[\s,\]}]/.test(text[i])) i++;
  };
  value("");
  for (const k of [...out.keys()]) if (k.includes("\0")) out.delete(k);
  return out;
}
