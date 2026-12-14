# `targets.keyman` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman)) is the normative text: where the two differ, the specification wins.

The Keyman package build options of a layout. The target's build rules: [targets/keyman.md](../targets/keyman.md).

## Example

[`examples/reference/targets-keyman.kbl.json`](../examples/reference/targets-keyman.kbl.json) is a complete, valid file; the lines of `targets.keyman` are marked. Reference example for targets.keyman: a small Latin layout with an AltGr layer and an acute dead key, built as a desktop Keyman package from a CLDR keyboard source, every member of targets.keyman pinned.

```json {127-149}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "fo-t-k0-kblkmn",
    "locales": [
      "da"
    ],
    "name": "Nordic Latin for Keyman (example)",
    "version": "2.1",
    "license": "MIT-0",
    "copyright": "© 2026 The YAKBD contributors",
    "description": "Reference example for targets.keyman: a small Latin layout with an AltGr layer and an acute dead key, built as a desktop Keyman package from a CLDR keyboard source, every member of targets.keyman pinned.",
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
      "scanCode": "39"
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
          "KeyA": "æ",
          "KeyD": "ð",
          "KeyQ": "ø"
        }
      }
    ]
  },
  "targets": {
    "keyman": {
      "keyboardId": "yakbd_fo_t_k0_kblkmn",
      "packageId": "yakbd_fo_t_k0_kblkmn",
      "name": "Nordic Latin (example)",
      "version": "2.1.0",
      "copyright": "© 2026 The YAKBD contributors",
      "languages": [
        "fo",
        "da"
      ],
      "kmcVersion": "18.0.255",
      "route": "ldml",
      "onLoss": {
        "default": "warning",
        "kinds": {
          "keymanDefault.*": "error",
          "keymanDefault.form": "accept",
          "keyman.desktopOnly": "accept",
          "cldr.*": "accept",
          "general.metadataDropped": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.keyman`](#targetskeyman)
  - [`targets.keyman.keyboardId`](#targetskeymankeyboardid)
  - [`targets.keyman.packageId`](#targetskeymanpackageid)
  - [`targets.keyman.name`](#targetskeymanname)
  - [`targets.keyman.version`](#targetskeymanversion)
  - [`targets.keyman.copyright`](#targetskeymancopyright)
  - [`targets.keyman.languages`](#targetskeymanlanguages)
  - [`targets.keyman.kmcVersion`](#targetskeymankmcversion)
  - [`targets.keyman.route`](#targetskeymanroute)
  - [`targets.keyman.onLoss`](#targetskeymanonloss)

## Fields

### `targets.keyman`

Keyman package build choices (SPEC §16.10, targets/keyman.md).

- **Type:** object
- **Required:** no
- **Members:** [`keyboardId`](#targetskeymankeyboardid), [`packageId`](#targetskeymanpackageid), [`name`](#targetskeymanname), [`version`](#targetskeymanversion), [`copyright`](#targetskeymancopyright), [`languages`](#targetskeymanlanguages), [`kmcVersion`](#targetskeymankmcversion), [`route`](#targetskeymanroute), [`onLoss`](#targetskeymanonloss)
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index)

Keyman: a keyboard package (`.kmp`) compiled by `kmc` from a source the build writes. Every member overrides one default rule of `targets/keyman.md`. Each default used is reported as `keymanDefault.<rule>`.

**Examples**

```json
{
  "keyboardId": "fo_example",
  "name": "Faroese (example)",
  "version": "1.0.0",
  "languages": ["fo"],
  "route": "ldml"
}
```

```json
{
  "keyboardId": "yakbd_fo_fo",
  "packageId": "yakbd_fo_fo",
  "name": "Nordic Latin (example)",
  "version": "2.1.0",
  "copyright": "© 2026 The YAKBD contributors",
  "languages": ["fo", "da"],
  "kmcVersion": "18.0.255",
  "route": "ldml",
  "onLoss": { "kinds": { "keymanDefault.*": "error" } }
}
```

**Invalid example**

Rejected: A keyboard id has only lower-case letters, digits and underscores..

```json
{ "keyboardId": "fo-example" }
```

### `targets.keyman.keyboardId`

The Keyman keyboard id: the base name of the keyboard source and of the compiled .kmx, the keyboard ID of the package; lower case letters, digits and _, not starting with a digit (rule keyboardId).

- **Type:** string
- **Rules:** matches `^[a-z_][a-z0-9_]*$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §5 Files and installation](../targets/keyman.md#5-files-and-installation)

The id Keyman knows the keyboard by: the base name of the keyboard source `source/<keyboardId>.xml`, of the compiled `build/<keyboardId>.kmx` and `.kvk`, the name of the build's folder, and the `ID` of the package's one `Keyboard`. Keyman installs and lists the keyboard by the `.kmx`.

- **Default** (rule `keyboardId`, `keymanDefault.keyboardId`): `yakbd_` + the slug of `metadata.id`: lower case, each run of characters other than `a`–`z` and `0`–`9` becomes one `_`, no `_` at the start or end (`fo-FO` gives `yakbd_fo_fo`). The prefix keeps it clear of the ids of Keyman's own keyboard repository.
- Lower case letters, digits and `_`, not starting with a digit. `kmc` warns (KM0400E) about a package name of another form, and both ids follow it.
- The same on both routes.

**Examples**

```json
"yakbd_fo_fo"
```

```json
"yakbd_und_latn_t_k0_kbldemo"
```

```json
"_fo_basic2"
```

**Invalid examples**

Rejected: a Keyman id has no hyphen.

```json
"fo-basic"
```

Rejected: a Keyman id is lower case.

```json
"Fo_basic"
```

Rejected: a Keyman id does not start with a digit.

```json
"1fo"
```

Rejected: a Keyman id has at least one character.

```json
""
```

### `targets.keyman.packageId`

The base name of the package source (.kps) and of the compiled package (.kmp); lower case letters, digits and _, not starting with a digit (rule packageId).

- **Type:** string
- **Rules:** matches `^[a-z_][a-z0-9_]*$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §5 Files and installation](../targets/keyman.md#5-files-and-installation)

The base name of the package source `source/<packageId>.kps` and of the package `build/<packageId>.kmp`. On Linux the installed keyboard lives under `…/<packageId>/<keyboardId>.kmx`.

- **Default** (rule `packageId`, `keymanDefault.packageId`): the keyboard id (`keyboardId` or its default).
- Same form as `keyboardId`: lower case letters, digits and `_`, not starting with a digit.

**Examples**

```json
"yakbd_fo_fo"
```

```json
"fo_basic"
```

**Invalid examples**

Rejected: a Keyman id does not start with a digit.

```json
"1fo"
```

Rejected: a Keyman id holds only lower case letters, digits and _.

```json
"fo.basic"
```

### `targets.keyman.name`

The name of the keyboard and of its package, as Keyman shows it; no control character (rule name).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]+$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §3 Keyboard source](../targets/keyman.md#3-keyboard-source), [targets/keyman §5 Files and installation](../targets/keyman.md#5-files-and-installation)

The keyboard's name in Keyman: the `name` of the Keyman copy's keyboard source, the package's `Info` `Name` and its `Keyboard` `Name`.

- **Default** (rule `name`, `keymanDefault.name`): `metadata.name`.
- At least one character, no control character (U+0000–U+001F, U+007F). There is no length limit.

**Examples**

```json
"Nordic Latin (example)"
```

```json
"Føroyskt & co"
```

**Invalid examples**

Rejected: a Keyman name has no control character.

```json
"a\tb"
```

Rejected: a Keyman name has at least one character.

```json
""
```

### `targets.keyman.version`

The keyboard and package version, major.minor.patch: three integers without leading zeros, as kmc requires (rule version).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §3 Keyboard source](../targets/keyman.md#3-keyboard-source)

The version of the keyboard (in its source) and of the package (`Info` `Version` and the `Keyboard`'s `Version`). `kmc` wants `major.minor.patch` (KM0000D otherwise).

- **Default** (rule `version`, `keymanDefault.version`): the leading one, two or three dot-separated integers of `metadata.version`, written without leading zeros and padded with `.0` to three (`2.1` gives `2.1.0`, `01.2` gives `1.2.0`); `1.0.0` when it has none.
- Exactly three integers without leading zeros.

**Examples**

```json
"2.1.0"
```

```json
"0.10.0"
```

```json
"1.0.0"
```

**Invalid examples**

Rejected: a Keyman version has three parts.

```json
"1.0"
```

Rejected: a Keyman version part has no leading zero.

```json
"1.01.0"
```

Rejected: a Keyman version has three parts.

```json
"1.0.0.0"
```

### `targets.keyman.copyright`

The package's copyright line (Info Copyright of the .kps); no control character (rule copyright).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]+$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §5 Files and installation](../targets/keyman.md#5-files-and-installation), [targets/keyman §6 Pinning](../targets/keyman.md#6-pinning)

The `Copyright` of the package source's `Info`. The keyboard source carries none: the copyright moves to the package.

- **Default** (rule `copyright`, `keymanDefault.copyright`): `metadata.copyright`. Without one, the package has no copyright line.
- At least one character, no control character. There is no way to pin "no line": a pin leaves the default in place when `metadata.copyright` is empty.

**Example**

```json
"© 2026 The YAKBD contributors"
```

**Invalid examples**

Rejected: a copyright line has at least one character.

```json
""
```

Rejected: a copyright line has no control character.

```json
"© 2026\nSomeone"
```

### `targets.keyman.languages`

The BCP 47 tags the package lists for the keyboard, in order, at least one, each once (rule languages).

- **Type:** array of string
- **Rules:** at least 1 item; no item twice; each item matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Items:** string — A BCP 47 tag the package lists for the keyboard.
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §5 Files and installation](../targets/keyman.md#5-files-and-installation)

The `Languages` of the package's `Keyboard`, in order.

- **Default** (rule `languages`, `keymanDefault.languages`): the tag of `metadata.id` up to its first singleton subtag (`-t-`, `-u-`, `-x-`, …), then each of `metadata.locales` cut the same way, without repeats.
- At least one tag, each once. Each tag is made of letter subtags of 2–8 letters first, then `-` and subtags of 1–8 letters or digits.

**Examples**

```json
["fo", "da"]
```

```json
["fo", "fo-Latn-FO", "en"]
```

**Invalid examples**

Rejected: a Keyman package lists at least one language.

```json
[]
```

Rejected: languages is an array.

```json
"fo"
```

Rejected: a language tag separates its subtags with -.

```json
["fo_FO"]
```

Rejected: each language is listed once.

```json
["fo", "fo"]
```

### `targets.keyman.kmcVersion`

The version of Keyman's compiler kmc the build was tested with. A build with another kmc reports keyman.kmcVersionUntested (rule kmcVersion).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §6 Pinning](../targets/keyman.md#6-pinning)

The `kmc` version the layout was tested with, a record rather than a choice of compiler: when a build runs `kmc` and `kmc --version` says another version, it reports `keyman.kmcVersionUntested` (a warning) and builds.

- **Default** (rule `kmcVersion`, `keymanDefault.kmcVersion`): `18.0.255`, the version `targets/keyman.md` was measured with.
- `major.minor.patch`, three integers without leading zeros; no pre-release suffix.

**Example**

```json
"18.0.255"
```

**Invalid examples**

Rejected: a kmc version has no pre-release suffix.

```json
"19.0.326-beta"
```

Rejected: a kmc version has three parts.

```json
"18.0"
```

### `targets.keyman.route`

The source kind the build writes for kmc: ldml (a CLDR keyboard, desktop Keyman only) or kmn (a Keyman keyboard source with its touch layout, every Keyman platform) (rule route, targets/keyman.md §9).

- **Type:** string, one of `"ldml"`, `"kmn"`
- **Required:** no
- **Specification:** [SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman), [targets/keyman §0 Principles](../targets/keyman.md#0-principles), [targets/keyman §1 Rule index](../targets/keyman.md#1-rule-index), [targets/keyman §9 Route kmn: Keyman's keyboard language](../targets/keyman.md#9-route-kmn-keymans-keyboard-language), [coverage/kmn §5 Writing .kmn](../coverage/kmn.md#5-writing-kmn), [coverage/keymantouch §5 Writing a touch layout](../coverage/keymantouch.md#5-writing-a-touch-layout)

Which source the build writes for `kmc`. The package rules (ids, name, version, copyright, languages, `kmcVersion`) are the same on both routes.

- `ldml`: the CLDR keyboard 3.0 file of a Keyman copy of the layout, from the hardware layers. `kmc` makes a `.kmx` and `.kvk` for Keyman for Windows, macOS and Linux only (`keyman.desktopOnly`). Touch layer sets are left out (`keyman.touchNotCompiled`), and a file without hardware layers is `keyman.noHardwareLayers` (an error). The CLDR writer's `cldr.*` losses are this build's.
- `kmn`: a `.kmn` source and, with touch sets, a touch layout, as `convert -to kmn` writes them. `kmc` makes a `.kmx` and a KeymanWeb `.js` (Keyman for Android, iOS and the web). The `kmn.*` and `keymantouch.*` losses are this build's; `keyman.desktopOnly`, `keyman.touchNotCompiled` and `keyman.noHardwareLayers` are not reported.
- **Default** (rule `route`, `keymanDefault.route`): `kmn` when the file has touch layer sets, else `ldml`. The command line's `-route` overrides both.

**Examples**

```json
"ldml"
```

```json
"kmn"
```

**Invalid examples**

Rejected: a Keyman route is ldml or kmn.

```json
"cldr"
```

Rejected: route values are lower case.

```json
"KMN"
```

### `targets.keyman.onLoss`

Loss policy for the Keyman build, also deciding the cldr, kmn and keymantouch losses of its source. Its entries come before the file's onLoss (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/keyman §0 Principles](../targets/keyman.md#0-principles), [targets/keyman §2 Position table](../targets/keyman.md#2-position-table), [targets/keyman §3 Keyboard source](../targets/keyman.md#3-keyboard-source), [targets/keyman §9 Route kmn: Keyman's keyboard language](../targets/keyman.md#9-route-kmn-keymans-keyboard-language)

The loss policy of the Keyman build (SPEC §17.2), for its `keyman.*` losses and defaulted choices `keymanDefault.*`, and for the losses of the source it writes: the CLDR writer's `cldr.*` kinds on route `ldml`, the `kmn.*` and `keymantouch.*` kinds on route `kmn`.

- Precedence for a kind K (SPEC §17.2): `kinds[K]` here, then the file's `onLoss.kinds[K]`, then `<prefix>.*` here and in the file, then `default` here and in the file, then the default policy of K in SPEC §17.3. `keyman.compilerRejected` is fatal: always `error`.
- Every use of a default rule is reported as `keymanDefault.<rule>` with policy `accept` by default. `"keymanDefault.*": "error"` makes the build fail unless every choice is pinned. The form (`keymanDefault.form`) is pinned in `forms` and `hardware.formId`, not here.
- Kinds this target reports, with their default policies (SPEC §17.3): `keyman.noHardwareLayers` (error, route `ldml`), `keyman.compilerRejected` (fatal), `keyman.touchNotCompiled`, `keyman.positionUnreachable` and `keyman.kmcVersionUntested` (warnings), `keyman.desktopOnly` (accept, route `ldml`) and `keyman.controlKeyLeftOut` (accept).

**Examples**

```json
{
  "default": "warning",
  "kinds": { "keymanDefault.*": "error", "keyman.desktopOnly": "accept", "cldr.*": "accept" }
}
```

```json
{ "kinds": { "keyman.positionUnreachable": "error", "kmn.passThroughKeys": "accept" } }
```

**Invalid examples**

Rejected: keyman.noSuchKind is not a loss kind.

```json
{ "kinds": { "keyman.noSuchKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "default": "ignore" }
```
