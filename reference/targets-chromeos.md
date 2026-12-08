# `targets.chromeos` reference

> Reference of the `.kbl.json` format, version 0.5, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos)) is the normative text: where the two differ, the specification wins.

The ChromeOS input method build options of a layout. The target's build rules: [targets/chromeos.md](../targets/chromeos.md).

## Example

[`examples/reference/targets-chromeos.kbl.json`](../examples/reference/targets-chromeos.kbl.json) is a complete, valid file; the lines of `targets.chromeos` are marked. Reference example for targets.chromeos: a small Latin layout with an AltGr layer and an acute dead key, every member of targets.chromeos pinned.

```json {129-170}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "en-t-k0-kblcros",
    "name": "Latin AltGr for ChromeOS (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "description": "Reference example for targets.chromeos: a small Latin layout with an AltGr layer and an acute dead key, every member of targets.chromeos pinned.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39",
      "name": "Space"
    },
    "AltRight": {
      "scanCode": "E038",
      "name": "AltGr"
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "Quote": {
            "deadKey": "acute"
          },
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "Quote": "\"",
          "Space": " "
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€",
          "KeyA": "æ",
          "KeyS": "ß",
          "KeyD": "ð"
        }
      }
    ]
  },
  "targets": {
    "chromeos": {
      "name": "Latin AltGr (example)",
      "engineId": "yakbd-en-t-k0-kblcros",
      "version": "1.2.0",
      "language": "en",
      "description": "A small Latin layout with an AltGr layer and an acute dead key.",
      "systemLayout": "us",
      "keys": {
        "KeyQ": {
          "code": "KeyQ"
        },
        "KeyW": {
          "code": "KeyW"
        },
        "KeyE": {
          "code": "KeyE"
        },
        "KeyA": {
          "code": "KeyA"
        },
        "KeyS": {
          "code": "KeyS"
        },
        "KeyD": {
          "code": "KeyD"
        },
        "Quote": {
          "code": "Quote"
        },
        "Space": {
          "code": "Space"
        }
      },
      "onLoss": {
        "default": "warning",
        "kinds": {
          "chromeosDefault.*": "error",
          "general.metadataDropped": "accept",
          "general.normalizationNotApplied": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.chromeos`](#targetschromeos)
  - [`targets.chromeos.name`](#targetschromeosname)
  - [`targets.chromeos.engineId`](#targetschromeosengineid)
  - [`targets.chromeos.version`](#targetschromeosversion)
  - [`targets.chromeos.language`](#targetschromeoslanguage)
  - [`targets.chromeos.description`](#targetschromeosdescription)
  - [`targets.chromeos.systemLayout`](#targetschromeossystemlayout)
  - [`targets.chromeos.keys`](#targetschromeoskeys)
    - [`targets.chromeos.keys.*`](#targetschromeoskeys-each-value)
      - [`targets.chromeos.keys.*.code`](#targetschromeoskeyscode)
  - [`targets.chromeos.onLoss`](#targetschromeosonloss)

## Fields

### `targets.chromeos`

ChromeOS input-method build choices (SPEC §16.9, targets/chromeos.md).

- **Type:** object
- **Required:** no
- **Members:** [`name`](#targetschromeosname), [`engineId`](#targetschromeosengineid), [`version`](#targetschromeosversion), [`language`](#targetschromeoslanguage), [`description`](#targetschromeosdescription), [`systemLayout`](#targetschromeossystemlayout), [`keys`](#targetschromeoskeys), [`onLoss`](#targetschromeosonloss)
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index)

ChromeOS: one Manifest V3 input-method extension, built from the hardware layers by DOM `code`. Every member overrides one default rule of `targets/chromeos.md`; each default used is reported as `chromeosDefault.<rule>`.

**Examples**

```json
{ "name": "Faroese (example)", "engineId": "fo-example", "version": "1.0", "language": "fo" }
```

```json
{
  "name": "Latin AltGr (example)",
  "engineId": "yakbd-en-t-k0-kblcros",
  "version": "1.2.0",
  "language": "en",
  "description": "A small Latin layout with an AltGr layer and an acute dead key.",
  "systemLayout": "us",
  "keys": { "KeyQ": { "code": "KeyQ" }, "KeyA": { "code": "KeyA" } },
  "onLoss": { "kinds": { "chromeosDefault.*": "error" } }
}
```

**Invalid example**

Rejected: A version has one to four parts..

```json
{ "version": "1.0.0.0.1" }
```

### `targets.chromeos.name`

The extension's name and the input method's name in the ChromeOS settings: manifest name and input_components name, at most 75 characters (rule name).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,75}$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [targets/chromeos §5 Files and installation](../targets/chromeos.md#5-files-and-installation), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The name of the extension, written twice into `manifest.json`: as the manifest's `name` and as the `name` of its one `input_components` entry, which is the name the ChromeOS settings list the input method under.

- **Default** (rule `name`, reported as `chromeosDefault.name`): `metadata.name`, cut to its first 75 characters (Unicode scalar values).
- 1 to 75 characters, no control character (U+0000–U+001F, U+007F); 75 is the manifest's own limit.
- Localised names are not written (`general.metadataDropped`); the manifest has no `default_locale` or `_locales`.

**Examples**

```json
"Latin AltGr (example)"
```

```json
"Føroyskt"
```

**Invalid examples**

Rejected: a ChromeOS name has at most 75 characters.

```json
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

Rejected: a ChromeOS name has at least one character.

```json
""
```

Rejected: a ChromeOS name has no control character.

```json
"Latin\tAltGr"
```

### `targets.chromeos.engineId`

The input component's id (input_components id), the engine id chrome.input.ime names; not Chrome's extension id (rule engineId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [targets/chromeos §5 Files and installation](../targets/chromeos.md#5-files-and-installation), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The `id` of the extension's one `input_components` entry: `chrome.input.ime` passes it as `engineID`, and the ChromeOS settings remember the input method by it. The build also names its output folder after it.

- **Default** (rule `engineId`, `chromeosDefault.engineId`): `yakbd-` followed by the slug of `metadata.id` (the slug of `targets/macos.md` §1), cut to 64 characters.
- 1 to 64 characters: ASCII letters, digits, `.`, `_` and `-`, starting with a letter or digit.
- It is **not** the extension id: Chrome derives that itself, from the unpacked folder or the key the extension is published with.

**Examples**

```json
"yakbd-en-t-k0-kblcros"
```

```json
"yakbd-fo-fo"
```

**Invalid examples**

Rejected: an engine id has no spaces.

```json
"yakbd fo"
```

Rejected: an engine id starts with a letter or digit.

```json
"-yakbd-fo"
```

Rejected: an engine id has at most 64 characters.

```json
"yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy"
```

### `targets.chromeos.version`

The manifest version: one to four dot-separated integers 0–65535 without leading zeros, not all of them 0 (rule version).

- **Type:** string
- **Rules:** matches `^(([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])){0,3}|0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])){0,2}|0\.0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5]))?|0\.0\.0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5]))$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The manifest's `version`. An update of an installed build needs a higher version than the installed one. `metadata.version` is not written as `version_name`.

- **Default** (rule `version`, `chromeosDefault.version`): the leading `a`, `a.b`, `a.b.c` or `a.b.c.d` digits of `metadata.version` when each part is 0–65535, has no leading zero and not every part is 0; otherwise `1.0`.
- One to four dot-separated integers 0–65535 without leading zeros, not all of them 0 (the manifest versions Chrome accepts).

**Examples**

```json
"1.2.0"
```

```json
"1.0"
```

```json
"2026.11.29.1"
```

**Invalid examples**

Rejected: a ChromeOS version has at most four parts.

```json
"1.2.3.4.5"
```

Rejected: a ChromeOS version part has no leading zero.

```json
"1.02"
```

Rejected: a ChromeOS version holds only digits and dots.

```json
"1.0-beta"
```

Rejected: a ChromeOS version part is at most 65535.

```json
"1.65536"
```

Rejected: a ChromeOS version is not all zeros.

```json
"0.0"
```

### `targets.chromeos.language`

The input component's language, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [targets/chromeos §5 Files and installation](../targets/chromeos.md#5-files-and-installation), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The `language` of the extension's input component, written as a one-item list.

- **Default** (rule `language`, `chromeosDefault.language`): the language subtag of `metadata.id`.
- Form: letter subtags of 2–8 letters first, then `-` and subtags of 1–8 letters or digits.

**Examples**

```json
"en"
```

```json
"fo"
```

```json
"da"
```

**Invalid examples**

Rejected: a language tag separates its subtags with -.

```json
"en_US"
```

Rejected: a language subtag has at least two letters.

```json
"e"
```

### `targets.chromeos.description`

The manifest description, at most 132 characters (rule description).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,132}$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The manifest's `description`.

- **Default** (rule `description`, `chromeosDefault.description`): `metadata.description`, else `metadata.name`, cut to its first 132 characters.
- 1 to 132 characters, no control character; 132 is the manifest's own limit.

**Example**

```json
"A small Latin layout with an AltGr layer and an acute dead key."
```

**Invalid examples**

Rejected: a ChromeOS description has at most 132 characters.

```json
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"
```

Rejected: a ChromeOS description has no control character.

```json
"Line one\nline two"
```

### `targets.chromeos.systemLayout`

The input component's layouts entry: the system keyboard layout ChromeOS keeps under the input method, which gives the keys the layout leaves to the system, Control and Alt shortcuts among them (rule systemLayout).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9][A-Za-z0-9:()_+-]{0,63}$`
- **Required:** no
- **Specification:** [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [targets/chromeos §3 Modifiers, layers and the keys the runtime handles](../targets/chromeos.md#3-modifiers-layers-and-the-keys-the-runtime-handles), [coverage/chromeos §2 Manifest](../coverage/chromeos.md#2-manifest)

The one `layouts` entry of the input component: the system keyboard layout ChromeOS keeps under the input method. The runtime types every key the layout owns itself; the system layout acts only on what the runtime passes through: keys the layout leaves alone, and every Control and Alt shortcut.

- **Default** (rule `systemLayout`, `chromeosDefault.systemLayout`): `us`, which gives shortcuts the US letters.
- A builder whose users expect shortcuts on other letters pins another value, in ChromeOS's own spelling, written as given; only `us` has been measured.
- With `us`, positions whose base-layer letter differs from the `us` letter there are listed by `chromeos.shortcutsFollowSystemLayout` (a warning): their shortcuts follow the `us` key caps.
- 1 to 64 characters: ASCII letters, digits and `:`, `(`, `)`, `_`, `+`, `-`, starting with a letter or digit.

**Examples**

```json
"us"
```

```json
"us(intl)"
```

**Invalid examples**

Rejected: a system layout has no /.

```json
"us/intl"
```

Rejected: a system layout has at least one character.

```json
""
```

### `targets.chromeos.keys`

Per position: the DOM KeyboardEvent code its key events carry; positions left out take the table's code (rule code, targets/chromeos-default-code.tsv).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `code`
- **Required:** no
- **Each value:** [`*`](#targetschromeoskeys-each-value)
- **Specification:** [SPEC §16 targets](../SPEC.md#16-targets), [SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema), [targets/chromeos §1 Rule index](../targets/chromeos.md#1-rule-index), [targets/chromeos §2 Position table](../targets/chromeos.md#2-position-table), [coverage/chromeos §3 Key events](../coverage/chromeos.md#3-key-events)

A map from position id to the DOM `KeyboardEvent.code` of that position. A pin overrides the position table for that position only.

- **Default** (rule `code`, `chromeosDefault.code`): for a position not in the map, the code of its name in `targets/chromeos-default-code.tsv`; a position named otherwise (not a W3C code value) needs an entry here.
- A position with a binding and no code is left out of the build: `chromeos.positionWithoutCode` (a warning) when another target's table has a row for it (`SysRq`, `Break`), `chromeos.codeMissing` (an error) otherwise.
- Two positions with one code: `chromeos.codeDuplicate`. Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).
- `pin -target chromeos` writes the code of every built position.

**Examples**

```json
{ "KeyQ": { "code": "KeyQ" }, "KeyA": { "code": "KeyA" }, "Quote": { "code": "Quote" } }
```

```json
{ "IntlBackslash": { "code": "IntlBackslash" }, "extraKey": { "code": "IntlRo" } }
```

**Invalid examples**

Rejected: a DOM code starts with a letter.

```json
{ "KeyA": { "code": "1Key" } }
```

Rejected: each entry is an object with a code.

```json
{ "KeyA": "KeyA" }
```

Rejected: each entry needs code.

```json
{ "KeyA": {} }
```

Rejected: an entry holds only code.

```json
{ "KeyA": { "code": "KeyA", "vk": "41" } }
```

Rejected: a position id starts with a letter.

```json
{ "1Key": { "code": "KeyA" } }
```

### `targets.chromeos.keys.*` (each value)

The ChromeOS key of one position: the DOM code that identifies it in key events.

- **Type:** object with `code`
- **Members:** [`code`](#targetschromeoskeyscode)

### `targets.chromeos.keys.*.code`

The DOM KeyboardEvent code that ChromeOS reports for this position's key events; the runtime identifies the position by it (rule code).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,63}$`
- **Required:** yes
- **Specification:** [targets/chromeos §2 Position table](../targets/chromeos.md#2-position-table), [coverage/chromeos §3 Key events](../coverage/chromeos.md#3-key-events)

The `code` of the key events of this position: the runtime finds the position from the event's `code`, not from its `key`, which comes from the system layout (read only for Num Lock on `numLock` positions).

- **Default** (rule `code`, `chromeosDefault.code`): the code of the position's name in `targets/chromeos-default-code.tsv`; position names are W3C code values, so the table is the identity on the positions it lists.
- 1 to 64 ASCII letters and digits, starting with a letter.
- Two positions with one code are `chromeos.codeDuplicate`.

**Examples**

```json
"KeyA"
```

```json
"IntlBackslash"
```

```json
"Numpad7"
```

**Invalid examples**

Rejected: a DOM code starts with a letter.

```json
"1Key"
```

Rejected: a DOM code holds only letters and digits.

```json
"Key_A"
```

### `targets.chromeos.onLoss`

Loss policy for the ChromeOS build: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/chromeos §0 Principles](../targets/chromeos.md#0-principles), [targets/chromeos §2 Position table](../targets/chromeos.md#2-position-table), [targets/chromeos §3 Modifiers, layers and the keys the runtime handles](../targets/chromeos.md#3-modifiers-layers-and-the-keys-the-runtime-handles), [targets/chromeos §4 Dead keys and transforms](../targets/chromeos.md#4-dead-keys-and-transforms)

The loss policy of the ChromeOS build (SPEC §17.2), for its `chromeos.*` losses, its defaulted choices `chromeosDefault.*` and the `general.*` losses it reports.

- Precedence for a kind K (SPEC §17.2): `kinds[K]` here, then the file's `onLoss.kinds[K]`, then `<prefix>.*` here and in the file, then `default` here and in the file, then the default policy of K in SPEC §17.3. `accept` still lists the entry in the report.
- Every use of a default rule is reported as `chromeosDefault.<rule>` with policy `accept` by default; `"chromeosDefault.*": "error"` makes the build fail unless every choice is pinned.
- Kinds this target reports, with their default policies (SPEC §17.3): `chromeos.noHardwareLayers`, `chromeos.codeMissing` and `chromeos.codeDuplicate` (errors); `chromeos.positionWithoutCode`, `chromeos.shortcutsFollowSystemLayout`, `chromeos.modifierUnmapped`, `chromeos.controlCharacterDropped`, `chromeos.outputUnencodable`, `chromeos.settingNotCompiled`, `chromeos.markerNotCompiled`, `chromeos.transformNotCompiled` and `chromeos.reorderNotCompiled` (warnings); and `general.touchDropped` for touch layer sets.

**Examples**

```json
{
  "default": "warning",
  "kinds": { "chromeosDefault.*": "error", "general.metadataDropped": "accept" }
}
```

```json
{
  "kinds": { "chromeos.shortcutsFollowSystemLayout": "accept", "chromeos.transformNotCompiled": "error" }
}
```

**Invalid examples**

Rejected: chromeos.noSuchKind is not a loss kind.

```json
{ "kinds": { "chromeos.noSuchKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "kinds": { "chromeos.codeMissing": "ignore" } }
```

Rejected: onLoss holds only default and kinds.

```json
{ "policy": "accept" }
```
