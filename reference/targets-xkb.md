# `targets.xkb` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.5 targets.xkb](../SPEC.md#165-targetsxkb)) is the normative text: where the two differ, the specification wins.

The Linux (XKB and Compose) build options of a layout. The target's build rules: [targets/xkb.md](../targets/xkb.md).

## Example

*No example yet: `examples/reference/targets-xkb.kbl.json`.*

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

Linux XKB build choices (SPEC §16.5, targets/xkb.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.xkb.symbolsName`](#targetsxkbsymbolsname), [`targets.xkb.variant`](#targetsxkbvariant), [`targets.xkb.description`](#targetsxkbdescription), [`targets.xkb.shortDescription`](#targetsxkbshortdescription), [`targets.xkb.languages`](#targetsxkblanguages), [`targets.xkb.characters`](#targetsxkbcharacters), [`targets.xkb.keys`](#targetsxkbkeys), [`targets.xkb.customTypes`](#targetsxkbcustomtypes), [`targets.xkb.modifiers`](#targetsxkbmodifiers), [`targets.xkb.deadKeys`](#targetsxkbdeadkeys), [`targets.xkb.compose`](#targetsxkbcompose), [`targets.xkb.onLoss`](#targetsxkbonloss)

### `targets.xkb.symbolsName`

The symbols file name and the layout name in rules/evdev.xml (rule symbolsName).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9_-]{0,63}$`
- **Required:** no

### `targets.xkb.variant`

The section name: basic (default) is the file's default section and a layout of its own; any other name is a variant of the layout symbolsName (rule variant).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9_-]{0,63}$`
- **Required:** no

### `targets.xkb.description`

The layout's name: name[Group1] and the registry's <description> (rule description).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.xkb.shortDescription`

The registry's <shortDescription>, the short label of the layout (rule shortDescription).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,16}$`
- **Required:** no

### `targets.xkb.languages`

The registry's <languageList>, three-letter codes; no default (none written).

- **Type:** array of string
- **Rules:** at least 1 item; no item twice; each item matches `^[a-z]{3}$`
- **Required:** no
- **Items:** string — An ISO 639-2 or 639-3 language code.

### `targets.xkb.characters`

How characters are written in the symbols file: keysym names and Uxxxx (any libxkbcommon, xkbcomp) or UTF-8 strings (libxkbcommon 1.9 and later only) (rule characters).

- **Type:** string, one of `"keysyms"`, `"utf8"`
- **Required:** no

### `targets.xkb.keys`

XKB data per position.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyName`, `type`
- **Required:** no
- **Members:** [`targets.xkb.keys.*`](#targetsxkbkeys-each-value)

### `targets.xkb.keys.*` (each value)

XKB data of one position.

- **Type:** object with `keyName`, `type`
- **Members:** [`targets.xkb.keys.*.keyName`](#targetsxkbkeyskeyname), [`targets.xkb.keys.*.type`](#targetsxkbkeystype)

### `targets.xkb.keys.*.keyName`

The XKB key name, without the angle brackets (rule keyName).

- **Type:** string
- **Rules:** matches `^[0-9A-Za-z_+-]{1,4}$`
- **Required:** no

### `targets.xkb.keys.*.type`

The key type of this key (rule keyType).

- **Type:** string, one of `"ONE_LEVEL"`, `"TWO_LEVEL"`, `"ALPHABETIC"`, `"FOUR_LEVEL"`, `"CTRL+ALT"`, `"FOUR_LEVEL_ALPHABETIC"`, `"FOUR_LEVEL_SEMIALPHABETIC"`, `"FOUR_LEVEL_PLUS_LOCK"`, `"EIGHT_LEVEL"`, `"EIGHT_LEVEL_ALPHABETIC"`, `"EIGHT_LEVEL_SEMIALPHABETIC"` or string
- **Required:** no
- **One of:**
  - string, one of `"ONE_LEVEL"`, `"TWO_LEVEL"`, `"ALPHABETIC"`, `"FOUR_LEVEL"`, `"CTRL+ALT"`, `"FOUR_LEVEL_ALPHABETIC"`, `"FOUR_LEVEL_SEMIALPHABETIC"`, `"FOUR_LEVEL_PLUS_LOCK"`, `"EIGHT_LEVEL"`, `"EIGHT_LEVEL_ALPHABETIC"`, `"EIGHT_LEVEL_SEMIALPHABETIC"` — A stock key type of xkeyboard-config (targets/xkb.md §3).
  - string; matches `^YAKBD_[1-8]{8}([1-8]{8})?$` — A yakbd key type: YAKBD_ and the level of each of the 8 (or 16, with LevelFive) states, Lock always consumed (targets/xkb.md §3).

### `targets.xkb.customTypes`

true: a key no stock type fits gets a yakbd key type, installed with the layout (needs libxkbcommon 1.13 or a types option on X11); default false (rule keyType).

- **Type:** boolean
- **Required:** no

### `targets.xkb.modifiers`

Which components shift XKB levels.

- **Type:** object with `levelThree`, `levelFive`
- **Required:** no
- **Members:** [`targets.xkb.modifiers.levelThree`](#targetsxkbmodifierslevelthree), [`targets.xkb.modifiers.levelFive`](#targetsxkbmodifierslevelfive)

### `targets.xkb.modifiers.levelThree`

The component that is the level-3 shift: altR, alt or a custom held component (rule levelThree).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no

### `targets.xkb.modifiers.levelFive`

The component that is the level-5 shift: a custom held component or altR; no default (no level 5).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no

### `targets.xkb.deadKeys`

XKB data per dead key.

- **Type:** map from string to object with `keysym`
- **Required:** no
- **Members:** [`targets.xkb.deadKeys.*`](#targetsxkbdeadkeys-each-value)

### `targets.xkb.deadKeys.*` (each value)

XKB data of one dead key.

- **Type:** object with `keysym`
- **Members:** [`targets.xkb.deadKeys.*.keysym`](#targetsxkbdeadkeyskeysym)

### `targets.xkb.deadKeys.*.keysym`

The dead_* keysym the dead key's key types (rule deadKeysym).

- **Type:** string
- **Rules:** matches `^dead_[A-Za-z0-9_]{1,40}$`
- **Required:** no

### `targets.xkb.compose`

The Compose file of the build (rule compose).

- **Type:** object with `write`, `includeLocale`
- **Required:** no
- **Members:** [`targets.xkb.compose.write`](#targetsxkbcomposewrite), [`targets.xkb.compose.includeLocale`](#targetsxkbcomposeincludelocale)

### `targets.xkb.compose.write`

Write a Compose file with the dead-key sequences (default: when the file has dead keys).

- **Type:** boolean
- **Required:** no

### `targets.xkb.compose.includeLocale`

Start the Compose file with include "%L", keeping the system sequences (default true).

- **Type:** boolean
- **Required:** no

### `targets.xkb.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
