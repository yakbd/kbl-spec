# `targets.xkb` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb)) is the normative text: where the two differ, the specification wins.

The Linux (XKB and Compose) build options of a layout. The target's build rules: [targets/xkb.md](../targets/xkb.md).

## Example

[`examples/reference/targets-xkb.kbl.json`](../examples/reference/targets-xkb.kbl.json) is a complete, valid file; the lines of `targets.xkb` are marked. Reference example for targets.xkb: Caps Lock that capitalises levels 1 and 2 but leaves the AltGr letter of KeyT alone (a yakbd key type), a dead key with its Compose sequences, and every targets.xkb member pinned except modifiers.levelFive.

```json {162-218}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "fo-t-k0-xkbref",
    "name": "Nordic reference (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "description": "Reference example for targets.xkb: Caps Lock that capitalises levels 1 and 2 but leaves the AltGr letter of KeyT alone (a yakbd key type), a dead key with its Compose sequences, and every targets.xkb member pinned except modifiers.levelFive.",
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
    "KeyT": {
      "scanCode": "14"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
    },
    "AltRight": {
      "scanCode": "E038"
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
          "KeyA": "a",
          "KeyE": "e",
          "KeyT": "t",
          "KeyD": "ð",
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
          "KeyA": "A",
          "KeyE": "E",
          "KeyT": "T",
          "KeyD": "Ð",
          "Quote": "\"",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyE": "E",
          "KeyT": "T",
          "KeyD": "Ð"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "a",
          "KeyE": "e",
          "KeyT": "t",
          "KeyD": "ð"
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
          "KeyT": "þ",
          "KeyE": "€"
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyT": "Þ"
        }
      }
    ]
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
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": "´"
        }
      ]
    }
  },
  "targets": {
    "xkb": {
      "symbolsName": "yakbd-fo-t-k0-xkbref",
      "variant": "basic",
      "description": "Nordic reference (yakbd example)",
      "shortDescription": "fo",
      "languages": [
        "fao",
        "dan"
      ],
      "characters": "keysyms",
      "keys": {
        "KeyA": {
          "keyName": "AC01",
          "type": "FOUR_LEVEL_ALPHABETIC"
        },
        "KeyD": {
          "keyName": "AC03",
          "type": "FOUR_LEVEL_ALPHABETIC"
        },
        "KeyE": {
          "keyName": "AD03",
          "type": "FOUR_LEVEL_SEMIALPHABETIC"
        },
        "KeyT": {
          "keyName": "AD05",
          "type": "YAKBD_12213434"
        },
        "Quote": {
          "keyName": "AC11",
          "type": "FOUR_LEVEL"
        },
        "Space": {
          "keyName": "SPCE",
          "type": "FOUR_LEVEL"
        }
      },
      "customTypes": true,
      "modifiers": {
        "levelThree": "altR"
      },
      "deadKeys": {
        "acute": {
          "keysym": "dead_acute"
        }
      },
      "compose": {
        "write": true,
        "includeLocale": true
      },
      "onLoss": {
        "kinds": {
          "xkb.customKeyType": "accept",
          "xkb.deadKeyStacks": "accept",
          "xkb.deadKeyNoMatchNotCompiled": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.xkb`](#targetsxkb)
  - [`targets.xkb.symbolsName`](#targetsxkbsymbolsname)
  - [`targets.xkb.variant`](#targetsxkbvariant)
  - [`targets.xkb.description`](#targetsxkbdescription)
  - [`targets.xkb.shortDescription`](#targetsxkbshortdescription)
  - [`targets.xkb.languages`](#targetsxkblanguages)
  - [`targets.xkb.characters`](#targetsxkbcharacters)
  - [`targets.xkb.keys`](#targetsxkbkeys)
    - [`targets.xkb.keys.*`](#targetsxkbkeys-each-value)
      - [`targets.xkb.keys.*.keyName`](#targetsxkbkeyskeyname)
      - [`targets.xkb.keys.*.type`](#targetsxkbkeystype)
  - [`targets.xkb.customTypes`](#targetsxkbcustomtypes)
  - [`targets.xkb.modifiers`](#targetsxkbmodifiers)
    - [`targets.xkb.modifiers.levelThree`](#targetsxkbmodifierslevelthree)
    - [`targets.xkb.modifiers.levelFive`](#targetsxkbmodifierslevelfive)
  - [`targets.xkb.deadKeys`](#targetsxkbdeadkeys)
    - [`targets.xkb.deadKeys.*`](#targetsxkbdeadkeys-each-value)
      - [`targets.xkb.deadKeys.*.keysym`](#targetsxkbdeadkeyskeysym)
  - [`targets.xkb.compose`](#targetsxkbcompose)
    - [`targets.xkb.compose.write`](#targetsxkbcomposewrite)
    - [`targets.xkb.compose.includeLocale`](#targetsxkbcomposeincludelocale)
  - [`targets.xkb.onLoss`](#targetsxkbonloss)

## Fields

### `targets.xkb`

Linux XKB build choices: the symbols file, its registry entry and the Compose file (SPEC §16.5, targets/xkb.md).

- **Type:** object
- **Required:** no
- **Members:** [`symbolsName`](#targetsxkbsymbolsname), [`variant`](#targetsxkbvariant), [`description`](#targetsxkbdescription), [`shortDescription`](#targetsxkbshortdescription), [`languages`](#targetsxkblanguages), [`characters`](#targetsxkbcharacters), [`keys`](#targetsxkbkeys), [`customTypes`](#targetsxkbcustomtypes), [`modifiers`](#targetsxkbmodifiers), [`deadKeys`](#targetsxkbdeadkeys), [`compose`](#targetsxkbcompose), [`onLoss`](#targetsxkbonloss)
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index)

Linux (XKB, Wayland and X11): a symbols file, a registry entry and a Compose file. Every member overrides one default rule of `targets/xkb.md`. Each default used is reported as `xkbDefault.<rule>`.

**Examples**

```json
{ "symbolsName": "fo_example", "description": "Faroese (example)", "languages": ["fao"] }
```

```json
{
  "symbolsName": "yakbd-nordic",
  "description": "Nordic Extended (yakbd)",
  "languages": ["fao"],
  "customTypes": true,
  "onLoss": { "kinds": { "xkb.customKeyType": "accept" } }
}
```

**Invalid example**

Rejected: A symbols name is lower case..

```json
{ "symbolsName": "Fo_Example" }
```

### `targets.xkb.symbolsName`

The symbols file symbols/<symbolsName> and the layout's name in rules/evdev.xml, the name a user selects (rule symbolsName).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9_-]{0,63}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation), [coverage/xkb §5 Rules and registry (installation)](../coverage/xkb.md#5-rules-and-registry-installation)

The name of the symbols file (`xkb/symbols/<symbolsName>`) and of the layout in the registry `rules/evdev.xml`: the name a user selects (`xkb_layout`, `setxkbmap -layout`). It also names the types file and the Compose file of the build and the install blocks.

- Default (rule `symbolsName`): `yakbd-` and the slug of `metadata.id`, cut to 64 characters. Reported as `xkbDefault.symbolsName`.
- 1–64 characters: lower-case ASCII letters, digits, `_` and `-`, starting with a letter or digit.
- A user file with a system file's name hides that file. The `yakbd-` prefix avoids that. A `variant` other than `basic` with a name that does not begin with `yakbd-` reports `xkb.systemLayoutShadowed`.

**Examples**

```json
"yakbd-fo-t-k0-windows"
```

```json
"yakbd-nordic"
```

```json
"fo"
```

**Invalid examples**

Rejected: a symbols name is lower case.

```json
"Yakbd"
```

Rejected: a symbols name has at most 64 characters.

```json
"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
```

Rejected: a symbols name starts with a letter or digit.

```json
"-nordic"
```

Rejected: a symbols name holds only a–z, 0–9, _ and -.

```json
"nordic.ext"
```

### `targets.xkb.variant`

The section name: basic (default) is the file's default section and a layout of its own. Any other name is a variant of the layout symbolsName (rule variant).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9_-]{0,63}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation), [coverage/xkb §6 Importer conventions (XKB → .kbl.json)](../coverage/xkb.md#6-importer-conventions-xkb--kbljson)

The name of the one `xkb_symbols` section the build writes.

- `basic` (the default, rule `variant`): the section is marked `default`, and the registry lists the layout `symbolsName` itself. Reported as `xkbDefault.variant`.
- Any other name: the section is the variant `<variant>` of the layout `symbolsName`, which may be a system layout. Users select it as `symbolsName(variant)`. With a symbols name that does not begin with `yakbd-`, the build reports `xkb.systemLayoutShadowed`.
- A build with levels of several keysyms adds the section `<variant>-x11` for X11.
- The same form as `symbolsName`.

**Examples**

```json
"basic"
```

```json
"extended"
```

**Invalid examples**

Rejected: a section name is lower case.

```json
"Basic"
```

Rejected: a section name holds only a–z, 0–9, _ and -.

```json
"basic(x11)"
```

### `targets.xkb.description`

The layout's name as the settings apps show it: name[Group1] in the symbols file and the registry's <description> (rule description).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation), [coverage/xkb §5 Rules and registry (installation)](../coverage/xkb.md#5-rules-and-registry-installation)

The layout's human-readable name: `name[Group1]` of the symbols section and the `description` of its registry entry, which the settings apps show.

- Default (rule `description`): `metadata.name`. Reported as `xkbDefault.description`.
- Written as a string literal with `"` and `\` escaped.

**Examples**

```json
"Nordic Extended (yakbd)"
```

```json
"Føroyskt (yakbd)"
```

**Invalid example**

Rejected: the description is a string.

```json
42
```

### `targets.xkb.shortDescription`

The registry's <shortDescription>, the short label of the active layout: 1–16 characters, no control character (rule shortDescription).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,16}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation), [coverage/xkb §5 Rules and registry (installation)](../coverage/xkb.md#5-rules-and-registry-installation)

The `shortDescription` of the registry entry, the short label a desktop shows for the active layout.

- Default (rule `shortDescription`): the language subtag of `metadata.id`. Reported as `xkbDefault.shortDescription`.
- 1–16 characters, no control character.

**Examples**

```json
"fo"
```

```json
"nor"
```

**Invalid examples**

Rejected: a short description has at most 16 characters.

```json
"xxxxxxxxxxxxxxxxx"
```

Rejected: a short description has at least one character.

```json
""
```

Rejected: a short description holds no control character.

```json
"fo\tx"
```

### `targets.xkb.languages`

The registry's <languageList>: ISO 639-2 or 639-3 codes, three letters each. No default (no list is written).

- **Type:** array of string
- **Rules:** at least 1 item; no item twice; each item matches `^[a-z]{3}$`
- **Required:** no
- **Items:** string — An ISO 639-2 or 639-3 language code: three lower-case letters.
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation), [coverage/xkb §5 Rules and registry (installation)](../coverage/xkb.md#5-rules-and-registry-installation)

The languages of the registry entry, each written as an `iso639Id` element of its `languageList`. Codes are ISO 639-2 or 639-3, three lower-case letters, at least one, each once.

- No default rule: without `languages` no list is written.

**Examples**

```json
["fao"]
```

```json
["fao", "dan"]
```

**Invalid examples**

Rejected: a language code has three letters.

```json
["en"]
```

Rejected: the codes are unique.

```json
["eng", "eng"]
```

Rejected: the list has at least one code.

```json
[]
```

Rejected: a language code is lower case.

```json
["ENG"]
```

### `targets.xkb.characters`

How characters are written in the symbols file: keysym names and Uxxxx (any libxkbcommon, xkbcomp) or UTF-8 strings (libxkbcommon 1.9 and later only) (rule characters).

- **Type:** string, one of `"keysyms"`, `"utf8"`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

How the symbols file spells a level's characters.

- `keysyms` (the default, rule `characters`): the keysym libxkbcommon itself gives each character, a name of `keysymdef.h` or `U` + hex (`oe`, `U1E9E`). Every libxkbcommon and `xkbcomp` read it. Reported as `xkbDefault.characters`.
- `utf8`: each level of printable characters as a UTF-8 string (`"æ"`), which only libxkbcommon 1.9 and later read. It reports `xkb.utf8Characters`.
- The Compose file always uses keysyms.

**Examples**

```json
"keysyms"
```

```json
"utf8"
```

**Invalid examples**

Rejected: characters is keysyms or utf8.

```json
"names"
```

Rejected: the values are case-sensitive.

```json
"UTF8"
```

### `targets.xkb.keys`

The XKB key name and key type per position, overriding the position table and rule keyType.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyName`, `type`
- **Required:** no
- **Each value:** [`*`](#targetsxkbkeys-each-value)
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §2 Position table](../targets/xkb.md#2-position-table), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Pins of the key name and key type of positions, by PositionId. A member left out is decided by its rule (`keyName`, `keyType`).

- Every key is a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`).
- A position with bindings and no key name: `xkb.positionWithoutKey` (a warning) when another target's position table has it, else `xkb.keyNameMissing` (an error). A pinned `keyName` builds it.
- `yakbd pin` writes the key name of every position the build writes and the type of every key.

**Examples**

```json
{
  "KeyA": { "keyName": "AC01", "type": "FOUR_LEVEL_ALPHABETIC" },
  "KeyT": { "keyName": "AD05", "type": "YAKBD_12213434" }
}
```

```json
{ "XkbI120": { "keyName": "I120" } }
```

**Invalid examples**

Rejected: a key name has at most 4 characters.

```json
{ "KeyA": { "keyName": "ABCDE" } }
```

Rejected: the members are keyName and type.

```json
{ "KeyA": { "name": "AC01" } }
```

Rejected: KEYPAD is not a type a file can pin.

```json
{ "KeyA": { "type": "KEYPAD" } }
```

### `targets.xkb.keys.*` (each value)

The XKB data of one position: its key name and its key type.

- **Type:** object with `keyName`, `type`
- **Members:** [`keyName`](#targetsxkbkeyskeyname), [`type`](#targetsxkbkeystype)

### `targets.xkb.keys.*.keyName`

The position's XKB key name, 1–4 characters without the angle brackets (rule keyName).

- **Type:** string
- **Rules:** matches `^[0-9A-Za-z_+-]{1,4}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §2 Position table](../targets/xkb.md#2-position-table)

The XKB key name of the position, written `<name>` in the symbols file.

- Default (rule `keyName`): the name of `targets/xkb-default-keyname.tsv` for the position's name. Reported as `xkbDefault.keyName`.
- 1–4 characters of ASCII letters, digits, `_`, `+` and `-`, without the angle brackets.
- Two positions with one name report `xkb.keyNameDuplicate` (error). An importer pins the names of positions it had to call `Xkb…`.

**Examples**

```json
"AC01"
```

```json
"LSGT"
```

```json
"KP1"
```

**Invalid examples**

Rejected: a key name has at most 4 characters.

```json
"ABCDE"
```

Rejected: a key name is written without the angle brackets.

```json
"<AC01>"
```

### `targets.xkb.keys.*.type`

The key type of the position's key: a stock type of targets/xkb.md §3 or a yakbd type YAKBD_<levels> (rule keyType).

- **Type:** string, one of `"ONE_LEVEL"`, `"TWO_LEVEL"`, `"ALPHABETIC"`, `"FOUR_LEVEL"`, `"CTRL+ALT"`, `"FOUR_LEVEL_ALPHABETIC"`, `"FOUR_LEVEL_SEMIALPHABETIC"`, `"FOUR_LEVEL_PLUS_LOCK"`, `"EIGHT_LEVEL"`, `"EIGHT_LEVEL_ALPHABETIC"`, `"EIGHT_LEVEL_SEMIALPHABETIC"` or string
- **Required:** no
- **One of:**
  - string, one of `"ONE_LEVEL"`, `"TWO_LEVEL"`, `"ALPHABETIC"`, `"FOUR_LEVEL"`, `"CTRL+ALT"`, `"FOUR_LEVEL_ALPHABETIC"`, `"FOUR_LEVEL_SEMIALPHABETIC"`, `"FOUR_LEVEL_PLUS_LOCK"`, `"EIGHT_LEVEL"`, `"EIGHT_LEVEL_ALPHABETIC"`, `"EIGHT_LEVEL_SEMIALPHABETIC"` — A stock key type of xkeyboard-config that the build uses (targets/xkb.md §3).
  - string; matches `^YAKBD_[1-8]{8}([1-8]{8})?$` — A yakbd key type: YAKBD_ and the level of each of the 8 (or 16, with LevelFive) states, with Lock always consumed (targets/xkb.md §3).
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types)

The XKB key type of the position's key, which maps each state (Shift, Lock, LevelThree, LevelFive) to a level.

- Default (rule `keyType`): the first stock type of `targets/xkb.md` §3 that gives every state its output; when none fits, the closest one (`xkb.capsLockNotExpressible`), or with `customTypes` a yakbd type. Reported as `xkbDefault.keyType`.
- A yakbd type is `YAKBD_` and one level digit 1–8 per state: 8 digits, or 16 with LevelFive. Writing one reports `xkb.customKeyType`.
- A pinned type that does not give some state its output reports `xkb.keyTypeNotExact`.
- Does not apply to `numLock` positions with a keypad keysym, which always get `KEYPAD`.

**Examples**

```json
"FOUR_LEVEL_SEMIALPHABETIC"
```

```json
"CTRL+ALT"
```

```json
"YAKBD_12213434"
```

```json
"YAKBD_1221343456657878"
```

**Invalid examples**

Rejected: KEYPAD is not a type a file can pin.

```json
"KEYPAD"
```

Rejected: a yakbd type has levels 1–8 only.

```json
"YAKBD_12345679"
```

Rejected: a yakbd type has 8 or 16 level digits.

```json
"YAKBD_123412341234"
```

Rejected: stock type names are upper case.

```json
"four_level"
```

### `targets.xkb.customTypes`

With true, a key no stock type fits gets a yakbd key type, installed with the layout (needs libxkbcommon 1.13, or a types option on X11). Default false (rule keyType).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation)

What rule `keyType` does for a key no stock type fits.

- `false` (the default): the stock type that gives the most states their output, and `xkb.capsLockNotExpressible`.
- `true`: a yakbd type, written to `xkb/types/<symbolsName>-types` with a `rules/evdev.post` rule set. It reports `xkb.customKeyType`. libxkbcommon reads `.post` rules since 1.13; older versions and `xkbcomp` without the types fall back to another type. More than 8 levels: `xkb.tooManyLevels`.
- A pinned yakbd type in `keys.<p>.type` is written whatever this says.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: customTypes is a JSON boolean.

```json
"true"
```

### `targets.xkb.modifiers`

Which components shift XKB levels: levelThree (ISO_Level3_Shift) and levelFive (ISO_Level5_Shift).

- **Type:** object with `levelThree`, `levelFive`
- **Required:** no
- **Members:** [`levelThree`](#targetsxkbmodifierslevelthree), [`levelFive`](#targetsxkbmodifierslevelfive)
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types)

Which components (SPEC §7) are XKB's level shifts. A layer that needs a custom `held` component other than these two reports `xkb.modifierUnmapped`. A layer that needs Control, or an Alt component that is not the level-3 shift, is left out (`xkb.controlAltLayerDropped`).

**Examples**

```json
{ "levelThree": "altR" }
```

```json
{ "levelThree": "altR", "levelFive": "lvl5" }
```

**Invalid examples**

Rejected: modifiers has only levelThree and levelFive.

```json
{ "levelFour": "altR" }
```

Rejected: a component name holds only letters and digits.

```json
{ "levelThree": "alt r" }
```

### `targets.xkb.modifiers.levelThree`

The component that is the level-3 shift (ISO_Level3_Shift): altR, alt or a custom held component (rule levelThree).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

The component (SPEC §7) whose keys type `ISO_Level3_Shift`.

- Default (rule `levelThree`): `altR`, the right Alt key (AltGr). Reported as `xkbDefault.levelThree`.
- `altR`: `<RALT>` is the shift; `alt`: `<LALT>` and `<RALT>` both are; a custom `held` component: each of its positions is.
- The shift keys are written only when a compiled layer uses the component. A layer with an Alt component other than this one is left out (`xkb.controlAltLayerDropped`).
- Must be `altR`, `alt` or a `held` component of `customModifiers` (SPEC §19 item 1).

**Examples**

```json
"altR"
```

```json
"alt"
```

```json
"iso3"
```

**Invalid examples**

Rejected: a component name holds only letters and digits.

```json
"alt-r"
```

Rejected: a component name is not empty.

```json
""
```

### `targets.xkb.modifiers.levelFive`

The component that is the level-5 shift (ISO_Level5_Shift): altR, alt or a custom held component. No default: without it, no level 5.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §3 Modifiers, levels and key types](../targets/xkb.md#3-modifiers-levels-and-key-types), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

The component (SPEC §7) whose keys type `ISO_Level5_Shift`, which works like the level-3 shift.

- No default rule: without it the build has no LevelFive and at most 8 states.
- `altR`: `<RALT>` is the shift; `alt`: `<LALT>` and `<RALT>` both are; a custom `held` component: each of its positions is. It must be one of these (SPEC §19 item 1).
- With it, and a compiled layer that uses it, the build has 16 states, and yakbd types have 16 digits.

**Examples**

```json
"lvl5"
```

```json
"altR"
```

```json
"alt"
```

**Invalid examples**

Rejected: a component name holds only letters and digits.

```json
"level_5"
```

Rejected: a component name starts with a letter.

```json
"5th"
```

### `targets.xkb.deadKeys`

The dead_* keysym per dead key, by dead-key id (rule deadKeysym).

- **Type:** map from [`Id`](types.md#id-type) to object with `keysym`
- **Required:** no
- **Each value:** [`*`](#targetsxkbdeadkeys-each-value)
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §4 Dead keys](../targets/xkb.md#4-dead-keys), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Pins of the keysyms of dead keys, by dead-key id. A dead key not listed gets its keysym by rule `deadKeysym`. Only dead keys that a key types need one.

- Every key is a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).

**Example**

```json
{ "acute": { "keysym": "dead_acute" }, "ring": { "keysym": "dead_abovering" } }
```

**Invalid examples**

Rejected: a dead-key keysym starts with dead_.

```json
{ "acute": { "keysym": "acute" } }
```

Rejected: a dead-key entry has only keysym.

```json
{ "acute": { "state": "acute" } }
```

Rejected: each key is a DeadKeyId, without spaces.

```json
{ "dead acute": { "keysym": "dead_acute" } }
```

### `targets.xkb.deadKeys.*` (each value)

The XKB data of one dead key: its dead_* keysym.

- **Type:** object with `keysym`
- **Members:** [`keysym`](#targetsxkbdeadkeyskeysym)

### `targets.xkb.deadKeys.*.keysym`

The dead_* keysym that the dead key's keys type and its Compose sequences start with (rule deadKeysym).

- **Type:** string
- **Rules:** matches `^dead_[A-Za-z0-9_]{1,40}$`
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §4 Dead keys](../targets/xkb.md#4-dead-keys)

The `dead_*` keysym of the dead key: the level of every key that is this dead key, and the first keysym of its Compose sequences.

- Default (rule `deadKeysym`), in ascending id order, the first not already taken: `dead_` + the id when that is a dead keysym of `targets/xkb.md` §4; else the keysym of the dead key's `spacing` (§4 table); else the first free spare (`dead_lowline`, `dead_aboveverticalline`, `dead_belowverticalline`, `dead_longsolidusoverlay`). None left: `xkb.deadKeysymMissing`. Reported as `xkbDefault.deadKeysym`.
- `dead_` and 1–40 letters, digits or `_`. Two dead keys with one keysym report `xkb.deadKeysymDuplicate` (error).

**Examples**

```json
"dead_acute"
```

```json
"dead_lowline"
```

**Invalid examples**

Rejected: a dead-key keysym starts with dead_.

```json
"acute"
```

Rejected: a dead-key keysym has a name after dead_.

```json
"dead_"
```

Rejected: the prefix is dead_ in lower case.

```json
"Dead_acute"
```

### `targets.xkb.compose`

The Compose file of the build: whether it is written and whether it includes the system's sequences (rule compose).

- **Type:** object with `write`, `includeLocale`
- **Required:** no
- **Members:** [`write`](#targetsxkbcomposewrite), [`includeLocale`](#targetsxkbcomposeincludelocale)
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §4 Dead keys](../targets/xkb.md#4-dead-keys), [targets/xkb §5 Files and installation](../targets/xkb.md#5-files-and-installation)

The Compose file that carries the dead-key sequences (a keymap holds only the dead keysyms). It is per user, not per layout: its sequences apply in every layout the user selects, and the install script adds them in marked blocks.

- Default (rule `compose`): written when the file has dead keys, starting with `include "%L"`.
- Every build with dead keys reports `xkb.deadKeyStacks`: some stacks do not read the Compose file.

**Examples**

```json
{ "write": true, "includeLocale": true }
```

```json
{ "write": false }
```

**Invalid examples**

Rejected: compose has only write and includeLocale.

```json
{ "file": "x" }
```

Rejected: write is a JSON boolean.

```json
{ "write": "yes" }
```

### `targets.xkb.compose.write`

Whether the build writes a Compose file with the dead-key sequences. Default: when the file has dead keys.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §4 Dead keys](../targets/xkb.md#4-dead-keys)

`true`: the build writes `compose/<symbolsName>.XCompose` with the sequences of the dead keys. Default (rule `compose`): `true` when the file has dead keys, else `false`. Reported as `xkbDefault.compose`.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: write is a JSON boolean.

```json
1
```

### `targets.xkb.compose.includeLocale`

Whether the Compose file starts with include "%L", which keeps the system's sequences for the locale. Default true.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb), [targets/xkb §1 Rule index](../targets/xkb.md#1-rule-index), [targets/xkb §4 Dead keys](../targets/xkb.md#4-dead-keys)

`true` (the default, rule `compose`): the Compose file starts with `include "%L"`. A user Compose file replaces the system's file for the locale, so without the include every other layout of the user loses its dead keys. With it, the system's sequences for the same dead keysyms also apply (`xkb.systemComposeSequences`).

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: includeLocale is a JSON boolean.

```json
"true"
```

### `targets.xkb.onLoss`

The loss policy of XKB builds, applied before the file-wide onLoss (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/xkb §0 Principles](../targets/xkb.md#0-principles)

Policies for the loss kinds and defaulted choices of XKB builds and imports. A kind is looked up here first, then in the file-wide `onLoss`, then by its `xkb.*` wildcard here and there, then the `default`s, then its default policy (SPEC §17.2).

- The kinds are `xkb.*` (SPEC §17.3) and `xkbDefault.<rule>` (the rule index of `targets/xkb.md`, default policy `accept`). `"xkbDefault.*": "error"` makes the file fully explicit.
- `xkb.malformed` is fatal whatever the file says.

**Examples**

```json
{ "kinds": { "xkb.customKeyType": "accept", "xkb.deadKeyStacks": "accept" } }
```

```json
{ "default": "warning", "kinds": { "xkbDefault.*": "error" } }
```

**Invalid examples**

Rejected: xkb.keyTypeMissing is not a loss kind.

```json
{ "kinds": { "xkb.keyTypeMissing": "accept" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "kinds": { "xkb.customKeyType": "ignore" } }
```
