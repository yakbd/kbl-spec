# `targets.androidime` reference

> Reference of the `.kbl.json` format, version 0.5, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime)) is the normative text: where the two differ, the specification wins.

The Android on-screen keyboard build options of a layout. The target's build rules: [targets/androidime.md](../targets/androidime.md).

## Example

[`examples/reference/targets-androidime.kbl.json`](../examples/reference/targets-androidime.kbl.json) is a complete, valid file; the lines of `targets.androidime` are marked. Reference example for targets.androidime: a Swedish on-screen keyboard whose phone set lets the target add the bottom row (with comma and period keys of the file around the space bar), a dead acute on touch and on a physical keyboard, long-press choices, Swedish Return-key labels and hardware layers for the physical-key mode.

```json {365-398}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "sv-t-k0-kblimeref",
    "name": "Swedish reference (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Reference example for targets.androidime: a Swedish on-screen keyboard whose phone set lets the target add the bottom row (with comma and period keys of the file around the space bar), a dead acute on touch and on a physical keyboard, long-press choices, Swedish Return-key labels and hardware layers for the physical-key mode.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "BracketLeft": {
      "scanCode": "1A"
    },
    "Semicolon": {
      "scanCode": "27"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Equal": {
      "scanCode": "0D"
    }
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
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a",
          "KeyE": "e",
          "BracketLeft": "å",
          "Semicolon": "ö",
          "Quote": "ä",
          "Equal": {
            "deadKey": "acute"
          }
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ],
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyE": "E",
          "BracketLeft": "Å",
          "Semicolon": "Ö",
          "Quote": "Ä",
          "Equal": "`"
        }
      }
    ]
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
              "bksp"
            ]
          ]
        }
      ]
    }
  ],
  "targets": {
    "android": {
      "keys": {
        "KeyA": {
          "keyCode": "KEYCODE_A"
        },
        "KeyE": {
          "keyCode": "KEYCODE_E"
        },
        "BracketLeft": {
          "keyCode": "KEYCODE_LEFT_BRACKET"
        },
        "Semicolon": {
          "keyCode": "KEYCODE_SEMICOLON"
        },
        "Quote": {
          "keyCode": "KEYCODE_APOSTROPHE"
        },
        "Equal": {
          "keyCode": "KEYCODE_EQUALS"
        }
      }
    },
    "androidime": {
      "packageName": "org.example.keyboards.sv_ref.ime",
      "language": "sv",
      "physicalKeys": true,
      "returnKeyLabels": {
        "default": "⏎",
        "go": "Gå",
        "search": "Sök",
        "send": "Skicka",
        "next": "Nästa",
        "done": "Klar",
        "previous": "Föregående"
      },
      "popupColumns": 5,
      "systemRow": [
        "layerSwitch",
        "nextKeyboard",
        {
          "keyId": "comma"
        },
        "space",
        {
          "keyId": "period"
        },
        "enter"
      ],
      "onLoss": {
        "kinds": {
          "androidimeDefault.*": "error",
          "androidime.flickPathDropped": "error",
          "general.normalizationNotApplied": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.androidime`](#targetsandroidime)
  - [`targets.androidime.packageName`](#targetsandroidimepackagename)
  - [`targets.androidime.language`](#targetsandroidimelanguage)
  - [`targets.androidime.physicalKeys`](#targetsandroidimephysicalkeys)
  - [`targets.androidime.returnKeyLabels`](#targetsandroidimereturnkeylabels)
  - [`targets.androidime.popupColumns`](#targetsandroidimepopupcolumns)
  - [`targets.androidime.systemRow`](#targetsandroidimesystemrow)
    - [`targets.androidime.systemRow[]`](#targetsandroidimesystemrow-each-item)
      - [`targets.androidime.systemRow[].keyId`](#targetsandroidimesystemrowkeyid)
  - [`targets.androidime.onLoss`](#targetsandroidimeonloss)

## Fields

### `targets.androidime`

Android on-screen keyboard build choices: the sources of one input method for this layout (SPEC §16.7, targets/androidime.md).

- **Type:** object
- **Required:** no
- **Members:** [`packageName`](#targetsandroidimepackagename), [`language`](#targetsandroidimelanguage), [`physicalKeys`](#targetsandroidimephysicalkeys), [`returnKeyLabels`](#targetsandroidimereturnkeylabels), [`popupColumns`](#targetsandroidimepopupcolumns), [`systemRow`](#targetsandroidimesystemrow), [`onLoss`](#targetsandroidimeonloss)
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index)

An Android on-screen keyboard: the sources of one input method, built from the touch layers. Every member overrides one default rule of `targets/androidime.md`; each default used is reported as `androidimeDefault.<rule>`. No position table and no `keys` member.

**Examples**

```json
{ "packageName": "org.example.keyboards.fo", "language": "fo", "popupColumns": 5 }
```

```json
{
  "packageName": "org.example.keyboards.sv_ref.ime",
  "language": "sv",
  "physicalKeys": true,
  "returnKeyLabels": { "done": "Klar" },
  "popupColumns": 5,
  "systemRow": ["layerSwitch", "nextKeyboard", "space", "enter"]
}
```

**Invalid examples**

Rejected: Unknown member: the app and its name are the developer's..

```json
{ "appName": "Faroese" }
```

Rejected: the app's name is the developer's, not a member of targets.androidime.

```json
{ "appName": "Case" }
```

Rejected: targets.androidime is a closed object.

```json
{ "notAMember": true }
```

### `targets.androidime.packageName`

The Kotlin package of the input method's sources, which also names its resources and asset (rule packageName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §5 Files and installation](../targets/androidime.md#5-files-and-installation)

The Kotlin package of the sources the build writes: the service `<packageName>.YakbdIme`, its engine `<packageName>.engine`, the input-method declaration `res/xml/yakbd_<package with _ for .>.xml` and the compiled layout `assets/yakbd/<packageName>.json`. Distinct package names let one app carry several keyboards.

- **Default** (rule `packageName`, `androidimeDefault.packageName`): `org.yakbd.keyboard.` + the package slug of `metadata.id` + `.ime` (`fo-t-k0-windows` → `org.yakbd.keyboard.fo_t_k0_windows.ime`).
- The suffix `.ime` keeps it apart from the receiver package of the same layout's physical-keyboard build (`targets.android.packageName`, suffix `.kcm`).
- Two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters; a hyphen is not allowed. A segment that is a Java or Kotlin keyword passes the schema but the build refuses it (`androidime.settingNotCompiled`, as an error).
- The app's application id, name, version and signing are the developer's.

**Examples**

```json
"org.example.keyboards.sv_ref.ime"
```

```json
"org.yakbd.keyboard.fo_t_k0_windows.ime"
```

**Invalid examples**

Rejected: a package name has at least two segments joined by dots.

```json
"keyboard"
```

Rejected: a segment holds only letters, digits and _ (no hyphen).

```json
"org.example.fo-case"
```

Rejected: a package name does not end with a dot.

```json
"org.example."
```

### `targets.androidime.language`

The language of the input method's one subtype, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §5 Files and installation](../targets/androidime.md#5-files-and-installation)

The language of the one subtype the input method declares (`languageTag` and `imeSubtypeLocale` of the subtype). From Android 15 a physical-keyboard layout whose `keyboardLocale` matches it may be chosen by the system (`targets/android.md` §5).

- **Default** (rule `language`, `androidimeDefault.language`): the language subtag of `metadata.id`.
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

Rejected: a language subtag has at least two letters.

```json
"d"
```

### `targets.androidime.physicalKeys`

true: while this input method is active, a physical keyboard types the file's hardware layers (rule physicalKeys).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §3 Physical keys](../targets/androidime.md#3-physical-keys)

With `true`, the input method also serves a physical keyboard: it receives the key events before the application and types what the hardware layers say (SPEC §9.3), which lifts the limits of a `.kcm` (strings, every dead key, characters outside the BMP).

- **Default** (rule `physicalKeys`, `androidimeDefault.physicalKeys`): `true` when the file has hardware layers, else `false`.
- Key codes come from `targets.android.keys.<p>.keyCode`, else the table of `android` (rule `keyCode`); a position with bindings and no code: `androidime.keyCodeMissing`.
- Shift, Caps Lock, Control and left and right Alt are read; `ctrlL`/`ctrlR` layers are widened (`androidime.sideModifierWidened`), custom components not compiled (`androidime.modifierUnmapped`), `capsLockOffBy` `shift` and `bidiMarksOnShiftBackspace` neither (`androidime.settingNotCompiled`).
- A key with no binding in exactly the event's state, and Control or left Alt shortcuts no layer names, reach the application unchanged.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: physicalKeys is a JSON boolean, not a string.

```json
"true"
```

### `targets.androidime.returnKeyLabels`

The Return key's label per Android editor action of the text field (EditorInfo IME_ACTION_*) (rule returnKeyLabels).

- **Type:** map from string, one of `"default"`, `"go"`, `"search"`, `"send"`, `"next"`, `"done"`, `"previous"` to [`Text`](types.md#text-type)
- **Rules:** names: 7 values (listed below)
- **Required:** no
- **Values:** [`Text`](types.md#text-type)
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §2.3 Return key, popups, special keys](../targets/androidime.md#23-return-key-popups-special-keys)

The label of the Return key (the system row's `enter`, and a key with `function` `enter` that no `displays` entry or output labels) for each editor action a text field asks for; `default` stands for no action and an unspecified one.

- **Default** (rule `returnKeyLabels`, `androidimeDefault.returnKeyLabels`), per action: `default` ⏎ (U+23CE), `go` Go, `search` Search, `send` Send, `next` Next, `done` Done, `previous` Previous. An action the file leaves out keeps its default label, and the build still reports `androidimeDefault.returnKeyLabels` for it.
- The key performs the action, or types a newline where the field is multi-line or asks for no Enter action.
- The actions are Android's; iOS return key types such as `emergencyCall` are not accepted here.

**Examples**

```json
{
  "default": "⏎",
  "go": "Gå",
  "search": "Sök",
  "send": "Skicka",
  "next": "Nästa",
  "done": "Klar",
  "previous": "Föregående"
}
```

```json
{ "done": "OK" }
```

**Invalid examples**

Rejected: emergencyCall is an iOS return key type, not an Android action.

```json
{ "emergencyCall": "SOS" }
```

Rejected: action names are lower case.

```json
{ "Done": "Klar" }
```

Rejected: a label is a JSON string (Text).

```json
{ "done": 1 }
```

### `targets.androidime.popupColumns`

Long-press popup: the number of choices per row, 1–16 (rule popupColumns).

- **Type:** integer
- **Rules:** from 1 to 16
- **Required:** no
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §2.3 Return key, popups, special keys](../targets/androidime.md#23-return-key-popups-special-keys)

How many long-press choices (`longPressKeyIds`, SPEC §11.2) the popup shows per row; it is drawn inside the keyboard's own window.

- **Default** (rule `popupColumns`, `androidimeDefault.popupColumns`): 8.
- An integer from 1 to 16.

**Examples**

```json
8
```

```json
5
```

**Invalid examples**

Rejected: popupColumns is at most 16.

```json
17
```

Rejected: popupColumns is at least 1.

```json
0
```

Rejected: popupColumns is an integer.

```json
4.5
```

### `targets.androidime.systemRow`

The keys of the bottom row the target adds to every layer of a touch set with systemRow: true, left to right (rule systemRow).

- **Type:** array of (string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`)
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#targetsandroidimesystemrow-each-item)
- **Specification:** [SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime), [SPEC §9.4 touch](../SPEC.md#94-touch), [targets/androidime §1 Rule index](../targets/androidime.md#1-rule-index), [targets/androidime §2.1 System row (rule systemRow)](../targets/androidime.md#21-system-row-rule-systemrow)

The row the target adds below the rows of every layer of a touch set with `systemRow: true` (SPEC §9.4); sets without it are not changed. The row has height 1 in `rowHeights` units and takes part in the layer's geometry like any other row.

- **Default** (rule `systemRow`, `androidimeDefault.systemRow`): `layerSwitch`, `nextKeyboard`, `space`, `enter`.
- `layerSwitch` switches from a letter layer (`base` and the layers a `shift` or `capsLock` key reaches) to the first symbol layer in file order (`123`), and from a symbol layer to `base` (`ABC`); a set without symbol layers gets none.
- `nextKeyboard` is hidden while the platform says the keyboard need not offer one; its width goes to the row's `space` key.
- `enter` is labelled by `returnKeyLabels`; `{ "keyId": … }` places a key of the file.
- At least one item; the target's own keys get ids beginning with `@` (`@layerSwitch.<layer>`, `@nextKeyboard`, `@space`, `@enter`).

**Examples**

```json
["layerSwitch", "nextKeyboard", "space", "enter"]
```

```json
["layerSwitch", "nextKeyboard", { "keyId": "comma" }, "space", { "keyId": "period" }, "enter"]
```

**Invalid examples**

Rejected: systemRow holds at least one key.

```json
[]
```

Rejected: an item is layerSwitch, nextKeyboard, space, enter or { keyId }.

```json
["emoji"]
```

Rejected: the target's key names are lower case (space).

```json
["Space"]
```

Rejected: a { keyId } item has no other member.

```json
[{ "keyId": "a", "item": "space" }]
```

### `targets.androidime.systemRow[]` (each item)

One key of the system row: a key the target makes, or a key of the file by KeyId.

- **Type:** string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`
- **One of:**
  - string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` — A key the target makes: layerSwitch (123/ABC, width 1.5), nextKeyboard (width 1), space (width 5, stretch) or enter (width 1.5).
  - object with `keyId` — A key of the file, by its KeyId, placed in the system row.
- **Members:** [`keyId`](#targetsandroidimesystemrowkeyid)

### `targets.androidime.systemRow[].keyId`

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

### `targets.androidime.onLoss`

Loss policy for builds of this target; at each step of SPEC §17.2 it is asked before the file's own onLoss.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/androidime §0 Principles](../targets/androidime.md#0-principles)

The policy per loss kind for builds of this target; at each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `androidime.*` and `androidimeDefault.<rule>`.

- `"androidimeDefault.*": "error"` makes the build fail on every choice a default rule made.
- `androidime.noTouchLayout` (no touch sets and no hardware layers) defaults to `error`; the others of the family default to `warning`, except that a `packageName` with a keyword segment is reported as an error (`androidime.settingNotCompiled`).

**Examples**

```json
{ "kinds": { "androidimeDefault.*": "error" } }
```

```json
{ "kinds": { "androidime.flickPathDropped": "error", "androidime.layerNotDerived": "accept" } }
```

**Invalid examples**

Rejected: a kind must be one of SPEC §17.3 or a prefix wildcard.

```json
{ "kinds": { "androidime.noSuchKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "default": "fail" }
```
