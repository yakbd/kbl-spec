# `deadKeys` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §10 deadKeys](../SPEC.md#10-deadkeys)) is the normative text: where the two differ, the specification wins.

Dead keys and their tables.

## Examples

[`examples/reference/dead-keys.kbl.json`](../examples/reference/dead-keys.kbl.json) is a complete, valid file; the lines of `deadKeys` are marked. Reference example for deadKeys: an acute dead key with an entry for space and a key-cap display, chained to a double-acute dead key when pressed twice; a circumflex that emits both texts when nothing matches (the default) and a grave that emits only the next text.

```json {33-99}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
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

[`examples/reference/dead-keys-number-row.kbl.json`](../examples/reference/dead-keys-number-row.kbl.json) is a complete, valid file; the lines of `deadKeys` are marked. Reference example for deadKeys: AltGr+1 and AltGr+3 are dead keys for the numerator of a fraction, and the next digit is the denominator (0 means 10): AltGr+1 then 2 gives ½. Space gives the numerator as a superscript. Unicode has a one-character fraction for only some pairs; the others are written with superscript digits, U+2044 FRACTION SLASH and subscript digits (³⁄₇, three characters). Windows composes one character from one character only, so those results cannot be compiled for it (Windows build rules §8): onLoss makes windows.deadKeyResultUnencodable a warning (its default is error), and on Windows AltGr+3 then 7 types the dead key's character and the digit, ³7, as for a key with no entry. macOS and Linux type the whole result. The tests check only what every target types.

```json {33-90}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "en-t-k0-kblfrac",
    "name": "Fraction dead keys (example)",
    "license": "MIT-0",
    "description": "Reference example for deadKeys: AltGr+1 and AltGr+3 are dead keys for the numerator of a fraction, and the next digit is the denominator (0 means 10): AltGr+1 then 2 gives ½. Space gives the numerator as a superscript. Unicode has a one-character fraction for only some pairs; the others are written with superscript digits, U+2044 FRACTION SLASH and subscript digits (³⁄₇, three characters). Windows composes one character from one character only, so those results cannot be compiled for it (Windows build rules §8): onLoss makes windows.deadKeyResultUnencodable a warning (its default is error), and on Windows AltGr+3 then 7 types the dead key's character and the digit, ³7, as for a key with no entry. macOS and Linux type the whole result. The tests check only what every target types."
  },
  "positions": {
    "Digit1": {
      "scanCode": "02"
    },
    "Digit2": {
      "scanCode": "03"
    },
    "Digit3": {
      "scanCode": "04"
    },
    "Digit4": {
      "scanCode": "05"
    },
    "Digit7": {
      "scanCode": "08"
    },
    "Digit0": {
      "scanCode": "0B"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "deadKeys": {
    "num1": {
      "spacing": "¹",
      "name": "FRACTION ONE OVER",
      "entries": [
        {
          "base": "2",
          "result": "½"
        },
        {
          "base": "3",
          "result": "⅓"
        },
        {
          "base": "4",
          "result": "¼"
        },
        {
          "base": "7",
          "result": "⅐"
        },
        {
          "base": "0",
          "result": "⅒"
        },
        {
          "base": "1",
          "result": "¹⁄₁"
        },
        {
          "base": " ",
          "result": "¹"
        }
      ]
    },
    "num3": {
      "spacing": "³",
      "name": "FRACTION THREE OVER",
      "entries": [
        {
          "base": "4",
          "result": "¾"
        },
        {
          "base": "2",
          "result": "³⁄₂"
        },
        {
          "base": "7",
          "result": "³⁄₇"
        },
        {
          "base": " ",
          "result": "³"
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
          "Digit1": "1",
          "Digit2": "2",
          "Digit3": "3",
          "Digit4": "4",
          "Digit7": "7",
          "Digit0": "0",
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
          "Digit1": {
            "deadKey": "num1"
          },
          "Digit3": {
            "deadKey": "num3"
          }
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "fractions"
      },
      "suites": [
        {
          "name": "fractions",
          "tests": [
            {
              "name": "one half",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit1",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit2"
                  }
                },
                {
                  "check": "½"
                }
              ]
            },
            {
              "name": "one tenth",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit1",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit0"
                  }
                },
                {
                  "check": "⅒"
                }
              ]
            },
            {
              "name": "three quarters",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit3",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit4"
                  }
                },
                {
                  "check": "¾"
                }
              ]
            },
            {
              "name": "space gives the numerator",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit3",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Space"
                  }
                },
                {
                  "check": "³"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "onLoss": {
    "kinds": {
      "windows.deadKeyResultUnencodable": "warning"
    }
  },
  "targets": {
    "windows": {
      "registration": {
        "langId": "0409"
      }
    }
  }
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

A dead key: pressing it makes it pending, and the next input is looked up in its `entries` (SPEC §14.2). This model is the only dead-key model of the format. Every target builds its native form from it (D110), and a target section adds only what its form needs beyond it (such as the Windows dead character).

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

One composition of a dead key: when `base` is the next input while the dead key is pending, `result` happens. The first entry with a matching base wins, and a later entry with the same base is unreachable (`general.duplicateDeadKeyEntry`).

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

What happens when the next input has no entry (SPEC §14.2): `emitBoth` (the default) emits the spacing text, then the input; `emitText` only the input; `emitSpacing` only the spacing text; `emitNothing` nothing. In every case the dead key is no longer pending. A dead key pressed as the input stands for its spacing text and does not become pending.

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
