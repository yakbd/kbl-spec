# Coverage: keyd configuration files ↔ `.kbl.json`

Every part of a keyd configuration file (`.conf`) and of keyd's layout snippets, with its home in `.kbl.json` or the
loss kind that reports it (format `keyd`, SPEC §16.11, new in 0.13). Writer: `targets/keyd.md`. Importer and writer:
`yakbd convert -from keyd` / `-to keyd`. An import writes a 0.13 file that adds `targets.keyd` and no other output
(SPEC §16, D338).

## 1. Sources

keyd v2.6.0 (tag `v2.6.0`, commit `7c0aecb`, github.com/rvaiya/keyd, MIT): its manual `docs/keyd.scdoc` and its
source (`src/ini.c`, `src/config.c`, `src/keys.c`, `src/keyboard.c`, `src/unicode.c`), read for behaviour only, and
measurements with keyd's own test harness (`targets/keyd.md` §10; `CLEAN-ROOM.md`, "keyd"). keyd ships 102 layout
snippets (`layouts/de`, …). They appear to be dumps of X keyboard layouts made with its `scripts/dump-xkb-config`.
None is copied into this repository, and no fixture is made from one. **[KEYD]** and **[KM]** cite as in
`targets/keyd.md`.

**What a file holds** **[KEYD]**. A file is lines. A line that begins with `[` and ends with `]` starts a section,
and a line that begins with `#` is a comment. Any other line is an entry `key = value`, split at its first `=` (so
the key may be `=`), or `include <file>`, which reads a file of keyd's data folder. A configuration begins with
`[ids]`. `[global]` holds settings (`default_layout`, time outs), and `[aliases]` names keys. Every other section is
a layer:

- `[x]` plain;
- `[x:S]`, `[x:G]` (or another modifier set) holding those modifiers while active;
- `[x:layout]` a layout;
- `[x+y]` a composite, active while all its layers are.
Values are keys (`a`, `S-a`, `C-a`), characters (UTF-8), `macro(…)`, and actions (`layer()`, `oneshot()`,
`toggle()`, `swap()`, `setlayout()`, `overload()`, …). Keys on the left of `a+b = …` are chords. A layout snippet
has the layout section and its layers, without `[ids]`.

**The shipped snippets** **[KM]** use four section shapes only, `[x:layout]`, `[x_shift:S]`, `[x_altgr:G]` and
`[x_altgr+x_shift]`, the action `layer()` only (`shift = layer(x_shift)`, `altgr = layer(x_altgr)`), and single characters
as values. On the left they name only the 47 character keys of the US layout, `shift` and `altgr`. An empty value
leaves the key unbound. Eight of them have CRLF line ends, which keyd trims. No snippet maps the key left of Z (`102nd`), so on
ISO keyboards it types the US `<` and `>`.

## 2. Members and sections

| part | home in `.kbl.json` | loss |
|---|---|---|
| the layout section `[<n>:layout]` | the hardware layer `base` (`[]`); `metadata.name` and `targets.keyd.name` are `<n>`; `metadata.id` `und`; `metadata.provenance.format` `keyd`, `source` the file's name | `keyd.memberDropped` for a name that is no `targets.keyd.name` (it stays in `metadata.name`) |
| several layout sections | the one `[global]` `default_layout` names, else the first | `keyd.sectionDropped` for the others |
| `shift = layer(S)`, `altgr = layer(G)` in the layout section (also `leftshift`, `rightshift`, `rightalt`), with S of type `:S` and G of type `:G` | the layers `shift` (`[shift]`) and `altgr` (`[altR]`) | — |
| the composite `[G+S]` | the layer `altgrShift` (`[shift, altR]`) | — |
| `capslock = toggle(C)` with C a plain section, and the composites of C with S, G and both | the layers `caps`, `capsShift`, `capsAltgr`, `capsAltgrShift`; `targets.keyd.capsLock` `layer` | — |
| no `capslock = toggle(…)` | no Caps Lock layer; `targets.keyd.capsLock` `host` (Caps Lock reached the host) | — |
| a value `oneshot(D)`, D a plain section | a dead key (§4) | — |
| `[ids]` | `targets.keyd.ids`, the lines in order | `keyd.memberDropped` for a line that is no item of `ids` (`m:…`) |
| `[global]` `default_layout` | which layout section is read | — |
| other `[global]` entries, `[main]`, `[aliases]`, other sections | — | `keyd.sectionDropped`, one entry per section |
| `include <file>` | — | `keyd.includeDropped` |
| comments, blank lines, CRLF, which of a key's names is written, order | — | `keyd.syntaxDetailsIgnored` |
| an input that is not UTF-8 text or has no layout section | nothing is written | `keyd.malformed` (fatal) |

**Keys.** The left side of an entry is read through `targets/keyd-default-keyname.tsv`, by its `keyName` or its
`aliases` column (`'` and `apostrophe` both give `Quote`). A name the table lacks is `keyd.entryDropped`. Each
position read gets a `positions` entry without a scan code. The import writes no `targets.keyd.keys` pin, because the
table's names read back as the same keys.

## 3. Values

| value | binding |
|---|---|
| one character (UTF-8; ASCII as the US key keyd sends) | that character |
| `space`, `tab`, `enter`, `backspace`, `esc`, `delete` | U+0020, U+0009, U+000D, U+0008 (the backspace action), U+001B, U+007F |
| `noop` | an explicit nothing (`""`) |
| an empty value | no binding: keyd treats the key as unbound in that section (§3 says what it types) |
| `macro(…)` of characters and the keys of the row above | the text they type, in order |
| `oneshot(D)` | `{"deadKey": D'}`, D' the dead key of §4 |
| anything else: a key with modifiers (`S-a`, `C-a`), another key (`left`, `f1`), another action, a chord on the left | no binding (`keyd.entryDropped`) |

**What keyd types where a section leaves a key out** **[KM]**, so that the import holds what the file types:

- **Layout section**: a character key of the US layout that the section leaves out types its US character (`a`).
  The import binds the 47 character keys and Space in the base layer with their US characters. Other keys are not
  imported.
- **Shift section**: when the base value of a key it leaves out is an ASCII character *c*, the key types the US Shift
  character of the key keyd sends for *c*, or *c* itself when *c* already needs Shift (base `y = z` → `Z`, base
  `] = +` → `+`). The import binds that character in `shift`. When the base value is U+0080 or above, the key types
  garbage, and the import leaves it unbound in `shift`. The US Shift pairs: `` ` `` `~`,
  `1` `!`, `2` `@`, `3` `#`, `4` `$`, `5` `%`, `6` `^`, `7` `&`, `8` `*`, `9` `(`, `0` `)`, `-` `_`, `=` `+`, `[`
  `{`, `]` `}`, `\` `|`, `;` `:`, `'` `"`, `,` `<`, `.` `>`, `/` `?`, and `a`–`z` `A`–`Z`.
- **AltGr section**: a key it leaves out is sent with right Alt held. An ASCII base value reaches the program as
  Alt+key, no text **[KM]**. A base value U+0080 and above is sent as its compose sequence with Alt held **[KM]**:
  libxkbcommon's compose (the harness) and Qt type the base character, GTK passes the keys on as Alt shortcuts (read
  in their source, not run). Programs differ, so the import leaves the key unbound in `altgr`, and the build writes
  `noop` there (`targets/keyd.md` §3).
- **Shift+AltGr composite**: a key it leaves out, when the AltGr section holds the key with an ASCII value *c* and
  the Shift section does not hold it, types in both press orders the US Shift character of the key keyd sends for
  *c*, or *c* itself when *c* already needs Shift (AltGr `[ = [` → `{`, AltGr `q = @` → `@`) **[KM]**: keyd sends
  *c* with Shift still held. The import binds that character in `altgrShift`. Otherwise the key sends the value of
  the layer pressed last with the other modifier held: Alt+key (no text) for an ASCII value, garbage, or for a value
  U+0080 and above its sequence with Alt held (as for AltGr). The import leaves it unbound in `altgrShift`.
- **Caps Lock sections** (with `capslock = toggle(C)`): a key C leaves out types its layout value. The import
  leaves it unbound in `caps`, and `settings.capsLockFallback` (default `true`) gives the same. A key a composite of C
  leaves out types what the same section without C gives (the Shift, AltGr or Shift+AltGr section). The import
  leaves it unbound in that Caps Lock layer, and `settings.capsLockFallback` gives the same.

## 4. Dead keys

A plain section D that a value `oneshot(D)` reaches is a dead key (`deadKeys`). Its id is D without the prefix
`<n>_` of the layout's name when D has it (`fo_t_k0_keyd_d1` → `d1`), else D. Its entries, in the order of the
section's entries:

- an entry `k = v` of D: base the text key *k* types in the base layer (or `{"deadKey": E}` when *k* types dead key
  E), result *v* read as §3 (`oneshot(F)`: `{"deadKey": F'}`);
- an entry of a composite of D with S, G or both: the same, with the text *k* types in that state. An entry whose
  result equals that text is not imported (it is the build's fallback, `targets/keyd.md` §5). Neither is an entry
  whose base an earlier entry of D already has (a `space` entry in D and in its Shift composite gives one entry);
- `spacing`: the value of D's entry for `space` when it is one character, else the value of D's entry for its own
  key, else `""`;
- `noMatch` `emitText`, what keyd does for a key without an entry (`targets/keyd.md` §5).

`targets.keyd.deadKeys` lists the imported dead keys in the order of their sections, so a written file numbers them
as the input did.

## 5. Differences and choices

- An import of a file the keyd target wrote gives back its layout, because the section shape, the fixed entries and
  the dead sections are those of `targets/keyd.md`. The dead keys' ids are the section names without the prefix, and
  `noMatch` is `emitText`.
- The import does not model the host's Caps Lock (`capsLock` `host`). It writes no Caps Lock layer, so the file says
  what `settings.capsLockFallback` gives, and a build for keyd keeps passing Caps Lock to the host.
- keyd's `include` reads a file of its own data folder. The importer reads none (§2). A snippet included by a
  configuration is imported by converting the snippet itself.
