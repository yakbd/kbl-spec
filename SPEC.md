# The `.kbl.json` keyboard-layout format, versions 0.12 and 0.13

Status: **0.12** (tag `v0.12.1`), a reset: the versions 0.4 to 0.8 are withdrawn (§1.1, D334). **0.13** (on `main`,
not released) is 0.12 with the output `targets.keyd` (D340). What stays stable in 0.x is in `COMPATIBILITY.md`.
Normative unless a section says "informative". The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used
as in RFC 2119. Decisions behind the rules are numbered in `DECISIONS.md` ("D7" = decision 7); questions put to the
owner are in `OPEN-QUESTIONS.md` ("Q3"). The JSON Schemas `schema/0.12/kbl.schema.json` and
`schema/0.13/kbl.schema.json` check the structure of a file (§1.1). This document also states the rules a schema
cannot check (§17). When this document and the schema accept different files, this document wins (D101).

A `.kbl.json` file holds one keyboard layout in two parts (D335, D336):

- **The core** defines the layout: its physical keys, modifiers, keys, layers, touch layouts, dead keys, gestures,
  displays, variables, transforms and tests (§4 to §15), with what they mean while a person types (§14). It can hold
  every piece of data a CLDR Keyboard 3.0 keyboard holds.
- **The outputs** are the members of `targets` (§16). Each adds one build target or file format to the file. An
  output is a translation of the core into its native format: it loses what that format cannot express, reports each
  loss (§17), and has settings of its own that only it reads. Only an output the file adds is built or written. A
  file without `targets` holds the core only.

This version defines ten build targets, Windows (`targets.windows`, `targets/windows.md`), macOS
(`targets.macos`), Linux XKB (`targets.xkb`), Android physical keyboards (`targets.android`), Android on-screen
keyboards (`targets.androidime`), iOS (`targets.ios`), ChromeOS (`targets.chromeos`), Keyman (`targets.keyman`),
QMK (`targets.qmk`) and Kanata (`targets.kanata`), and seven file formats, `.klc` (`targets.klc`), CLDR XML
(`targets.cldr`), VIA (`targets.via`), Vial (`targets.vial`), `.dof` (`targets.dof`), akl.gg (`targets.akl`) and
kbdgen (`targets.kbdgen`) (§16). Version 0.13 adds an eleventh build target, keyd (`targets.keyd`, `targets/keyd.md`,
D340). Further formats and targets come with later minor versions (D107).

Contents: 1 File · 2 Text values · 3 Top level · 4 `metadata` · 5 `settings` · 6 `positions` and `forms` ·
7 Modifiers · 8 `keys` · 9 Layers and bindings · 10 `deadKeys` · 11 Gestures · 12 `displays` · 13 `variables` and
`transforms` · 14 Event processing · 15 `tests` · 16 `targets` · 17 Losses · 18 Extensions · 19 Validation rules ·
Appendix A position names and scan codes.

---

## 1. File

- A `.kbl.json` file is one JSON object (RFC 8259), encoded as UTF-8 without a byte-order mark. The file name
  SHOULD end in `.kbl.json`.
- Property names are lowerCamelCase. **No property is allowed that this document does not define**, except inside
  `extensions` (§18) and inside the free-form `detail` of a loss report. Readers MUST reject unknown properties
  (D3).
- The order of properties inside a JSON object carries **no meaning**. Wherever order matters, the format uses an
  array (D4).
- A file is **self-contained**: it never refers to another file, to CLDR import data or to a tool's built-in data
  other than what this specification and its target documents (`targets/*.md` and the tables they name) define
  (D2).
- The property `kbl` gives the format version, `"0.13"` or `"0.12"` for this document (§1.1).

### 1.1 Versions

Each minor version has its own `kbl` value and its own JSON Schema, at `schema/<version>/kbl.schema.json` with the
`$id` `https://yakbd.github.io/kbl-spec/schema/<version>/kbl.schema.json` (D101). This document defines two
versions (D334, D340):

- **0.13**: `kbl` `"0.13"`, schema `schema/0.13/kbl.schema.json`, `$id` `https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json`;
- **0.12**: `kbl` `"0.12"`, schema `schema/0.12/kbl.schema.json`, `$id` `https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json`.

**0.13 is 0.12 with the output `targets.keyd`** (§16.20), its loss kinds and default rules, and the value `keyd` of
`metadata.provenance.format` (D340, D341). Everything else, the default rules and position tables of the other
outputs included, is the same in both versions and means the same. What a tool reports for the outputs of 0.12 does not
depend on the version.

- **A file is valid against the version it names**, and the schema accepts only its own `kbl` value. A `$schema`
  member, when present, SHOULD be the `$id` of that version.
- **Reading.** A reader MUST reject a file whose `kbl` names a version it does not implement; it never guesses (D3).
- **Earlier versions.** 0.12 is a reset (D334), as 0.4 was (D281): the versions 0.4 to 0.8 are withdrawn, and a reader
  of 0.12 does not read them. A file of an earlier version is not a 0.12 file: in 0.12 an output is built only when
  the file adds it (§16, D335), and members moved between the core and the outputs (D336, D337). The version numbers
  0.9 to 0.11 are not used.
- **0.12 and 0.13.** A file that uses `targets.keyd`, or the format `keyd`, or whose `onLoss` names a `keyd` kind,
  MUST say `"kbl": "0.13"`. In a 0.12 file such a member is an unknown member, and such a key fails the schema. A file
  that uses none MAY stay a 0.12 file, and becomes a 0.13 file by changing `"kbl"` and `"$schema"`. A reader of 0.13
  SHOULD read 0.12 files too. A writer keeps the version of the file it changes, and raises it to 0.13 only when it
  adds something new in 0.13 (D340).
- What a 0.12 or 0.13 file can rely on, and what may still change in 0.x, is in `COMPATIBILITY.md`.

## 2. Text values

Reference: [shared types](reference/types.md).

### 2.1 Text

A **Text** is a JSON string holding a sequence of Unicode scalar values. It MUST NOT contain a lone surrogate
(an unpaired `\uD800`–`\uDFFF` escape): common JSON readers, Go's `encoding/json` among them, silently replace it by
U+FFFD (D5). Control characters, U+0000 and noncharacters are allowed and are written with JSON escapes
(`"\u0000"`, `"\b"`, `"\r"`). A Text has no escape syntax of its own: `\` and `$` are ordinary characters.

Where this document says "unit" it means a UTF-16 code unit; "character" means a Unicode scalar value.

### 2.2 CodeUnits

A **CodeUnits** value is an object `{"utf16": [ "D83D", "DE00" ]}`: a non-empty array of UTF-16 code units, each
written as exactly four hexadecimal digits (either case). It exists for the Windows targets, which can emit
sequences that are not valid Unicode text (a lone surrogate, the values `F000`–`F002`). Wherever a Text may contain
a whole character, write the character as Text; CodeUnits SHOULD be used only for a value a Text cannot hold
(validation warns otherwise, §19).

### 2.3 MarkedText

A **MarkedText** is either a Text, or an array whose items are each

- a Text (literal text),
- `{"marker": "<markerId>"}`: a CLDR marker (§13.3), or
- `{"variable": "<variableId>"}`: the value of a `string` variable (§13.1), inserted at that point.

The array form exists because CLDR allows markers and variables inside key outputs and displays. An array of only
Texts is equal to their concatenation; writers SHOULD use the plain Text form then.

### 2.4 Pattern

A **Pattern** is a JSON string in CLDR's transform syntax: the `from` and `to` syntax of UTS #35 Part 7, section
"transform" (regular-expression subset, `\u{…}` escapes, `\m{…}` markers, `${…}` and `$[…]` variables, `$1`–`$9`),
and the `from`/`before` syntax of `reorder`. Patterns are kept **verbatim** in CLDR syntax so that a CLDR file
round-trips without rewriting (D6). Variable values (§13.1) are Patterns as well. The JSON layer adds only JSON
escaping: the CLDR text `\u{300}` is written `"\\u{300}"` in the file.

### 2.5 Identifiers

| kind | pattern | notes |
|---|---|---|
| PositionId | `^[A-Za-z][A-Za-z0-9_]{0,63}$` | §6; names of Appendix A are RECOMMENDED |
| KeyId, FlickId, LayerId, DeadKeyId, MarkerId, FormId | `^[^\s,]{1,64}$` | CLDR uses XML NMTOKENs; any non-blank token without a comma is accepted |
| VariableId | `^[0-9A-Za-z_]{1,32}$` | as CLDR |
| ModifierComponent | `^[A-Za-z][A-Za-z0-9]{0,31}$` | §7 |
| loss kind | `^[a-z][A-Za-z0-9]*\.[a-z][A-Za-z0-9]*$` | §17 (also the defaulted-choice kinds) |

## 3. Top level

Reference: [the whole file](reference/index.md#the-whole-file).

| property | type | req. | meaning |
|---|---|---|---|
| `$schema` | string | no | the schema URL; informative |
| `kbl` | `"0.12"` | **yes** | format version (§1.1) |
| `metadata` | object | **yes** | §4 |
| `settings` | object | no | §5 |
| `positions` | object PositionId → Position | no | §6.1, the physical keys |
| `forms` | object FormId → Form | no | §6.2, hardware arrangements |
| `customModifiers` | object component → CustomModifier | no | §7.2 |
| `keys` | object KeyId → Key | no | §8, CLDR's bag of keys |
| `hardware` | object | no | §9.1, the layers of the physical keyboard |
| `touch` | array of TouchLayerSet | no | §9.4, touch layouts |
| `deadKeys` | object DeadKeyId → DeadKey | no | §10 |
| `flicks` | object FlickId → Flick | no | §11.1 |
| `displays` | object | no | §12 |
| `variables` | array of Variable | no | §13.1 |
| `transforms` | object | no | §13.2 |
| `tests` | array of TestFile | no | §15 |
| `hostLayout` | object | no | §16.12, the host table the `qmk`, `via`, `vial` and `kanata` outputs read |
| `targets` | object | no | §16, the outputs added to the file: `windows`, `klc`, `cldr`, `macos`, `xkb`, `android`, `androidime`, `ios`, `chromeos`, `keyman`, `qmk`, `via`, `vial`, `kanata`, `dof`, `akl`, `kbdgen` |
| `onLoss` | object | no | §17.2 |
| `extensions` | object | no | §18 |
| `cldrSpecial` | array of string | no | §18 |

A file needs at least one of `hardware` or `touch` to describe a usable layout; a file with neither is valid (for
example a dead-key library under construction) but every build reports `general.noLayers`.

## 4. `metadata`

Reference: [`metadata`](reference/metadata.md#metadata).

| property | type | req. | meaning |
|---|---|---|---|
| `id` | string | **yes** | BCP 47 language tag identifying this keyboard, as CLDR's `keyboard3/@locale`, for example `fr-t-k0-azerty`, `pt-t-k0-abnt2`. Its language part is the primary locale |
| `locales` | array of string | no | further BCP 47 tags of languages this keyboard intentionally supports (CLDR `locales/locale/@id`); in order |
| `name` | Text | **yes** | the keyboard's name (CLDR `info/@name`); the default display name of every output |
| `localizedNames` | object BCP 47 → Text | no | the name in further languages (Windows: one string 1000 per language, `.klc` `DESCRIPTIONS`) |
| `description` | Text | no | free text |
| `authors` | array of Author | no | `{ "name": Text, "email"?: string, "url"?: string }`; CLDR `info/@author` is one string |
| `attribution` | Text | no | originating entity of the design, if not the author (CLDR `info/@attribution`) |
| `layoutPattern` | string | no | the layout pattern, such as `QWERTY`, `AZERTY`, `INSCRIPT` (CLDR `info/@layout`); not localised |
| `indicator` | string | no | short identifier for a layout switcher, such as `FR` (CLDR `info/@indicator`) |
| `version` | string | no | version of the layout data; SHOULD be a Semantic Versioning 2.0.0 string (CLDR `version/@number`) |
| `license` | string | no | SPDX licence expression for the layout data, for example `CC0-1.0`, `MIT`, `Unicode-3.0` |
| `copyright` | Text | no | copyright statement (`.klc` `COPYRIGHT`) |
| `organization` | Text | no | publishing organisation (`.klc` `COMPANY`) |
| `draft` | `approved`, `contributed`, `provisional`, `unconfirmed` | no | CLDR `keyboard3/@draft` |
| `provenance` | object | no | informative record of where the data came from: `source` (string, e.g. a file name), `format` (`cldr`, `klc`, `windowsDll`, `kbl`, `keylayout` (macOS), `xkb`, `kcm` (Android), `kbdgen`, `kmn` (Keyman), `keymantouch` (Keyman touch layout), `qmk` (QMK `keymap.json`), `dof`, `akl` (akl.gg layout `.jsonc`), `keyd` (keyd `.conf` or layout snippet; 0.13), `other`), `cldrConformsTo` (integer), `cldrImports` (array of string: the CLDR import paths that were inlined), `notes` (Text). Never changes behaviour |

## 5. `settings`

Reference: [`settings`](reference/settings.md#settings).

| property | type | default | meaning |
|---|---|---|---|
| `normalization` | `enabled`, `disabled` | `enabled` | CLDR `settings/@normalization`. `enabled`: output, matching and context are normalised as CLDR describes (NFC output, NFD matching); `disabled`: exact code points everywhere. Normalisation is that of UAX #15 for **Unicode 18.0.0**, the version of CLDR release 49 (D71). A target that does not normalise while typing (Windows) normalises each output at build time instead (D72, `targets/windows.md` §6); CodeUnits values are never normalised |
| `capsLockFallback` | boolean | `true` | §9.3: when Caps Lock is on and the layer for the full state has no binding for the key, resolve again without Caps Lock. CLDR has no such rule (its value for imported CLDR files is `false`, D11) |
| `capsLockOffBy` | `capsLock`, `shift` | `capsLock` | what turns Caps Lock off: pressing Caps Lock again, or pressing Shift ("Shift Lock", typewriter rule). Not in CLDR; Windows `KLLF_SHIFTLOCK` |
| `bidiMarksOnShiftBackspace` | boolean | `false` | left Shift + Backspace types U+200E LEFT-TO-RIGHT MARK and right Shift + Backspace U+200F RIGHT-TO-LEFT MARK, whatever else is held, without disturbing a pending dead key. Not in CLDR; Windows `KLLF_LRM_RLM` |

## 6. Physical keys

### 6.1 `positions`

Reference: [`positions`](reference/positions-forms.md#positions).

A **position** is one physical key of a hardware keyboard. It is not the same as a CLDR `key` (§8), which is an
output with gestures that rows place on positions (D8).

| property | type | req. | meaning |
|---|---|---|---|
| `scanCode` | string | no | PC scan code (set 1 make code) as 2 hex digits (`"1E"`), or 4 with the prefix `E0` (`"E01D"`) or `E1` (`"E11D"`). Upper- or lower-case. Unique among positions |
| `numLock` | boolean | no | `true`: the key is a number-pad key subject to Num Lock (§14.1). Default `false` |
| `finger` | `LP`, `LR`, `LM`, `LI`, `LT`, `RT`, `RI`, `RM`, `RR`, `RP` | no | the finger that presses the key: left or right hand, pinky, ring, middle, index or thumb (`.dof` and akl.gg fingering; digits `0`–`9` in that order). Read by the `dof` and `akl` outputs; no other output reads it |
| `description` | Text | no | free text |

Positions SHOULD be named with the `code` values of the W3C "UI Events KeyboardEvent code Values" specification;
Appendix A lists them with their scan codes. A file MAY use other ids. A position with no binding anywhere is
still meaningful: it can carry a scan code and the data of an output (for example the key name of Escape or F1 in
`targets.windows.keys`).

### 6.2 `forms`

Reference: [`forms`](reference/positions-forms.md#forms).

A **form** is a hardware arrangement: rows of positions, top to bottom, each row left to right (CLDR `form`,
whose rows are lists of scan codes; here the scan code lives on the position).

| property | type | req. | meaning |
|---|---|---|---|
| `rows` | array of array of PositionId | **yes** | the rows; positions only of the non-frame keys, as CLDR |
| `cldrSpecial` | array of string | no | §18 |

The form ids `us`, `iso`, `abnt2`, `jis` and `ks` mean CLDR's implied forms. A file that uses one MUST include it
in `forms` (self-containment), with the rows of CLDR's `scanCodes-implied.xml` translated to positions; Appendix A
gives the translation. The id `touch` is reserved and MUST NOT be a form id.

A form is optional (informative): it says where keys sit, not what they type, so the layout DLL, `.keylayout` and
XKB builds do not read it. A layout that binds `IntlBackslash` serves ISO keyboards without one. Editors draw it,
and the CLDR XML and Keyman LDML outputs name it (without `hardware.formId` and with no single form, both pick the
implied form holding the ISO, JIS and ABNT2 keys the layout binds: `iso` when `IntlBackslash` is bound).

## 7. Modifiers

### 7.1 Components

A **modifier set** is an array of modifier components that must be active together. The empty array means "no
modifier" (CLDR `none`); the array `["other"]` means "no other layer matches" (CLDR `other`).

Built-in components (CLDR's): `shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps`, and the two special
values `none` (written as the empty array) and `other`. Their meaning is CLDR's:

- `shift`: either Shift key held. Left and right Shift are not distinguished (except by
  `bidiMarksOnShiftBackspace`).
- `ctrl`: either Control key held; `ctrlL` / `ctrlR`: that key held and the other one not. Same for `alt`, `altL`,
  `altR`.
- `caps`: Caps Lock is on (a lock state, not a held key).
- A set may not mix `ctrl` with `ctrlL`/`ctrlR`, `alt` with `altL`/`altR`, or a left with a right variant; `other`
  stands alone.

Further components are declared in `customModifiers`.

### 7.2 `customModifiers`

Reference: [`customModifiers`](reference/modifiers.md#custommodifiers).

Object from component name to CustomModifier. The name MUST NOT be a built-in component.

| property | type | req. | meaning |
|---|---|---|---|
| `kind` | `held`, `lock` | **yes** | `held`: active while one of its positions is held (like Shift); `lock`: toggled by pressing one of its positions (like Caps Lock) |
| `positions` | array of PositionId | **yes** | the keys that operate it; a position MAY operate one `held` and one `lock` component at once (Japanese Kana) |
| `fallback` | boolean | no | `lock` only: with the lock on and no binding in the matched layer, resolve again without the lock (§9.3), as `settings.capsLockFallback` does for Caps Lock. Default `true` |
| `description` | Text | no | |

A position that operates a modifier produces no text of its own; a binding on it is an error (§19).

### 7.3 Matching

The **modifier state** S of a key event is: which of Shift, left/right Control, left/right Alt are held, whether
Caps Lock is on, and which custom components are active. A modifier set M **matches** S when every component of M is
active in S and every component not in M is inactive, where

- `shift`, `caps`, a custom component: active as defined above;
- `ctrl` is satisfied by either Control; `ctrlL` requires left held and right not held (likewise `ctrlR`, `alt`,
  `altL`, `altR`);
- "every other component inactive" means: no Shift if `shift` is absent; no Control at all if none of
  `ctrl`/`ctrlL`/`ctrlR` is present; the same for Alt; Caps Lock off if `caps` is absent; every custom component not
  in M inactive.

The empty set matches only the state with nothing active. `["other"]` is never matched directly (§9.3).

Within one layer set (§9) no two modifier sets of different layers may match the same state (CLDR's no-overlap
rule); a validator reports `general.layerOverlap`.

## 8. `keys`

Reference: [`keys`](reference/keys.md#keys).

Object from KeyId to Key: CLDR's "bag of keys". A Key is an output definition with gestures and touch properties.
Hardware layers may refer to keys (§9.2); touch rows always do.

| property | type | meaning |
|---|---|---|
| `output` | MarkedText | the text emitted when the key is pressed (CLDR `key/@output`) |
| `deadKey` | DeadKeyId | the key is that dead key (§10); excludes `output` |
| `gap` | `true` | the key is an empty space of `width` (CLDR `key/@gap`); excludes every property except `width` |
| `width` | number 0.01–100 | width in key units, default 1 (CLDR `key/@width`) |
| `stretch` | `true` | a touch layout may stretch the key (CLDR `key/@stretch`) |
| `layerId` | LayerId | pressing switches the touch layout to that layer, after the output if any (CLDR `key/@layerId`; ignored for hardware) |
| `flickId` | FlickId | the key's flicks (§11.1) |
| `longPressKeyIds` | array of KeyId | long-press choices, in order (CLDR `key/@longPressKeyIds`) |
| `longPressDefaultKeyId` | KeyId | the default long-press choice; MUST be in `longPressKeyIds` |
| `multiTapKeyIds` | array of KeyId | key emitted by 2, 3, … quick taps (CLDR `key/@multiTapKeyIds`); MUST NOT contain the key itself |
| `function` | `backspace`, `enter`, `tab`, `escape`, `shift`, `capsLock`, `space`, `nextKeyboard` | informative identity of a touch key that CLDR cannot express ("this key is Backspace"). A key with `function: "backspace"` and no `output` performs the backspace action (§14.3); what the other functions do without an `output` is in §14.4. `nextKeyboard` is the key that switches to the next keyboard or input method of the system (the globe key) |
| `hint` | Text | A small secondary label on the touch key cap (in a corner, as phones show the long-press default or a digit); display only, never typed. No default: without it there is no hint |

A key with none of `output`, `deadKey`, `gap`, `layerId`, `function` is an error (CLDR requires one of the first
four).

**Implied keys** (as CLDR, D9): a KeyId that is not defined in `keys` but is used is implied when it is a single
character in `0`–`9`, `A`–`Z`, `a`–`z` (output = the id), `space` (output `" "`, `stretch: true`) or `gap`
(`gap: true`). These are rules of this specification, not imported data. A file MAY define a key with such an id;
the definition wins.

## 9. Layers and bindings

### 9.1 `hardware`

Reference: [`hardware`](reference/hardware.md#hardware).

The layers of the physical keyboard (at most one hardware layer set, as CLDR).

| property | type | req. | meaning |
|---|---|---|---|
| `formId` | FormId | no | the form the layout was designed on (CLDR `layers/@formId`); MUST be in `forms` when given |
| `minDeviceWidth` | integer 1–999 | no | CLDR `layers/@minDeviceWidth` |
| `layers` | array of HardwareLayer | **yes** | |
| `cldrSpecial` | array of string | no | §18 |

HardwareLayer:

| property | type | req. | meaning |
|---|---|---|---|
| `id` | LayerId | no | layer id (CLDR `layer/@id`) |
| `modifiers` | array of modifier set | **yes** | the states this layer serves; CLDR's comma-separated list (§7) |
| `bindings` | object PositionId → Binding | **yes** | what each position does in this layer; a position not listed does nothing in this layer |
| `cldrSpecial` | array of string | no | §18 |

### 9.2 Bindings

A **Binding** is one of:

| form | meaning |
|---|---|
| a non-empty Text | the key emits this text. Shorthand for `{"output": text}` |
| `{"output": MarkedText}` | the key emits this text (with markers/variables) |
| `{"key": KeyId}` | the key behaves as that Key of `keys` (or an implied key) |
| `{"deadKey": DeadKeyId}` | the key is that dead key |
| CodeUnits `{"utf16": [...]}` | the key emits exactly these UTF-16 units (Windows only; §2.2) |

An empty output, `{"output": ""}`, is an **explicit nothing**: resolution (§9.3) stops at it, so Caps Lock and lock
fallback do not apply, and the key emits no text (it does not disturb a pending dead key, §14.2). Where fallback
should apply, write no binding instead (D64). A text binding consisting of the single character
U+0008 is the backspace action (§14.3).

### 9.3 Resolution

Given a position P and a modifier state S, the binding of P is found as follows:

```
resolve(P, S):
  L := the layer whose modifier sets match S (at most one; §7.3)
  if L exists and L.bindings has P:            return L.bindings[P]
  if S has caps and settings.capsLockFallback:  return resolve(P, S without caps)
  for each custom lock K active in S, in ascending name order:
      if K.fallback (default true):             return resolve(P, S without K)
  if L exists:                                  return nothing
  if a layer with ["other"] exists:             return its binding for P, or nothing
  return nothing
```

`nothing` means the key event produces no text and does not disturb a pending dead key (§14.2).

Caps Lock falls back first, then the custom locks with `fallback` (§7.2). A file that wants a lock to give nothing
for unlisted keys sets its `fallback` (or `settings.capsLockFallback`) to `false`.

### 9.4 `touch`

Reference: [`touch`](reference/touch.md#touch).

Array of TouchLayerSet, each a touch layout for devices at least `minDeviceWidth` millimetres wide (CLDR
`layers formId="touch"`). At most one set may omit `minDeviceWidth`; widths are distinct. Since sets may
name an `orientation`, the rule is per orientation: no two sets have the same `minDeviceWidth` (or both none) and
the same `orientation` (or both none).

| property | type | req. | meaning |
|---|---|---|---|
| `minDeviceWidth` | integer 1–999 | no | the minimum width of the touch surface, in millimetres, from which the set applies (CLDR's meaning; §14.4) |
| `layers` | array of TouchLayer | **yes** | one of them has `id` `base` |
| `orientation` | `portrait`, `landscape` | no | The set is only for this screen orientation. Default: both |
| `deviceClass` | `phone`, `tablet` | no | A label naming the kind of device the set is for, for formats and targets that sort layouts by device class (kbdgen, Keyman). It never changes which set is chosen (§14.4). No default in the file; a writer that needs a class and finds none derives it (below) |
| `systemRow` | boolean | no | `true`: the layers' rows leave out the bottom row of next-keyboard, layer-switch, space and enter keys, and the target adds the platform's own bottom row below the rows of every layer (what that row holds: the target's document). Default `false`: the rows are the whole layout |
| `cldrSpecial` | array of string | no | |

TouchLayer: `id` (LayerId, **required**), `modifiers` (array of modifier set, optional), `rows` (**required**:
array of rows, each an array of KeyId), `cldrSpecial`, and:

| property | type | meaning |
|---|---|---|
| `rowHeights` | array of number 0.01–100 | the height of each row, in order, relative to the others (a row of height 2 is twice as tall as one of height 1). Exactly one entry per row (§19, `general.rowHeightsMismatch`). Default: every row 1 |
| `returnLayerId` | LayerId of the same set | after a key of this layer that has no `layerId` of its own is pressed, the layout switches to this layer: a one-shot layer, such as the shift layer that returns to `base` after one letter (§14.4). Default: none, the layer stays |

Layer switching is by keys with `layerId` (and a layer's `returnLayerId`). Caps lock on a touch layout is
written with what keys already have (§14.4): the shift key switches to the shift layer and lists, as its
`multiTapKeyIds`, a key with `function: "capsLock"` whose `layerId` is a caps layer without `returnLayerId`.
When no touch set fits, an implementation MAY show the hardware layers as a touch layout, with the layer whose
modifier set is empty as the base layer (CLDR rule).

**Key heights and widths**. Widths are in key units (§8). The widest row of a layer fills the width the
keyboard has, so one key unit is that width divided by the widest row's total; in a shorter row the space left over
goes to its `stretch` keys in proportion to their widths, or, when it has none, is split equally before and after
the row. Heights are relative only: the target chooses the keyboard's height (the platform's own, or what the user
set), and the rows share it in proportion to `rowHeights`. A key never spans several rows.

**Device class**. Where a writer needs a device class and the set has no `deviceClass`, it takes `tablet`
when `minDeviceWidth` is 90 or more, otherwise `phone` (90 mm is about the narrow side of a 7-inch tablet), and
reports `general.deviceClassDerived`. The rule is knowingly simple. A file that cares sets `deviceClass`.

## 10. `deadKeys`

Reference: [`deadKeys`](reference/dead-keys.md#deadkeys).

Dead keys are first-class (D12). Object from DeadKeyId to DeadKey:

| property | type | req. | meaning |
|---|---|---|---|
| `spacing` | Text or CodeUnits | **yes** | what the dead key stands for when it does not combine: emitted by `noMatch: emitBoth` and `emitSpacing`, shown by default on the key cap. Windows: the dead character, by default (`targets/windows.md`, rule `deadCharacter`) |
| `name` | Text | no | the dead key's name (Windows dead-key names, `.klc` `KEYNAME_DEAD`) |
| `entries` | array of Entry | **yes** (may be empty) | the composition table, in order; the first matching entry wins |
| `noMatch` | `emitBoth`, `emitText`, `emitSpacing`, `emitNothing` | no | what happens when the next input has no entry (§14.2). Default `emitBoth` |
| `display` | MarkedText | no | key-cap text when it should differ from `spacing` |

Entry: `{ "base": Text | {"deadKey": DeadKeyId} | CodeUnits, "result": Text | {"deadKey": DeadKeyId} | CodeUnits }`.

- `base` is the text a key event produced (exact match, after Caps Lock has been applied), or another dead key
  pressed while this one is pending.
- `result` Text: the text emitted. It may have any length. `{"deadKey": id}`: the result is that dead key, which is
  now pending (chained dead keys; any depth, cycles allowed).
- Two entries with the same base are allowed; the later one is unreachable and a validator warns
  (`general.duplicateDeadKeyEntry`).

## 11. Gestures

### 11.1 `flicks`

Reference: [`flicks`](reference/gestures.md#flicks).

Object FlickId → Flick: `{ "segments": [ { "directions": ["ne", "s"], "keyId": KeyId } ], "cldrSpecial"?: [...] }`.
`directions` is a non-empty path of `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`. A flick along that path emits the
key `keyId` (whose own gestures are ignored). A key uses flicks through `flickId`.

### 11.2 Long press and multi-tap

On the Key: `longPressKeyIds`, `longPressDefaultKeyId`, `multiTapKeyIds` (§8). Gestures of the keys they refer to are
ignored. Behaviour past the end of a multi-tap list is implementation-defined (as CLDR).

## 12. `displays`

Reference: [`displays`](reference/displays.md#displays).

| property | type | meaning |
|---|---|---|
| `entries` | array of `{ "output"?: MarkedText, "keyId"?: KeyId, "display": MarkedText }` | key-cap text: for any key whose output equals `output`, or for the key `keyId` (exactly one of the two). A non-spacing mark in `display` stands on U+25CC (CLDR rule) |
| `baseCharacter` | Text | hint: show combining marks on this character instead of U+25CC (CLDR `displayOptions/@baseCharacter`) |
| `cldrSpecial` | array of string | §18 |

## 13. Variables, transforms, markers

These are CLDR's mechanisms, kept with their syntax and meaning (UTS #35 Part 7, "variables", "transforms",
"markers", "reorder", "backspace transforms").

### 13.1 `variables`

Reference: [`variables`](reference/variables-transforms.md#variables).

Array of `{ "id": VariableId, "type": "string" | "set" | "uset", "value": Pattern }`, in order: a value may refer
only to variables earlier in the array. Ids are unique across all types. `string`: a string usable in patterns, key
outputs and displays; `set`: a whitespace-separated list of strings; `uset`: a UnicodeSet (CLDR's subset, no
properties, no multi-character strings).

### 13.2 `transforms`

Reference: [`transforms`](reference/variables-transforms.md#transforms).

`{ "simple"?: [Group], "backspace"?: [Group], "cldrSpecial"?: { "simple"?: [string], "backspace"?: [string] } }`.

A Group is either `{ "transforms": [ {"from": Pattern, "to"?: Pattern} ] }` or
`{ "reorders": [ Reorder ] }`, never both and never empty, with an optional `cldrSpecial`.

Reorder: `from` (Pattern, required), `before` (Pattern), `order` (integer −128…127 or array of them), `tertiary`
(the same), `tertiaryBase` (boolean or array of booleans), `preBase` (boolean or array of booleans). An array gives
one value per matched element; the last value repeats (CLDR rule).

Semantics (CLDR's): the groups of `simple` run in order after every key event that put text or a marker into the
context; inside a group the first transform whose `from` matches at the end of the context replaces the match by
`to` and processing moves to the next group. A `reorders` group sorts the context's last run as CLDR's reorder
algorithm says. `backspace` groups run when the backspace action happens (§14.3); without a match the default
backspace removes the last character together with markers adjacent to it.

### 13.3 Markers

A marker is an invisible item in the input context, created by a MarkedText `{"marker": id}` or by `\m{id}` in a
Pattern `to`, matched by `\m{id}` or `\m{.}` in a `from`. Markers never reach the application and are discarded when
the insertion point moves. Normalization treats them as CLDR describes ("Normalization and Markers").

## 14. Event processing

This section fixes the meaning of a key event, so that every target and converter agrees on what a file means.

### 14.1 Key event

A key event is a press of position P in modifier state S (§7.3), or a touch gesture on a Key.

1. Modifier and lock positions (Shift, Control, Alt, Caps Lock, custom modifiers) only change S.
2. A `numLock` position: when Num Lock is on and Shift is not held, its binding is `resolve(P, S)`; otherwise it is a
   navigation key that produces no text (D14).
3. If `settings.bidiMarksOnShiftBackspace` and P is the Backspace position (a position whose base-layer binding is
   the backspace action) and a Shift key is held: emit U+200E (left Shift held) or U+200F (only right Shift),
   leave a pending dead key pending, and stop.
4. Otherwise the binding `resolve(P, S)` (§9.3) gives the input: text, a dead key, or nothing.

### 14.2 Dead keys

The dead-key machine runs before transforms. State: the pending dead key D, or none.

```
on input X:
  if X is nothing:                      (D unchanged) stop
  if no D:
      if X is dead key E:               D := E; stop
      else:                             emit X; stop
  # a dead key D is pending
  entry := first entry of D whose base equals X     (X a dead key E: base {"deadKey": E})
  if entry:
      if entry.result is {"deadKey": F}: D := F; stop
      D := none; emit entry.result; stop
  D := none
  T := X, or spacing(E) when X is dead key E      (E does not become pending)
  noMatch(D_old):  emitBoth  → emit spacing(D_old) then T
                   emitText  → emit T
                   emitSpacing → emit spacing(D_old)
                   emitNothing → emit nothing
```

"Emit" passes text (with markers) to the transforms (§13.2) and then to the application, normalised per
`settings.normalization`. The backspace action with a pending dead key is input like any other: if D has an entry
with base U+0008 it applies; otherwise `noMatch` applies with T = the backspace action. A key-up never changes D.

**One model, every target** (D110). `deadKeys` (§10) and this machine are the only dead-key model of the format.
Every target builds its own native form from it: Windows its dead-key tables (`targets/windows.md` §8), macOS
`.keylayout` actions and states (`targets/macos.md`), XKB `dead_*` keysyms with Compose sequences
(`targets/xkb.md`), and later targets their own forms. No target adds a second dead-key model; a target
section holds what its form needs beyond the model (as `targets.windows.deadKeys` holds the Windows dead
character). Each target document has a dead-key section that maps every
part of the model (`spacing`, `entries` in order, chained results, `noMatch`, the backspace action) to its form, and
names the loss kind for each part its form cannot express.

### 14.3 Backspace action

The backspace action is a binding whose text is exactly U+0008, or a Key with `function: "backspace"` and no output.
When it reaches the application (after §14.2) it runs `transforms.backspace` on the context; if that changes
nothing, the last character before the insertion point is deleted (CLDR default backspace). A target that delivers
U+0008 to the application instead (Windows) is equivalent for applications that treat it as Backspace.

### 14.4 Touch

A touch key press emits the Key's output or dead key, then switches layers if `layerId` is set. Flicks, long-presses
and multi-taps emit the chosen Key the same way. In full (the steps spell out that rule and CLDR's set choice):

1. **Choosing the set.** Let W be the width of the touch surface in millimetres as it is now (CLDR: the set with the
   greatest width that W meets is chosen) and O the current orientation. The candidates are the sets whose
   `minDeviceWidth` is at most W or absent and whose `orientation` is O or absent. The set with the largest
   `minDeviceWidth` wins (absent counts as 0); of two with the same width, the one that names O wins. A file
   that wants a phone turned to landscape to keep its phone layout gives that set `orientation` values rather than
   relying on width. With no candidate, the hardware layers may be shown (§9.4). The set is chosen again when W or O
   changes; the layer then starts again at `base`.
2. **Layout.** The current layer starts as `base`. Its rows are laid out as §9.4 says; with `systemRow` the
   target adds its bottom row. A `gap` key takes its width and does nothing. A key cap shows the key's display
   (§12), else its output; a function key without either shows the target's own symbol; `hint` is drawn small.
3. **A press** of key K (a tap; or the key chosen by a flick, long-press or multi-tap, whose own gestures are then
   ignored, §11) does, in order:
   - its input: K's `output`, or its dead key, goes into the dead-key machine of §14.2 and on to the transforms,
     exactly as a hardware binding does. Without either, K's `function` acts: `backspace` is the backspace action
     (§14.3); `enter`, `tab`, `escape` and `space` send the platform's Return (or the field's own action), Tab,
     Escape and space; `nextKeyboard` switches to the next keyboard of the system and ends the press; `shift` and
     `capsLock` give no input, only their layer switch;
   - its layer switch: to K's `layerId` when it has one; otherwise to the current layer's `returnLayerId` when
     that is set; otherwise the layer stays.
4. **Long press** offers `longPressKeyIds` in order, with `longPressDefaultKeyId` preselected; releasing on a
   choice presses that key (step 3); releasing outside presses nothing.
5. **Multi-tap.** Quick taps on the same key form one sequence: the second tap presses `multiTapKeyIds[0]`, the third
   `multiTapKeyIds[1]`, and so on, each replacing the text the previous tap of the sequence emitted. When the first
   tap switched layers, a tap at the same place on the new layer still continues the sequence. So a shift key with
   `layerId: "shift"` and `multiTapKeyIds: ["capsLock"]` gives one-shot shift on one tap (the shift layer has
   `returnLayerId: "base"`) and caps lock on a double tap (the key `capsLock` has `function: "capsLock"` and
   `layerId: "caps"`, a layer without `returnLayerId`). How quick a quick tap is, is the target's choice.
6. **Touch layers and modifiers.** A touch layer's `modifiers` say which modifier state the layer stands for (as in
   CLDR). They do not change what its keys emit, which is always the key's own output; a target may use them to
   show the layer while a physical modifier is held.

## 15. `tests`

Reference: [`tests`](reference/tests.md#tests).

Array of TestFile: a CLDR keyboard test file (technical preview in CLDR) held in the file it tests, extended with
hardware keystrokes.

TestFile: `info` (`{ "name": string (required), "author"?: Text, "keyboard"?: string }`, CLDR `info`),
`repertoires` (array), `suites` (array), `cldrSpecial` (array of string).

Repertoire: `{ "name": string, "chars": string, "type"?: "default"|"simple"|"gesture"|"flick"|"longPress"|"multiTap"|"hardware" }`
where `chars` is a UnicodeSet in CLDR test syntax (verbatim; note it uses `\uXXXX`, not `\u{…}`). Meaning: every
character of the set can be typed by the means `type` names (CLDR).

Suite: `{ "name": string, "tests": [Test], "cldrSpecial"?: [...] }`. Test: `{ "name": string, "startContext"?: Text,
"steps": [Step], "cldrSpecial"?: [...] }`. Steps run in order with cumulative effect; tests are independent.

| Step | meaning |
|---|---|
| `{ "keystroke": { "key": KeyId, "flick"?: [direction], "longPress"?: integer ≥ 0, "tapCount"?: integer ≥ 2 } }` | CLDR keystroke: press the Key (at most one gesture). `longPress` 0 = the default choice |
| `{ "keystroke": { "position": PositionId, "modifiers"?: [component], "locks"?: [component] } }` | kbl extension: press a hardware position with these modifiers held and these locks on (`caps`, custom `lock` components). Locks are per keystroke: a keystroke without `locks` is typed with every lock off, whatever an earlier step had on. Held modifiers name a side: `shiftL`, `shiftR`, `ctrlL`, `ctrlR`, `altL`, `altR`, or a custom `held` component; `shift`, `ctrl`, `alt` mean the left key. (`shiftL`/`shiftR` exist only here, for `bidiMarksOnShiftBackspace`.) |
| `{ "emit": Text }` | input this text as if a key produced it (CLDR `emit`) |
| `{ "backspace": true }` | the backspace action |
| `{ "check": Text }` | the text before the insertion point (including `startContext`) must equal this |

A key-id keystroke on a hardware target, `startContext`, `emit` and `check` on such a target: `coverage/cldr-keyboard3.md` §3.7.

Informative: this section says what a test means, not which tool runs it. `yakbd validate` (with or without a
target) runs a file's tests on the format's model (§14: resolution, the dead-key machine,
`transforms.simple`), not on a target build. The build's own losses say what a target types differently. A check that
does not hold is the error `kbl.testFailed` at that step. A test that needs something the tool does not model is
`kbl.testNotRun` (info, never counted as passed), and `kbl.tests` (info) gives the counts. These are diagnostics of
the tool (§17.1), not loss kinds: `onLoss` does not reach them, so a failing test cannot be accepted (D287). A file
that validates is not a tested file until a tool has run its tests.

## 16. `targets`

`targets` holds the **outputs** added to the file, one member per build target or file format (D335, D336). An
output is a translation of the core (§4 to §15) into its native format: it loses what that format cannot express and
reports each loss and each choice its default rules make (§17). Its member holds the settings that only it reads.

- **An output is added when its member is present.** `{}` adds it with its default rules. A file without
  `targets`, or with `"targets": {}`, adds none and holds the core only.
- **Only an added output is built or written.** A build, a conversion that writes the output's format, a check for
  one target (yakbd's `validate -target`) and a pin for an output whose member the file lacks are refused with the
  fatal kind `target.notAdded` (§17.3) and write nothing. The way through is in the file: add the member
  (`"targets": {"macos": {}}`); the message names it, and `detail.member` holds it. No `onLoss` lowers the kind.
- **The target of a build.** A build or check that names no target uses the file's only added build target (a
  member whose kind below is "build target"). A file that adds none gets `target.notAdded`; one that adds several needs
  the target named, and a tool's message lists the added ones.
- **Every property of an output is optional.** Where it is silent the output's default rules apply, each use
  reported as `<target>Default.<rule>` (§17.1). **Pinning** means writing the defaults into the file so that the
  build no longer depends on those rules (`targets/windows.md` §10).
- **Other sections.** An output reads its own member, the core, and the sections the table names when they are
  present; they give it more settings and never add it. `hostLayout` (§16.12) is data of the core that the `qmk`,
  `via`, `vial` and `kanata` outputs read; it adds no output.
- **Imports** (D338). A conversion that writes `.kbl.json` (§17.1) adds the member of its source format, as the last
  column says, and no other. What the source holds for that format goes into that member; the rest goes into the
  core or is reported as lost (§17.3).

| member | output | kind | defined in | also reads, when present | import that adds it |
|---|---|---|---|---|---|
| `windows` | Windows layout DLLs and installers | build target | §16.1, `targets/windows.md`, `targets/windows-install.md` | — | `dll`; `klc` (with `klc`) |
| `klc` | MSKLC source `.klc` | format | §16.2 | `windows` | `klc` (with `windows`) |
| `cldr` | CLDR Keyboard 3.0 XML | format | §16.3 | — | `cldr` |
| `macos` | macOS `.keylayout` in a `.bundle` (format `keylayout`) | build target | §16.4, `targets/macos.md` | — | `keylayout` |
| `xkb` | XKB symbols file with Compose (format `xkb`) | build target | §16.5, `targets/xkb.md` | — | `xkb` |
| `android` | Android `.kcm` and its resources (format `kcm`) | build target | §16.6, `targets/android.md` | — | `kcm` |
| `androidime` | Android input method sources | build target | §16.7, `targets/androidime.md` | `android` (`keys`, in physical-key mode) | — |
| `ios` | iOS keyboard extension sources | build target | §16.8, `targets/ios.md` | — | — |
| `chromeos` | ChromeOS input method extension | build target | §16.9, `targets/chromeos.md` | — | — |
| `keyman` | Keyman package (formats `kmn` and `keymantouch`) | build target | §16.10, `targets/keyman.md` | — | `kmn`, `keymantouch`, `kps` |
| `qmk` | QMK `keymap.json` (format `qmk`) | build target | §16.13, `targets/qmk.md` | `hostLayout` | `qmk` |
| `via` | VIA `.layout.json` | format | §16.17, `targets/qmk.md` | `qmk` (the board and layers), `hostLayout` | — |
| `vial` | Vial `.vil` | format | §16.18, `targets/qmk.md` | `qmk` (the board and layers), `hostLayout` | — |
| `kanata` | Kanata `.kbd` (format `kanata`) | build target | §16.14, `targets/kanata.md` | `hostLayout` | — |
| `keyd` | keyd `.conf` with its compose lines (format `keyd`; 0.13) | build target | §16.20, `targets/keyd.md` | — | `keyd` |
| `dof` | `.dof` of libdof | format | §16.15, `targets/dof.md` | — | `dof` |
| `akl` | akl.gg layout `.jsonc` | format | §16.16, `targets/akl.md` | — | `akl` |
| `kbdgen` | kbdgen bundle | format | §16.19, `coverage/kbdgen.md` | — | `kbdgen` |

The format names in the table are those of §16.11. A `.kbl.json` file read or written as such (`kbl`) adds nothing.

Every build target follows the same pattern (D16, D109): a document `targets/<target>.md` with its default rules
(a `## 1. Rule index` table, rules reported as `<target>Default.<rule>`, §17.1), its loss kinds in §17.3 under the
family `<target>`, a coverage page that gives every element of the native format a home (`coverage/<target>.md`, or named after
the native format where it has a name of its own: `coverage/kcm.md` for `android`), and a position table. A
target without a native file format (`androidime`, `ios`: the build writes the sources of a keyboard that reads the touch model)
has no coverage page of its own, and a touch-only target has no position table (below).

**Position tables** (D109). Position names (§6.1) are the format's one way to name a physical key. A target whose
native format names keys by its own codes has one fixed **default table** from position names to those codes,
used where the file does not pin a code for a position (`targets.<target>.keys.<p>`). Table A of the Windows target
(`targets/windows-default-vk.tsv`, position → virtual key) was the first; each target has its own:

| target | table | code |
|---|---|---|
| `windows` | `targets/windows-default-vk.tsv` (Table A) | virtual key, scan-code flags |
| `macos` | `targets/macos-default-keycode.tsv` | `.keylayout` key code |
| `xkb` | `targets/xkb-default-keyname.tsv` | XKB key name |
| `android` | `targets/android-default-keycode.tsv` | Android `KEYCODE_*` name |
| `chromeos` | `targets/chromeos-default-code.tsv` | DOM `KeyboardEvent.code` |
| `keyman` | the target's own, if its native form needs one (`targets/keyman.md` §2) | Keyman key name |
| `qmk` | `targets/qmk-default-keycode.tsv` | QMK keycode (and the VIA and Vial spelling) |
| `kanata` | `targets/kanata-default-keyname.tsv` | Kanata key name |
| `keyd` | `targets/keyd-default-keyname.tsv` | keyd key name |
| `dof` | `targets/dof-ansi-cell.tsv`, `targets/dof-iso-cell.tsv`, `targets/dof-ortho-cell.tsv` (one per board, `targets/dof.md` §2) | cell of the board |
| `akl` | `targets/akl-default-cell.tsv` | cell of `layout.fingers` |
| `androidime`, `ios` | none: touch keys are KeyIds (below) | — |

**Touch-only targets** (D151). An on-screen keyboard names its keys by KeyId (§8) in the rows of `touch` (§9.4),
never by position, so `androidime` and `ios` have no position table and no `keys` member keyed by position. Where
such a target also handles a physical keyboard (the Android input method's physical-key mode, `targets/androidime.md`
§3), it maps hardware key events to positions with the table of `android` and its pins `targets.android.keys`, so
one layout file gives the same position → key code mapping to both Android builds. The `ios` target compiles only
the touch layers.

Every table is a tab-separated text file in this repository, normative over any summary of it, with `#` comment
lines first that cite its sources, then a header line whose first column is `position`, second column the target's
code and last column `source`; one row per position, positions and codes unique, every row naming its source.
Table A keeps its own columns, written before this pattern. A table is part of its version: within a minor version
its rows keep their meaning (`COMPATIBILITY.md`). Two tests keep it from drifting: this repository's checker
(`npm test`) checks every table's shape; a tool embeds an unchanged copy of each table it uses and has a test that
compares the copy byte for byte with the file in this repository at the release tag the tool names, so a tool can
never carry rows of its own.

### 16.1 `targets.windows`

Reference: [`targets.windows`](reference/targets-windows.md#targetswindows).

The default rules are deliberately few and mechanical (a fixed table and one-line rules, D16): they are knowingly
wrong for many layouts, and a layout that needs something else says so here. **Any** default rule can be overridden
by the field it names. Every build lists each choice that came from a default rule as a report entry of kind
`windowsDefault.<rule>` (§17.1), so an author sees what to make explicit. A file that wants to be fully explicit sets
`"onLoss": {"kinds": {"windowsDefault.*": "error"}}`.

| property | type | meaning (default rule in `targets/windows.md`) |
|---|---|---|
| `dllName` | string `^[A-Za-z][A-Za-z0-9_]{0,7}$` | file name without `.dll` (rule `dllName`) |
| `builds` | array of `x86`, `x64`, `wow64`, `arm64x` | the DLL builds to make, each one file; one installer per platform carries all of them and installs the right ones (D18). Default: every build the tool can make (rule `builds`, D39); a listed build the tool cannot make is an error. What each build is and where it goes, and when a tool may make `arm64x`: `targets/windows.md` §2.1 |
| `useTableA` | boolean | `false`: rule `vk` uses no Table A at all, so the file's VKs are exactly its `keys.<p>.vk` pins and no default row is added (written by the DLL importer, D54). Default `true` |
| `localeFlags` | `{ "altGr"?: bool, "shiftLock"?: bool, "lrmRlm"?: bool }` | `KLLF_ALTGR`, `KLLF_SHIFTLOCK`, `KLLF_LRM_RLM` (rules `altGr`, `shiftLock`, `lrmRlm`) |
| `kbdVersion` | integer 0–65535 | high word of `fLocaleFlags` (rule `kbdVersion`) |
| `keyboardType` | `{ "type": integer, "subType": integer }` | `dwType`, `dwSubType` (rule `keyboardType`) |
| `modifiers` | object | `bits` (array of `{ "vk": VK, "bit": integer, "component": string }`), `modNumber` (array of integer 0–14 or null, index = bit combination), `kanaLockComponent` (string) (rules `modifierBits`, `modNumber`) |
| `keys` | object PositionId → WindowsKey | per position: `vk` (VK), `scanCodeFlags` (array of `ext`, `multiVk`, `special`, `numpad`, `unicode`, `injectedVk`, `mappedVk`, `break`), `attributes` (array of `CAPLOK`, `SGCAPS`, `CAPLOKALTGR`, `KANALOK`, `GRPSELTAP`) (rules `vk`, `scanCodeFlags`, `attributes`), and `name`, the key's name as Windows shows it (`Esc`, `Num Enter`): the key-name tables, `.klc` `KEYNAME` / `KEYNAME_EXT`, at the entry Windows reads for the key (`coverage/windows.md` §2: the Num Lock key `45` is `KEYNAME_EXT` 45, the Pause key `E11D` is `KEYNAME` 45; D291, D337); no default: without it the key has no name |
| `scanCodeTableSize` | integer 1–255 | `bMaxVSCtoVK` (rule `scanCodeTableSize`) |
| `tables` | array of `{ "width": integer 1–15, "rows": [PositionId or {"vk": VK}] }` | the character tables and their row order (rule `tables`) |
| `extraRows` | array of `{ "vk": VK, "attributes"?: [...], "cells": [Cell] }` | character rows for a virtual key that no position produces (no default: none). Cell = Text, CodeUnits, `{"deadKey": id}` or null |
| `deadKeys` | object DeadKeyId → `{ "character": Text or CodeUnits }` | the Windows dead character of each dead key (rule `deadCharacter`) |
| `strings` | `{ "layoutName"?: LangIdText, "languageName"?: LangIdText, "localeName"?: string }` | DLL strings 1000, 1100, 1200; LangIdText = object LANGID (4 hex digits) → Text (rule `strings`). String 1000 (`layoutName`) is the name Windows shows for the layout; `registration.layoutText` is only a fallback (`targets/windows.md` §2.3) |
| `versionInfo` | `{ "fileVersion"?: "a.b.c.d", "productVersion"?: "a.b.c.d", "companyName"?: Text, "legalCopyright"?: Text, "fileDescription"?: Text }` | the version resource (rule `versionInfo`) |
| `registration` | `{ "klid"?: 8 hex, "langId"?: 4 hex, "layoutId"?: 4 hex, "layoutText"?: Text, "localeName"?: string, "customLanguageName"?: Text, "productCode"?: GUID }` | the registry data an installer writes (rule `registration`; `productCode`: rule `productCode`; `klid` and `layoutId`, when given, are fixed demands, otherwise the installer allocates them on the machine: `targets/windows-install.md` §2, §5). `langId` absent: a DLL build and `validate` for target `windows` fail (`windows.langIdMissing`, D318); an installer chooses it at install time (`targets/windows-install.md` §6.1, D284), and building one warns that it does (§17.1, D290). Known LANGIDs with their names: [reference/known-values.md](reference/known-values.md) |
| `install` | `{ "enableForUser"?: bool, "enableForSignInAndNewUsers"?: bool, "productName"?: Text, "productVersion"?: string, "publisher"?: Text }` | installer choices: add the layout to the installing user's list (rule `enableForUser`, default `true`), also to the sign-in screen and to accounts created later (rule `enableForSignInAndNewUsers`, default `false`), the uninstall entry's name, version and publisher (rule `uninstallEntry`); `targets/windows-install.md` |
| `nls` | object | **carried, not compiled**: the `KbdNlsLayerDescriptor` table: `oemIdentifier`, `layoutInformation`, `vkToF` (array of `{ "vk", "procType", "procCurrent", "procSwitch", "proc": [8 × {"index","param"}], "procAlt": [8 × …] }`), `mouseVKeys` (array of `{ "vk", "flags"? }`) |
| `dispatcher` | object | **carried, not compiled**: multi-table data of a dispatcher DLL: `tables` (array of `{ "dllName", "type", "subType" }`), `realDllFile` (string) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |
| `indicatorIcon` | `{ "ico": base64, "placement"?: "dll" or "file" }` | the layout's icon in the taskbar's input indicator and the Windows key + Space list, instead of the language's abbreviation; `ico` is the bytes of a `.ico` file (held in the file, §1); `placement` `"dll"` (default) builds it into every DLL, `"file"` makes the installer write it as a file of its own. No default rule: without it there is no icon. Build: `targets/windows.md` §2.2; registration (undocumented by Microsoft, best effort): `targets/windows-install.md` §7.2 (D304, D305) |

VK is a virtual-key name of `targets/windows-vk-names.tsv` (a copy of the reference specification's table,
generated from windows-sys; without `VK_`, any case, at most 32 characters, D96; `0`–`9`, `A`–`Z`) or `0xNN`.
A version `a.b.c.d` is four dot-separated decimal numbers, each 0–65535.

### 16.2 `targets.klc`

Reference: [`targets.klc`](reference/targets-klc.md#targetsklc).

| property | type | meaning |
|---|---|---|
| `msklcEditorCompatible` | boolean | write only what the MSKLC editor keeps (reference `klc-format` §10.1), reporting the rest as `klc.*` losses. Default `false` |
| `versionLine` | string | the text of the `VERSION` line, kept from a read file and written back unchanged; without it the writer writes `VERSION 1.0` (D282) |
| `onLoss` | OnLoss | |

Every other `.klc` value is taken from `targets.windows` and the Windows default rules (a `.klc` file describes a
Windows layout).

### 16.3 `targets.cldr`

Reference: [`targets.cldr`](reference/targets-cldr.md#targetscldr).

| property | type | meaning |
|---|---|---|
| `conformsTo` | integer ≥ 45 | `keyboard3/@conformsTo` to write. Default: the lowest value that supports the data, at least 45 |
| `locale` | string | `keyboard3/@locale` when it must differ from `metadata.id` |
| `carryInSpecial` | boolean | write kbl-only data into a `<special>` element (`coverage/cldr-keyboard3.md` §4) so a round trip loses nothing. Default `true` |
| `onLoss` | OnLoss | |

### 16.4 `targets.macos`

Reference: [`targets.macos`](reference/targets-macos.md#targetsmacos).

macOS keyboard layouts: a `.keylayout` file in a `.bundle` (`targets/macos.md`, `coverage/macos.md`). As for Windows
(§16.1), the default rules are few and mechanical, every one can be overridden by the field it names, and every
use is reported as `macosDefault.<rule>`.

| property | type | meaning (default rule in `targets/macos.md`) |
|---|---|---|
| `layoutName` | string, 1–128 characters, no `/`, `:` or control character | `keyboard/@name`, the `.keylayout` and `.icns` file names and the `KLInfo_<name>` key of `Info.plist` (rule `layoutName`) |
| `bundleName` | the same | the bundle folder `<bundleName>.bundle` and `CFBundleName` (rule `bundleName`) |
| `bundleId` | reverse-DNS string | `CFBundleIdentifier` (rule `bundleId`) |
| `inputSourceId` | reverse-DNS string | `TISInputSourceID`, the id the system enables and selects the layout by (rule `inputSourceId`) |
| `language` | BCP 47 tag | `TISIntendedLanguage` (rule `language`) |
| `localizedNames` | object BCP 47 → Text | the layout name per language, written as `<tag>.lproj/InfoPlist.strings` (rule `localizedNames`) |
| `bundleVersion` | `a`, `a.b` or `a.b.c` (digits) | `CFBundleShortVersionString` and `CFBundleVersion` (rule `bundleVersion`) |
| `icon` | `{ "icns": base64, "template"?: boolean }` | the layout's icon, `Resources/<layoutName>.icns`, held in the file (§1, self-contained); `template` is `TISIconIsTemplate`. No default: without it the system shows its generic icon |
| `group` | integer 0–32767 | `keyboard/@group`, the script code; 126 is Unicode (rule `group`) |
| `id` | integer (32-bit signed) | `keyboard/@id`; Unicode layouts use negative ids (rule `keyboardId`) |
| `maxout` | integer 1–65535 | `keyboard/@maxout`, the most UTF-16 units of one output; a terminator and the key output that follows it count separately (rule `maxout`) |
| `hardwareRanges` | array of `{ "first": 0–255, "last": 0–255 }` | the `<layout>` elements, in order, each selecting the one key map set for the hardware keyboard types `first` … `last` (rule `hardwareRanges`) |
| `keys` | object PositionId → `{ "keyCode": integer 0–255 }` | the virtual key code of each position, `key/@code` (rules `keyCode`, `isoKeys`) |
| `standardKeys` | boolean | `true`: standard keys the file leaves unbound in a state (Return, Tab, Delete, Escape, arrows, …) get the outputs of the position table (rule `standardKeys`, default `true`) |
| `commandMap` | `withoutCommand`, `base` | what a state with Command that no layer serves types: the same state without Command, or the base table (rule `commandMap`) |
| `controlMap` | `controlCharacters`, `withoutControl`, `nothing` | what a state with Control that no layer serves types: the state without Control with the letters `A`–`Z`, `a`–`z` turned into U+0001–U+001A, that state unchanged, or nothing (rule `controlMap`) |
| `modifiers` | `{ "command"?: component }` | the custom `held` component (§7.2) that is the Command key; no default (without it no layer is reached with Command, rule `commandMap` applies) |
| `deadKeys` | object DeadKeyId → `{ "state"?: string }` | the `.keylayout` state name of each dead key, an XML NMTOKEN of 1–64 characters (rule `stateName`; `none` is the base state, so a pin of `none` reports `macos.stateNameDuplicate`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.5 `targets.xkb`

Reference: [`targets.xkb`](reference/targets-xkb.md#targetsxkb).

Linux keyboard layouts for Wayland and X11: an XKB symbols file, an entry of the layout registry `rules/evdev.xml`
and a Compose file for the dead keys (`targets/xkb.md`, `coverage/xkb.md`). As for Windows (§16.1), the default
rules are few and mechanical, every one can be overridden by the field it names, and every use is reported as
`xkbDefault.<rule>`.

| property | type | meaning (default rule in `targets/xkb.md`) |
|---|---|---|
| `symbolsName` | string `^[a-z0-9][a-z0-9_-]{0,63}$` | the symbols file `symbols/<symbolsName>` and the layout's name in the registry, the name a user selects (rule `symbolsName`) |
| `variant` | the same | the section name. `basic` (the default, rule `variant`): the section is the file's default and the registry lists the layout `symbolsName`; any other name: the layout is the variant `<variant>` of the layout `symbolsName`, which may be a system layout |
| `description` | Text | the layout's name as the settings apps show it: `name[Group1]` and the registry's `description` (rule `description`) |
| `shortDescription` | string, 1–16 characters, no control character | the registry's `shortDescription`, the short label of the active layout (rule `shortDescription`) |
| `languages` | array of ISO 639-2 or 639-3 codes (three letters) | the registry's `languageList`; no default (no list is written) |
| `characters` | `keysyms`, `utf8` | how characters are written in the symbols file: keysym names and `U` keysyms, which every libxkbcommon and `xkbcomp` read, or UTF-8 strings, which only libxkbcommon 1.9 and later read (rule `characters`) |
| `keys` | object PositionId → `{ "keyName"?: string, "type"?: KeyType }` | per position: the XKB key name without the angle brackets, `^[0-9A-Za-z_+-]{1,4}$` (rule `keyName`), and the key type (rule `keyType`). KeyType = a stock type of `targets/xkb.md` §3 or a yakbd type, `YAKBD_` followed by 8 or 16 level digits |
| `customTypes` | boolean | `true`: a key that no stock type fits gets a yakbd type, installed with the layout (libxkbcommon 1.13 and later; X11 with a types option); `false` (default): the closest stock type (rule `keyType`) |
| `modifiers` | `{ "levelThree"?: component, "levelFive"?: component }` | the component (§7) that is XKB's level-3 shift (`altR`, `alt` or a custom `held` component; rule `levelThree`) and the one that is the level-5 shift (the same choices; no default: without it there is no level 5) |
| `deadKeys` | object DeadKeyId → `{ "keysym"?: string }` | the `dead_*` keysym a dead key's key types, `^dead_[A-Za-z0-9_]{1,40}$` (rule `deadKeysym`) |
| `compose` | `{ "write"?: boolean, "includeLocale"?: boolean }` | whether the build writes a Compose file (default: when the file has dead keys) and whether it begins with `include "%L"`, which keeps the system's sequences (default `true`) (rule `compose`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.6 `targets.android`

Reference: [`targets.android`](reference/targets-android.md#targetsandroid).

Android physical keyboards: a `.kcm` key character map and the resources that offer it, for a developer to build into their own app, whose layout the system lists under its physical-keyboard settings (`targets/android.md`, `coverage/kcm.md`). As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden by the field it
names, and every use is reported as `androidDefault.<rule>`. One file builds one layout (D150); the app, its name, version and signing are the developer's (D277).

| property | type | meaning (default rule in `targets/android.md`) |
|---|---|---|
| `packageName` | Android package name, as `targets.androidime.packageName` | the Java package of the layout's receiver class (part of the layout's descriptor; rule `packageName`) |
| `label` | Text | the layout's name in the physical-keyboard settings (rule `label`) |
| `layoutName` | string `^[a-z][a-z0-9_]{0,99}$` | the keyboard layout's `android:name` (part of its descriptor `<package>/<receiver>/<layoutName>`) and the resource `res/raw/<layoutName>.kcm` (rule `layoutName`) |
| `keyboardLocale` | array of BCP 47 tags, at least one | `android:keyboardLocale`: the languages the layout is for; the system offers and may choose the layout by them (rule `keyboardLocale`) |
| `keyboardLayoutType` | `qwerty`, `qwertz`, `azerty`, `dvorak`, `colemak`, `workman`, `turkish_q`, `turkish_f`, `extended` | `android:keyboardLayoutType`; no default (not written) |
| `keys` | object PositionId → `{ "keyCode"?: string, "scanCode"?: integer 0–1023 }` | per position: the Android key code, a `KEYCODE_` name of `KeyEvent` (rule `keyCode`), and the Linux input scan code of the key (rule `scanCode`); together they decide the `map key` lines (`targets/android.md` §2) |
| `deadKeys` | object DeadKeyId → `{ "accent"?: string }` | the combining character Android composes the dead key with, one of the 28 accents of `targets/android.md` §4 (rule `deadKeyAccent`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.7 `targets.androidime`

Reference: [`targets.androidime`](reference/targets-androidime.md#targetsandroidime).

An Android on-screen keyboard: the sources of one input method for this one layout, for a developer to build into their own app, built from the touch layers (§9.4) and, for a physical keyboard used with it, the hardware layers (`targets/androidime.md`). The build compiles the layout and writes it with the input method's Kotlin sources, which the tool carries (D277); the form of the compiled layout is the tool's, not this format's (D280). As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden by the field it
names, and every use is reported as `androidimeDefault.<rule>`. It has no position table (§16).

| property | type | meaning (default rule in `targets/androidime.md`) |
|---|---|---|
| `packageName` | Android package name: two or more segments `[A-Za-z][A-Za-z0-9_]*` joined by `.`, at most 255 characters | the Kotlin package of the input method's sources, so one app can hold several keyboards; no segment may be a Java or Kotlin keyword (rule `packageName`) |
| `language` | BCP 47 tag | the language of the input method's one subtype (rule `language`) |
| `physicalKeys` | boolean | `true`: while this input method is active, a physical keyboard types the hardware layers (`targets/androidime.md` §3; rule `physicalKeys`) |
| `returnKeyLabels` | object action → Text, actions `default`, `go`, `search`, `send`, `next`, `done`, `previous` | the Return key's label for each action a text field asks for (rule `returnKeyLabels`) |
| `popupColumns` | integer 1–16 | long-press choices per row of the popup (rule `popupColumns`) |
| `systemRow` | array, each `layerSwitch`, `nextKeyboard`, `space`, `enter` or `{ "keyId": KeyId }` | the keys of the bottom row the target adds to a touch set with `systemRow` (§9.4), left to right (rule `systemRow`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.8 `targets.ios`

Reference: [`targets.ios`](reference/targets-ios.md#targetsios).

An iOS on-screen keyboard: the sources of one keyboard extension for this one layout, for a developer to add to their own app, built from the touch layers (§9.4; `targets/ios.md`). The build compiles the layout and writes it with the extension's Swift sources and `Info.plist`, which the tool carries; the app, its bundle ids, version and signing are the developer's, not the file's (D277). As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden by the field it
names, and every use is reported as `iosDefault.<rule>`. It has no position table (§16).

| property | type | meaning (default rule in `targets/ios.md`) |
|---|---|---|
| `language` | BCP 47 tag | `PrimaryLanguage` of the keyboard extension (rule `language`) |
| `returnKeyLabels` | object action → Text, actions `default`, `go`, `google`, `join`, `next`, `route`, `search`, `send`, `yahoo`, `done`, `emergencyCall`, `continue` | the Return key's label for each return key type a text field asks for (rule `returnKeyLabels`) |
| `popupColumns` | integer 1–16 | long-press choices per row of the popup (rule `popupColumns`) |
| `systemRow` | as `targets.androidime.systemRow` | the keys of the bottom row the target adds to a touch set with `systemRow` (rule `systemRow`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.9 `targets.chromeos`

Reference: [`targets.chromeos`](reference/targets-chromeos.md#targetschromeos).

ChromeOS: one Manifest V3 extension for this one layout, an input method using `chrome.input.ime`, built from the hardware layers by DOM `code` (`targets/chromeos.md`, `coverage/chromeos.md`). The extension is a fixed runtime written by the tool and the layout as data. As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden by the field it
names, and every use is reported as `chromeosDefault.<rule>`.

| property | type | meaning (default rule in `targets/chromeos.md`) |
|---|---|---|
| `name` | string, 1–75 characters, no control character | the manifest `name` and the input component's `name`, the input method's name in the settings (rule `name`) |
| `engineId` | string `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$` | the input component's `id`, the engine id `chrome.input.ime` passes; not Chrome's extension id (rule `engineId`) |
| `version` | one to four dot-separated integers 0–65535 without leading zeros, not all 0 | the manifest `version`; an update of an installed build needs a higher one (rule `version`) |
| `language` | BCP 47 tag | the input component's `language` (rule `language`) |
| `description` | string, 1–132 characters, no control character | the manifest `description` (rule `description`) |
| `systemLayout` | string `^[A-Za-z0-9][A-Za-z0-9:()_+-]{0,63}$` | the input component's `layouts` entry: the system layout ChromeOS keeps under the input method, which types what the runtime passes through, Control and Alt shortcuts among it (rule `systemLayout`) |
| `keys` | object PositionId → `{ "code": string }` | the DOM `KeyboardEvent.code` of each position, `^[A-Za-z][A-Za-z0-9]{0,63}$`; every key names a position of the file (§19 item 1) (rule `code`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.10 `targets.keyman`

Reference: [`targets.keyman`](reference/targets-keyman.md#targetskeyman).

Keyman: a keyboard package (`.kmp`) holding this one keyboard, compiled by Keyman's own compiler `kmc` from a source the build writes (`targets/keyman.md`). The source is a CLDR keyboard 3.0 file built from the hardware layers, which Keyman for Windows, macOS and Linux install; Keyman for Android, iOS and the web need a source of another kind (`targets/keyman.md` §0). As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden by the field it
names, and every use is reported as `keymanDefault.<rule>`.

| property | type | meaning (default rule in `targets/keyman.md`) |
|---|---|---|
| `keyboardId` | string `^[a-z_][a-z0-9_]*$` | the Keyman keyboard id: the base name of the keyboard source and of the compiled keyboard, and the keyboard's `ID` in the package (rule `keyboardId`) |
| `packageId` | string `^[a-z_][a-z0-9_]*$` | the base name of the package source `.kps` and of the package `.kmp` (rule `packageId`) |
| `name` | string, no control character | the name of the keyboard and of its package (rule `name`) |
| `version` | `major.minor.patch`, three integers without leading zeros | the keyboard's and the package's version (rule `version`) |
| `copyright` | string, no control character | the package's copyright line (rule `copyright`) |
| `languages` | array of BCP 47 tags, at least one, each once | the languages the package lists for the keyboard, in order (rule `languages`) |
| `kmcVersion` | `major.minor.patch` | the version of `kmc` the layout was tested with; a build with another one says so (rule `kmcVersion`) |
| `route` | `ldml`, `kmn` | the source kind: `ldml` (the CLDR keyboard above, desktop Keyman) or `kmn` (Keyman's keyboard language with a touch layout, every Keyman platform; `targets/keyman.md` §9) (rule `route`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.11 Conversion formats

The formats a tool converts from and to have fixed names, used by tools on the command line and in
`metadata.provenance.format` (§4; `dll` is written `windowsDll` there). A tool's reports may spell them its own way. Each has a coverage page (every element with its home or loss kind) and, where it
loses data, a loss-kind family of its own (§17.3).

| name | format | member (§16) | coverage | loss family |
|---|---|---|---|---|
| `kbl` | `.kbl.json` (this document) | — | — | — |
| `cldr` | CLDR keyboard 3.0 XML | `cldr` | `coverage/cldr-keyboard3.md` | `cldr` |
| `klc` | MSKLC source `.klc` | `klc` | `coverage/windows.md` | `klc` |
| `dll` | Windows layout DLL (read only; `windowsDll` in `provenance.format`) | `windows` | `coverage/windows.md` | `dll` |
| `keylayout` | macOS `.keylayout` | `macos` | `coverage/macos.md` | `macos` |
| `xkb` | XKB symbols file with Compose | `xkb` | `coverage/xkb.md` | `xkb` |
| `kcm` | Android key character map `.kcm` | `android` | `coverage/kcm.md` | `android` |
| `kbdgen` | kbdgen bundle (`.kbdgen` folder), one layout of it per `.kbl.json` | `kbdgen` | `coverage/kbdgen.md` | `kbdgen` |
| `kmn` | Keyman keyboard source `.kmn` | `keyman` | `coverage/kmn.md` | `kmn` |
| `keymantouch` | Keyman touch layout `.keyman-touch-layout` | `keyman` | `coverage/keymantouch.md` | `keymantouch` |
| `kps` | Keyman package source `.kps` (read only) | `keyman` | `coverage/kmn.md` | `kmn` |
| `qmk` | QMK `keymap.json` (written and read; the board from `targets.qmk`, the host table from `hostLayout`) | `qmk` | `coverage/qmk.md` | `qmk` |
| `via` | VIA `.layout.json` (written only) | `via` | `coverage/qmk.md` | `qmk` |
| `vial` | Vial `.vil` (written only) | `vial` | `coverage/qmk.md` | `qmk` |
| `kanata` | Kanata configuration `.kbd` (written only) | `kanata` | `coverage/kanata.md` | `kanata` |
| `keyd` | keyd configuration `.conf`, or one of keyd's layout snippets (written and read; 0.13) | `keyd` | `coverage/keyd.md` | `keyd` |
| `dof` | `.dof` layout file of libdof (written and read) | `dof` | `coverage/dof.md` | `dof` |
| `akl` | layout `.jsonc` of akl.gg (written and read) | `akl` | `coverage/akl.md` | `akl` |

A format is written only when the file adds its member (§16). A format that is read adds its member to the file it
writes, as the table of §16 says (D338).

An importer of a file or bundle that holds several layouts (a kbdgen bundle, a Keyman package with several keyboards)
writes one `.kbl.json` file and one loss report per layout; a writer writes exactly one layout (D150).

### 16.12 `hostLayout`

Reference: [`hostLayout`](reference/targets-qmk.md#hostlayout).

The **host table** (D323), a top-level member of the file (D336): the keyboard layout of the computer a programmable
keyboard is plugged into or that runs Kanata, as a map from character to the key press that types it there. A QMK,
VIA, Vial or Kanata output sends keys, not characters. It types a character by sending the press this table gives,
so its output types the file's layout only while the host has this layout selected. The table is held in the file
(§1). A tool fills it from a layout file of the host (a `.klc`, a layout DLL, a `.keylayout`, an XKB symbols file).
The `qmk`, `via`, `vial` and `kanata` outputs read it. It is not an output, so it adds none (§16).

| property | type | meaning |
|---|---|---|
| `name` | string, 1–128 characters, no control character | the host layout's name, informative (`US`, `Danish`); no default |
| `characters` | object character → HostStroke, **required** | per character (one Unicode scalar value, control characters included), the press that types it on the host |

HostStroke: `position` (**required**; the host key by its W3C code value, `^[A-Za-z][A-Za-z0-9_]{0,63}$`, a key of
the host, not a position of this file) and `modifiers` (array of `shift`, `ctrl`, `alt`, `altR`, `gui`, each once, not
`alt` with `altR`; default none). `altR` is the right Alt key, AltGr where the host layout has one; `gui` the Windows,
Command or Super key. A character the host types only with a dead key or several presses has no entry.

### 16.13 `targets.qmk`

Reference: [`targets.qmk`](reference/targets-qmk.md#targetsqmk).

Programmable keyboards (D324): a QMK `keymap.json` for one board, built from the hardware layers (`targets/qmk.md`,
`coverage/qmk.md`). The board and the layers of this member are also what the VIA and Vial outputs read (§16.17,
§16.18, D336). Each character a binding types is sent as the press that `hostLayout` gives for it (§16.12). As for Windows (§16.1), the default rules are few and mechanical, every
one can be overridden by the field it names, and every use is reported as `qmkDefault.<rule>`; the board (`keyboard`,
`layout`, `keys`) has no default. The firmware itself, and building it, are the user's: these outputs are data files.

| property | type | meaning (default rule in `targets/qmk.md`) |
|---|---|---|
| `keyboard` | string `^[A-Za-z0-9_][A-Za-z0-9_./+-]{0,249}$` | the QMK keyboard name, its folder under `keyboards/` (`keymap.json` `keyboard`); no default |
| `layout` | string `^LAYOUT(_[0-9A-Za-z_]{1,240})?$` | the board's layout macro whose key list `keys` follows (`keymap.json` `layout`); no default |
| `keymap` | string `^[A-Za-z0-9_-]{1,64}$` | the keymap name (`keymap.json` `keymap`; rule `keymap`) |
| `keys` | array of `{ "position"?: PositionId, "matrix"?: [row, column], "keycode"?: QMK keycode }`, 1–1024 | the keys of the layout macro in its order: which position of the file each is, its place in the switch matrix (0–255 each; VIA and Vial need it), and a keycode written for it in the base layer as it stands (rule `keycode`); no default, a tool fills it from the board's `info.json` (rule `positions`) |
| `matrix` | `{ "rows": 1–256, "cols": 1–256 }` | the size of the switch matrix, for VIA and Vial (rule `matrix`) |
| `layers` | array of RemapLayer, at most 15 | the layers built above the base layer, each `{ "modifiers": ModifierSet, "keys": [PositionId, …] }`: the modifier state it types and the positions that turn it on while held (rule `layers`) |
| `layerCount` | integer 1–32 | the layers the board's firmware holds for VIA and Vial (rule `layerCount`) |
| `onLoss` | OnLoss | loss policy for the `keymap.json` output and import (§17.2) |

A position in `keys` and in the `keys` of a RemapLayer is a position of the file (§19 item 1); several board keys may
have one position. The `keymap.json` import (§16.11) reads the board from these members and the host table from
`hostLayout`.

### 16.14 `targets.kanata`

Reference: [`targets.kanata`](reference/targets-kanata.md#targetskanata).

Kanata (D325): one configuration file (`.kbd`) that remaps the keys of a keyboard on the host, built from the
hardware layers (`targets/kanata.md`). Each character a binding types is sent as the press that `hostLayout` gives
for it (§16.12). As for Windows (§16.1), the default rules are few and mechanical, every one can be overridden
by the field it names, and every use is reported as `kanataDefault.<rule>`.

| property | type | meaning (default rule in `targets/kanata.md`) |
|---|---|---|
| `keys` | object PositionId → `{ "name": string }` | the Kanata key name of each position, 1–32 printable ASCII characters other than space, `"`, `(`, `)` and `;` (rule `keyName`) |
| `layers` | array of RemapLayer, at most 15 | the layers built above the base layer, as `targets.qmk.layers` (rule `layers`) |
| `onLoss` | OnLoss | loss policy for this target (§17.2) |

### 16.15 `targets.dof`

Reference: [`targets.dof`](reference/targets-dof.md#targetsdof).

The `.dof` layout file of libdof (`coverage/dof.md`), written and read as a file. The default rules are
in `targets/dof.md`; every use is reported as `dofDefault.<rule>`. An import fills these members from the file it
reads, so writing the file back gives the same `.dof`.

| property | type | meaning (default rule in `targets/dof.md`) |
|---|---|---|
| `board` | string, or array of string | the `.dof` `board` when it is a named board (`ansi`, `iso`, `ortho`, `colstag`, or another name) or a relative board (one string per row, `"k 2k 1.5k"`); it chooses the position table (`targets/dof.md` §2) (rule `board`) |
| `boardKeys` | array of array of string | the `.dof` `board` when it is given key by key (each row an array of `"x y w h"` strings); not together with `board` |
| `anchor` | array of two integers 0–255 | the `.dof` `anchor`, `[x, y]`: where the top left cell of the layers sits on the board (column, row); default the board's own |
| `fingering` | string | a named fingering (`traditional`, `standard`, `angle`, …) written in place of the positions' fingers (`targets/dof.md` §3) |
| `languages` | object string → integer 0–4294967295 | the `.dof` `languages`: language names and their weights |
| `keys` | object PositionId → `{ "row": integer, "column": integer }` | the layer cell of each position, both 0–255 (rule `cells`); every key names a position of the file (§19 item 1) |
| `year` | integer 0–9999 | the `.dof` `year`, the year the layout was made; no default (D337) |
| `link` | string, at least one character | the `.dof` `link`, a web page about the layout; no default (D337) |
| `onLoss` | OnLoss | loss policy for this format (§17.2) |

### 16.16 `targets.akl`

Reference: [`targets.akl`](reference/targets-akl.md#targetsakl).

The layout `.jsonc` file of akl.gg (`coverage/akl.md`), written and read as a file. The default rules are
in `targets/akl.md`; every use is reported as `aklDefault.<rule>`.

| property | type | meaning (default rule in `targets/akl.md`) |
|---|---|---|
| `board` | object | the `.jsonc` `board`: `alphaTopRow` (number), `isRowStaggered` (boolean), `mirrorLeftRowStagger` (boolean), `rowOrColumnStagger` (array of number), `splitAngle` (number), each optional; it moves no key (rule `board`) |
| `keys` | object PositionId → `{ "row": "number" \| "top" \| "home" \| "bottom" \| "leftThumb" \| "rightThumb", "column": integer 0–255 }` | the cell of each position (rule `cells`); every key names a position of the file (§19 item 1) |
| `onLoss` | OnLoss | loss policy for this format (§17.2) |

### 16.17 `targets.via`

Reference: [`targets.via`](reference/targets-qmk.md#targetsvia).

The VIA `.layout.json` output (D324, D336): the keymap of one board as VIA loads it, built from the hardware layers
(`targets/qmk.md` §6, `coverage/qmk.md`). It reads the board and the layers from `targets.qmk` (`keyboard`,
`layout`, `keys` with their `matrix`, `matrix`, `layerCount`, `layers`) and the host table from `hostLayout`;
without the board it is `qmk.boardMissing`, as the `keymap.json` output is. It reports the kinds of the family `qmk`
and the defaults `qmkDefault.<rule>`.

| property | type | meaning (default rule in `targets/qmk.md`) |
|---|---|---|
| `name` | string, 1–250 characters, no control character | the VIA file's `name` (rule `viaName`) |
| `vendorId` | string `^0x[0-9A-Fa-f]{4}$` | the board's USB vendor id (`info.json` `usb.vid`); no default |
| `productId` | string `^0x[0-9A-Fa-f]{4}$` | the board's USB product id (`info.json` `usb.pid`); no default |
| `onLoss` | OnLoss | loss policy for this output (§17.2) |

A VIA output without both ids is `qmk.viaIdMissing` (fatal): VIA loads a file only on the board with these ids.

### 16.18 `targets.vial`

Reference: [`targets.vial`](reference/targets-qmk.md#targetsvial).

The Vial `.vil` output (D324, D336), built from the hardware layers (`targets/qmk.md` §6, `coverage/qmk.md`). It reads
the board and the layers from `targets.qmk` and the host table from `hostLayout`, as the VIA output does, and reports
the family `qmk` and `qmkDefault.<rule>`.

| property | type | meaning (default rule in `targets/qmk.md`) |
|---|---|---|
| `uid` | decimal string, 0 to 18446744073709551615 | the board's Vial keyboard id (rule `vialUid`) |
| `layoutOptions` | integer 0–4294967295 | the layout options the file sets (rule `vialLayoutOptions`) |
| `onLoss` | OnLoss | loss policy for this output (§17.2) |

### 16.19 `targets.kbdgen`

Reference: [`targets.kbdgen`](reference/targets-kbdgen.md#targetskbdgen).

A kbdgen bundle (`.kbdgen` folder) with one layout, written and read (`coverage/kbdgen.md`, D336). The bundle is
written from the core; this member holds the bundle data that has a home in the file. It has no default rules.

| property | type | meaning |
|---|---|---|
| `android` | `{ "packageId"?: Android package name, as `targets.androidime.packageName` }` | the bundle's `targets/android.yaml` `packageId`; the writer writes that file only when it is given |
| `macos` | `{ "packageId"?: reverse-DNS string, "bundleName"?: string, "version"?: "a", "a.b" or "a.b.c" }` | the bundle's `targets/macos.yaml`; the writer writes that file only when a member is given |
| `onLoss` | OnLoss | loss policy for this format (§17.2) |

### 16.20 `targets.keyd`

Reference: [`targets.keyd`](reference/targets-keyd.md#targetskeyd).

New in 0.13 (D340, D341). keyd, a Linux daemon that remaps the keys of a keyboard below the display server: one
configuration file (`.conf`) in the shape of keyd's own layouts, a layout section with Shift, AltGr and Caps Lock
sections and a `oneshot` layer per dead key, built from the hardware layers, and the lines of keyd's compose file
that its characters need (`targets/keyd.md`, `coverage/keyd.md`). keyd sends an ASCII character as the US key that
types it and any other character as its own compose sequence, so the output types the layout where the display
server's layout is US and its input method reads those lines, under X11 and Wayland; characters U+0080 and above do
not type on the text console (D343). As for Windows (§16.1), the default rules are few and mechanical, every one can
be overridden by the field it names, and every use is reported as `keydDefault.<rule>`. Installing the file and
keyd itself are the tool's and the user's.

| property | type | meaning (default rule in `targets/keyd.md`) |
|---|---|---|
| `ids` | array of 1–64 strings, each once: `*`, or a device id `^[0-9a-f]{4}:[0-9a-f]{4}(:[0-9a-f]{8})?$`, alone or after `-` (left out) or `k:` (keyboard only) | the lines of the `[ids]` section, which keyboards keyd remaps (rule `ids`) |
| `name` | string `^[a-z0-9][a-z0-9_]{0,14}$`, not `main`, `control`, `shift`, `meta`, `alt` or `altgr` | the layout section `[<name>:layout]`, the prefix of the other sections and `default_layout` (rule `name`) |
| `keys` | object PositionId → `{ "name": string }` | the keyd key name of each position, `^[a-z0-9][a-z0-9-]{0,31}$` (rule `keyName`) |
| `capsLock` | `layer`, `host` | `layer`: Caps Lock toggles keyd sections that hold the file's Caps Lock outputs; `host`: Caps Lock reaches the host (rule `capsLock`) |
| `deadKeys` | array of DeadKeyId, each once, at most 26 | the dead keys built as `oneshot` layers, in the order of their numbers; a dead key left out types nothing (rule `deadKeys`) |
| `onLoss` | OnLoss | loss policy for this target and its import (§17.2) |

## 17. Losses

### 17.1 Loss reports

Every conversion and build returns a **loss report**: a list of entries

```json
{ "kind": "windows.altOnlyLayer", "severity": "warning", "path": "/hardware/layers/4",
  "message": "…", "detail": { } }
```

Besides losses, a build reports every **defaulted choice**: an entry whose kind is `<target>Default.<rule>`
(for Windows `windowsDefault.dllName`, …, the rule names of `targets/windows.md`; for macOS `macosDefault.<rule>` and
for XKB `xkbDefault.<rule>`, the rule indexes of `targets/macos.md` and `targets/xkb.md`; for the other targets
`androidDefault.<rule>`, `androidimeDefault.<rule>`, `iosDefault.<rule>`, `chromeosDefault.<rule>`,
`keymanDefault.<rule>`, `keydDefault.<rule>`, `dofDefault.<rule>` and `aklDefault.<rule>`, the rule indexes of their `targets/<target>.md`), with the chosen value in
`detail.value`. Defaulted entries follow the same policy mechanism; their default policy is `accept`, so a file
can turn them into warnings or errors (`"windowsDefault.*": "error"`).

`kind` is a loss kind of §17.3 or a defaulted-choice kind; `severity` is the resolved policy (§17.2); `path` is a JSON Pointer into the source
file (or a format-specific locator such as a `.klc` line number for imports); `message` is the tool's own text;
`detail` is free-form. A tool also prints a human summary (count per kind and severity). A build or conversion
**fails** when any entry has severity `error`, and writes nothing.

- **A failure says why.** An operation that fails reports at least one entry of severity `error`; it never fails
  with a report whose entries are all `warning`, `accept` or `info` (D312).
- **The way through is in the file.** An entry of severity `error` whose kind is not fatal names the way through
  in the file: its message says which member to set or change, and that `onLoss` (§17.2) can lower the kind. yakbd's
  report file holds the same text in `detail.inFile` (D316). The last column of §17.3 gives that way for every kind
  whose default is `error` ("In the file:"), and what a build writes when the kind is accepted ("Accepted:").
- **Accepting never writes broken output.** A kind lowered to `warning` or `accept` gives correct output, with the
  part the loss concerns left out or written as its row of §17.3 says (D316). A kind whose loss leaves nothing that
  could be written is fatal.
- **A check agrees with the build.** A check of a file for one target (yakbd's `validate -target`) reports the
  entries of that target's build with the same severities, and fails exactly when that build would (D312).
- **An import writes the file** (D314). An import (a conversion that writes `.kbl.json`) writes its result whenever
  the input holds a layout, with every loss in the report: the default of every import kind of §17.3 is `warning`
  or lower, except the fatal kinds that say the input holds no layout. The input has no `onLoss`, so an import uses
  the defaults and a tool's per-run acceptance. The file it writes passes §19: where the input would break a rule of
  §19, the importer leaves that part out or renames it, and reports a loss of its format's family.

Besides losses and defaulted choices, a tool may report **diagnostics** of its own about its input: a schema error, a
malformed source line, a failing test (§15). Their kinds are the tool's, not loss kinds: they are not in §17.3, the
`onLoss` policy (§17.2) does not apply to them, and the closed list of kinds in the
`onLoss` of each version's schema does not name them. A diagnostic of severity `error` fails the operation like a loss does (D287). yakbd's
include `kbl.schema`, `kbl.testFailed`, `kbl.testNotRun`, `kbl.tests` and, for DLL input, `dll.sharedVK` (info: a
scan code without a position name that gives the virtual key of a named position gets no bindings of its own,
`coverage/windows.md` §11 item 2) and `dll.registration` (info: where `registration.langId` came from, `-langid` or
the registry, and the `metadata.id` it gave, when nothing is left for `dll.registrationMissing`; D298).
A tool may also report a diagnostic of severity `warning`: yakbd's `installer.supplies` says, for a Windows installer
build of a file without `targets.windows.registration.langId`, that leaving it out is supported (the
installer supplies the LANGID on the machine), and that a layout fixed to one language, or a bare DLL, needs it set (`targets/windows.md` §9, D290). A warning
never fails an operation; like every diagnostic it is not lowered or raised by `onLoss` (or a tool's command-line
policy), and the file removes it by setting the member.
Before D315 yakbd reported the loss kind `windows.keyNameShared` (§17.3) as its diagnostic `kbl.keyNameShared`.
yakbd's `icon.invalid` (error) is a `targets.windows.indicatorIcon.ico` that is not a `.ico` file the build can read,
reported by `validate` and every Windows build; `icon.sizesMissing` (warning) is such a file without some of the
frame sizes 16, 20, 24, 28, 32, 40, 48, 56, 64 and 80, `icon.notSquare` (warning) one with a frame that is not
square, and `icon.small` (warning) an image smaller than 80 pixels that yakbd's converter enlarges
(`targets/windows.md` §2.2, D306, D307).
yakbd's `installer.dllNameTaken` is a `dllName` the Windows installer cannot install: the name of a layout DLL that
ships with Windows (error for an installer build and `validate`, warning for a DLL build), or of the DLL or `.klc` file
the layout was imported from (warning) (`targets/windows.md` §2, D300).

### 17.2 `onLoss` policy

Reference: [`onLoss`](reference/on-loss.md#onloss).

OnLoss: `{ "default"?: policy, "kinds"?: { <kind or prefix.*>: policy } }`, policy = `error`, `warning`, `accept`.
`accept` still lists the entry in the report, with severity `accept`; it never hides it.

The policy of a loss of kind K in output T (the member of `targets` that adds it, §16; for a VIA output `via`,
for a `.klc` file `klc`) is the first that applies:

1. `targets.T.onLoss.kinds[K]`
2. `onLoss.kinds[K]`
3. `targets.T.onLoss.kinds["<prefix>.*"]`, then `onLoss.kinds["<prefix>.*"]` (prefix = part of K before the dot)
4. `targets.T.onLoss.default`, then `onLoss.default`
5. the default policy of K in §17.3 (for `windows.langIdMissing` in a DLL build: `error`, D321).

Kinds marked **fatal** are always `error`, whatever the file says.

The policy applies to every loss and defaulted choice of an operation, those found while the file is read (the
`general.*` kinds of §19) included; an operation for no target (yakbd's `validate` without `-target`) skips the
`targets.T` steps. A tool's per-run acceptance (yakbd's `-accept`) comes before step 1 and only lowers a kind to
`accept`; it is never the only way through, since every kind it can lower can be lowered in `onLoss` too.

### 17.3 Loss kinds

Reference: [loss kinds by family](reference/on-loss.md#loss-kinds).

| kind | default | when |
|---|---|---|
| `windowsDefault.<rule>` | accept | a Windows build used the default rule `<rule>` of `targets/windows.md` (one entry per rule, the affected items in `detail`) |
| `macosDefault.<rule>` | accept | a macOS build used the default rule `<rule>` of `targets/macos.md` (as for Windows) |
| `xkbDefault.<rule>` | accept | an XKB build used the default rule `<rule>` of `targets/xkb.md` (as for Windows) |
| `androidDefault.<rule>`, `androidimeDefault.<rule>`, `iosDefault.<rule>`, `chromeosDefault.<rule>`, `keymanDefault.<rule>`, `qmkDefault.<rule>`, `kanataDefault.<rule>`, `keydDefault.<rule>` (0.13), `dofDefault.<rule>`, `aklDefault.<rule>` | accept | a build of that target used the default rule `<rule>` of its `targets/<target>.md` (as for Windows) |
| `general.noLayers` | warning | the file has neither `hardware` nor `touch` |
| `general.layerOverlap` | **fatal** | two layers of one set match the same state (§7.3) |
| `general.unresolvedReference` | **fatal** | a KeyId, DeadKeyId, FlickId, FormId, PositionId, VariableId or component is used but not defined (and not implied) |
| `general.duplicateDeadKeyEntry` | warning | an entry of a dead key is unreachable |
| `general.modifierSetInvalid` | **fatal** | a modifier set mixes `ctrl` with `ctrlL`/`ctrlR`, `alt` with `altL`/`altR`, a left with a right variant, or `none`/`other` with anything (§7.1) |
| `general.duplicateScanCode` | **fatal** | two positions have the same `scanCode` |
| `general.duplicateVariableId` | **fatal** | two variables have the same id |
| `general.longPressDefaultInvalid` | **fatal** | `longPressDefaultKeyId` is not in `longPressKeyIds`. In the file: add the key to `longPressKeyIds`, or change `longPressDefaultKeyId` (D313) |
| `general.multiTapSelf` | **fatal** | a key is in its own `multiTapKeyIds`. In the file: take the key's own id out of its `multiTapKeyIds` (D313) |
| `general.bindingOnModifier` | **fatal** | a position that operates a modifier or lock has a binding. In the file: remove the binding (D313) |
| `general.touchBaseMissing` | **fatal** | a touch layer set has no layer `base`. In the file: name the set's first layer `base` (D313) |
| `general.codeUnitsAreText` | warning | a CodeUnits value is valid text and should be a Text |
| `general.importInlined` | accept | an importer inlined imported data (CLDR `import`, implied forms) |
| `general.metadataDropped` | accept | metadata the output format has no field for (authors beyond the first, licence, localised names, description, provenance; `metadata.id` in a format without an id, such as `dof` and `akl`, D331) |
| `general.normalizationNotApplied` | accept | `settings.normalization` is `enabled` and the target does not normalise while typing: each output was NFC-normalised at build time, but text that several keystrokes make together is not (D73) |
| `general.outputNormalized` | accept | an output was changed by build-time NFC (D72, D73): one entry per changed output, its path and the text before and after in `detail`; a Windows limit the normalised output then exceeds reports its own kind |
| `general.touchDropped` | accept | touch layer sets, flicks, long-press and multi-tap are not part of the output |
| `general.deviceClassDerived` | accept | a writer needed a device class for a touch set without `deviceClass` and derived it from `minDeviceWidth` (§9.4; the class in `detail.value`) |
| `general.rowHeightsMismatch` | **fatal** | a touch layer's `rowHeights` does not have exactly one entry per row. In the file: give `rowHeights` one entry per row, or leave it out (D313) |
| `general.displayDropped` | accept | `displays` not part of the output |
| `general.testsDropped` | accept | `tests` not part of the output |
| `general.extensionDropped` | accept | `extensions` or `cldrSpecial` not part of the output |
| `target.notAdded` | **fatal** | a build, a conversion that writes a format, a check for one target or a pin, for an output whose member `targets` lacks (§16, D335); also a build that names no target in a file that adds no build target. In the file: add the member, `"targets": {"<member>": {}}` (the message names it; `detail.member`) |
| `windows.vkMissing` | error | a position needs a virtual key and has none (no pin, no default). In the file: pin `targets.windows.keys.<p>.vk`. Accepted: the position is left out of the DLL |
| `windows.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard): the DLL would hold only Table A's default rows (D89). In the file: hardware layers. Accepted: the DLL is written with those rows |
| `windows.vkDuplicate` | error | two positions get the same virtual key, except where Table A gives both positions that VK and both keep it (D38), between a position of the file and a Table A row added for a scan code no position uses (D86), in a file with `useTableA: false`, and for `_none_` (D59). In the file: pin another `targets.windows.keys.<p>.vk` for one of them. Accepted: they share the VK's row, the first row wins (`windows.sharedVkRowConflict`) |
| `windows.scanCodeMissing` | error | a position with bindings has no `scanCode`. In the file: give the position a `scanCode`. Accepted: the position is left out |
| `windows.scanCodeUnsupported` | error | a scan code Windows tables cannot hold (an `E1` scan code other than `E11D`). In the file: change the position's `scanCode`. Accepted: the position is left out |
| `windows.sideModifierWidened` | warning | a layer for `ctrlL`/`ctrlR`/`altL` (or `altR` without AltGr) also answers the other side on Windows |
| `windows.altGrConflict` | error | with AltGr, `altR` and Ctrl+Alt states need different outputs in one column. In the file: give the key the same output in both states. Accepted: the column holds its representative's output (`targets/windows.md` §4) |
| `windows.altOnlyLayer` | warning | a layer is reached only with Alt and without Ctrl: Windows never reaches it |
| `windows.tooManyColumns` | error | more than 15 shift-state columns are needed. In the file: fewer distinct modifier states in the hardware layers, or a pinned `targets.windows.modifiers.modNumber` of at most 15 columns. Accepted: the states beyond the 15th column are `SHFT_INVALID` and their layers are left out (D315) |
| `windows.modifierUnmapped` | error | a custom modifier has no Windows bit or no usable virtual key. In the file: pin the component's virtual key (`targets.windows.keys.<p>.vk`) and bit (`targets.windows.modifiers`). Accepted: the layers that need it are left out |
| `windows.lockUnmapped` | error | a custom lock other than the pinned Kana lock. In the file: pin it as `targets.windows.modifiers.kanaLockComponent`. Accepted: the DLL is written without the lock |
| `windows.capsNotExpressible` | error | the Caps Lock outputs of a key cannot be expressed by CAPLOK, SGCAPS or CAPLOKALTGR. In the file: pin `targets.windows.keys.<p>.attributes`, or change the key's Caps Lock outputs. Accepted: the key is written without the Caps Lock attribute those outputs need |
| `windows.capsUnmatched` | warning | in some column the file gives nothing with Caps Lock on (no fallback) where it gives something without; Windows types the output without Caps Lock (one entry per build, D40) |
| `windows.kanaLockNotExpressible` | error | Kana-lock outputs of a key are neither those of the Kana layer nor of the base (KANALOK). In the file: change the key's Kana-lock outputs. Accepted: the key gets no KANALOK |
| `windows.ctrlLetterFallback` | accept | Windows types control characters U+0001–U+001A for Ctrl+letter keys that the file leaves without output |
| `windows.unreachableState` | warning | a layer serves only states that Windows maps to no column (for example states above `wMaxModBits`; a state a pinned `modNumber` does not list gets a column of its own, `targets/windows.md` §4, D299) |
| `windows.sgcapsDeadKey` | error | a key is SGCAPS and dead in a shape Windows cannot express (reference `dll-format` §4.2). In the file: change the key's Caps Lock outputs or dead keys. Accepted: the DLL is written, and that key's Caps Lock state may type differently from the file (the entry names it) |
| `windows.sgcapsLigature` | error | an SGCAPS Caps Lock output needs more than one unit. In the file: a one-unit Caps Lock output. Accepted: the Caps Lock row keeps the first unit |
| `windows.outputUnencodable` | error | an output Windows cannot emit from a key (U+F000 alone; an empty CodeUnits). In the file: change the output. Accepted: the cell is empty |
| `windows.sharedVkRowConflict` | warning | two positions with the same VK (Enter and number-pad Enter) need different cells; Windows has one row per VK, the position with the lower scan code wins |
| `windows.deadKeyFirstUnitComposes` | warning | a pending dead key meets a multi-unit output that has no entry of its own while an entry exists for its first unit: Windows composes the first unit (wb §6.2), the file says `noMatch` |
| `windows.ligatureTooLong` | error | an output of more than 125 units. In the file: a shorter output. Accepted: the cell is empty |
| `windows.ligatureTruncatedTyped` | warning | an output of 17 to 125 units: `ToUnicodeEx` returns it, typing delivers only the first 16 units |
| `windows.markerNotCompiled` | warning | a binding emits a marker that is not a recognised dead-key pattern |
| `windows.transformNotCompiled` | warning | a transform, reorder or backspace transform that is not compiled into dead keys |
| `windows.deadCharacterInvalid` | error | a dead character is not exactly one unit. In the file: pin `targets.windows.deadKeys.<id>.character`. Accepted: the dead key is not written as one; its keys type its spacing text, and the entries of other dead keys whose base or result is it are left out (D316) |
| `windows.deadCharacterCollision` | error | two dead keys get the same dead character. In the file: pin another `targets.windows.deadKeys.<id>.character` for one of them. Accepted: of the two, the dead key whose id is later in code-point order is written as for an accepted `windows.deadCharacterInvalid` (D316) |
| `windows.deadKeyBaseUnencodable` | error | an entry's base is not one unit and not a multi-unit output whose first unit can carry it (`targets/windows.md` §6). In the file: change the entry's base. Accepted: the entry is left out |
| `windows.deadKeyResultUnencodable` | error | an entry's result cannot be encoded (`targets/windows.md` §6). In the file: one-unit results. Accepted: those entries are left out, and Windows types the dead character and then the key (with `noMatch` `emitText`, the key alone) |
| `windows.deadKeyNoMatchExpanded` | accept | `noMatch: emitText` was compiled by adding an entry per reachable character |
| `windows.deadKeyNoMatchNotExpressible` | error | `noMatch` `emitSpacing` or `emitNothing`, or `emitText` for inputs that cannot be enumerated. In the file: `noMatch` `emitBoth`, or enumerable inputs. Accepted: the dead key behaves as `emitBoth` |
| `windows.bidiMarksConflict` | warning | `bidiMarksOnShiftBackspace` hides other Shift+Backspace outputs |
| `windows.numpadShiftUnreachable` | warning | a `numLock` position has an output in a Shift layer that differs from its output without Shift; Windows turns Shift+number-pad into navigation (an equal output is not reported, D297) |
| `windows.frameKeyWithoutText` | warning | Enter, Backspace, Tab or Escape has no base-layer text; many applications need the character |
| `windows.nlsNotCompiled` | warning | `targets.windows.nls` is carried but not built |
| `windows.dispatcherNotCompiled` | warning | `targets.windows.dispatcher` is carried but not built |
| `windows.architectureUnsupported` | error | the file lists a build in `targets.windows.builds` that the tool cannot make yet (`arm64x` for a tool whose ARM64X writer has not passed the test of `targets/windows.md` §2.1, D44; yakbd's has, D66). Defaulted builds the tool cannot make are skipped and listed in `windowsDefault.builds` (D39). In the file: remove the build from `targets.windows.builds`. Accepted: the other builds are made |
| `windows.registrationInvalid` | error | `registration` values that cannot work: a `klid` whose low word is not `langId`, a `layoutId` of `0000` or above `0FFF`, a `langId` of `1000`, `1400` or a transient LANGID; `install.enableForSignInAndNewUsers` `true` with `langId` `0C00` (`targets/windows-install.md` §2). In the file: correct or remove the value. Accepted: the build goes on with the values as written, except a `klid` that does not fit `langId` (or has none), which is left to the installer (D316) |
| `windows.installerMachinesMissing` | warning | an installer lacks the builds for some machine kind (x86, x64, ARM64) and will refuse to install there (`targets/windows-install.md` §3); one entry per installer listing the machine kinds |
| `windows.wow64Missing` | warning | `builds` has `x64` or `arm64x` without `wow64`: 32-bit programs on 64-bit Windows cannot load the layout (reference `installation` §2.1) |
| `windows.pinOverridesModel` | warning | a pinned value makes the Windows layout behave differently from the general data (for example pinned `attributes` that contradict the Caps Lock layers); the pin wins. A pinned `modNumber` that does not list a state and a pinned table narrower than a row it lists are not this: the build adds the column or moves the row (D299) |
| `windows.langIdMissing` | warning | no `registration.langId`, which a DLL needs for its strings and none can be derived (Q2, D284): `validate` for target `windows` reports it (`targets/windows.md` §9, D318, D321; an installer chooses the LANGID at install time). A DLL build takes it as `error` when no `onLoss` policy applies to it (step 5 of §17.2 gives `error` there, D321). In the file: `targets.windows.registration.langId`; `error` in `onLoss` makes `validate` fail without it. Accepted (a DLL build): the strings are written under `0000` |
| `windows.keyNameShared` | error | two positions whose `targets.windows.keys.<p>.name` would fill one key-name entry: scan codes `45` (Num Lock) and `E045` (`coverage/windows.md` §2, D291, D315). In the file: give the name only to the position with scan code `45` (yakbd's report holds the repair in `detail.fix`). Accepted: the name of the position with scan code `45` is written |
| `windows.stringKeyDuplicate` | error | two keys of a `targets.windows.strings` member name one LANGID in different case (`0c09` and `0C09`; D315). In the file: remove one of them. Accepted: the key first in code-point order (upper-case letters sort first) is written |
| `windows.stringLanguageUnmapped` | warning | a localised name whose language has no LANGID |
| `windows.versionUnrepresentable` | warning | `metadata.version` does not fit four 16-bit numbers |
| `windows.sizeLimit` | **fatal** | the DLL would exceed 262,144 bytes |
| `klc.nameTooLong` | error | DLL name or description beyond the `.klc` limits (8 / 255). In the file: a shorter `targets.windows.dllName` or `metadata.name`. Accepted: the `.klc` holds the value as it is |
| `klc.notRepresentable` | error | a Windows table feature a `.klc` cannot write (scan-code flags other than the defaults, `modNumber` with several states in one column, `extraRows`, keyboard type, version word, ligature beyond 5 units, a one-unit output that is a lone surrogate half (D79), a Ctrl+Alt column without `localeFlags.altGr`, which MSKLC always gives `KLLF_ALTGR`, D93). Before D308 also the two cases of `klc.importPinsDropped`. In the file: remove the feature from `targets.windows`. Accepted: the `.klc` is written without it |
| `klc.importPinsDropped` | warning | pins of a Windows build that a `.klc` file cannot hold and that MSKLC replaces by its own (D308): `useTableA: false` when it changes the scan-code tables (MSKLC adds its default keys, so the built layout has more keys than the source), and the pinned order of the character tables (`tables`; MSKLC orders them itself). The keys of the source type as before; a DLL import pins both. The file is written. `onLoss` (`klc.importPinsDropped`, `klc.*`) or a tool's per-run acceptance makes it `accept` or `error` |
| `klc.editorDropped` | warning | with `msklcEditorCompatible`: something the MSKLC editor would drop or refuse (chained dead keys, E0 scan codes, 5-unit ligatures, keywords in texts) |
| `klc.impliedRows` | accept | the `.klc` importer wrote the rows MSKLC adds to every layout (D36), or the exporter left them out because they equal those rows, or the exported file gains them: a cell the source leaves empty in a state the `.klc` declares (states 0, 1 and 2 always, D78) is one MSKLC fills, so the `.klc` types more than the source (one entry per export, the cells in `detail`) |
| `dll.malformed` | **fatal** | the input is not a readable layout DLL: not a PE file, no `KbdLayerDescriptor`, a descriptor function of no shape of reference `dll-format` §1.4, a pointer, count or size outside the file or beyond the limits of `dll-format` §1.2 and §4, a loop, a dead-key cell without its following row (`coverage/windows.md` §11) |
| `dll.architectureUnsupported` | **fatal** | a Machine the importer does not read (IA64, ARM32; `coverage/windows.md` §11 item 1). There is no layout to write (D314) |
| `dll.containerIgnored` | accept | PE details that are the writer's choices and not layout data (header values, sections, alignment, padding, time stamp, linker version, debug data, relocations, signature, the shape of the descriptor function) are not kept |
| `dll.resourceDropped` | warning | a resource that cannot be read (skipped, the layout is still imported), resources other than the strings 1000, 1100, 1200 and the version resource, and version-resource fields without a home in `versionInfo` (comments, trademarks, further translations; not the product name and the internal and original file names, which every build writes itself, D298) |
| `dll.keyboardTypeNotTrusted` | accept | `dwType` / `dwSubType` were read and not kept (reference `dll-format` §3: not to be trusted in a file one did not write); kept in `keyboardType` only when the importer is told to |
| `dll.unreachableColumn` | warning | a column of the character tables that no bit combination selects (`ModNumber`); its cells are dropped |
| `dll.duplicateRow` | warning | a second character row for a VK that already has one; only the first is kept (a file holds one row per VK, D27) |
| `dll.ligatureMismatch` | warning | a `WCH_LGTR` cell without a ligature entry (imported as no output), or a ligature entry no cell refers to (dropped) |
| `dll.unknownFlags` | warning | bits outside the defined sets: scan-code flag bits other than the eight of SPEC §16.1, row attribute bits other than the five, locale-flag bits other than the three; dropped |
| `dll.unreachableData` | warning | data the importer drops because Windows never reaches it or the format has no place for it (stray FF rows, empty tables, dead-row cells outside dead columns, second DEADKEY pairs, second E0/E1 entries, second or empty key names, cells beyond column 15; `coverage/windows.md` §11 item 4) |
| `dll.unusualShape` | warning | a shape other writers do not produce, imported as if well formed: a dead-character row whose VK is not `FF`, an SGCAPS row at the end of a table |
| `dll.modifierDropped` | warning | a `VK_TO_BIT` entry with several bits, which no custom component can express (one bit each); dropped, so the rebuilt layout types differently with that key held. The rest is written (D314) |
| `dll.capsCellUnexpressed` | warning | a Caps Lock cell the layers cannot say: a `CAPLOK` / `CAPLOKALTGR` key with one partner column empty, Caps Lock cells beyond column 1, the Caps Lock row of an extra row (`coverage/windows.md` §11 item 5; an SGCAPS `WCH_NONE` cell is the explicit nothing, D64) |
| `dll.nlsUnreadable` | warning | export 2 (`KbdNlsLayerDescriptor`) points at a table that cannot be read; it is dropped, the layout is imported |
| `dll.dispatcherNotRead` | warning | the DLL has dispatcher exports (3, 5, 6), which are code; nothing is carried into `targets.windows.dispatcher` |
| `dll.registrationMissing` | warning | what the person has to supply because no DLL contains it and the importer was not given it or did not find it in the registry (`coverage/windows.md` §11 items 12 and 14, D286, D298): `registration.langId`, and `metadata.id` when it stays `und`; one entry. `klid`, `layoutId`, `layoutText`, `productCode` and the custom-language values, which the installer and the rules give every layout, are not reported |
| `cldr.customModifierDropped` | error | a custom modifier or lock, which CLDR cannot express. In the file: `targets.cldr.onLoss` (for a Keyman build on route `ldml`, `targets.keyman.onLoss`). Accepted: the layers that need it are carried in a `special` element (`carryInSpecial`) or left out |
| `cldr.capsFallbackExpanded` | accept | `capsLockFallback` was expressed by writing Caps Lock layers explicitly |
| `cldr.windowsOnlyDropped` | warning | Windows-only data (`settings.capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace`, CodeUnits outputs, `targets.windows`) not representable in CLDR elements; carried in `<special>` when `carryInSpecial` |
| `cldr.positionNotInForm` | error | a bound position has no place in the hardware form's rows (a binding there that types one control character is `cldr.controlKeyLeftOut`). In the file: `hardware.formId` naming a form with the position, or a form of `forms` that has it. Accepted: the binding is carried in a `special` element (`carryInSpecial`) or left out |
| `cldr.controlKeyLeftOut` | accept | a binding that types one control character (U+0000–U+001F, U+007F: Backspace, Tab, Enter, Escape) on a position outside the hardware form's rows: a CLDR keyboard leaves those keys to the system, which does them on its own keys (D317). It is carried in a `special` element (`carryInSpecial`) or left out; one entry per conversion, listing the positions |
| `cldr.customForm` | warning | the form is not one of CLDR's implied forms (CLDR's repository refuses such files) |
| `cldr.keyIdGenerated` | accept | key ids were invented for bindings that had none |
| `cldr.touchDataDropped` | warning | touch data CLDR elements cannot hold: a key's `function` (every value; a key with none of `output`, `deadKey`, `gap`, `layerId` is written as a gap of its width) or `hint`, a layer's `rowHeights` or `returnLayerId`, a set's `orientation`, `deviceClass` or `systemRow`; one entry per key, layer or set; carried in `<special>` when `carryInSpecial` (D267) |
| `cldr.layerSetDropped` | warning | import: a second hardware `<layers>` element (another form); the file holds the first and leaves this one out (D320) |
| `cldr.idShortened` | warning | import: an id longer than the 64 characters of §2.5 becomes its first 55 characters, `-` and the first 8 hex digits of the SHA-256 of its UTF-8 bytes, in every id attribute of the keyboard file; one entry listing them (D320) |
| `cldr.valueDropped` | warning | import: a value the schema refuses (outside a range or a pattern of this format) is left out, the deepest first, until the layout is valid; one entry per value, at its JSON Pointer. When what is left refers to a part left out, the import fails (D320) |
| `macos.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard). In the file: hardware layers. Accepted: the layout holds only the standard keys (rule `standardKeys`, D312) |
| `macos.keyCodeMissing` | error | a position with bindings has no key code (no pin, no row of `targets/macos-default-keycode.tsv`) and is not a position of another target's table (`macos.positionWithoutKey`). In the file: pin `targets.macos.keys.<p>.keyCode`. Accepted: the position is left out |
| `macos.positionWithoutKey` | warning | a position with bindings that the position table of another target has (`Break`, `SysRq`, `PrintScreen`, media keys) and this target's table has not: the macOS build has no key for it, and its bindings are left out (`targets/macos.md` §2) |
| `macos.keyCodeDuplicate` | error | two positions get the same key code (rules `keyCode`, `isoKeys`). In the file: pin another `targets.macos.keys.<p>.keyCode` for one of them. Accepted: the second position is left out (D316) |
| `macos.sideModifierWidened` | warning | a layer for `ctrlL`, `ctrlR`, `altL` or `altR` is built for either side (`anyControl`, `anyOption`); where two layers then serve the same state, the earlier layer wins (`targets/macos.md` §3) |
| `macos.modifierUnmapped` | error | a layer needs a custom `held` component that is not `modifiers.command`; macOS key maps select by Shift, Option, Control, Command and Caps Lock only. In the file: `targets.macos.modifiers.command` naming the component. Accepted: the layers that need it are left out |
| `macos.lockUnmapped` | error | a layer needs a custom `lock` component; Caps Lock is the only lock of a `.keylayout`. In the file: no member maps a custom lock here, so `onLoss` is the way. Accepted: the layers that need it are left out |
| `macos.settingNotCompiled` | warning | a setting the `.keylayout` cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `macos.numLockIgnored` | accept | a `numLock` position always types its binding: macOS has no Num Lock (the key there is Clear) |
| `macos.outputBeyondMaxout` | error | an output (a key's, a dead-key result, a terminator) has more UTF-16 units than a pinned `maxout`. In the file: raise or remove `targets.macos.maxout`. Accepted: the pinned `maxout` is written |
| `macos.outputUnencodable` | error | an output a `.keylayout` cannot hold: U+0000, or CodeUnits that are not well-formed UTF-16 (a lone surrogate). In the file: change the output. Accepted: the key types nothing there |
| `macos.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `macos.transformNotCompiled` | warning | a transform, reorder or backspace transform; a macOS build compiles `deadKeys` only |
| `macos.deadKeyEndedByEmptyKey` | warning | the layout has dead keys and a key code with a key (a row of `targets/macos-default-keycode.tsv` that is not a modifier, or a pinned code) that types nothing in some key map: pressed while a dead key is pending, macOS emits the terminator and ends the dead key, where the model keeps it pending (`targets/macos.md` §4); one entry per build, the dead keys in `detail` |
| `macos.deadKeyNoMatchExpanded` | accept | `noMatch` other than `emitBoth`, or a dead key pressed while another one is pending, was compiled by giving keys an explicit `when` for the pending state (`targets/macos.md` §4) |
| `macos.stateNameDuplicate` | error | two dead keys get the same state name (rule `stateName`), or a dead key gets the name `none` of the base state. In the file: pin another `targets.macos.deadKeys.<id>.state`. Accepted: a dead key named `none`, and of dead keys with one name every one but the first by id in code-point order, gets a name by rule `stateName` (D316) |
| `macos.malformed` | **fatal** | the input is not a readable `.keylayout`: not well-formed XML, a missing required element or attribute, a reference (`modifiers`, `mapSet`, `action`, `baseMapSet`/`baseIndex`) that resolves to nothing, a loop of `baseMapSet` references (`coverage/macos.md` §2) |
| `macos.xmlDetailsIgnored` | accept | XML details that are not layout data (declaration, DOCTYPE, comments, white space, attribute order, character references against literal characters, action and table numbering) are not kept |
| `macos.keyCodeUnknown` | accept | an imported key code that no row of the position table names became the position `MacKey<code>` with a `keys.<p>.keyCode` pin; a code above 255 is dropped |
| `macos.keyMapSetDropped` | warning | a `<layout>` element that selects another key map set or modifier map than the first one (for example a JIS set); one `.kbl.json` file holds one set (`coverage/macos.md` §3) |
| `macos.sideModifierDropped` | warning | an imported modifier map gives a right-side state (`rightShift`, `rightOption`, `rightControl`) another table than its left-side state; the left side's table is kept |
| `macos.rangeActionDropped` | warning | a `when` with `through` or `multiplier` (range actions, for example hex input) has no counterpart in `deadKeys`; dropped |
| `macos.stateNotExpressible` | warning | an imported state-machine shape the dead-key model cannot say, imported as close as it can: a `when` with both `output` and `next`, a dead key pressed in a state without its own `when` (macOS emits the terminator and starts the new dead key), an action without a `none` state, keys whose actions differ for the same base text (`coverage/macos.md` §4); the shapes in `detail` |
| `xkb.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard). In the file: hardware layers. Accepted: the symbols section holds only its name, with its registry entry and no Compose file (D312) |
| `xkb.keyNameMissing` | error | a position with bindings has no XKB key name (no pin, no row of `targets/xkb-default-keyname.tsv`) and is not a position of another target's table (`xkb.positionWithoutKey`). In the file: pin `targets.xkb.keys.<p>.keyName`. Accepted: the position is left out |
| `xkb.positionWithoutKey` | warning | a position with bindings that the position table of another target has (`Break`, `SysRq`) and this target's table has not: XKB gives it no key of its own, and its bindings are left out (`targets/xkb.md` §2) |
| `xkb.keyNameDuplicate` | error | two positions get the same key name (rule `keyName`). In the file: pin another `targets.xkb.keys.<p>.keyName` for one of them. Accepted: the second position is left out |
| `xkb.modifierUnmapped` | error | a layer needs a custom `held` component that is neither `modifiers.levelThree` nor `modifiers.levelFive`; XKB levels are selected by Shift, Caps Lock and the two level shifts only. In the file: `targets.xkb.modifiers.levelThree` or `levelFive` naming the component. Accepted: the layers that need it are left out |
| `xkb.lockUnmapped` | error | a layer needs a custom `lock` component; Caps Lock is the only lock an XKB build uses. In the file: no member maps a custom lock here, so `onLoss` is the way. Accepted: the layers that need it are left out |
| `xkb.controlAltLayerDropped` | warning | a layer, or one of its modifier sets, needs Control or an Alt key that is not the level-3 shift; Linux programs read Control and Alt shortcuts from the levels themselves, so the build leaves it out (`targets/xkb.md` §3) |
| `xkb.capsLockNotExpressible` | warning | no stock key type gives every state of a key its output, so the build uses the closest one (rule `keyType`); the keys and the states that differ, all with Caps Lock on, in `detail` |
| `xkb.capsLockStacks` | warning | a key types a letter that Caps Lock leaves lower case (its output with Caps Lock alone is not case-stable): GTK 4 on X11 types its upper case whatever the key type (measured; `targets/xkb.md` §3); one entry per build listing the positions |
| `xkb.customKeyType` | warning | the build wrote a yakbd key type (`customTypes`, or a pin): it works with libxkbcommon 1.13 and later, and on X11 when the types are named when loading the layout; older libxkbcommon and `xkbcomp` without the types fall back to another type (`targets/xkb.md` §5) |
| `xkb.keyTypeNotExact` | warning | a pinned key type does not give some state of the key its output; each level gets the output of the first state that selects it |
| `xkb.tooManyLevels` | error | a yakbd key type would need more than 8 levels, the most that X11 and libxkbcommon before 1.11 accept. In the file: `targets.xkb.customTypes` `false`, or pin `targets.xkb.keys.<p>.type`. Accepted: the key gets the best stock type, as with `customTypes` `false` (D316) |
| `xkb.multiCharacterOutput` | warning | a level types several characters (several keysyms): libxkbcommon and Qt type them and GTK 4 types nothing (measured), an X11 server refuses the whole layout (measured: Xvfb 21.1), so the build adds the X11 section, in which those levels are empty (`targets/xkb.md` §3, §5); the level cannot be the base of a Compose sequence |
| `xkb.outputUnencodable` | error | an output no keysym carries: U+0000, a control character other than Backspace, Tab, Line Feed, Vertical Tab, Return, Escape and Delete, or CodeUnits that are not well-formed UTF-16. In the file: change the output. Accepted: the level is `VoidSymbol` |
| `xkb.utf8Characters` | warning | the file pins `characters` `utf8`: libxkbcommon before 1.9 and `xkbcomp` (X11) reject the symbols file (measured) |
| `xkb.systemLayoutShadowed` | warning | a variant whose symbols name does not begin with `yakbd-`: if the name is a system layout, the user's symbols file hides it, and libxkbcommon before 1.13.2 gives the variant for the layout alone (measured; `targets/xkb.md` §5) |
| `xkb.numLockKeyReduced` | warning | a `numLock` position is built with XKB's `KEYPAD` type: its navigation keysym and, with Num Lock on, its base binding; its other layers are left out; with Num Lock on, Shift gives the base binding with xkeyboard-config 2.48 and later and the navigation keysym (no text) with 2.42 and 2.46 (measured) |
| `xkb.settingNotCompiled` | warning | a setting an XKB layout cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `xkb.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `xkb.transformNotCompiled` | warning | a transform, reorder or backspace transform; an XKB build compiles `deadKeys` only |
| `xkb.deadKeysymMissing` | error | a dead key that a key types gets no keysym: no pin, and rule `deadKeysym` has none left. In the file: pin `targets.xkb.deadKeys.<id>.keysym`. Accepted: the key types `VoidSymbol` there |
| `xkb.deadKeysymDuplicate` | error | two dead keys get the same keysym. In the file: pin another `targets.xkb.deadKeys.<id>.keysym` for one of them. Accepted: the second dead key types `VoidSymbol` |
| `xkb.deadKeyChainCut` | warning | a chain of dead-key results comes back to a dead key already in the sequence; a Compose sequence cannot loop, so the sequence ends there (`targets/xkb.md` §4) |
| `xkb.composeBaseNotSingle` | warning | an entry whose base is more than one character: each step of a Compose sequence is one keysym, so the entry is not written |
| `xkb.deadKeyNoMatchNotCompiled` | warning | `noMatch` is not compiled: what a key without a sequence types after a dead key is decided by the program's input method (`targets/xkb.md` §4); one entry per build, the dead keys and their `noMatch` in `detail` |
| `xkb.deadKeyStacks` | warning | the dead keys work only where the input stack reads the Compose file: measured to work with libxkbcommon, Qt, and GTK 4 on X11 and weston, and to fail in GTK 4 on sway, KWin and mutter without an input method (`targets/xkb.md` §8); one entry per build with dead keys |
| `xkb.systemComposeSequences` | accept | with `include "%L"`, the system's sequences for the same dead keysyms also apply where the file has no entry, and the file's sequences replace the system's for the same keys, in every layout of the user |
| `xkb.malformed` | **fatal** | the input is not a readable symbols or Compose file: a syntax error, an unterminated block or string, invalid UTF-8 (`coverage/xkb.md` §2) |
| `xkb.syntaxDetailsIgnored` | accept | text that is not layout data (comments, white space, section flags, merge modes, how a keysym is spelled, the order of sections) is not kept |
| `xkb.includeUnresolved` | warning | an `include` that names no file and section the importer was given; it is left out |
| `xkb.groupDropped` | warning | groups other than the first (`symbols[Group2]` …); a `.kbl.json` file is one layout |
| `xkb.keyNameUnknown` | accept | an imported key name that no row of the position table names (neither as `keyName` nor as an alias) became the position `Xkb<name>` with a `keys.<p>.keyName` pin |
| `xkb.keysymNotText` | warning | a keysym with no character and no dead-key meaning (function keys, `XF86` keysyms); its level is imported as no binding (`VoidSymbol` is an explicit nothing and reports nothing) |
| `xkb.keyTypeUnknown` | warning | a key type that is neither a stock type of `targets/xkb.md` §3 nor defined in what the importer was given; the key is read with the type libxkbcommon gives a key without one (`coverage/xkb.md` §3) |
| `xkb.typeModifierDropped` | warning | a key type uses modifiers other than Shift, Lock, LevelThree and LevelFive (Control, Alt, NumLock, …); those states are not imported (a `KEYPAD` key becomes a `numLock` position) |
| `xkb.actionsDropped` | warning | explicit actions, `virtualMods`, `repeat`, key behaviours (locks, overlays, radio groups) and `modifier_map` entries other than those of the level shifts have no home |
| `xkb.composeSequenceDropped` | warning | an imported Compose sequence that does not start with a dead keysym of the layout, contains `Multi_key` or a keysym no key types, or has no text result |
| `xkb.deadKeyNoCompose` | warning | the symbols file has dead keysyms and no Compose file was given; the dead keys are imported without entries |
| `android.noHardwareLayers` | error | the file has no hardware layers. In the file: hardware layers. Accepted: the key character map is an overlay with no keys, so the system's map types every key (D312) |
| `android.keyCodeMissing` | warning | a position with bindings has no Android key code (no pin `keys.<p>.keyCode`, no row of `targets/android-default-keycode.tsv`); its bindings are left out |
| `android.keyCodeUnknown` | error | a pinned key code is not a key code name Android 15 knows (`targets/android.md` §2): the system would refuse the whole key character map. In the file: change or remove the pin. Accepted: the position is left out (D316) |
| `android.keyCodeDuplicate` | error | two positions get the same key code (rule `keyCode`). In the file: pin another `targets.android.keys.<p>.keyCode` for one of them. Accepted: the second position is left out (D316) |
| `android.scanCodeDuplicate` | error | two positions get the same scan code (rule `scanCode`). In the file: pin another `targets.android.keys.<p>.scanCode` for one of them. Accepted: the second position is left out (D316) |
| `android.nameInvalid` | error | a pinned `packageName` that is not an Android package name, or a `layoutName` that is not a resource name. In the file: change the pin. Accepted: the value of the default rule is used (D316) |
| `android.systemKeyKept` | warning | a position whose key code is a system key of the position table (Enter, Backspace, Tab, Escape, modifiers, navigation, function keys) binds something other than the control character that key types; Android keeps the key's own behaviour (`targets/android.md` §2) |
| `android.outputMultiCharacter` | warning | an output of more than one UTF-16 unit (a string); a key character map types one character per key and state; left out |
| `android.outputOutsideBmp` | warning | an output that is one character outside the BMP (two UTF-16 units); a key character map holds one UTF-16 unit; left out |
| `android.outputUnencodable` | warning | an output a key character map cannot hold: U+0000 or a lone surrogate; left out |
| `android.combiningIsDeadKey` | warning | an output that is one of Android's combining accents (`targets/android.md` §4): Android makes the key a dead key, where the file types the character |
| `android.deadKeyNoAccent` | warning | a dead key without a pinned `accent` for which no Android accent composes any entry; its keys type its `spacing` when that is one UTF-16 unit, else nothing |
| `android.deadKeyEntryDiffers` | warning | entries of a dead key that Android's composition with its accent (Unicode NFC plus the platform's own pairs) gives differently; the entries in `detail` |
| `android.modifierUnmapped` | warning | a hardware layer needs a custom component (§7.2); Android key events give Shift, Caps Lock, Control and Alt only, so those modifier sets are not compiled |
| `android.numLockKeyReduced` | warning | a `numLock` position is built with Num Lock only: with Num Lock on its base binding (Shift too), without it navigation; its other layers are left out |
| `android.settingNotCompiled` | warning | `capsLockOffBy` `shift` or `bidiMarksOnShiftBackspace`; Android keeps its own Caps Lock and Backspace |
| `android.transformNotCompiled` | warning | a transform, reorder or backspace transform; a key character map has none |
| `android.kcmNotOverlay` | accept | import: the `.kcm` file is a device's base map (`type FULL` and the like), imported as a layout overlay |
| `android.kcmLabelDropped` | accept | import: a key's `label` or `number` that differs from what a build derives is not kept |
| `android.kcmFallbackDropped` | warning | import: `fallback` and `replace` key codes, other than those the build writes itself, have no home |
| `android.kcmUsageMapDropped` | warning | import: `map key usage` lines (HID usages) have no home |
| `android.kcmModifierDropped` | warning | import: a key types something with right Shift alone, Meta, Sym, Fn, Num Lock, Scroll Lock, or both Control or both Alt keys, that a modifier set of this format cannot say; those behaviours are not imported |
| `androidime.noTouchLayout` | **fatal** | the file has neither touch layer sets nor hardware layers: there is no keyboard to build (D312). In the file: `touch` or `hardware` |
| `androidime.layerNotDerived` | warning | rule `touchFromHardware` built the touch layout from the hardware layers without modifiers and with Shift only; each other hardware layer (AltGr, Caps Lock, …) is not on the touch keyboard (it still types in physical-key mode) |
| `androidime.transformNotCompiled` | warning | a transform whose `from` cannot be expanded into at most 1024 literal texts, whose `to` uses what a literal rule cannot say, or a `reorders` group (`targets/androidime.md` §4.1); left out |
| `androidime.tooManyMarkers` | warning | the file uses more than 32 markers; outputs and transforms with the others are built without them |
| `androidime.flickPathDropped` | warning | a flick segment with more than one direction; the runtime knows one-direction flicks only |
| `androidime.outputUnencodable` | warning | an output that is not text: CodeUnits that are not well-formed UTF-16, or U+0000; left out |
| `androidime.keyCodeMissing` | warning | physical-key mode: a position with bindings has no Android key code (no pin in `targets.android.keys`, no row of the table of `android`); it is left to the system |
| `androidime.modifierUnmapped` | warning | physical-key mode: a hardware layer needs a custom component (§7.2); Android key events give Shift, Caps Lock, Control and left and right Alt only, so the layer is not compiled |
| `androidime.sideModifierWidened` | warning | physical-key mode: a layer for `ctrlL` or `ctrlR` is built for either Control |
| `androidime.settingNotCompiled` | warning | physical-key mode: `capsLockOffBy` `shift` or `bidiMarksOnShiftBackspace`; Android keeps its own Caps Lock and Backspace |
| `androidime.nameInvalid` | error | a pinned `packageName` the sources cannot use: a segment that is a Java or Kotlin keyword (`targets/androidime.md` §1; D315). In the file: change the pin. Accepted: the value of rule `packageName` is used |
| `ios.noTouchLayout` | **fatal** | as `androidime.noTouchLayout` |
| `ios.layerNotDerived` | warning | as `androidime.layerNotDerived` (iOS has no physical-key mode, so those layers are lost) |
| `ios.hardwareDropped` | accept | the file has touch layer sets and hardware layers; an iOS keyboard extension cannot serve a physical keyboard, so the hardware layers are not part of the build |
| `ios.transformNotCompiled` | warning | as `androidime.transformNotCompiled` |
| `ios.tooManyMarkers` | warning | as `androidime.tooManyMarkers` |
| `ios.flickPathDropped` | warning | as `androidime.flickPathDropped` |
| `ios.outputUnencodable` | warning | as `androidime.outputUnencodable` |
| `ios.functionNotSupported` | warning | a key with `function` `escape` and no output: a keyboard extension cannot send Escape; the key does nothing |
| `chromeos.noHardwareLayers` | error | the file has no hardware layers: a ChromeOS input method types a physical keyboard. In the file: hardware layers. Accepted: the input method has no key handlers, so its `systemLayout` types every key (D312) |
| `chromeos.codeMissing` | error | a position with bindings has no DOM code (no pin, no row of `targets/chromeos-default-code.tsv`) and is not a position of another target's table. In the file: pin `targets.chromeos.keys.<p>.code`. Accepted: the position is left out |
| `chromeos.positionWithoutCode` | warning | a position with bindings that another target's position table has (`Break`, `SysRq`) and this target's has not; its bindings are left out |
| `chromeos.codeDuplicate` | error | two positions get the same DOM code (rule `code`). In the file: pin another `targets.chromeos.keys.<p>.code` for one of them. Accepted: the second position is left out |
| `chromeos.modifierUnmapped` | warning | a modifier set needs a fifth or later custom component; the runtime tracks four, so the set is left out (`targets/chromeos.md` §3) |
| `chromeos.shortcutsFollowSystemLayout` | warning | Control and Alt presses that type nothing are passed through as shortcuts to the system layout `us`, and the base layer types another ASCII letter than `us` at some positions: there a shortcut follows the `us` letter, not the layout's; one entry per build listing the positions |
| `chromeos.controlCharacterDropped` | warning | an output with a control character other than the backspace action, Return, Tab, Escape and Delete on their own keys and one control character with Control (a shortcut); it is built as nothing |
| `chromeos.outputUnencodable` | warning | an output or dead-key value that is not text (CodeUnits with a lone surrogate); it is built as nothing, the entry left out |
| `chromeos.settingNotCompiled` | warning | `capsLockOffBy` `shift`: Caps Lock is the system's |
| `chromeos.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `chromeos.transformNotCompiled` | warning | a transform that cannot be expanded into literal rules (`targets/androidime.md` §4.1) or that has a marker; left out |
| `chromeos.reorderNotCompiled` | warning | a `reorders` group; left out |
| `keyman.noHardwareLayers` | error | route `ldml`: the file has no hardware layers, and the CLDR keyboard source types a physical keyboard (`targets/keyman.md` §9: route `kmn` does not report it). In the file: `targets.keyman.route` `kmn`, or hardware layers. Accepted: the build takes route `kmn` (D312) |
| `keyman.desktopOnly` | accept | every build of route `ldml` (not route `kmn`, `targets/keyman.md` §9): the package holds a keyboard compiled from a CLDR keyboard source, which Keyman for Windows, macOS and Linux run and Keyman for Android, iOS and the web cannot load (`targets/keyman.md` §0) |
| `keyman.touchNotCompiled` | warning | the file has touch layer sets or flicks; they are not part of the package |
| `keyman.positionUnreachable` | warning | a position with bindings that is not in the form of the build (`targets/keyman.md` §2: the number pad, the function keys, Backspace, Enter, …); its bindings are left out and Keyman leaves the key to the system; one entry per position |
| `keyman.controlKeyLeftOut` | accept | bindings that type one control character (U+0000–U+001F, U+007F), on any position, are left out and the key is left to the system, which does Backspace, Tab, Enter and Escape on its own keys and keeps Control shortcuts; one entry per build listing the positions |
| `keyman.compilerRejected` | **fatal** | `kmc` ran and failed; its error messages are in `detail` |
| `keyman.kmcVersionUntested` | warning | `kmc` ran and its version is not `kmcVersion` (rule `kmcVersion`) |
| `kbdgen.malformed` | **fatal** | the input is not a readable bundle: a file that is not YAML (tab indentation, a duplicate key, an indentation that fits no node, several documents), a missing `project.yaml` or `layouts/`, a layout file that is not a mapping |
| `kbdgen.entrySkipped` | warning | import: a mapping entry or sequence item that holds YAML outside the subset of `coverage/kbdgen.md` §4 (an anchor, alias or tag, a flow mapping, a mapping on one line or in a sequence item, a quoted scalar or flow sequence on several lines) is left out with the lines indented under it; the rest of the file is read (D320) |
| `kbdgen.bundleDataDropped` | accept | bundle-level data with no home, reported in the report of every layout: `project.yaml` `dependencies`, store, signing, version and app data of `targets/*.yaml`, kbdgen's own installer data, `resources/` (`coverage/kbdgen.md` §2; never the values) |
| `kbdgen.layoutDataDropped` | accept | layout data with no home: `decimal`, the sections' `config` (speller packages, locale and id overrides) |
| `kbdgen.hardwareSectionsDiffer` | warning | the `windows`, `macOS` and `chromeOS` sections type differently; the file holds the layers of one of them (`coverage/kbdgen.md` §3.1), the differences are in `detail` |
| `kbdgen.layerUnmapped` | warning | a hardware layer with no modifier set of this format: the macOS Command layers |
| `kbdgen.touchSectionDropped` | warning | the layout has `iOS` and `android` sections that type differently; the `iOS` ones are imported |
| `kbdgen.specialKeyDropped` | warning | a special key `\s{…}` without a home: `keyboardMode` and any name `coverage/kbdgen.md` §3.2 does not list; left out |
| `kbdgen.layerUnreachable` | warning | an imported touch layer that no key of its set and no system-row key switches to (kbdgen's iOS `alt` layers, reached by a template key); kept for export |
| `kbdgen.layerNotExpressible` | warning | export: a hardware layer whose modifier set, or a touch layer whose id, has no kbdgen layer name (Android keeps `default` and `shift` only), or a position outside kbdgen's ISO order |
| `kbdgen.setNotExpressible` | warning | export: a touch set beyond the device blocks kbdgen has (`primary`, `tablet-600`, `iPad-9in`, `iPad-12in`), or a set with `orientation` |
| `kbdgen.geometryDropped` | warning | export: `rowHeights`, `stretch`, `hint`, Android widths, a set with `systemRow: false` (kbdgen adds its own bottom row) |
| `kbdgen.gestureDropped` | warning | export: `multiTapKeyIds`, flicks, and long-press lists that differ between keys of the same text (kbdgen's `longpress` is one list per text) |
| `kbdgen.deadKeyNotExpressible` | warning | export: a dead key's `noMatch` other than `emitBoth`, its `name` or `display`, or a cycle of chained dead keys |
| `kbdgen.transformNotExpressible` | warning | export: CLDR `transforms` (kbdgen's transforms are dead-key trees only) |
| `kmn.malformed` | **fatal** | the input is not a keyboard source: an unclosed string or bracket, a line that is neither a statement nor a rule, no `begin`, a begin group that does not exist (`coverage/kmn.md` §4) |
| `kmn.sourceMissing` | **fatal** | a keyboard of a package source (`.kps`) whose `.kmn` is not found; the package's other keyboards are imported. There is no layout to write: put the `.kmn` next to the `.kps`, or give the importer its folder (yakbd's `-include`) (D314) |
| `kmn.touchLayoutMissing` | warning | the touch layout `&LAYOUTFILE` names cannot be read; the layout has no touch sets |
| `kmn.languageUnknown` | warning | neither the source (`&ETHNOLOGUECODE`) nor a package names a language: `metadata.id` is `und-x-` and the keyboard id (D275) |
| `kmn.storeDropped` | accept | system stores without a home: `&VERSION`, `&TARGETS`, `&BITMAP`, `&VISUALKEYBOARD`, `&HOTKEY`, `&DISPLAYMAP`, `&KMW_*`, … (one entry listing them) |
| `kmn.capsRuleDropped` | warning | `&CASEDKEYS`, `&CAPSALWAYSOFF`, `&CAPSONONLY` |
| `kmn.mnemonicLayout` | warning | `&MNEMONICLAYOUT '1'`: keys named by the character of the user's own layout are read as US English positions |
| `kmn.beginDropped` | warning | `begin ANSI` beside `begin Unicode`, `begin NewContext`, `begin PostKeystroke` |
| `kmn.optionFixed` | warning | an option store a rule tests with `if()`, read at its initial value; one entry per store |
| `kmn.ruleNotExpressible` | warning | a rule, or a group, the format cannot hold (`coverage/kmn.md` §3: `notany()`, `nul` contexts, `call()`, `beep`, options set at run time, `baselayout()`, platform names of an operating system or browser, `use()` inside a rule, `nomatch` in the key group, groups nothing reaches); one entry per rule |
| `kmn.deadKeyNotExpressible` | warning | a deadkey rule that is no dead-key entry: the key types nothing (or a marker) without the dead key, or two keys of one text have different results |
| `kmn.passThroughKeys` | accept | import: key states without a rule, where Keyman types the US English character, written as bindings (one entry with the count); export: a layout without hardware layers, where Keyman types US English on a hardware keyboard |
| `kmn.contextRuleAsTransform` | accept | rules with a context became transforms on their key's own output: such a transform also applies when another key types the same text after that context (one entry with the count) |
| `kmn.layerNotExpressible` | warning | export: a hardware layer whose modifier set has a custom modifier (Keyman has none) |
| `kmn.positionNotExpressible` | warning | export: a position with no Keyman virtual key (`coverage/kmn.md` §6) |
| `kmn.outputNotExpressible` | warning | export: CodeUnits that are not text, the backspace action on a key other than Backspace, a variable in an output that is not a string variable |
| `kmn.transformNotExpressible` | warning | export: a transform outside the pattern subset of `coverage/kmn.md` §5, a reorder group, backspace transforms |
| `kmn.transformOrderChanged` | warning | export: a transform longer than an earlier one with a set or marker: Keyman tries longer contexts first, so it may now win |
| `kmn.settingDropped` | warning | export: `settings.bidiMarksOnShiftBackspace` |
| `keymantouch.malformed` | **fatal** | the input is not a touch layout: invalid JSON, or a file the schema named in `coverage/keymantouch.md` §1 rejects |
| `keymantouch.platformDropped` | warning | the `desktop` platform |
| `keymantouch.presentationDropped` | accept | fonts and font sizes, `displayUnderlying`, `defaultHint` `dot`, key styles (`sp` 1, 2, 8, `dk`), special labels other than those of the functions |
| `keymantouch.modifierOverrideDropped` | warning | a key's `layer` (the modifier state its key event carries for the rules) that names a layer without modifiers, so it has none to carry; a `layer` naming a modifier layer is read (`coverage/keymantouch.md` §3) |
| `keymantouch.keyNotExpressible` | warning | a `K_` key without a character or a function of SPEC §8: `K_ROPT` (hide the keyboard), Control, arrows, … |
| `keymantouch.noOutput` | warning | a key whose output only the `.kmn` rules give (`T_` ids, `K_` ids outside the base and Shift layers), imported without them |
| `keymantouch.setNotExpressible` | warning | export: a second touch set of the same device class, or a set with `orientation` |
| `keymantouch.geometryDropped` | warning | export: `rowHeights` and `stretch` |
| `keymantouch.outputNeedsRules` | warning | export without a `.kmn`: dead keys and markers, which a touch layout cannot type by itself |
| `keymantouch.flickPathDropped` | warning | export: a flick of more than one direction |
| `qmk.boardMissing` | **fatal** | a `keymap.json`, VIA or Vial output, or a `keymap.json` import, without `targets.qmk.keyboard`, `layout` or `keys`: nothing says which key of the board is which position. In the file: give the three members (a tool fills them from the board's `info.json`, rule `positions`) |
| `qmk.matrixMissing` | **fatal** | a VIA or Vial output with a `targets.qmk.keys` entry without `matrix`, or with a `matrix` place outside a given `targets.qmk.matrix`: the file has no place for its keycode. In the file: give every key its `matrix` place from the board's `info.json`, and `matrix` the board's size |
| `qmk.viaIdMissing` | **fatal** | a VIA output without `targets.via.vendorId` or `productId`: VIA loads a file only on the board with its USB ids. In the file: give `targets.via.vendorId` and `productId` from the board's `info.json` |
| `qmk.malformed` | **fatal** | the `keymap.json` to import is not a JSON object with `layers` as an array of arrays of strings, or a layer does not have one keycode per entry of `targets.qmk.keys` |
| `qmk.noHardwareLayers` | error | the file has no hardware layers: a programmable keyboard types the hardware layers. In the file: hardware layers. Accepted: the base layer holds the keycode of rule `keycode` for every key, as if nothing were bound |
| `qmk.hostLayoutMissing` | error | a binding types a character and the file has no `hostLayout`: the build cannot know which key types it on the host. In the file: `hostLayout` (a tool fills it from the host's layout file). Accepted: every binding that types a character is left out (`KC_NO` in the base layer, `KC_TRNS` in the others) |
| `qmk.characterNotTypable` | error | a binding types one character that `hostLayout.characters` lacks, or whose host key has no row in `targets/qmk-default-keycode.tsv`; one entry per position and layer. In the file: add the character to the host table, or a host layout that has it. Accepted: the binding is left out (`KC_NO` in the base layer, `KC_TRNS` in the others) |
| `qmk.outputNotOneCharacter` | error | a binding that types no character or more than one (a string, CodeUnits, a marker): a key sends one press. In the file: bind one character, or pin `targets.qmk.keys[].keycode` for the key. Accepted: the binding is left out, as for `qmk.characterNotTypable` |
| `qmk.tooManyLayers` | error | a VIA or Vial output with more built layers (the base layer and `targets.qmk.layers`) than `targets.qmk.layerCount`. In the file: fewer `layers`, or the board's real `layerCount`. Accepted: the layers past `layerCount` are left out, and the keys that turn them on hold `KC_NO` |
| `qmk.positionWithoutBoardKey` | warning | a position bound in a built layer that no `targets.qmk.keys` entry names: the board has no key for it; its bindings are left out |
| `qmk.keycodeMissing` | warning | a board key whose position the base layer does not bind and that has no row in `targets/qmk-default-keycode.tsv` and no pinned `keycode`: it holds `KC_NO` |
| `qmk.deadKeyNotCompiled` | warning | a dead-key binding: the firmware holds no dead-key state; the binding is left out, as for `qmk.characterNotTypable` |
| `qmk.stateFromHost` | warning | a modifier set of the hardware layers that no `targets.qmk.layers` entry builds: the modifier keys reach the host, which types what its layout gives for them; one entry per set (`targets/qmk.md` §4) |
| `qmk.layerKeyBound` | warning | a position in the `keys` of a `targets.qmk.layers` entry has a binding in the base layer: the layer key takes its place, the binding is left out |
| `qmk.transformNotCompiled` | warning | transforms and reorders (§13): the firmware sends each key's own press; they are left out |
| `qmk.keycodeNotImported` | warning | import: a base-layer keycode that is neither a host press of `hostLayout` nor the keycode of rule `keycode` of its key (layer keys, mod-taps, macros, keycodes of other features); the key gets no binding |
| `qmk.layerNotImported` | warning | import: a layer of `keymap.json` other than layer 0; it is left out (one entry per layer) |
| `kanata.noHardwareLayers` | error | the file has no hardware layers. In the file: hardware layers. Accepted: `defsrc` lists every row of `targets/kanata-default-keyname.tsv` and the base layer sends each key itself |
| `kanata.hostLayoutMissing` | error | a binding types a character and the file has no `hostLayout`. In the file: `hostLayout`. Accepted: every binding that types a character is left out (`XX` in the base layer, `_` in the others) |
| `kanata.characterNotTypable` | error | a binding types one character that `hostLayout.characters` lacks, or whose host key has no Kanata name; one entry per position and layer. In the file: add the character to the host table. Accepted: the binding is left out (`XX` in the base layer, `_` in the others) |
| `kanata.outputNotOneCharacter` | error | a binding that types no character or more than one (a string, CodeUnits, a marker). In the file: bind one character. Accepted: the binding is left out, as for `kanata.characterNotTypable` |
| `kanata.keyNameMissing` | error | a position the build remaps has no Kanata key name (no pin, no row of `targets/kanata-default-keyname.tsv`). In the file: pin `targets.kanata.keys.<p>.name`. Accepted: the position is left out |
| `kanata.keyNameDuplicate` | error | two positions get the same Kanata key name. In the file: pin another `targets.kanata.keys.<p>.name` for one of them. Accepted: the later position in `defsrc` order is left out |
| `kanata.deadKeyNotCompiled` | warning | a dead-key binding: the build holds no dead-key state; the binding is left out, as for `kanata.characterNotTypable` |
| `kanata.stateFromHost` | warning | a modifier set of the hardware layers that no `targets.kanata.layers` entry builds: the modifier keys reach the host, which types what its layout gives for them; one entry per set (`targets/kanata.md` §3) |
| `kanata.layerKeyBound` | warning | a position in the `keys` of a `targets.kanata.layers` entry has a binding in the base layer: the layer key takes its place, the binding is left out |
| `kanata.transformNotCompiled` | warning | transforms and reorders (§13): Kanata sends each key's own press; they are left out |
| `keyd.noHardwareLayers` | error | the file has no hardware layers (0.13). In the file: hardware layers. Accepted: the `.conf` holds `[ids]`, `[global]` and an empty layout section, and keyd passes every key through (`targets/keyd.md` §8) |
| `keyd.keyNameMissing` | error | a position the build writes has no keyd key name (no pin, no row of `targets/keyd-default-keyname.tsv`). In the file: pin `targets.keyd.keys.<p>.name`. Accepted: the position is left out |
| `keyd.keyNameDuplicate` | error | two positions get the same keyd key name. In the file: pin another `targets.keyd.keys.<p>.name` for one of them. Accepted: the later position in the order of `targets/keyd.md` §6.1 is left out |
| `keyd.characterNotTypable` | error | an output has a character keyd cannot send: U+0080, a character above it that keyd's table lacks (`targets/keyd.md` §4), or a control character other than Backspace, Tab, Line Feed, Return, Escape and Delete; keyd itself drops it without a warning (measured); one entry per position and state, or per dead-key entry. In the file: change the output. Accepted: the entry is `noop`; a dead-key entry is not written |
| `keyd.outputTooLong` | error | an output needs a `macro()` of more than 256 keys or an entry of more than 512 bytes, keyd's limits. In the file: a shorter output. Accepted: the entry is `noop` |
| `keyd.tooManyLayers` | error | the sections of the build need more than the 26 layers keyd gives a configuration (`targets/keyd.md` §7). In the file: fewer dead keys in `targets.keyd.deadKeys`, or `targets.keyd.capsLock` `"host"`. Accepted: the dead keys from the first that does not fit on, in `deadKeys` order, are not built |
| `keyd.tooManyMacros` | error | the file needs more than the 256 macros keyd gives a configuration: every entry with a character U+0080 or above or a `macro()` counts one (`targets/keyd.md` §7). In the file: fewer dead keys in `targets.keyd.deadKeys`, `targets.keyd.capsLock` `"host"`, or fewer such outputs. Accepted: such entries after the 256th, in the order of the file, are `noop` |
| `keyd.fileTooLarge` | **fatal** | the written `.conf` would have more than 4096 lines or 65,536 bytes, which keyd refuses. In the file: fewer dead keys in `targets.keyd.deadKeys`, `targets.keyd.capsLock` `"host"`, or shorter outputs |
| `keyd.unicodeNeedsCompose` | warning | the layout sends characters U+0080 and above as keyd's compose sequences: they type only where the display server's layout is US and its input method reads the compose lines the build writes, never on the text console; one entry per build with such characters (`targets/keyd.md` §6.2) |
| `keyd.layerNotBuilt` | warning | a layer, or one of its modifier sets, needs a component other than `shift`, `altR` and `caps`; keyd applies the layout under Control and Alt itself, so the build leaves it out (`targets/keyd.md` §3) |
| `keyd.numLockKeyNotBuilt` | warning | a `numLock` position is left out: keyd would send its character whatever Num Lock says; the host's number pad stays |
| `keyd.capsLockFromHost` | warning | `targets.keyd.capsLock` is `"host"` and some Caps Lock output differs from what the host's US Caps Lock gives, or an output has a character U+0080 and above, whose sequence the host's Caps Lock breaks (measured); one entry per build listing the positions |
| `keyd.deadKeyNotBuilt` | warning | a dead key that `targets.keyd.deadKeys` leaves out, or that `keyd.tooManyLayers` drops: its keys are `noop`, and an entry whose result is that dead key is not written |
| `keyd.deadKeyFallback` | warning | `noMatch` and `spacing` are not compiled: after a dead key, a key without an entry types its own output and the spacing is lost; Space types a space; the dead key again types nothing and stays pending; another dead key becomes pending (`targets/keyd.md` §5); one entry per build with dead keys, the dead keys and their `noMatch` in `detail` |
| `keyd.deadKeyCapsLock` | warning | with `capsLock` `"layer"` and Caps Lock on, a pending dead key composes as though Caps Lock were off (`targets/keyd.md` §5); one entry per build with dead keys and Caps Lock sections |
| `keyd.markerNotCompiled` | warning | a binding emits a marker; the output is written without it |
| `keyd.transformNotCompiled` | warning | a transform, reorder or backspace transform (§13); a keyd build compiles `deadKeys` only |
| `keyd.settingNotCompiled` | warning | a setting keyd cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `keyd.malformed` | **fatal** | import: the input is not UTF-8 text, or it has no layout section `[<name>:layout]` (`coverage/keyd.md` §2) |
| `keyd.sectionDropped` | warning | import: a section that is neither `[ids]`, `[global]`, the layout section nor one of the sections its fixed entries and dead keys reach (other layers, `[main]`, `[aliases]`, a second layout), and the `[global]` entries other than `default_layout`; one entry per section |
| `keyd.entryDropped` | warning | import: an entry whose key name keyd's table does not give a position, or whose value is not a character, `noop`, a key of `targets/keyd.md` §4, a `macro()` of those, or the pattern's `layer()`, `oneshot()` and `toggle()` (overloads, chords, keys with modifiers such as `C-a`, function keys) (`coverage/keyd.md` §3) |
| `keyd.includeDropped` | warning | import: an `include` line; the file it names is not read |
| `keyd.memberDropped` | warning | import: an `[ids]` line that is not an item of `targets.keyd.ids` (a mouse id `m:`, another form), or a layout name that is not a `targets.keyd.name`; not kept |
| `keyd.syntaxDetailsIgnored` | accept | import: text that is not layout data (comments, blank lines, CRLF line ends, which of a key's two names is written, the order of entries and sections) is not kept |
| `dof.malformed` | **fatal** | the input is not a `.dof` file: not JSON, not an object, no `layers.main`, or a layer row that is not a string |
| `dof.memberDropped` | warning | import: a member `coverage/dof.md` §2 does not list |
| `dof.comboDropped` | warning | import: `combos` (keys pressed together) |
| `dof.specialKeyDropped` | warning | import: a modifier, `menu`, `fn` or `del` key on a position that is not that key (`coverage/dof.md` §3); left out |
| `dof.layerKeyDropped` | warning | import: a layer key `@X` that is not in `main` and not in `shift` on a position whose `main` key is a layer key, a magic key whose label is not a marker id or is `repeat`, or a binding on a position that operates a layer's component; left out |
| `dof.layerDropped` | warning | import: a layer whose name is not a modifier component name or is a built-in one, or that no layer key reaches; left out |
| `dof.positionNotExpressible` | warning | export: a bound position without a cell in the grid (`targets/dof.md` §2), or with the cell of a position before it in code-point order; left out |
| `dof.layerNotExpressible` | warning | export: a modifier set other than `[]`, `["shift"]`, one `altR` or custom component, or `shift` and one of those (`targets/dof.md` §4); left out |
| `dof.outputNotExpressible` | warning | export: a binding with variables or markers other than those of the magic group, or CodeUnits; written as `~` |
| `dof.deadKeyDropped` | warning | export: a dead key, written as `~`, and `deadKeys` |
| `dof.transformNotExpressible` | warning | export: transform and reorder groups other than the magic group of `coverage/dof.md` §4 |
| `akl.malformed` | **fatal** | the input is not a layout `.jsonc`: not JSON with comments, no `layout.fingers` array of strings, or a number of rows other than one to four or six |
| `akl.memberDropped` | warning | import: a member `coverage/akl.md` §2 does not list, a member of `board` other than its five, a non-empty `magic.magicKeys` |
| `akl.tokenDropped` | warning | import: a token of `layout.fingers` or `layout.thumbs` that is not one character, `space`, `␣` or `skip` |
| `akl.layersDropped` | warning | import: the member `layers` (other layers) |
| `akl.comboDropped` | warning | import: `combos` (keys pressed together) |
| `akl.ruleDropped` | warning | import: a magic rule whose `inputs` or `output` is not a non-empty string |
| `akl.positionNotExpressible` | warning | export: a bound position without a cell (`targets/akl.md` §2), or with the cell of a position before it in code-point order; left out |
| `akl.layerDropped` | warning | export: a hardware layer other than `[]`, and a `["shift"]` layer that differs from the implied one (`coverage/akl.md` §3) |
| `akl.outputNotExpressible` | warning | export: a binding that is not one character: several characters, variables, markers, CodeUnits; written as `skip` |
| `akl.deadKeyDropped` | warning | export: a dead key, written as `skip`, and `deadKeys` |
| `akl.duplicateOutput` | warning | export: a character two positions type; the position whose id is later in code-point order is written as `skip` |
| `akl.transformNotExpressible` | warning | export: a transform whose `from` or `to` is not literal text, and reorders |

A tool MUST NOT invent kinds outside this list for its version; a loss that fits none is reported as the closest kind with
an explanatory `message`, and the gap is a defect of this specification. After the `cldr` rows come the families
`macos` and `xkb`, then `android`, `androidime`, `ios`, `chromeos`, `keyman`, `kbdgen`, `kmn`,
`keymantouch`, `qmk` (also reported by the `via` and `vial` outputs), `kanata`, `keyd` (0.13), `dof` and `akl` (with their
`<target>Default` kinds), one block per family, each written by the work on that target
or format; `onLoss` accepts the wildcard `<family>.*` of every family, `target.*` included.

## 18. Extensions and CLDR `special`

Reference: [`extensions`](reference/extensions.md#extensions), [`cldrSpecial`](reference/extensions.md#cldrspecial).

- `extensions`: object whose property names are absolute URIs or reverse-DNS names owned by the writer
  (`org.example.mytool`), each with any JSON value. Readers keep it on round trips through `.kbl.json`; other
  outputs report `general.extensionDropped`.
- `cldrSpecial`: an array of strings, each the complete XML text of one CLDR `<special>` element, kept in document
  order at the object that corresponds to the element's parent: the root (`keyboard3`), `displays`, `forms` and each
  Form, `hardware` and each TouchLayerSet (`layers`), each layer, each Flick, each Group (`transformGroup`),
  `transforms.cldrSpecial.simple` / `.backspace` (`transforms`), each TestFile, Suite and Test. The `special`
  children of `keys`, `flicks`, `forms` and `variables`, which have no object of their own here, are kept in the root
  `cldrSpecial`, each string beginning with the XML comment `<!--kbl:parent=keys-->` (or `flicks`, `forms`, `variables`). The
  CLDR writer puts every one back in place; other outputs report `general.extensionDropped`.

## 19. Validation rules beyond the schema

A validator MUST check, and report with the kinds given:

1. every reference resolves (`general.unresolvedReference`): `{"key"}`, `{"deadKey"}`, `layerId`, `flickId`,
   `longPress*`, `multiTapKeyIds`, `displays.entries[].keyId`, forms' and bindings' PositionIds, components in
   modifier sets, `{"variable"}` items, `hardware.formId`, `targets.windows.keys`/`tables`/`deadKeys` keys, `targets.macos.keys`/`deadKeys` keys and `targets.macos.modifiers.command`, `targets.xkb.keys`/`deadKeys` keys and `targets.xkb.modifiers.levelThree`/`levelFive` (`altR`, `alt` or a `held` custom component), `targets.android.keys`/`deadKeys` keys, `targets.chromeos.keys` keys, `targets.qmk.keys[].position`, `targets.qmk.layers[].keys`, `targets.kanata.keys` keys and `targets.kanata.layers[].keys`, `targets.keyd.keys` keys and `targets.keyd.deadKeys` items (0.13), `targets.dof.keys` and `targets.akl.keys` keys (not `hostLayout`, whose positions are keys of the host), `targets.androidime.systemRow[].keyId` and `targets.ios.systemRow[].keyId` (implied keys count as defined). A touch key's `layerId` resolves only to a layer of the set whose rows place the key: a key placed in the rows of several sets needs that layer in each of them (D266);
2. no layer overlap (§7.3) (`general.layerOverlap`) and no modifier set mixing `ctrl` with `ctrlL`/`ctrlR`, `alt`
   with `altL`/`altR`, left with right, or `none`/`other` with anything (`general.modifierSetInvalid`);
3. unique `scanCode`s (`general.duplicateScanCode`), unique variable ids (`general.duplicateVariableId`),
   `longPressDefaultKeyId` inside `longPressKeyIds` (`general.longPressDefaultInvalid`), a key not in its own
   `multiTapKeyIds` (`general.multiTapSelf`);
4. no binding on a position that operates a modifier (`general.bindingOnModifier`);
5. a touch set has a layer `base` (`general.touchBaseMissing`); a layer's `returnLayerId` names a layer of the same
   set (`general.unresolvedReference`); a layer's `rowHeights` has one entry per row (`general.rowHeightsMismatch`);
6. a CodeUnits value that is a valid sequence of whole characters should be a Text (`general.codeUnitsAreText`).

---

## Appendix A. Position names and scan codes (informative)

Position names are W3C UI Events `code` values. Scan codes are the "Scan 1 Make" codes of Microsoft's "About
Keyboard Input" page (see `NOTICE`). Importers use this table to turn CLDR scan codes into positions; writers to fill
`scanCode`. A file always states its own `scanCode`s; this table is never consulted at build time. The Windows target's
default table `targets/windows-default-vk.tsv` lists further positions (media keys, `SysRq`, `Break`) with the same
names and scan codes. The position tables of the other targets (§16) use the same names.

| position | scan | position | scan | position | scan | position | scan |
|---|---|---|---|---|---|---|---|
| Escape | 01 | Digit1 | 02 | Digit2 | 03 | Digit3 | 04 |
| Digit4 | 05 | Digit5 | 06 | Digit6 | 07 | Digit7 | 08 |
| Digit8 | 09 | Digit9 | 0A | Digit0 | 0B | Minus | 0C |
| Equal | 0D | Backspace | 0E | Tab | 0F | KeyQ | 10 |
| KeyW | 11 | KeyE | 12 | KeyR | 13 | KeyT | 14 |
| KeyY | 15 | KeyU | 16 | KeyI | 17 | KeyO | 18 |
| KeyP | 19 | BracketLeft | 1A | BracketRight | 1B | Enter | 1C |
| ControlLeft | 1D | KeyA | 1E | KeyS | 1F | KeyD | 20 |
| KeyF | 21 | KeyG | 22 | KeyH | 23 | KeyJ | 24 |
| KeyK | 25 | KeyL | 26 | Semicolon | 27 | Quote | 28 |
| Backquote | 29 | ShiftLeft | 2A | Backslash | 2B | KeyZ | 2C |
| KeyX | 2D | KeyC | 2E | KeyV | 2F | KeyB | 30 |
| KeyN | 31 | KeyM | 32 | Comma | 33 | Period | 34 |
| Slash | 35 | ShiftRight | 36 | NumpadMultiply | 37 | AltLeft | 38 |
| Space | 39 | CapsLock | 3A | F1 | 3B | F2 | 3C |
| F3 | 3D | F4 | 3E | F5 | 3F | F6 | 40 |
| F7 | 41 | F8 | 42 | F9 | 43 | F10 | 44 |
| NumLock | 45 | ScrollLock | 46 | Numpad7 | 47 | Numpad8 | 48 |
| Numpad9 | 49 | NumpadSubtract | 4A | Numpad4 | 4B | Numpad5 | 4C |
| Numpad6 | 4D | NumpadAdd | 4E | Numpad1 | 4F | Numpad2 | 50 |
| Numpad3 | 51 | Numpad0 | 52 | NumpadDecimal | 53 | IntlBackslash | 56 |
| F11 | 57 | F12 | 58 | NumpadEqual | 59 | F13 | 64 |
| F14 | 65 | F15 | 66 | F16 | 67 | F17 | 68 |
| F18 | 69 | F19 | 6A | F20 | 6B | F21 | 6C |
| F22 | 6D | F23 | 6E | KanaMode | 70 | IntlRo | 73 |
| F24 | 76 | Convert | 79 | NonConvert | 7B | IntlYen | 7D |
| NumpadComma | 7E | NumpadEnter | E01C | ControlRight | E01D | NumpadDivide | E035 |
| PrintScreen | E037 | AltRight | E038 | Home | E047 | ArrowUp | E048 |
| PageUp | E049 | ArrowLeft | E04B | ArrowRight | E04D | End | E04F |
| ArrowDown | E050 | PageDown | E051 | Insert | E052 | Delete | E053 |
| MetaLeft | E05B | MetaRight | E05C | ContextMenu | E05D | Pause | E11D |

`Backslash` (2B) is also the key left of Enter on ISO keyboards (CLDR forms `iso`, `abnt2`, `jis`). Pause sends
`E1 1D 45`; Windows looks up `E1 1D` (reference `windows-behaviour` §3.1), hence `E11D`.

CLDR's implied forms, translated (rows top to bottom):

| form | row 1 | row 2 | row 3 | row 4 | row 5 |
|---|---|---|---|---|---|
| `us` | Backquote Digit1…Digit0 Minus Equal | KeyQ…KeyP BracketLeft BracketRight Backslash | KeyA…KeyL Semicolon Quote | KeyZ…KeyM Comma Period Slash | Space |
| `iso` | as `us` | KeyQ…KeyP BracketLeft BracketRight | KeyA…KeyL Semicolon Quote Backslash | IntlBackslash KeyZ…KeyM Comma Period Slash | Space |
| `abnt2` | as `us` | as `iso` | as `iso` | IntlBackslash KeyZ…KeyM Comma Period Slash IntlRo | Space |
| `jis` | as `us`, then IntlYen | as `iso` | as `iso` | KeyZ…KeyM Comma Period Slash IntlRo | Space |
| `ks` | as `us`, then Backslash | as `iso` | KeyA…KeyL Semicolon Quote | as `us` | Space |

("KeyQ…KeyP" is the letter row in QWERTY order: KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP; likewise
KeyA…KeyL and KeyZ…KeyM.)
