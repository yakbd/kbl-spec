# `targets.android` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid)) is the normative text: where the two differ, the specification wins.

The Android physical keyboard build options of a layout. The target's build rules: [targets/android.md](../targets/android.md).

## Example

[`examples/reference/targets-android.kbl.json`](../examples/reference/targets-android.kbl.json) is a complete, valid file; the lines of `targets.android` are marked. Reference example for targets.android: a QWERTZ fragment with an AltGr layer and two dead keys, built as a .kcm key character map. Every rule is pinned: the Y and Z positions swap their key codes so that shortcuts follow the letters they type, IntlBackslash keeps the table's PLUS, and the dead keys name their Android accents.

```json {166-229}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "de-t-k0-kblref",
    "locales": [
      "de-AT"
    ],
    "name": "German reference (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Reference example for targets.android: a QWERTZ fragment with an AltGr layer and two dead keys, built as a .kcm key character map. Every rule is pinned: the Y and Z positions swap their key codes so that shortcuts follow the letters they type, IntlBackslash keeps the table's PLUS, and the dead keys name their Android accents.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Backquote": {
      "scanCode": "29"
    },
    "Equal": {
      "scanCode": "0D"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyY": {
      "scanCode": "15"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyZ": {
      "scanCode": "2C"
    },
    "IntlBackslash": {
      "scanCode": "56"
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
          "base": "o",
          "result": "ó"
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
          "base": "O",
          "result": "Ó"
        }
      ]
    },
    "circumflex": {
      "spacing": "^",
      "entries": [
        {
          "base": "a",
          "result": "â"
        },
        {
          "base": "e",
          "result": "ê"
        },
        {
          "base": "o",
          "result": "ô"
        },
        {
          "base": "A",
          "result": "Â"
        },
        {
          "base": "E",
          "result": "Ê"
        },
        {
          "base": "O",
          "result": "Ô"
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
          "Backquote": {
            "deadKey": "circumflex"
          },
          "Equal": {
            "deadKey": "acute"
          },
          "KeyQ": "q",
          "KeyE": "e",
          "KeyY": "z",
          "KeyA": "a",
          "KeyO": "o",
          "KeyZ": "y",
          "IntlBackslash": "<"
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
          "Backquote": "°",
          "Equal": "`",
          "KeyQ": "Q",
          "KeyE": "E",
          "KeyY": "Z",
          "KeyA": "A",
          "KeyO": "O",
          "KeyZ": "Y",
          "IntlBackslash": ">"
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyQ": "@",
          "KeyE": "€",
          "IntlBackslash": "|"
        }
      }
    ]
  },
  "targets": {
    "android": {
      "packageName": "org.example.keyboards.de_ref.kcm",
      "label": "German (reference example)",
      "layoutName": "de_ref",
      "keyboardLocale": [
        "de",
        "de-AT"
      ],
      "keyboardLayoutType": "qwertz",
      "keys": {
        "Backquote": {
          "keyCode": "KEYCODE_GRAVE",
          "scanCode": 41
        },
        "Equal": {
          "keyCode": "KEYCODE_EQUALS",
          "scanCode": 13
        },
        "KeyQ": {
          "keyCode": "KEYCODE_Q",
          "scanCode": 16
        },
        "KeyE": {
          "keyCode": "KEYCODE_E",
          "scanCode": 18
        },
        "KeyY": {
          "keyCode": "KEYCODE_Z",
          "scanCode": 21
        },
        "KeyA": {
          "keyCode": "KEYCODE_A",
          "scanCode": 30
        },
        "KeyO": {
          "keyCode": "KEYCODE_O",
          "scanCode": 24
        },
        "KeyZ": {
          "keyCode": "KEYCODE_Y",
          "scanCode": 44
        },
        "IntlBackslash": {
          "keyCode": "KEYCODE_PLUS",
          "scanCode": 86
        }
      },
      "deadKeys": {
        "acute": {
          "accent": "\u0301"
        },
        "circumflex": {
          "accent": "\u0302"
        }
      },
      "onLoss": {
        "kinds": {
          "androidDefault.*": "error",
          "android.deadKeyEntryDiffers": "error",
          "general.metadataDropped": "accept",
          "general.normalizationNotApplied": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.android`](#targetsandroid)
  - [`targets.android.packageName`](#targetsandroidpackagename)
  - [`targets.android.label`](#targetsandroidlabel)
  - [`targets.android.layoutName`](#targetsandroidlayoutname)
  - [`targets.android.keyboardLocale`](#targetsandroidkeyboardlocale)
  - [`targets.android.keyboardLayoutType`](#targetsandroidkeyboardlayouttype)
  - [`targets.android.keys`](#targetsandroidkeys)
    - [`targets.android.keys.*`](#targetsandroidkeys-each-value)
      - [`targets.android.keys.*.keyCode`](#targetsandroidkeyskeycode)
      - [`targets.android.keys.*.scanCode`](#targetsandroidkeysscancode)
  - [`targets.android.deadKeys`](#targetsandroiddeadkeys)
    - [`targets.android.deadKeys.*`](#targetsandroiddeadkeys-each-value)
      - [`targets.android.deadKeys.*.accent`](#targetsandroiddeadkeysaccent)
  - [`targets.android.onLoss`](#targetsandroidonloss)

## Fields

### `targets.android`

Android physical-keyboard build choices: a .kcm key character map and its resources for the developer's app (SPEC §16.6, targets/android.md).

- **Type:** object
- **Required:** no
- **Members:** [`packageName`](#targetsandroidpackagename), [`label`](#targetsandroidlabel), [`layoutName`](#targetsandroidlayoutname), [`keyboardLocale`](#targetsandroidkeyboardlocale), [`keyboardLayoutType`](#targetsandroidkeyboardlayouttype), [`keys`](#targetsandroidkeys), [`deadKeys`](#targetsandroiddeadkeys), [`onLoss`](#targetsandroidonloss)
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index)

Android physical keyboards: a `.kcm` key character map and its resources, for a developer's own app. Every member overrides one default rule of `targets/android.md`. Each default used is reported as `androidDefault.<rule>`. Its `keys` pins also serve `androidime` for a physical keyboard.

**Examples**

```json
{
  "packageName": "org.example.keyboards",
  "label": "Faroese (example)",
  "layoutName": "faroese_example",
  "keyboardLocale": ["fo"]
}
```

```json
{
  "packageName": "org.example.keyboards.de_ref.kcm",
  "label": "German (reference example)",
  "layoutName": "de_ref",
  "keyboardLocale": ["de", "de-AT"],
  "keyboardLayoutType": "qwertz",
  "keys": { "KeyY": { "keyCode": "KEYCODE_Z" }, "KeyZ": { "keyCode": "KEYCODE_Y" } },
  "deadKeys": { "acute": { "accent": "\u0301" } }
}
```

**Invalid examples**

Rejected: Unknown member: the app's version is the developer's, not the file's..

```json
{ "versionCode": 1 }
```

Rejected: targets.android is a closed object.

```json
{ "notAMember": true }
```

### `targets.android.packageName`

The Java package of the layout's receiver class <packageName>.Layouts, part of the layout's descriptor (rule packageName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §5 Files and installation](../targets/android.md#5-files-and-installation), [coverage/kcm §3 The resources and the receiver](../coverage/kcm.md#3-the-resources-and-the-receiver)

The Java package of the empty receiver class `<packageName>.Layouts` that the build writes and whose meta-data names the layout. The layout's descriptor is `<applicationId>/<packageName>.Layouts/<layoutName>`.

- **Default** (rule `packageName`, reported as `androidDefault.packageName`): `org.yakbd.keyboard.` + the package slug of `metadata.id` + `.kcm`, so `fo-t-k0-windows` gives `org.yakbd.keyboard.fo_t_k0_windows.kcm`.
- The suffix `.kcm` keeps it apart from the package of the same layout's on-screen keyboard (`targets.androidime.packageName`, default suffix `.ime`), so one app can carry both.
- Two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters. A segment that is a Java or Kotlin keyword passes the schema, but the build refuses it (`android.nameInvalid`, an error).
- The app's own application id, name, version and signing are the developer's, never the file's.

**Examples**

```json
"org.example.keyboards.de_ref.kcm"
```

```json
"org.yakbd.keyboard.fo_t_k0_windows.kcm"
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

Rejected: every segment starts with a letter.

```json
"org.1example.kcm"
```

### `targets.android.label`

The layout's name in Android's physical-keyboard settings, android:label of its keyboard-layout (rule label).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §5 Files and installation](../targets/android.md#5-files-and-installation), [coverage/kcm §3 The resources and the receiver](../coverage/kcm.md#3-the-resources-and-the-receiver)

The name the user sees when choosing the layout under Settings → System → Keyboard → Physical keyboard. It is written as `android:label` of the `keyboard-layout` element.

- **Default** (rule `label`, `androidDefault.label`): `metadata.name`, or `metadata.id` when the name is empty.
- An importer of a `.kcm` resource reads it from `keyboard-layout@label`.

**Examples**

```json
"German (reference example)"
```

```json
"Føroyskt"
```

**Invalid example**

Rejected: a label is a JSON string (Text).

```json
42
```

### `targets.android.layoutName`

The keyboard layout's android:name, the last part of its descriptor, and the name of the raw resource res/raw/<layoutName>.kcm (rule layoutName).

- **Type:** string
- **Rules:** matches `^[a-z][a-z0-9_]{0,99}$`
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §5 Files and installation](../targets/android.md#5-files-and-installation), [coverage/kcm §3 The resources and the receiver](../coverage/kcm.md#3-the-resources-and-the-receiver)

Names the key character map and its resources: `src/main/res/raw/<layoutName>.kcm`, the list `src/main/res/xml/yakbd_layouts_<layoutName>.xml`, and `android:name` of its `keyboard-layout`, the last part of the descriptor `<applicationId>/<packageName>.Layouts/<layoutName>`.

- **Default** (rule `layoutName`, `androidDefault.layoutName`): the package slug of `metadata.id` (`fo-t-k0-windows` → `fo_t_k0_windows`).
- A lower-case letter, then up to 99 lower-case letters, digits and `_`: an Android resource name. A `layoutName` the build cannot use as a resource name is `android.nameInvalid` (an error).

**Examples**

```json
"de_ref"
```

```json
"fo_t_k0_windows"
```

**Invalid examples**

Rejected: a layout name is lower case.

```json
"En"
```

Rejected: a layout name holds only a–z, 0–9 and _ (no hyphen).

```json
"de-ref"
```

Rejected: a layout name starts with a letter.

```json
"1layout"
```

### `targets.android.keyboardLocale`

android:keyboardLocale, the languages the layout is for, by which Android offers it and may choose it (rule keyboardLocale).

- **Type:** array of string
- **Rules:** at least 1 item; each item matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Items:** string — A BCP 47 language tag the layout is meant for.
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §5 Files and installation](../targets/android.md#5-files-and-installation), [coverage/kcm §3 The resources and the receiver](../coverage/kcm.md#3-the-resources-and-the-receiver)

The languages the layout is for, written as `android:keyboardLocale` of its `keyboard-layout`, the tags joined by `|`. Android offers the layout by them, and from Android 15 may choose it by itself when a tag matches the language of the current on-screen keyboard subtype.

- **Default** (rule `keyboardLocale`, `androidDefault.keyboardLocale`): the language subtag of `metadata.id`, then the tags of `metadata.locales`, without repeats.
- At least one tag. An importer splits the attribute at `|` and `,`.

**Examples**

```json
["de", "de-AT"]
```

```json
["fo"]
```

**Invalid examples**

Rejected: keyboardLocale holds at least one tag.

```json
[]
```

Rejected: subtags are joined by a hyphen, not an underscore.

```json
["de_AT"]
```

Rejected: keyboardLocale is an array of tags.

```json
"de"
```

### `targets.android.keyboardLayoutType`

android:keyboardLayoutType of the keyboard layout. It has no default rule and is not written when absent.

- **Type:** string, one of `"qwerty"`, `"qwertz"`, `"azerty"`, `"dvorak"`, `"colemak"`, `"workman"`, `"turkish_q"`, `"turkish_f"`, `"extended"`
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [coverage/kcm §3 The resources and the receiver](../coverage/kcm.md#3-the-resources-and-the-receiver)

The kind of layout, written as `android:keyboardLayoutType` of the `keyboard-layout` element.

- **No default rule**: when the member is absent, the attribute is not written and Android treats the layout's type as undefined. There is no rule, so there is no `androidDefault` kind.
- One of the nine values, in lower case.

**Examples**

```json
"qwertz"
```

```json
"azerty"
```

**Invalid examples**

Rejected: bepo is not one of Android's layout types.

```json
"bepo"
```

Rejected: layout types are lower case.

```json
"QWERTZ"
```

### `targets.android.keys`

Android key codes and scan codes per position, pins over targets/android-default-keycode.tsv (rules keyCode, scanCode).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyCode`, `scanCode`
- **Required:** no
- **Each value:** [`*`](#targetsandroidkeys-each-value)
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [SPEC §16 targets](../SPEC.md#16-targets), [targets/android §2 Position table](../targets/android.md#2-position-table), [targets/android §6 Pinning](../targets/android.md#6-pinning)

Per position (a PositionId), the Android key code and the Linux scan code. Together they decide the `map key` lines of the key character map. A member that is absent comes from the position table `targets/android-default-keycode.tsv`.

- Every key of the map must name a position of the file (SPEC §19 item 1, `general.unresolvedReference`).
- `yakbd pin -target android` writes both codes of every position the build uses.
- One map for both Android builds: the on-screen target's physical-key mode reads its key codes from here too (`targets.androidime`, rule `keyCode`).

**Examples**

```json
{
  "KeyY": { "keyCode": "KEYCODE_Z", "scanCode": 21 },
  "KeyZ": { "keyCode": "KEYCODE_Y", "scanCode": 44 },
  "IntlBackslash": { "keyCode": "KEYCODE_PLUS", "scanCode": 86 }
}
```

```json
{ "CapsLock": { "keyCode": "KEYCODE_ESCAPE" } }
```

**Invalid examples**

Rejected: a key code begins with KEYCODE_.

```json
{ "KeyA": { "keyCode": "A" } }
```

Rejected: a scan code is at most 1023.

```json
{ "KeyA": { "scanCode": 1024 } }
```

Rejected: a position id starts with a letter.

```json
{ "1Key": { "scanCode": 2 } }
```

Rejected: an entry has only keyCode and scanCode.

```json
{ "KeyA": { "vk": "A" } }
```

### `targets.android.keys.*` (each value)

The Android key code and scan code pinned for one position; each absent member comes from the table.

- **Type:** object with `keyCode`, `scanCode`
- **Members:** [`keyCode`](#targetsandroidkeyskeycode), [`scanCode`](#targetsandroidkeysscancode)

### `targets.android.keys.*.keyCode`

The Android key code of the position, a KEYCODE_ name of KeyEvent (rule keyCode).

- **Type:** string
- **Rules:** matches `^KEYCODE_[A-Z0-9_]{1,40}$`
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §2 Position table](../targets/android.md#2-position-table), [coverage/kcm §2 .kcm elements](../coverage/kcm.md#2-kcm-elements)

The key code Android gives this position's key. The key character map's block for the position is written under this key code.

- **Default** (rule `keyCode`, `androidDefault.keyCode`): the position's row of `targets/android-default-keycode.tsv`. A position with bindings and no row has no key code and is left out (`android.keyCodeMissing`).
- When it is not the key code Android's generic key layout gives the position's scan code, the build writes a `map key <scanCode> <keyCode>` line, as for a pinned Dvorak letter or Caps Lock pinned to `KEYCODE_ESCAPE`.
- A name Android 15 does not know is `android.keyCodeUnknown` (an error: Android would drop the whole file). Two positions with the same key code are `android.keyCodeDuplicate` (an error).
- A key code of a `system` row of the table (modifiers, Enter, Backspace, navigation, function keys, …) gets no block: Android keeps the key's own behaviour. A binding there other than the control character the key types anyway is `android.systemKeyKept`.
- Also read by the physical-key mode of `targets.androidime` (its rule `keyCode`).

**Examples**

```json
"KEYCODE_Z"
```

```json
"KEYCODE_PLUS"
```

```json
"KEYCODE_ESCAPE"
```

**Invalid examples**

Rejected: a key code is a name beginning with KEYCODE_.

```json
"A"
```

Rejected: key code names are upper case.

```json
"keycode_a"
```

### `targets.android.keys.*.scanCode`

The Linux input scan code of the position's key, 0–1023, used for its map key line (rule scanCode).

- **Type:** integer
- **Rules:** from 0 to 1023
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §2 Position table](../targets/android.md#2-position-table), [coverage/kcm §2 .kcm elements](../coverage/kcm.md#2-kcm-elements)

The Linux input scan code of the key, a decimal integer. Android reads a hardware key as scan code → key code → character, and this number is the first part of the position's `map key` line.

- **Default** (rule `scanCode`, `androidDefault.scanCode`): the position's row of `targets/android-default-keycode.tsv`.
- A position whose scan code is not in the table always gets a `map key` line. An importer names such a position `Scan<n>` and pins its scan code here.
- Two positions with the same scan code: `android.scanCodeDuplicate` (an error).

**Examples**

```json
86
```

```json
44
```

**Invalid examples**

Rejected: a scan code is at most 1023.

```json
1024
```

Rejected: a scan code is a JSON integer, not a hex string.

```json
"1E"
```

Rejected: a scan code is at least 0.

```json
-1
```

### `targets.android.deadKeys`

The Android accent per dead key of `deadKeys` (DeadKeyId → { accent }) (rule deadKeyAccent).

- **Type:** map from [`Id`](types.md#id-type) to object with `accent`
- **Required:** no
- **Each value:** [`*`](#targetsandroiddeadkeys-each-value)
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §4 Dead keys](../targets/android.md#4-dead-keys), [targets/android §6 Pinning](../targets/android.md#6-pinning)

Per dead key of the file (a DeadKeyId of `deadKeys`), the Android combining accent it is built as. A dead key without an entry here gets one by rule `deadKeyAccent`.

- Every key of the map must be a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).
- `yakbd pin -target android` writes the accent of every dead key a key reaches.
- Composition beyond the file's entries, and `noMatch`, follow Android (always the accent followed by the character) and are not reported.

**Examples**

```json
{ "acute": { "accent": "\u0301" }, "circumflex": { "accent": "\u0302" } }
```

```json
{ "caron": { "accent": "\u030c" } }
```

**Invalid examples**

Rejected: an accent is one Android combining character.

```json
{ "x": { "accent": "a" } }
```

Rejected: each entry is an object with an accent member.

```json
{ "acute": "\u0301" }
```

### `targets.android.deadKeys.*` (each value)

The Android accent pinned for one dead key; when absent, rule deadKeyAccent chooses it.

- **Type:** object with `accent`
- **Members:** [`accent`](#targetsandroiddeadkeysaccent)

### `targets.android.deadKeys.*.accent`

The combining character Android composes this dead key with, one of the accents of targets/android.md §4 (rule deadKeyAccent).

- **Type:** string, one of `"\u0300"`, `"\u0301"`, `"\u0302"`, `"\u0303"`, `"\u0304"`, `"\u0306"`, `"\u0307"`, `"\u0308"`, `"\u0309"`, `"\u030a"`, `"\u030b"`, `"\u030c"`, `"\u030d"`, `"\u030e"`, `"\u0312"`, `"\u0313"`, `"\u0314"`, `"\u0315"`, `"\u031b"`, `"\u0323"`, `"\u0327"`, `"\u0328"`, `"\u0329"`, `"\u0331"`, `"\u0335"`, `"\u0340"`, `"\u0341"`, `"\u0343"`
- **Required:** no
- **Specification:** [SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid), [targets/android §1 Rule index](../targets/android.md#1-rule-index), [targets/android §4 Dead keys](../targets/android.md#4-dead-keys)

A `.kcm` has no dead-key table: a key that types one of Android's combining accents is a dead key, shows the accent's spacing form and composes the next character with it (Unicode NFC, plus Android's own stroke pairs with U+0335). This member names that combining character, and the dead key's keys type it.

- **Default** (rule `deadKeyAccent`, `androidDefault.deadKeyAccent`): the combining character whose spacing accent is the dead key's `spacing` (`` ` ``, `^`, `~`, `'` and `"` count as U+0300, U+0302, U+0303, U+0301, U+0308). Otherwise it is the accent that composes the most of its entries, and on a tie the one with the lowest code point.
- One of the 28 combining accents of `targets/android.md` §4 (U+0300–U+0304, U+0306–U+030E, U+0312–U+0315, U+031B, U+0323, U+0327–U+0329, U+0331, U+0335, U+0340, U+0341, U+0343). A dead key without a pin that no accent fits is `android.deadKeyNoAccent`: its keys type `spacing` when that is one UTF-16 unit, else nothing.
- Entries that Android composes differently from the file are `android.deadKeyEntryDiffers`.

**Examples**

```json
"\u0301"
```

```json
"\u0308"
```

```json
"\u030c"
```

**Invalid examples**

Rejected: the accent is a combining character, not a letter.

```json
"a"
```

Rejected: the accent is the combining character U+0301, not the spacing acute U+00B4.

```json
"´"
```

Rejected: the accent is exactly one character.

```json
"\u0301\u0308"
```

Rejected: U+0305 is not one of the Android accents of targets/android.md §4.

```json
"\u0305"
```

### `targets.android.onLoss`

Loss policy for builds of this target. At each step of SPEC §17.2 it is asked before the file's own onLoss.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/android §0 Principles](../targets/android.md#0-principles)

The policy per loss kind for builds of this target. At each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `android.*` and `androidDefault.<rule>`.

- `"androidDefault.*": "error"` makes the build fail on every choice a default rule made, so the file must be fully pinned.
- Kinds marked fatal in SPEC §17.3 stay errors whatever is written here. The kinds `android.keyCodeUnknown`, `android.keyCodeDuplicate`, `android.scanCodeDuplicate`, `android.nameInvalid` and `android.noHardwareLayers` default to `error`.

**Examples**

```json
{ "kinds": { "androidDefault.*": "error" } }
```

```json
{
  "default": "warning",
  "kinds": { "android.outputMultiCharacter": "error", "android.deadKeyEntryDiffers": "accept" }
}
```

**Invalid examples**

Rejected: a kind must be one of SPEC §17.3 or a prefix wildcard.

```json
{ "kinds": { "android.noSuchKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "default": "ignore" }
```
