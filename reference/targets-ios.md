# `targets.ios` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.8 targets.ios](../SPEC.md#168-targetsios)) is the normative text: where the two differ, the specification wins.

The iOS on-screen keyboard build options of a layout. The target's build rules: [targets/ios.md](../targets/ios.md).

## Example

[`examples/reference/targets-ios.kbl.json`](../examples/reference/targets-ios.kbl.json) is a complete, valid file; the lines of `targets.ios` are marked. Reference example for targets.ios: a Swedish keyboard extension with a phone set whose bottom row the target adds (next-keyboard key first, a period key of the file before Return) and a tablet set with its own bottom row, a dead acute, long-press choices and Swedish Return-key labels.

```json {503-537}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "sv-t-k0-kbliosref",
    "name": "Swedish reference (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Reference example for targets.ios: a Swedish keyboard extension with a phone set whose bottom row the target adds (next-keyboard key first, a period key of the file before Return) and a tablet set with its own bottom row, a dead acute, long-press choices and Swedish Return-key labels.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "keys": {
    "shift": {
      "function": "shift",
      "layerId": "shift",
      "multiTapKeyIds": [
        "capsLock"
      ],
      "width": 1.5
    },
    "capsLock": {
      "function": "capsLock",
      "layerId": "caps"
    },
    "unshift": {
      "function": "shift",
      "layerId": "base",
      "width": 1.5
    },
    "bksp": {
      "function": "backspace",
      "width": 1.5
    },
    "acute": {
      "deadKey": "acute"
    },
    "a": {
      "output": "a",
      "longPressKeyIds": [
        "aAcute",
        "aGrave"
      ],
      "longPressDefaultKeyId": "aAcute",
      "hint": "á"
    },
    "aAcute": {
      "output": "á"
    },
    "aGrave": {
      "output": "à"
    },
    "A": {
      "output": "A",
      "longPressKeyIds": [
        "AAcute"
      ]
    },
    "AAcute": {
      "output": "Á"
    },
    "aRing": {
      "output": "å"
    },
    "ARing": {
      "output": "Å"
    },
    "aUml": {
      "output": "ä"
    },
    "AUml": {
      "output": "Ä"
    },
    "oUml": {
      "output": "ö"
    },
    "OUml": {
      "output": "Ö"
    },
    "comma": {
      "output": ","
    },
    "period": {
      "output": "."
    },
    "globe": {
      "function": "nextKeyboard"
    },
    "toSymbols": {
      "layerId": "symbols",
      "width": 1.5
    },
    "toLetters": {
      "layerId": "base",
      "width": 1.5
    },
    "enter": {
      "function": "enter",
      "width": 2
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
  "touch": [
    {
      "deviceClass": "phone",
      "systemRow": true,
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p",
              "aRing"
            ],
            [
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "oUml",
              "aUml"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "shift",
          "returnLayerId": "base",
          "modifiers": [
            [
              "shift"
            ]
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "ARing"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OUml",
              "AUml"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "caps",
          "modifiers": [
            [
              "caps"
            ]
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "ARing"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OUml",
              "AUml"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "symbols",
          "rows": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "0"
            ],
            [
              "comma",
              "period",
              "bksp"
            ]
          ]
        }
      ]
    },
    {
      "deviceClass": "tablet",
      "minDeviceWidth": 100,
      "layers": [
        {
          "id": "base",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p",
              "aRing"
            ],
            [
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "oUml",
              "aUml"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "acute",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "enter"
            ]
          ]
        },
        {
          "id": "shift",
          "returnLayerId": "base",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "ARing"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OUml",
              "AUml"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "enter"
            ]
          ]
        },
        {
          "id": "caps",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "ARing"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OUml",
              "AUml"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "enter"
            ]
          ]
        },
        {
          "id": "symbols",
          "rows": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "0"
            ],
            [
              "comma",
              "period",
              "bksp"
            ],
            [
              "toLetters",
              "globe",
              "space",
              "enter"
            ]
          ]
        }
      ]
    }
  ],
  "targets": {
    "ios": {
      "language": "sv",
      "returnKeyLabels": {
        "default": "⏎",
        "go": "Gå",
        "google": "Google",
        "join": "Gå med",
        "next": "Nästa",
        "route": "Vägbeskrivning",
        "search": "Sök",
        "send": "Skicka",
        "yahoo": "Yahoo",
        "done": "Klar",
        "emergencyCall": "Nödsamtal",
        "continue": "Fortsätt"
      },
      "popupColumns": 5,
      "systemRow": [
        "nextKeyboard",
        "layerSwitch",
        "space",
        {
          "keyId": "period"
        },
        "enter"
      ],
      "onLoss": {
        "default": "warning",
        "kinds": {
          "iosDefault.*": "error",
          "ios.functionNotSupported": "error",
          "general.normalizationNotApplied": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.ios`](#targetsios)
  - [`targets.ios.language`](#targetsioslanguage)
  - [`targets.ios.returnKeyLabels`](#targetsiosreturnkeylabels)
  - [`targets.ios.popupColumns`](#targetsiospopupcolumns)
  - [`targets.ios.systemRow`](#targetsiossystemrow)
    - [`targets.ios.systemRow[]`](#targetsiossystemrow-each-item)
      - [`targets.ios.systemRow[].keyId`](#targetsiossystemrowkeyid)
  - [`targets.ios.onLoss`](#targetsiosonloss)

## Fields

### `targets.ios`

iOS on-screen keyboard build choices: the sources of one keyboard extension for this layout (SPEC §16.8, targets/ios.md).

- **Type:** object
- **Required:** no
- **Members:** [`language`](#targetsioslanguage), [`returnKeyLabels`](#targetsiosreturnkeylabels), [`popupColumns`](#targetsiospopupcolumns), [`systemRow`](#targetsiossystemrow), [`onLoss`](#targetsiosonloss)
- **Specification:** [SPEC §16.8 targets.ios](../SPEC.md#168-targetsios), [targets/ios §1 Rule index](../targets/ios.md#1-rule-index)

An iOS on-screen keyboard: the sources of one keyboard extension, built from the touch layers. Every member overrides one default rule of `targets/ios.md`. Each default used is reported as `iosDefault.<rule>`. No position table and no `keys` member.

**Examples**

```json
{ "language": "fo", "popupColumns": 5, "returnKeyLabels": { "default": "Enter" } }
```

```json
{
  "language": "sv",
  "returnKeyLabels": { "done": "Klar" },
  "popupColumns": 5,
  "systemRow": ["nextKeyboard", "layerSwitch", "space", "enter"]
}
```

**Invalid examples**

Rejected: Unknown member: bundle ids are the developer's..

```json
{ "bundleId": "org.example.fo" }
```

Rejected: bundle ids are the developer's build settings, not a member of targets.ios.

```json
{ "bundleId": "org.example.fo-case" }
```

Rejected: targets.ios is a closed object.

```json
{ "notAMember": true }
```

### `targets.ios.language`

PrimaryLanguage of the keyboard extension's Info.plist, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Specification:** [SPEC §16.8 targets.ios](../SPEC.md#168-targetsios), [targets/ios §1 Rule index](../targets/ios.md#1-rule-index), [targets/ios §4 Files and installation](../targets/ios.md#4-files-and-installation)

The keyboard's language, written as `PrimaryLanguage` in `NSExtensionAttributes` of the extension's `Info.plist`.

- **Default** (rule `language`, `iosDefault.language`): the language subtag of `metadata.id`.
- A BCP 47 tag: letters, then subtags joined by `-`.

**Examples**

```json
"sv"
```

```json
"fo"
```

```json
"sr-Latn"
```

**Invalid examples**

Rejected: subtags are joined by a hyphen, not an underscore.

```json
"da_DK"
```

Rejected: a language tag is not empty.

```json
""
```

### `targets.ios.returnKeyLabels`

The Return key's label per iOS return key type of the text field (UIReturnKeyType) (rule returnKeyLabels).

- **Type:** map from string, one of `"default"`, `"go"`, `"google"`, `"join"`, `"next"`, `"route"`, `"search"`, `"send"`, `"yahoo"`, `"done"`, `"emergencyCall"`, `"continue"` to [`Text`](types.md#text-type)
- **Rules:** names: 12 values (listed below)
- **Required:** no
- **Values:** [`Text`](types.md#text-type)
- **Specification:** [SPEC §16.8 targets.ios](../SPEC.md#168-targetsios), [targets/ios §1 Rule index](../targets/ios.md#1-rule-index), [targets/ios §2 Touch layout](../targets/ios.md#2-touch-layout)

The label of the Return key (the system row's `enter`, and a key with `function` `enter` that no `displays` entry or output labels) for each return key type a text field asks for. The key inserts U+000A.

- **Default** (rule `returnKeyLabels`, `iosDefault.returnKeyLabels`), per type: `default` ⏎ (U+23CE), `go` Go, `google` Google, `join` Join, `next` Next, `route` Route, `search` Search, `send` Send, `yahoo` Yahoo, `done` Done, `emergencyCall` Emergency, `continue` Continue. A type the file leaves out keeps its default label, and the build still reports `iosDefault.returnKeyLabels` for it.
- The types are iOS's; Android's `previous` is not accepted here.

**Examples**

```json
{
  "default": "⏎",
  "go": "Gå",
  "search": "Sök",
  "send": "Skicka",
  "next": "Nästa",
  "done": "Klar",
  "continue": "Fortsätt"
}
```

```json
{ "emergencyCall": "Nödsamtal", "route": "Vägbeskrivning" }
```

**Invalid examples**

Rejected: previous is an Android action, not an iOS return key type.

```json
{ "previous": "Back" }
```

Rejected: the return key type is emergencyCall.

```json
{ "emergency": "SOS" }
```

Rejected: a label is a JSON string (Text).

```json
{ "done": null }
```

### `targets.ios.popupColumns`

Long-press popup: the number of choices per row, 1–16 (rule popupColumns).

- **Type:** integer
- **Rules:** from 1 to 16
- **Required:** no
- **Specification:** [SPEC §16.8 targets.ios](../SPEC.md#168-targetsios), [targets/ios §1 Rule index](../targets/ios.md#1-rule-index), [targets/ios §2 Touch layout](../targets/ios.md#2-touch-layout)

How many long-press choices (`longPressKeyIds`, SPEC §11.2) the popup shows per row. The popup is drawn inside the keyboard's own view.

- **Default** (rule `popupColumns`, `iosDefault.popupColumns`): 8.
- An integer from 1 to 16.

**Examples**

```json
8
```

```json
5
```

**Invalid examples**

Rejected: popupColumns is at least 1.

```json
0
```

Rejected: popupColumns is at most 16.

```json
17
```

### `targets.ios.systemRow`

The keys of the bottom row the target adds to every layer of a touch set with systemRow: true, left to right (rule systemRow).

- **Type:** array of (string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`)
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#targetsiossystemrow-each-item)
- **Specification:** [SPEC §16.8 targets.ios](../SPEC.md#168-targetsios), [SPEC §9.4 touch](../SPEC.md#94-touch), [targets/ios §1 Rule index](../targets/ios.md#1-rule-index), [targets/ios §2 Touch layout](../targets/ios.md#2-touch-layout), [targets/androidime §2.1 System row (rule systemRow)](../targets/androidime.md#21-system-row-rule-systemrow)

The row the target adds below the rows of every layer of a touch set with `systemRow: true`, as for `targets.androidime.systemRow` (`targets/androidime.md` §2.1). Sets without it are not changed.

- **Default** (rule `systemRow`, `iosDefault.systemRow`): `layerSwitch`, `nextKeyboard`, `space`, `enter`.
- `nextKeyboard` is hidden while iOS says the keyboard need not offer one (`needsInputModeSwitchKey` false).
- A set without `systemRow` is not served by this member: rule `nextKeyboardKey` adds a next-keyboard key at the start of the last row of each of its layers that has none.
- `{ "keyId": … }` places a key of the file. The key must exist (SPEC §19 item 1).

**Examples**

```json
["layerSwitch", "nextKeyboard", "space", "enter"]
```

```json
["nextKeyboard", "layerSwitch", "space", { "keyId": "period" }, "enter"]
```

**Invalid examples**

Rejected: systemRow holds at least one key.

```json
[]
```

Rejected: a { keyId } item has no other member.

```json
[{ "keyId": "a", "item": "space" }]
```

Rejected: the next-keyboard key is named nextKeyboard.

```json
["globe"]
```

### `targets.ios.systemRow[]` (each item)

One key of the system row: a key the target makes, or a key of the file by KeyId.

- **Type:** string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`
- **One of:**
  - string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` — A key the target makes: layerSwitch (123/ABC, width 1.5), nextKeyboard (width 1), space (width 5, stretch) or enter (width 1.5).
  - object with `keyId` — A key of the file, by its KeyId, placed in the system row.
- **Members:** [`keyId`](#targetsiossystemrowkeyid)

### `targets.ios.systemRow[].keyId`

The KeyId of a key of `keys`, or an implied key, placed at this point of the system row.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes
- **Specification:** [targets/androidime §2.1 System row (rule systemRow)](../targets/androidime.md#21-system-row-rule-systemrow), [targets/androidime §2.4 What the build and the keyboard decide](../targets/androidime.md#24-what-the-build-and-the-keyboard-decide), [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Places a key of the file in the system row, with its own width and behaviour.

- The key must be defined in `keys` or be an implied key (`0`–`9`, `A`–`Z`, `a`–`z`, `space` or `gap`, SPEC §8); a missing one is `general.unresolvedReference` (SPEC §19 item 1) and the file is not built.
- The file's KeyIds never meet the keys the target makes, whose ids begin with `@`.

**Examples**

```json
"comma"
```

```json
"period"
```

```json
"space"
```

**Invalid examples**

Rejected: a KeyId has no white space.

```json
"my key"
```

Rejected: a KeyId is not empty.

```json
""
```

### `targets.ios.onLoss`

Loss policy for builds of this target. At each step of SPEC §17.2 it is asked before the file's own onLoss.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/ios §0 Principles](../targets/ios.md#0-principles)

The policy per loss kind for builds of this target. At each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `ios.*` and `iosDefault.<rule>`.

- `"iosDefault.*": "error"` makes the build fail on every choice a default rule made.
- `ios.noTouchLayout` (no touch sets and no hardware layers) is fatal. `ios.hardwareDropped` (a file with touch sets and hardware layers, whose hardware layers iOS cannot serve) defaults to `accept`.

**Examples**

```json
{ "kinds": { "iosDefault.*": "error" } }
```

```json
{
  "default": "warning",
  "kinds": { "ios.hardwareDropped": "accept", "ios.functionNotSupported": "error" }
}
```

**Invalid examples**

Rejected: a kind must be one of SPEC §17.3 or a prefix wildcard.

```json
{ "kinds": { "ios.noSuchKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "kinds": { "iosDefault.*": "ignore" } }
```
