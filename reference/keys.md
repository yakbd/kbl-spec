# `keys` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §8 keys](../SPEC.md#8-keys)) is the normative text: where the two differ, the specification wins.

The bag of keys: what a key types and its touch gestures, referred to by layers.

## Examples

[`examples/reference/keys.kbl.json`](../examples/reference/keys.kbl.json) is a complete, valid file; the lines of `keys` are marked. Reference example for keys: outputs, a dead key, long press with its default and hint, multi-tap, a gap, widths and stretch, function keys, a layer switch, implied keys (a, s, n, space), and a hardware binding to a key of the bag.

```json {21-77}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "es-t-k0-kblkeys",
    "name": "Keys (example)",
    "license": "MIT-0",
    "description": "Reference example for keys: outputs, a dead key, long press with its default and hint, multi-tap, a gap, widths and stretch, function keys, a layer switch, implied keys (a, s, n, space), and a hardware binding to a key of the bag."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyN": {
      "scanCode": "31"
    },
    "Quote": {
      "scanCode": "28"
    }
  },
  "keys": {
    "e": {
      "output": "e",
      "longPressKeyIds": [
        "e-acute",
        "e-grave"
      ],
      "longPressDefaultKeyId": "e-acute",
      "hint": "é"
    },
    "e-acute": {
      "output": "é"
    },
    "e-grave": {
      "output": "è"
    },
    "n-tilde": {
      "output": "ñ"
    },
    "acute": {
      "deadKey": "acute"
    },
    "dot": {
      "output": ".",
      "multiTapKeyIds": [
        "comma"
      ]
    },
    "comma": {
      "output": ","
    },
    "spacer": {
      "gap": true,
      "width": 0.5
    },
    "bksp": {
      "function": "backspace",
      "width": 1.5
    },
    "enter": {
      "function": "enter",
      "width": 1.5
    },
    "toSymbols": {
      "layerId": "symbols",
      "width": 1.5
    },
    "toLetters": {
      "layerId": "base",
      "width": 1.5
    },
    "space": {
      "output": " ",
      "stretch": true,
      "width": 4
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "a",
          "result": "á"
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
          "KeyN": {
            "key": "n-tilde"
          },
          "Quote": {
            "deadKey": "acute"
          }
        }
      }
    ]
  },
  "touch": [
    {
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "spacer",
              "a",
              "s",
              "e",
              "n",
              "n-tilde",
              "acute",
              "bksp"
            ],
            [
              "toSymbols",
              "space",
              "dot",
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
              "bksp"
            ],
            [
              "toLetters",
              "space",
              "dot",
              "enter"
            ]
          ]
        }
      ]
    }
  ]
}
```

[`examples/reference/keys-ligature.kbl.json`](../examples/reference/keys-ligature.kbl.json) is a complete, valid file; the lines of `keys` are marked. Reference example for keys: one key types several characters. AltGr+' types a backtick and Shift+AltGr+' three backticks (a Markdown code fence), through the key fence of the bag. On Windows an output of 2 to 125 UTF-16 units becomes a WCH_LGTR cell with a ligature entry (Windows build rules §6); more than 16 units are reported as windows.ligatureTruncatedTyped. A dead key cannot compose from such an output unless the result keeps its other units (§8).

```json {10-14}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "en-t-k0-kbllgtr",
    "name": "Ligature key (example)",
    "license": "MIT-0",
    "description": "Reference example for keys: one key types several characters. AltGr+' types a backtick and Shift+AltGr+' three backticks (a Markdown code fence), through the key fence of the bag. On Windows an output of 2 to 125 UTF-16 units becomes a WCH_LGTR cell with a ligature entry (Windows build rules §6); more than 16 units are reported as windows.ligatureTruncatedTyped. A dead key cannot compose from such an output unless the result keeps its other units (§8)."
  },
  "keys": {
    "fence": {
      "output": "```"
    }
  },
  "positions": {
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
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
          "Quote": "'",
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
          "Quote": "`"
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
          "Quote": {
            "key": "fence"
          }
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "ligature"
      },
      "suites": [
        {
          "name": "fence",
          "tests": [
            {
              "name": "AltGr+'",
              "steps": [
                {
                  "keystroke": {
                    "position": "Quote",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "check": "`"
                }
              ]
            },
            {
              "name": "Shift+AltGr+'",
              "steps": [
                {
                  "keystroke": {
                    "position": "Quote",
                    "modifiers": [
                      "shift",
                      "altR"
                    ]
                  }
                },
                {
                  "check": "```"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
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

- [`keys`](#keys)
  - [`keys.*`](#keys-each-value)
    - [`keys.*.output`](#keysoutput)
    - [`keys.*.deadKey`](#keysdeadkey)
    - [`keys.*.gap`](#keysgap)
    - [`keys.*.width`](#keyswidth)
    - [`keys.*.stretch`](#keysstretch)
    - [`keys.*.layerId`](#keyslayerid)
    - [`keys.*.flickId`](#keysflickid)
    - [`keys.*.longPressKeyIds`](#keyslongpresskeyids)
      - [`keys.*.longPressKeyIds[]`](#keyslongpresskeyids-each-item)
    - [`keys.*.longPressDefaultKeyId`](#keyslongpressdefaultkeyid)
    - [`keys.*.multiTapKeyIds`](#keysmultitapkeyids)
      - [`keys.*.multiTapKeyIds[]`](#keysmultitapkeyids-each-item)
    - [`keys.*.function`](#keysfunction)
    - [`keys.*.hint`](#keyshint)

## Fields

### `keys`

CLDR's bag of keys by KeyId (SPEC §8).

- **Type:** map from [`Id`](types.md#id-type) to object
- **Required:** no
- **Each value:** [`*`](#keys-each-value)
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys)

CLDR's "bag of keys", an object from KeyId to Key. Touch rows, gestures, `displays` and hardware bindings `{"key": id}` refer to keys by id. Keys whose id is a single ASCII letter or digit, `space` or `gap` need no entry (implied keys).

**Example**

```json
{ "a-acute": { "output": "á" }, "shift": { "function": "shift", "layerId": "shift" } }
```

**Invalid example**

Rejected: a KeyId has no white space.

```json
{ "two words": { "output": "x" } }
```

### `keys.*` (each value)

A CLDR key (SPEC §8): an output or dead key with gestures and touch properties.

- **Type:** object
- **Rules:** needs at least one of `output`, `deadKey`, `gap`, `layerId`, `function`; never `output` and `deadKey` together
- **Members:** [`output`](#keysoutput), [`deadKey`](#keysdeadkey), [`gap`](#keysgap), [`width`](#keyswidth), [`stretch`](#keysstretch), [`layerId`](#keyslayerid), [`flickId`](#keysflickid), [`longPressKeyIds`](#keyslongpresskeyids), [`longPressDefaultKeyId`](#keyslongpressdefaultkeyid), [`multiTapKeyIds`](#keysmultitapkeyids), [`function`](#keysfunction), [`hint`](#keyshint)
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys)

An output definition with gestures and touch properties, CLDR's `key`. Touch rows always place keys, and hardware bindings may refer to them with `{"key": KeyId}`. A key needs at least one of `output`, `deadKey`, `gap`, `layerId` or `function`, and never both `output` and `deadKey`. A `gap` key has no member but `width`. Single characters `0`–`9`, `A`–`Z`, `a`–`z`, and `space` and `gap`, are **implied keys** when used without a definition (SPEC §8). A definition with such an id wins.

**Examples**

```json
{ "output": "a", "longPressKeyIds": ["a-acute"], "longPressDefaultKeyId": "a-acute", "hint": "á" }
```

```json
{ "function": "shift", "layerId": "shift", "multiTapKeyIds": ["capsLock"] }
```

```json
{ "gap": true, "width": 0.5 }
```

```json
{ "function": "backspace", "width": 1.5 }
```

**Invalid examples**

Rejected: a key has output or deadKey, not both.

```json
{ "output": "a", "deadKey": "acute" }
```

Rejected: a key needs output, deadKey, gap, layerId or function.

```json
{ "width": 2 }
```

Rejected: the width is at least 0.01.

```json
{ "output": "a", "width": 0 }
```

### `keys.*.output`

The text emitted when the key is pressed (CLDR key/@output); excludes deadKey.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys)

The text the key emits when pressed (CLDR `key/@output`), a MarkedText: plain text, or an array with markers and string variables. It goes through the dead-key machine and the transforms like any input (SPEC §14.2). A key has `output` or `deadKey`, not both.

**Examples**

```json
"a"
```

```json
"ŋ"
```

```json
["e", { "marker": "acute" }]
```

### `keys.*.deadKey`

The key is this dead key of `deadKeys` (SPEC §10); excludes output.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

The DeadKeyId of a dead key in `deadKeys`: pressing the key makes that dead key pending (SPEC §14.2). Excludes `output`. The id must be defined (`general.unresolvedReference`).

**Examples**

```json
"acute"
```

```json
"grave"
```

### `keys.*.gap`

true: the key is empty space of its width (CLDR key/@gap); excludes every member except width.

- **Type:** `true`
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys)

`true`: the key is an empty space of `width` in a touch row (CLDR `key/@gap`). It does nothing. A gap key has no member other than `width`. The implied key `gap` is such a key of width 1.

**Example**

```json
true
```

**Invalid example**

Rejected: gap is true or absent.

```json
false
```

### `keys.*.width`

Width in key units, 0.01–100, default 1 (CLDR key/@width).

- **Type:** number
- **Rules:** from 0.01 to 100
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §9.4 touch](../SPEC.md#94-touch)

The key's width in key units, from 0.01 to 100, default 1 (CLDR `key/@width`). In a touch layer the widest row fills the keyboard's width, so one key unit is that width divided by the widest row's total (SPEC §9.4).

**Examples**

```json
1.5
```

```json
0.5
```

```json
5
```

**Invalid examples**

Rejected: the width is at least 0.01.

```json
0
```

Rejected: the width is at most 100.

```json
101
```

### `keys.*.stretch`

true: a touch layout may stretch the key to fill its row (CLDR key/@stretch).

- **Type:** `true`
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §9.4 touch](../SPEC.md#94-touch)

`true`: in a touch row shorter than the widest one, the space left over goes to the row's `stretch` keys in proportion to their widths (SPEC §9.4; CLDR `key/@stretch`). The implied key `space` stretches.

**Example**

```json
true
```

**Invalid example**

Rejected: stretch is true or absent.

```json
false
```

### `keys.*.layerId`

Pressing switches the touch layout to this layer, after the output if any (CLDR key/@layerId).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §14.4 Touch](../SPEC.md#144-touch)

Pressing the key switches the touch layout to this layer, after emitting its output if it has one (CLDR `key/@layerId`). It is ignored on hardware. It must name a layer of the set whose rows place the key, and a key placed in several sets needs that layer in each (`general.unresolvedReference`, D266).

**Examples**

```json
"shift"
```

```json
"base"
```

```json
"symbols"
```

### `keys.*.flickId`

The key's flicks, a FlickId of `flicks` (CLDR key/@flickId).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §11.1 flicks](../SPEC.md#111-flicks)

The key's flicks: the FlickId of a Flick in `flicks` (SPEC §11.1; CLDR `key/@flickId`). The id must be defined (`general.unresolvedReference`).

**Example**

```json
"a-flicks"
```

### `keys.*.longPressKeyIds`

Long-press choices, in order (CLDR key/@longPressKeyIds).

- **Type:** array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#keyslongpresskeyids-each-item)
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §11.2 Long press and multi-tap](../SPEC.md#112-long-press-and-multi-tap)

The keys offered on a long press, in order (CLDR `key/@longPressKeyIds`). Releasing on a choice presses that key. The gestures of the keys named here are ignored (SPEC §11.2, §14.4). Each id must be a defined or implied key.

**Example**

```json
["a-acute", "a-grave", "a-ring"]
```

**Invalid example**

Rejected: write no longPressKeyIds rather than an empty list.

```json
[]
```

### `keys.*.longPressKeyIds[]` (each item)

A KeyId offered on long press.

- **Type:** [`Id`](types.md#id-type)

**Example**

```json
"a-acute"
```

### `keys.*.longPressDefaultKeyId`

The default long-press choice; MUST be one of longPressKeyIds.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The long-press choice that is preselected. It MUST be one of `longPressKeyIds`: otherwise SPEC §19 reports `general.longPressDefaultInvalid`. A typical `hint` shows it on the key cap.

**Example**

```json
"a-acute"
```

### `keys.*.multiTapKeyIds`

Keys emitted by 2, 3, … quick taps (CLDR key/@multiTapKeyIds); never the key itself.

- **Type:** array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#keysmultitapkeyids-each-item)
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §11.2 Long press and multi-tap](../SPEC.md#112-long-press-and-multi-tap), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The keys pressed by the second, third, … quick tap on the key, each replacing the text the previous tap emitted (CLDR `key/@multiTapKeyIds`; SPEC §14.4 step 5). It MUST NOT contain the key itself (`general.multiTapSelf`). Past the end of the list the behaviour is implementation-defined. Caps lock on a touch layout is a shift key whose `multiTapKeyIds` names a key with `function: "capsLock"`.

**Examples**

```json
["capsLock"]
```

```json
["b", "c"]
```

**Invalid example**

Rejected: write no multiTapKeyIds rather than an empty list.

```json
[]
```

### `keys.*.multiTapKeyIds[]` (each item)

The KeyId a further quick tap emits.

- **Type:** [`Id`](types.md#id-type)

**Example**

```json
"capsLock"
```

### `keys.*.function`

The touch key's identity (backspace, enter, tab, escape, shift, capsLock, space, nextKeyboard).

- **Type:** string, one of `"backspace"`, `"enter"`, `"tab"`, `"escape"`, `"shift"`, `"capsLock"`, `"space"`, `"nextKeyboard"`
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §14.4 Touch](../SPEC.md#144-touch)

What the touch key is, which CLDR cannot say ("this key is Backspace"). Without an `output` the function acts (SPEC §14.4 step 3): `backspace` is the backspace action, `enter`, `tab`, `escape` and `space` send the platform's own Return (or the field's action), Tab, Escape and space, `nextKeyboard` switches to the system's next keyboard (the globe key), and `shift` and `capsLock` give no input, only their layer switch. A key without an output and with a function shows the target's own symbol. CLDR writers report `cldr.touchDataDropped`.

**Examples**

```json
"backspace"
```

```json
"shift"
```

```json
"nextKeyboard"
```

**Invalid example**

Rejected: the functions are backspace, enter, tab, escape, shift, capsLock, space and nextKeyboard.

```json
"delete"
```

### `keys.*.hint`

A small secondary label on the touch key cap, such as its long-press default; display only.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §14.4 Touch](../SPEC.md#144-touch)

A small secondary label drawn on the touch key cap (in a corner, as phones show the long-press default or a digit). Display only, never typed. No default: without it there is no hint.

**Examples**

```json
"á"
```

```json
"1"
```

**Invalid example**

Rejected: a hint is a Text.

```json
true
```
