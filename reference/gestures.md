# `flicks` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §11.1 flicks](../SPEC.md#111-flicks)) is the normative text: where the two differ, the specification wins.

Flick gestures of touch keys (long press and multi-tap are members of `keys`).

## Example

[`examples/reference/gestures.kbl.json`](../examples/reference/gestures.kbl.json) is a complete, valid file; the lines of `flicks` are marked. Reference example for gestures: flicks (one and two directions), long press with a default choice, and multi-tap, with tests that press each gesture.

```json {53-77}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "ja-t-k0-kblflick",
    "name": "Gestures (example)",
    "license": "MIT-0",
    "description": "Reference example for gestures: flicks (one and two directions), long press with a default choice, and multi-tap, with tests that press each gesture."
  },
  "keys": {
    "ka": {
      "output": "か",
      "flickId": "ka-row",
      "hint": "き"
    },
    "ki": {
      "output": "き"
    },
    "ku": {
      "output": "く"
    },
    "ga": {
      "output": "が"
    },
    "o": {
      "output": "o",
      "longPressKeyIds": [
        "o-acute",
        "o-umlaut"
      ],
      "longPressDefaultKeyId": "o-umlaut"
    },
    "o-acute": {
      "output": "ó"
    },
    "o-umlaut": {
      "output": "ö"
    },
    "dot": {
      "output": ".",
      "multiTapKeyIds": [
        "comma",
        "question"
      ]
    },
    "comma": {
      "output": ","
    },
    "question": {
      "output": "?"
    }
  },
  "flicks": {
    "ka-row": {
      "segments": [
        {
          "directions": [
            "w"
          ],
          "keyId": "ki"
        },
        {
          "directions": [
            "n"
          ],
          "keyId": "ku"
        },
        {
          "directions": [
            "s",
            "e"
          ],
          "keyId": "ga"
        }
      ]
    }
  },
  "touch": [
    {
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "ka",
              "o",
              "dot"
            ],
            [
              "space"
            ]
          ]
        }
      ]
    }
  ],
  "tests": [
    {
      "info": {
        "name": "gestures"
      },
      "suites": [
        {
          "name": "gestures",
          "tests": [
            {
              "name": "flick",
              "steps": [
                {
                  "keystroke": {
                    "key": "ka",
                    "flick": [
                      "w"
                    ]
                  }
                },
                {
                  "check": "き"
                }
              ]
            },
            {
              "name": "two-direction flick",
              "steps": [
                {
                  "keystroke": {
                    "key": "ka",
                    "flick": [
                      "s",
                      "e"
                    ]
                  }
                },
                {
                  "check": "が"
                }
              ]
            },
            {
              "name": "long press default",
              "steps": [
                {
                  "keystroke": {
                    "key": "o",
                    "longPress": 0
                  }
                },
                {
                  "check": "ö"
                }
              ]
            },
            {
              "name": "triple tap",
              "steps": [
                {
                  "keystroke": {
                    "key": "dot",
                    "tapCount": 3
                  }
                },
                {
                  "check": "?"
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

- [`flicks`](#flicks)
  - [`flicks.*`](#flicks-each-value)
    - [`flicks.*.segments`](#flickssegments)
      - [`flicks.*.segments[]`](#flickssegments-each-item)
        - [`flicks.*.segments[].directions`](#flickssegmentsdirections)
          - [`flicks.*.segments[].directions[]`](#flickssegmentsdirections-each-item)
        - [`flicks.*.segments[].keyId`](#flickssegmentskeyid)
    - [`flicks.*.cldrSpecial`](#flickscldrspecial)
      - [`flicks.*.cldrSpecial[]`](#flickscldrspecial-each-item)

## Fields

### `flicks`

Flicks by FlickId (SPEC §11.1).

- **Type:** map from [`Id`](types.md#id-type) to object with `segments`, `cldrSpecial`
- **Required:** no
- **Each value:** [`*`](#flicks-each-value)
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

The flick sets, an object from FlickId to Flick; keys refer to them with `flickId`. Targets and outputs without flicks report `general.touchDropped`.

**Example**

```json
{
  "a-flicks": {
    "segments": [{ "directions": ["n"], "keyId": "a-acute" }, { "directions": ["s"], "keyId": "a-grave" }]
  }
}
```

**Invalid example**

Rejected: a FlickId has no white space.

```json
{ "a flicks": { "segments": [{ "directions": ["n"], "keyId": "1" }] } }
```

### `flicks.*` (each value)

A flick set (SPEC §11.1): paths of directions and the keys they emit.

- **Type:** object with `segments`, `cldrSpecial`
- **Members:** [`segments`](#flickssegments), [`cldrSpecial`](#flickscldrspecial)
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

A key's flicks (CLDR `flick`): each segment's path of directions and the key a flick along it presses. A key uses a flick set through its `flickId`.

**Example**

```json
{ "segments": [{ "directions": ["n"], "keyId": "1" }] }
```

**Invalid example**

Rejected: a flick set has at least one segment.

```json
{ "segments": [] }
```

### `flicks.*.segments`

The flick paths and the keys they emit; at least one.

- **Type:** array of object with `directions`, `keyId`
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#flickssegments-each-item)
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

The flick paths of the set and the key each presses.

**Example**

```json
[{ "directions": ["n"], "keyId": "1" }, { "directions": ["s"], "keyId": "a-grave" }]
```

**Invalid example**

Rejected: a flick set has at least one segment.

```json
[]
```

### `flicks.*.segments[]` (each item)

One flick path and the key it emits.

- **Type:** object with `directions`, `keyId`
- **Members:** [`directions`](#flickssegmentsdirections), [`keyId`](#flickssegmentskeyid)
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

One flick: a path of `directions` and the key `keyId` that a flick along it presses.

**Examples**

```json
{ "directions": ["n"], "keyId": "1" }
```

```json
{ "directions": ["ne", "s"], "keyId": "a-acute" }
```

**Invalid example**

Rejected: directions is an array.

```json
{ "directions": "n", "keyId": "1" }
```

### `flicks.*.segments[].directions`

The flick's path, a non-empty sequence of directions.

- **Type:** array of string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#flickssegmentsdirections-each-item)
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

The path of the flick, a non-empty sequence of the directions `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`.

**Examples**

```json
["n"]
```

```json
["ne", "s"]
```

**Invalid example**

Rejected: a path has at least one direction.

```json
[]
```

### `flicks.*.segments[].directions[]` (each item)

A direction: n, e, s, w, ne, nw, se or sw.

- **Type:** string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`

**Examples**

```json
"n"
```

```json
"se"
```

**Invalid example**

Rejected: directions are compass points: n, e, s, w, ne, nw, se, sw.

```json
"up"
```

### `flicks.*.segments[].keyId`

The key a flick along this path emits; its own gestures are ignored.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes
- **Specification:** [SPEC §11.1 flicks](../SPEC.md#111-flicks)

The KeyId of the key a flick along this path presses. That key's own gestures are ignored. It must be defined or implied.

**Examples**

```json
"a-acute"
```

```json
"1"
```

### `flicks.*.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this flick, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#flickscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this flick, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `flicks.*.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
