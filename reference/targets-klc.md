# `targets.klc` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc)) is the normative text: where the two differ, the specification wins.

The `.klc` (MSKLC source) build options of a layout. Every other `.klc` value comes from [`targets.windows`](targets-windows.md) and the Windows default rules.

## Example

[`examples/reference/targets-klc.kbl.json`](../examples/reference/targets-klc.kbl.json) is a complete, valid file; the lines of `targets.klc` are marked. Example for the reference page of targets.klc: a small layout whose .klc export keeps to what the MSKLC editor keeps, with the VERSION line read from a .klc file and a loss policy for the klc kinds.

```json {147-156}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-kbldoc",
    "name": "Faroese sample (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "organization": "Example Keyboards",
    "description": "Example for the reference page of targets.klc: a small layout whose .klc export keeps to what the MSKLC editor keeps, with the VERSION line read from a .klc file and a loss policy for the klc kinds.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "NumpadEnter": {
      "scanCode": "E01C"
    },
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
          "Escape": "\u001b",
          "Backspace": "\b",
          "Tab": "\t",
          "Enter": "\r",
          "NumpadEnter": "\r",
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
    "windows": {
      "dllName": "kbldoc",
      "registration": {
        "langId": "0438"
      },
      "keys": {
        "Escape": {
          "name": "Esc"
        },
        "Backspace": {
          "name": "Backspace"
        },
        "Tab": {
          "name": "Tab"
        },
        "Enter": {
          "name": "Enter"
        },
        "NumpadEnter": {
          "name": "Num Enter"
        },
        "Space": {
          "name": "Space"
        }
      }
    },
    "klc": {
      "msklcEditorCompatible": true,
      "versionLine": "1.0",
      "onLoss": {
        "kinds": {
          "klc.editorDropped": "error",
          "klc.impliedRows": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.klc`](#targetsklc)
  - [`targets.klc.msklcEditorCompatible`](#targetsklcmsklceditorcompatible)
  - [`targets.klc.versionLine`](#targetsklcversionline)
  - [`targets.klc.onLoss`](#targetsklconloss)

## Fields

### `targets.klc`

Choices for writing an MSKLC .klc source file (SPEC §16.2). Every other .klc value comes from targets.windows and its default rules.

- **Type:** object with `msklcEditorCompatible`, `versionLine`, `onLoss`
- **Required:** no
- **Members:** [`msklcEditorCompatible`](#targetsklcmsklceditorcompatible), [`versionLine`](#targetsklcversionline), [`onLoss`](#targetsklconloss)
- **Specification:** [SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc), [coverage/windows §7 .klc file (klc §1–§7)](../coverage/windows.md#7-klc-file-klc-17)

A `.klc` file describes a Windows layout, so the writer takes every value it needs (DLL name, LANGID, strings, modifiers, keys) from `targets.windows` and the Windows default rules. This object holds only what is particular to the `.klc` form: the MSKLC-editor mode, the `VERSION` line and a loss policy.

**Examples**

```json
{ "msklcEditorCompatible": true }
```

```json
{ "versionLine": "1.0", "onLoss": { "kinds": { "klc.*": "error" } } }
```

**Invalid example**

Rejected: Unknown member: the DLL name is targets.windows.dllName..

```json
{ "dllName": "kbldoc" }
```

### `targets.klc.msklcEditorCompatible`

Write only what the MSKLC editor keeps, reporting the rest as klc.editorDropped (default false).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [coverage/windows §7 .klc file (klc §1–§7)](../coverage/windows.md#7-klc-file-klc-17)

`true`: the `.klc` writer keeps to what the MSKLC editor itself keeps, and reports everything else (chained dead keys, E0 scan codes, 5-unit ligatures, keywords in texts) as `klc.editorDropped` (warning by default). **Default** `false`: no such restriction.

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
"true"
```

### `targets.klc.versionLine`

The text of the .klc VERSION line, kept from a read file so that a round trip writes it back.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc), [coverage/windows §7 .klc file (klc §1–§7)](../coverage/windows.md#7-klc-file-klc-17)

The text after the `VERSION` keyword, kept as it was read from a `.klc` file. When it parses as a version, the importer also writes it to `metadata.version`. The `.klc` writer writes it as the `VERSION` line unchanged. Without it, the line is `VERSION 1.0` (D282).

**Examples**

```json
"1.0"
```

```json
"1.2"
```

**Invalid example**

Rejected: The line's text is a string..

```json
1
```

### `targets.klc.onLoss`

Loss policy for the .klc conversion: per klc.* kind or wildcard, before the file's own onLoss.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc), [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

Loss policy for writing a `.klc` file, looked up before the file-wide `onLoss` (SPEC §17.2). The kinds that concern it are the `klc` family: `klc.nameTooLong` and `klc.notRepresentable` (error by default), `klc.editorDropped` and `klc.importPinsDropped` (warning), `klc.impliedRows` (accept). `klc.*` sets them all. A kind no conversion knows fails the schema.

**Examples**

```json
{ "kinds": { "klc.editorDropped": "error" } }
```

```json
{ "default": "warning", "kinds": { "klc.impliedRows": "accept" } }
```

**Invalid examples**

Rejected: Not a loss kind of SPEC §17.3..

```json
{ "kinds": { "klc.dropped": "error" } }
```

Rejected: A policy is error, warning or accept..

```json
{ "default": "ignore" }
```
