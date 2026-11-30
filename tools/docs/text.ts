// Markdown helpers of the documentation generator: headings and their anchors, link rewriting, the documents it
// reads and where the website serves them.
import { existsSync, readFileSync } from "node:fs";
import { posix } from "node:path";
import GithubSlugger from "github-slugger";

/** The website that serves the documentation (yakbd/yakbd.github.io). */
export const site = "https://yakbd.github.io";
/** Files of this repository the website does not carry are linked on GitHub, on `main`. */
export const repoBlob = "https://github.com/yakbd/kbl-spec/blob/main/";

/** The route of a repository file on the website (its sources.json), or undefined when the site does not carry it. */
export function route(path: string): string | undefined {
  if (path === "SPEC.md") return "/spec/format";
  if (path === "RECIPES.md") return "/spec/recipes";
  if (path === "COMPATIBILITY.md") return "/spec/compatibility";
  if (path === "STATUS.md") return "/spec/status";
  if (path === "DECISIONS.md") return "/spec/decisions";
  let m = /^targets\/([a-z0-9-]+)\.md$/.exec(path);
  if (m) return `/spec/${m[1]}`;
  m = /^coverage\/([a-z0-9-]+)\.md$/.exec(path);
  if (m) return `/spec/coverage/${m[1]}`;
  m = /^reference\/([a-z0-9-]+)\.md$/.exec(path);
  if (m) return m[1] === "index" ? "/spec/reference/" : `/spec/reference/${m[1]}`;
  return undefined;
}

/** The URL of a repository file: its website page, else the file on GitHub. */
export const urlOf = (path: string) => {
  const r = route(path);
  return r === undefined ? repoBlob + path : site + r;
};

/** The URL of the Markdown copy of a website page (`/spec/format.md`; `/spec/reference/index.md`). */
export const mdUrlOf = (path: string) => {
  const r = route(path);
  if (r === undefined) return repoBlob + path;
  return site + (r.endsWith("/") ? r + "index" : r) + ".md";
};

/** The text a heading shows: Markdown code, emphasis and links reduced to their text. */
export const plain = (heading: string) =>
  heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/(^|\W)\*([^*]+)\*(?=\W|$)/g, "$1$2")
    .trim();

export interface Heading {
  level: number;
  /** The heading's Markdown text. */
  text: string;
  /** Its anchor, as GitHub and the website make it (github-slugger, duplicates numbered in document order). */
  slug: string;
  /** Line index in the document. */
  line: number;
}

/** Calls `f` for every line of `md` outside fenced code, with its index; returns nothing. */
export function eachTextLine(md: string, f: (line: string, i: number) => void) {
  let fence: string | null = null;
  md.split("\n").forEach((line, i) => {
    const m = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (m) {
      if (fence === null) fence = m[1];
      else if (m[1][0] === fence[0] && m[1].length >= fence.length) fence = null;
      return;
    }
    if (fence === null) f(line, i);
  });
}

/** The ATX headings of a Markdown document with their anchors. */
export function headings(md: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  eachTextLine(md, (line, i) => {
    const m = /^(#{1,6}) +(.*?) *#* *$/.exec(line);
    if (m) out.push({ level: m[1].length, text: m[2], slug: slugger.slug(plain(m[2])), line: i });
  });
  return out;
}

const cache = new Map<string, string>();
/** A repository file's text (read once). */
export function readDoc(path: string): string {
  let t = cache.get(path);
  if (t === undefined) {
    t = readFileSync(path, "utf8");
    cache.set(path, t);
  }
  return t;
}

/** The heading of section `§n` ("8", "9.4") of a document, as the `spec` documentation key names it. */
export function section(path: string, num: string): Heading | undefined {
  const re = new RegExp(`^${num.replaceAll(".", "\\.")}(?:\\. | )`);
  return headings(readDoc(path)).find((h) => h.level >= 2 && h.level <= 4 && re.test(h.text));
}

/** A `spec` reference ("SPEC.md §8", "targets/windows.md §1") as its document, heading and URL. */
export function specRef(ref: string): { path: string; heading: Heading; url: string; title: string } {
  const m = /^(SPEC\.md|targets\/[a-z0-9-]+\.md|coverage\/[a-z0-9-]+\.md) §([0-9]+(?:\.[0-9]+)*)$/.exec(ref);
  if (!m || !existsSync(m[1])) throw new Error(`spec reference ${JSON.stringify(ref)}: no such document`);
  const h = section(m[1], m[2]);
  if (!h) throw new Error(`spec reference ${JSON.stringify(ref)}: no such section`);
  return { path: m[1], heading: h, url: `${urlOf(m[1])}#${h.slug}`, title: plain(h.text) };
}

/** Rewrites every Markdown link of `md` (a document at repository path `from`) with `f(href)`; code (fenced code and
 *  code spans) stays as it is. */
export function rewriteLinks(md: string, f: (href: string) => string): string {
  const lines = md.split("\n");
  eachTextLine(md, (line, i) => {
    lines[i] = outsideCodeSpans(line, (text, first) =>
      (first ? text.replace(/^(\s{0,3}\[[^\]]+\]:\s*)(\S+)/, (_, a: string, h: string) => a + f(h)) : text)
        .replace(/\]\((<?)([^)\s>]+)(>?)((?:\s+"[^"]*")?)\)/g, (_, lt: string, h: string, gt: string, t: string) => `](${lt}${f(h)}${gt}${t})`),
    );
  });
  return lines.join("\n");
}

/** Applies `f` to the parts of a line outside code spans (a run of backticks up to the next run of the same length;
 *  a run with no such end is literal text); `first` marks the part that starts the line. */
export function outsideCodeSpans(line: string, f: (text: string, first: boolean) => string): string {
  let out = "";
  let text = "";
  let first = true;
  let i = 0;
  while (i < line.length) {
    if (line[i] !== "`") {
      text += line[i++];
      continue;
    }
    let n = 0;
    while (line[i + n] === "`") n++;
    const run = "`".repeat(n);
    let end = line.indexOf(run, i + n);
    while (end >= 0 && line[end + n] === "`") {
      let m = n;
      while (line[end + m] === "`") m++;
      end = line.indexOf(run, end + m);
    }
    if (end < 0) {
      text += run;
      i += n;
      continue;
    }
    out += f(text, first) + line.slice(i, end + n);
    text = "";
    first = false;
    i = end + n;
  }
  return out + f(text, first);
}

/** Resolves a relative link of the document at `from` to [repository path, fragment]; undefined for absolute links. */
export function resolve(from: string, href: string): [string, string] | undefined {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return undefined;
  if (href.startsWith("#")) return [from, href];
  const [target, frag = ""] = href.split(/(?=#)/);
  const p = posix.normalize(posix.join(posix.dirname(from), target));
  if (p.startsWith("..")) throw new Error(`${from}: link leaves the repository: ${href}`);
  return [p, frag];
}

/** The same document with its relative links made absolute: website pages where the site has them, else GitHub. */
export function absoluteLinks(md: string, from: string): string {
  return rewriteLinks(md, (href) => {
    const r = resolve(from, href);
    if (!r) return href;
    const [path, frag] = r;
    return urlOf(path === "." ? "" : path) + frag;
  });
}

/** Removes VitePress line-highlight markers (`json {3-5}` → `json`) from fence info strings. */
export const plainFences = (md: string) => md.replace(/^(\s{0,3}(?:`{3,}|~{3,})[A-Za-z0-9_+-]+) \{[0-9,-]+\}$/gm, "$1");
