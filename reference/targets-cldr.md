# `targets.cldr` reference

> Reference of the `.kbl.json` format, version 0.7, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr)) is the normative text: where the two differ, the specification wins.

The CLDR Keyboard 3.0 XML build options of a layout. What the XML holds and how it maps: [coverage/cldr-keyboard3.md](../coverage/cldr-keyboard3.md).

## Example

[`examples/reference/targets-cldr.kbl.json`](../examples/reference/targets-cldr.kbl.json) is a complete, valid file; the lines of `targets.cldr` are marked. Example for the reference page of targets.cldr: a small layout written as a CLDR keyboard 3.0 file with an explicit conformsTo, a locale other than metadata.id, kbl-only data carried in <special>, and a loss policy for the cldr kinds.

```json {101-111}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "fo-t-k0-kbldoc",
    "name": "Faroese sample (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "organization": "Example Keyboards",
    "description": "Example for the reference page of targets.cldr: a small layout written as a CLDR keyboard 3.0 file with an explicit conformsTo, a locale other than metadata.id, kbl-only data carried in <special>, and a loss policy for the cldr kinds.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyA": {
      "scanCode": "1E"
    },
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
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyA": "a",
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
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyA": "A",
          "Quote": "\"",
          "Space": " "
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
        }
      ]
    }
  },
  "targets": {
    "cldr": {
      "conformsTo": 46,
      "locale": "fo",
      "carryInSpecial": true,
      "onLoss": {
        "kinds": {
          "cldr.customForm": "error",
          "cldr.windowsOnlyDropped": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.cldr`](#targetscldr)
  - [`targets.cldr.conformsTo`](#targetscldrconformsto)
  - [`targets.cldr.locale`](#targetscldrlocale)
  - [`targets.cldr.carryInSpecial`](#targetscldrcarryinspecial)
  - [`targets.cldr.onLoss`](#targetscldronloss)

## Fields

### `targets.cldr`

Choices for writing a CLDR keyboard 3.0 file (SPEC §16.3): conformsTo, locale, the <special> carrier and a loss policy.

- **Type:** object
- **Required:** no
- **Members:** [`conformsTo`](#targetscldrconformsto), [`locale`](#targetscldrlocale), [`carryInSpecial`](#targetscldrcarryinspecial), [`onLoss`](#targetscldronloss)
- **Specification:** [SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr), [coverage/cldr-keyboard3 §4 Writing CLDR from .kbl.json](../coverage/cldr-keyboard3.md#4-writing-cldr-from-kbljson)

Choices for the CLDR keyboard 3.0 writer. The keyboard data itself comes from the rest of the file; this object picks the CLDR version, the locale id, whether kbl-only data travels in a `<special>` element, and the loss policy.

**Examples**

```json
{ "conformsTo": 45 }
```

```json
{ "conformsTo": 46, "locale": "fo", "carryInSpecial": false }
```

**Invalid example**

Rejected: Unknown member: the CLDR version is conformsTo..

```json
{ "version": 46 }
```

### `targets.cldr.conformsTo`

The CLDR version written as keyboard3/@conformsTo, 45 to 999; default: the lowest version that supports the data.

- **Type:** integer
- **Rules:** from 45 to 999
- **Required:** no
- **Specification:** [SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr), [coverage/cldr-keyboard3 §2.1 Keyboard file (ldmlKeyboard3.dtd)](../coverage/cldr-keyboard3.md#21-keyboard-file-ldmlkeyboard3dtd)

The CLDR release the written keyboard file says it conforms to (`keyboard3/@conformsTo`); the writer derives the namespace and the DTD version from it. **Default**: the lowest value that supports the data, at least 45. When a CLDR file is read, its value goes to `metadata.provenance.cldrConformsTo`, not here.

**Examples**

```json
45
```

```json
46
```

**Invalid examples**

Rejected: CLDR keyboard 3.0 starts at 45..

```json
44
```

Rejected: An integer, not a string..

```json
"45"
```

Rejected: at most 999 (0.7).

```json
1000
```

### `targets.cldr.locale`

The keyboard3/@locale to write when it must differ from metadata.id (default: metadata.id).

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr), [coverage/cldr-keyboard3 §2.1 Keyboard file (ldmlKeyboard3.dtd)](../coverage/cldr-keyboard3.md#21-keyboard-file-ldmlkeyboard3dtd)

The BCP 47 id written as `keyboard3/@locale`, primary language first. **Default**: `metadata.id`. Set it only when a CLDR export needs another id than the file's own.

**Examples**

```json
"fo-t-k0-kbldoc"
```

```json
"fo"
```

### `targets.cldr.carryInSpecial`

Write kbl-only data into a root <special> element so that a round trip loses nothing (default true).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr), [coverage/cldr-keyboard3 §4 Writing CLDR from .kbl.json](../coverage/cldr-keyboard3.md#4-writing-cldr-from-kbljson)

`true` (**default**): what CLDR elements cannot hold (custom modifiers, CodeUnits outputs, position names, `targets`, `extensions`, touch data a CLDR key has no attribute for, …) is written as JSON into one root-level `<special>` element in the kbl namespace, and a reader of such files restores it. The losses are still reported (`cldr.windowsOnlyDropped`, `cldr.touchDataDropped`, …). `false`: no such element is written.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: A boolean, not a string..

```json
"false"
```

### `targets.cldr.onLoss`

Loss policy for the CLDR conversion: per cldr.* kind or wildcard, before the file's own onLoss.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr), [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

Loss policy for writing a CLDR keyboard file, looked up before the file-wide `onLoss` (SPEC §17.2). The kinds that concern it are the `cldr` family: `cldr.customModifierDropped` and `cldr.positionNotInForm` (error by default), `cldr.windowsOnlyDropped`, `cldr.customForm` and `cldr.touchDataDropped` (warning), `cldr.capsFallbackExpanded` and `cldr.keyIdGenerated` (accept); `cldr.*` sets them all.

**Examples**

```json
{ "kinds": { "cldr.windowsOnlyDropped": "accept" } }
```

```json
{ "default": "error", "kinds": { "cldr.keyIdGenerated": "accept" } }
```

**Invalid examples**

Rejected: Not a loss kind of SPEC §17.3..

```json
{ "kinds": { "cldr.specialDropped": "warning" } }
```

Rejected: A policy is error, warning or accept..

```json
{ "kinds": { "cldr.*": "ignore" } }
```
