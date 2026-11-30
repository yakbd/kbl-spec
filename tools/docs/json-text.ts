// JSON as the documentation shows it, and where the members of a JSON text are.
import type { Json } from "../schema-json.ts";

/** Characters a reader cannot see or tell apart: controls, format characters (bidi marks, zero-width joiners),
 * combining marks, non-ASCII spaces, line and paragraph separators, private use, surrogates and noncharacters. */
const invisible = /[\p{Cc}\p{Cf}\p{Mn}\p{Me}\p{Zs}\p{Zl}\p{Zp}\p{Co}\p{Cs}\p{Noncharacter_Code_Point}]/gu;

/** JSON text with every invisible character of its strings written as a `\uXXXX` escape (surrogate pairs for those
 * beyond U+FFFF): the same JSON value, shown the same way everywhere. Plain spaces, and the newlines and tabs between
 * tokens, stay. Apply only to JSON text: outside strings JSON has no such characters but white space. */
export const visibleJson = (text: string) =>
  text.replace(invisible, (c) =>
    c === " " || c === "\n" || c === "\r" || c === "\t"
      ? c
      : [...Array(c.length).keys()].map((i) => "\\u" + c.charCodeAt(i).toString(16).padStart(4, "0")).join(""),
  );

/** JSON on one line with a space after each comma and colon: `{ "a": [1, 2] }`. */
export function oneLine(v: Json): string {
  if (v === null || typeof v !== "object") return visibleJson(JSON.stringify(v));
  if (Array.isArray(v)) return `[${v.map(oneLine).join(", ")}]`;
  const ks = Object.keys(v);
  return ks.length === 0 ? "{}" : `{ ${ks.map((k) => `${visibleJson(JSON.stringify(k))}: ${oneLine(v[k])}`).join(", ")} }`;
}

/** Two-space JSON in which an array or object that fits in `width` characters stays on one line. */
export function compactJson(v: Json, width = 100, indent = ""): string {
  const flat = oneLine(v);
  if (flat.length + indent.length <= width || v === null || typeof v !== "object") return flat;
  const inner = indent + "  ";
  if (Array.isArray(v)) return `[\n${v.map((x) => inner + compactJson(x, width, inner)).join(",\n")}\n${indent}]`;
  const ks = Object.keys(v);
  return `{\n${ks.map((k) => `${inner}${visibleJson(JSON.stringify(k))}: ${compactJson(v[k], width, inner)}`).join(",\n")}\n${indent}}`;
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
