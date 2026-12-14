# `displays` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §12 displays](../SPEC.md#12-displays)) is the normative text: where the two differ, the specification wins.

What key caps show where the output is not a good label.

## Example

[`examples/reference/displays.kbl.json`](../examples/reference/displays.kbl.json) is a complete, valid file; the lines of `displays` are marked. Reference example for displays: a cap for every key that outputs a combining mark, a cap for one key by id, and a base character for combining marks.

```json {24-40}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "vi-t-k0-kbldisp",
    "name": "Displays (example)",
    "license": "MIT-0",
    "description": "Reference example for displays: a cap for every key that outputs a combining mark, a cap for one key by id, and a base character for combining marks."
  },
  "keys": {
    "acute": {
      "output": "\u0301"
    },
    "grave": {
      "output": "\u0300"
    },
    "bksp": {
      "function": "backspace"
    },
    "zwnj": {
      "output": "\u200C"
    }
  },
  "displays": {
    "entries": [
      {
        "output": "\u0301",
        "display": "´"
      },
      {
        "keyId": "bksp",
        "display": "⌫"
      },
      {
        "keyId": "zwnj",
        "display": "ZWNJ"
      }
    ],
    "baseCharacter": "a"
  },
  "touch": [
    {
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "a",
              "acute",
              "grave",
              "bksp"
            ],
            [
              "zwnj",
              "space"
            ]
          ]
        }
      ]
    }
  ]
}
```

## Contents

- [`displays`](#displays)
  - [`displays.entries`](#displaysentries)
    - [`displays.entries[]`](#displaysentries-each-item)
      - [`displays.entries[].output`](#displaysentriesoutput)
      - [`displays.entries[].keyId`](#displaysentrieskeyid)
      - [`displays.entries[].display`](#displaysentriesdisplay)
  - [`displays.baseCharacter`](#displaysbasecharacter)
  - [`displays.cldrSpecial`](#displayscldrspecial)
    - [`displays.cldrSpecial[]`](#displayscldrspecial-each-item)

## Fields

### `displays`

Key-cap display data (SPEC §12): display rules and a base for combining marks.

- **Type:** object with `entries`, `baseCharacter`, `cldrSpecial`
- **Required:** no
- **Members:** [`entries`](#displaysentries), [`baseCharacter`](#displaysbasecharacter), [`cldrSpecial`](#displayscldrspecial)
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

What key caps show where a key's output is not the right label (combining marks, function keys). Without a rule, a key cap shows the key's output, and a function key without either shows the target's own symbol (SPEC §14.4).

**Examples**

```json
{ "entries": [{ "keyId": "bksp", "display": "⌫" }] }
```

```json
{ "baseCharacter": "x" }
```

**Invalid example**

Rejected: displays is an object with entries.

```json
[{ "keyId": "bksp", "display": "⌫" }]
```

### `displays.entries`

The display rules, each for an output or for one key.

- **Type:** array of object with `output`, `keyId`, `display`
- **Required:** no
- **Each item:** [`[]`](#displaysentries-each-item)
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

Key-cap rules, each for keys with a given output or for one key by id. Outputs that show no key caps report `general.displayDropped`.

**Example**

```json
[{ "keyId": "bksp", "display": "⌫" }, { "output": "\u0301", "display": "´" }]
```

### `displays.entries[]` (each item)

One display rule: the cap for keys with this output, or for the key keyId.

- **Type:** object with `output`, `keyId`, `display`
- **Rules:** needs exactly one of `output`, `keyId`
- **Members:** [`output`](#displaysentriesoutput), [`keyId`](#displaysentrieskeyid), [`display`](#displaysentriesdisplay)
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

One key-cap rule: `display` is shown for any key whose output equals `output`, or for the key `keyId`: exactly one of the two.

**Examples**

```json
{ "output": "\u0301", "display": "´" }
```

```json
{ "keyId": "bksp", "display": "⌫" }
```

**Invalid examples**

Rejected: a rule has output or keyId, not both.

```json
{ "output": "a", "keyId": "a", "display": "A" }
```

Rejected: a rule needs output or keyId.

```json
{ "display": "A" }
```

### `displays.entries[].output`

Every key whose output equals this gets the cap; excludes keyId.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

Every key whose output equals this text gets the key cap `display`. Exactly one of `output` and `keyId`.

**Examples**

```json
"\u0301"
```

```json
["e", { "marker": "acute" }]
```

### `displays.entries[].keyId`

The KeyId of the key that gets this cap; excludes output.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

The key that gets the key cap `display`, by KeyId. It must be defined or implied (`general.unresolvedReference`). Exactly one of `output` and `keyId`.

**Examples**

```json
"bksp"
```

```json
"a-acute"
```

### `displays.entries[].display`

The text to show on the key cap; a non-spacing mark stands on U+25CC.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** yes
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

The text shown on the key cap. A non-spacing mark stands on U+25CC (CLDR rule) unless `baseCharacter` names another base. Required.

**Examples**

```json
"◌\u0301"
```

```json
"⌫"
```

```json
"´"
```

### `displays.baseCharacter`

A hint: show combining marks on this character instead of U+25CC (CLDR displayOptions/@baseCharacter).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §12 displays](../SPEC.md#12-displays)

A hint: show combining marks on this character instead of U+25CC DOTTED CIRCLE (CLDR `displayOptions/@baseCharacter`).

**Examples**

```json
"x"
```

```json
"\u00a0"
```

### `displays.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to displays, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#displayscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to displays, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `displays.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
