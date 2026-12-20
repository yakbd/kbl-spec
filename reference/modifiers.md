# `customModifiers` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)) is the normative text: where the two differ, the specification wins.

Modifier and lock components beyond the built-in ones.

## Example

[`examples/reference/modifiers.kbl.json`](../examples/reference/modifiers.kbl.json) is a complete, valid file; the lines of `customModifiers` are marked. Reference example for modifier sets and customModifiers: AltGr written as two sets of one layer, a held custom component (level5) and a lock (kana) without fallback; the positions that operate modifiers have no bindings.

```json {36-51}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "ja-t-k0-kblmod",
    "name": "Custom modifiers (example)",
    "license": "MIT-0",
    "description": "Reference example for modifier sets and customModifiers: AltGr written as two sets of one layer, a held custom component (level5) and a lock (kana) without fallback; the positions that operate modifiers have no bindings."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "AltRight": {
      "scanCode": "E038"
    },
    "ControlLeft": {
      "scanCode": "1D"
    },
    "AltLeft": {
      "scanCode": "38"
    },
    "IntlBackslash": {
      "scanCode": "56"
    },
    "KanaMode": {
      "scanCode": "70"
    }
  },
  "customModifiers": {
    "level5": {
      "kind": "held",
      "positions": [
        "IntlBackslash"
      ],
      "description": "Fifth-level shift on the ISO key."
    },
    "kana": {
      "kind": "lock",
      "positions": [
        "KanaMode"
      ],
      "fallback": false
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
          "KeyK": "k"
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
          "KeyK": "K"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "ctrl",
            "alt"
          ],
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyA": "æ"
        }
      },
      {
        "id": "level5",
        "modifiers": [
          [
            "level5"
          ]
        ],
        "bindings": {
          "KeyA": "α"
        }
      },
      {
        "id": "kana",
        "modifiers": [
          [
            "kana"
          ]
        ],
        "bindings": {
          "KeyA": "ち",
          "KeyK": "の"
        }
      }
    ]
  }
}
```

## Contents

- [`customModifiers`](#custommodifiers)
  - [`customModifiers.*`](#custommodifiers-each-value)
    - [`customModifiers.*.kind`](#custommodifierskind)
    - [`customModifiers.*.positions`](#custommodifierspositions)
    - [`customModifiers.*.fallback`](#custommodifiersfallback)
    - [`customModifiers.*.description`](#custommodifiersdescription)

## Fields

### `customModifiers`

Custom modifier components by name (SPEC §7.2).

- **Type:** map from string to object
- **Rules:** names match `^[A-Za-z][A-Za-z0-9]{0,31}$`; no name is one of `"none"`, `"other"`, `"shift"`, `"ctrl"`, `"ctrlL"`, `"ctrlR"`, `"alt"`, `"altL"`, `"altR"`, `"caps"`
- **Required:** no
- **Each value:** [`*`](#custommodifiers-each-value)
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

Further modifier components, an object from component name to CustomModifier. A name is an ASCII letter followed by up to 31 letters or digits, and MUST NOT be a built-in component (`shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps`, `none`, `other`).

**Example**

```json
{
  "kana": { "kind": "lock", "positions": ["KanaMode"] },
  "level5": { "kind": "held", "positions": ["IntlBackslash"] }
}
```

**Invalid example**

Rejected: caps is built in and cannot be redefined.

```json
{ "caps": { "kind": "lock", "positions": ["CapsLock"] } }
```

**Names of the map**

```json
"kana"
```

```json
"level5"
```

```json
"fn"
```

Rejected as a name: a built-in component name cannot be redefined.

```json
"shift"
```

Rejected as a name: a component name has letters and digits only.

```json
"level_5"
```

### `customModifiers.*` (each value)

A custom modifier component (SPEC §7.2): held or lock, and the positions that operate it.

- **Type:** object
- **Members:** [`kind`](#custommodifierskind), [`positions`](#custommodifierspositions), [`fallback`](#custommodifiersfallback), [`description`](#custommodifiersdescription)
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

A modifier component beyond the built-in ones: `held` (active while held, like Shift) or `lock` (toggled, like Caps Lock), operated by its `positions`. Its name, the key in `customModifiers`, can then be used in modifier sets like a built-in component. CLDR cannot express custom modifiers: a CLDR writer reports `cldr.customModifierDropped`.

**Examples**

```json
{ "kind": "held", "positions": ["AltRight"] }
```

```json
{ "kind": "lock", "positions": ["KanaMode"], "fallback": false }
```

**Invalid examples**

Rejected: a custom modifier needs a kind.

```json
{ "positions": ["CapsLock"] }
```

Rejected: positions is an array.

```json
{ "kind": "lock", "positions": "CapsLock" }
```

### `customModifiers.*.kind`

held: active while one of its positions is held (like Shift); lock: toggled by a press (like Caps Lock).

- **Type:** string, one of `"held"`, `"lock"`
- **Required:** yes
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

`held`: the component is active while one of its positions is held, like Shift. `lock`: each press of one of its positions toggles it, like Caps Lock. Required.

**Examples**

```json
"held"
```

```json
"lock"
```

**Invalid example**

Rejected: the kinds are held and lock.

```json
"toggle"
```

### `customModifiers.*.positions`

The positions that operate the component; at least one, each once.

- **Type:** array of [`PositionId`](types.md#positionid-type)
- **Rules:** at least 1 item; no item twice
- **Required:** yes
- **Items:** [`PositionId`](types.md#positionid-type)
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

The positions that operate the component. A position may operate one `held` and one `lock` component at once (the Japanese Kana key). A position that operates a modifier produces no text: a binding on it is a fatal error (`general.bindingOnModifier`). Each position must be defined (`general.unresolvedReference`).

**Examples**

```json
["CapsLock"]
```

```json
["AltRight", "IntlRo"]
```

**Invalid examples**

Rejected: a custom modifier has at least one position.

```json
[]
```

Rejected: each position is listed once.

```json
["CapsLock", "CapsLock"]
```

### `customModifiers.*.fallback`

lock only: with the lock on and no binding in the matched layer, resolve again without it (SPEC §9.3). Default true.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers), [SPEC §9.3 Resolution](../SPEC.md#93-resolution)

For a `lock` component only: with the lock on and no binding in the matched layer, resolve the key again without the lock (SPEC §9.3), as `settings.capsLockFallback` does for Caps Lock. Default `true`. Several active locks fall back in ascending name order, after Caps Lock. Set `false` for a lock that should type nothing on unlisted keys.

**Examples**

```json
false
```

```json
true
```

### `customModifiers.*.description`

Free text about the component.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

Free text about the custom modifier, for people reading the file.

**Example**

```json
"Kana lock on the Katakana/Hiragana key."
```
