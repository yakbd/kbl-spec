# `deadKeys` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §10 deadKeys](../SPEC.md#10-deadkeys)) is the normative text: where the two differ, the specification wins.

Dead keys and their tables.

## Example

[`examples/reference/dead-keys.kbl.json`](../examples/reference/dead-keys.kbl.json) is a complete, valid file; the lines of `deadKeys` are marked. Reference example for deadKeys: an acute dead key with an entry for space and a key-cap display, chained to a double-acute dead key when pressed twice; a circumflex that emits both texts when nothing matches (the default) and a grave that emits only the next text.

```json {33-99}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "fr-t-k0-kbldead",
    "name": "Dead keys (example)",
    "license": "MIT-0",
    "description": "Reference example for deadKeys: an acute dead key with an entry for space and a key-cap display, chained to a double-acute dead key when pressed twice; a circumflex that emits both texts when nothing matches (the default) and a grave that emits only the next text."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "Quote": {
      "scanCode": "28"
    },
    "BracketLeft": {
      "scanCode": "1A"
    },
    "Backquote": {
      "scanCode": "29"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "name": "ACUTE ACCENT",
      "entries": [
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": " ",
          "result": "´"
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": {
            "deadKey": "doubleAcute"
          }
        }
      ],
      "display": "◌\u0301"
    },
    "doubleAcute": {
      "spacing": "˝",
      "name": "DOUBLE ACUTE ACCENT",
      "entries": [
        {
          "base": "o",
          "result": "ő"
        }
      ],
      "noMatch": "emitSpacing"
    },
    "circumflex": {
      "spacing": "^",
      "entries": [
        {
          "base": "e",
          "result": "ê"
        },
        {
          "base": "a",
          "result": "â"
        }
      ]
    },
    "grave": {
      "spacing": "`",
      "entries": [
        {
          "base": "e",
          "result": "è"
        }
      ],
      "noMatch": "emitText"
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
          "KeyO": "o",
          "Quote": {
            "deadKey": "acute"
          },
          "BracketLeft": {
            "deadKey": "circumflex"
          },
          "Backquote": {
            "deadKey": "grave"
          },
          "Space": " "
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "dead keys"
      },
      "suites": [
        {
          "name": "compose",
          "tests": [
            {
              "name": "acute e",
              "steps": [
                {
                  "keystroke": {
                    "position": "Quote"
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyE"
                  }
                },
                {
                  "check": "é"
                }
              ]
            },
            {
              "name": "acute twice, then o",
              "steps": [
                {
                  "keystroke": {
                    "position": "Quote"
                  }
                },
                {
                  "keystroke": {
                    "position": "Quote"
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyO"
                  }
                },
                {
                  "check": "ő"
                }
              ]
            },
            {
              "name": "no match emits both",
              "steps": [
                {
                  "keystroke": {
                    "position": "BracketLeft"
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyO"
                  }
                },
                {
                  "check": "^o"
                }
              ]
            },
            {
              "name": "emitText",
              "steps": [
                {
                  "keystroke": {
                    "position": "Backquote"
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyA"
                  }
                },
                {
                  "check": "a"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## Contents

- [`deadKeys`](#deadkeys)
  - [`deadKeys.*`](#deadkeys-each-value)
    - [`deadKeys.*.spacing`](#deadkeysspacing)
    - [`deadKeys.*.name`](#deadkeysname)
    - [`deadKeys.*.entries`](#deadkeysentries)
      - [`deadKeys.*.entries[]`](#deadkeysentries-each-item)
        - [`deadKeys.*.entries[].base`](#deadkeysentriesbase)
        - [`deadKeys.*.entries[].result`](#deadkeysentriesresult)
    - [`deadKeys.*.noMatch`](#deadkeysnomatch)
    - [`deadKeys.*.display`](#deadkeysdisplay)

## Fields

### `deadKeys`

Dead keys by DeadKeyId (SPEC §10).

- **Type:** map from [`Id`](types.md#id-type) to object
- **Required:** no
- **Each value:** [`*`](#deadkeys-each-value)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

The dead keys, an object from DeadKeyId to DeadKey. Bindings `{"deadKey": id}`, keys' `deadKey`, entries' bases and results, and target sections refer to them by id.

**Example**

```json
{ "acute": { "spacing": "´", "entries": [{ "base": "e", "result": "é" }] } }
```

**Invalid example**

Rejected: deadKeys is an object by id, not an array.

```json
[{ "spacing": "´", "entries": [] }]
```

### `deadKeys.*` (each value)

A dead key (SPEC §10): its spacing text, composition table and no-match behaviour.

- **Type:** object
- **Members:** [`spacing`](#deadkeysspacing), [`name`](#deadkeysname), [`entries`](#deadkeysentries), [`noMatch`](#deadkeysnomatch), [`display`](#deadkeysdisplay)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

A dead key: pressing it makes it pending, and the next input is looked up in its `entries` (SPEC §14.2). This model is the only dead-key model of the format; every target builds its native form from it (D110), and a target section adds only what its form needs beyond it (such as the Windows dead character).

**Examples**

```json
{ "spacing": "´", "entries": [{ "base": "e", "result": "é" }, { "base": "E", "result": "É" }] }
```

```json
{
  "spacing": "^",
  "name": "CIRCUMFLEX",
  "entries": [{ "base": "a", "result": "â" }],
  "noMatch": "emitText"
}
```

**Invalid examples**

Rejected: a dead key needs spacing.

```json
{ "entries": [] }
```

Rejected: a dead key needs entries, even an empty list.

```json
{ "spacing": "´" }
```

### `deadKeys.*.spacing`

What the dead key stands for when it does not combine; emitted by emitBoth and emitSpacing.

- **Type:** [`TextOrUnits`](types.md#textorunits-type)
- **Required:** yes
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

What the dead key stands for when it does not combine: emitted by `noMatch` `emitBoth` and `emitSpacing`, and shown on the key cap unless `display` says otherwise. On Windows it is also the dead character by default (`targets/windows.md` §8). Required. A Text, or CodeUnits for a value only Windows can emit.

**Examples**

```json
"´"
```

```json
"^"
```

```json
"˝"
```

### `deadKeys.*.name`

The dead key's name (Windows dead-key names, .klc KEYNAME_DEAD).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

The dead key's name as a user interface shows it (Windows dead-key names, `.klc` `KEYNAME_DEAD`).

**Examples**

```json
"ACUTE ACCENT"
```

```json
"CIRCUMFLEX"
```

### `deadKeys.*.entries`

The composition table, in order; the first entry whose base matches wins. May be empty.

- **Type:** array of object with `base`, `result`
- **Required:** yes
- **Each item:** [`[]`](#deadkeysentries-each-item)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

The composition table, in order: the first entry whose `base` equals the next input wins (SPEC §14.2). Required, but may be empty (a dead key whose every input takes `noMatch`).

**Examples**

```json
[{ "base": "e", "result": "é" }, { "base": "a", "result": "á" }]
```

```json
[]
```

**Invalid example**

Rejected: entries is an array of {base, result}.

```json
{ "e": "é" }
```

### `deadKeys.*.entries[]` (each item)

A dead-key table entry (SPEC §10): a base input and its result.

- **Type:** object with `base`, `result`
- **Members:** [`base`](#deadkeysentriesbase), [`result`](#deadkeysentriesresult)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

One composition of a dead key: when `base` is the next input while the dead key is pending, `result` happens. The first entry with a matching base wins; a later entry with the same base is unreachable (`general.duplicateDeadKeyEntry`).

**Examples**

```json
{ "base": "e", "result": "é" }
```

```json
{ "base": { "deadKey": "acute" }, "result": "´" }
```

```json
{ "base": " ", "result": "´" }
```

**Invalid examples**

Rejected: an entry needs a result.

```json
{ "base": "e" }
```

Rejected: an entry is {"base": …, "result": …}, not a map.

```json
{ "e": "é" }
```

### `deadKeys.*.entries[].base`

The input that composes: the text a key produced, another dead key, or code units.

- **Type:** [`Text`](types.md#text-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or [`CodeUnits`](types.md#codeunits-type)
- **Required:** yes
- **One of:**
  - [`Text`](types.md#text-type)
  - [`DeadKeyRef`](types.md#deadkeyref-type)
  - [`CodeUnits`](types.md#codeunits-type)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

The input that composes: the text a key event produced (exact match, after Caps Lock has been applied), `{"deadKey": id}` for another dead key pressed while this one is pending, or CodeUnits. A base of U+0008 matches the backspace action (SPEC §14.2).

**Examples**

```json
"e"
```

```json
"E"
```

```json
{ "deadKey": "acute" }
```

```json
" "
```

### `deadKeys.*.entries[].result`

The result: emitted text of any length, a chained dead key that becomes pending, or code units.

- **Type:** [`Text`](types.md#text-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or [`CodeUnits`](types.md#codeunits-type)
- **Required:** yes
- **One of:**
  - [`Text`](types.md#text-type)
  - [`DeadKeyRef`](types.md#deadkeyref-type)
  - [`CodeUnits`](types.md#codeunits-type)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

What the composition gives: a Text of any length is emitted; `{"deadKey": id}` makes that dead key pending instead (chained dead keys, any depth, cycles allowed); or CodeUnits.

**Examples**

```json
"é"
```

```json
"É"
```

```json
{ "deadKey": "acute-dot" }
```

### `deadKeys.*.noMatch`

What happens when the next input has no entry: emitBoth (default), emitText, emitSpacing or emitNothing.

- **Type:** string, one of `"emitBoth"`, `"emitText"`, `"emitSpacing"`, `"emitNothing"`
- **Required:** no
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

What happens when the next input has no entry (SPEC §14.2): `emitBoth` (the default) emits the spacing text, then the input; `emitText` only the input; `emitSpacing` only the spacing text; `emitNothing` nothing. Either way the dead key is no longer pending; a dead key pressed as the input stands for its spacing text and does not become pending.

**Examples**

```json
"emitBoth"
```

```json
"emitNothing"
```

**Invalid example**

Rejected: the values are emitBoth, emitText, emitSpacing and emitNothing.

```json
"both"
```

### `deadKeys.*.display`

Key-cap text when it should differ from spacing.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

The text shown on the dead key's key cap when it should differ from `spacing`.

**Examples**

```json
"◌\u0301"
```

```json
"´"
```
