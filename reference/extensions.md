# `extensions` and `cldrSpecial` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)) is the normative text: where the two differ, the specification wins.

Members the specification does not define, and CLDR `special` elements kept verbatim.

## Example

[`examples/reference/extensions.kbl.json`](../examples/reference/extensions.kbl.json) is a complete, valid file; the lines of `extensions` and `cldrSpecial` are marked. Reference example for extensions and cldrSpecial: data of another tool under a reverse-DNS name and under a URI, CLDR special elements kept at the root (one of them belonging to keys, marked with a kbl:parent comment) and at a hardware layer.

```json {30-40,41-44}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kblext",
    "name": "Extensions (example)",
    "license": "MIT-0",
    "description": "Reference example for extensions and cldrSpecial: data of another tool under a reverse-DNS name and under a URI, CLDR special elements kept at the root (one of them belonging to keys, marked with a kbl:parent comment) and at a hardware layer."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a"
        },
        "cldrSpecial": [
          "<special xmlns:ex=\"https://example.org/ns\"><ex:layerNote>base</ex:layerNote></special>"
        ]
      }
    ]
  },
  "extensions": {
    "org.example.mytool": {
      "colour": "blue",
      "revision": 3
    },
    "https://example.org/kbl-ext": [
      "any",
      "JSON",
      1
    ]
  },
  "cldrSpecial": [
    "<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>",
    "<!--kbl:parent=keys--><special xmlns:ex=\"https://example.org/ns\"><ex:keysNote>from keys</ex:keysNote></special>"
  ]
}
```

## Contents

- [`extensions`](#extensions)
- [`cldrSpecial`](#cldrspecial)
  - [`cldrSpecial[]`](#cldrspecial-each-item)

## Fields

### `extensions`

Members this specification does not define, each named by an absolute URI or a reverse-DNS name (SPEC §18).

- **Type:** map from string to any JSON value
- **Rules:** names match `^([a-z][a-z0-9+.-]*:.+|[a-z0-9-]+(\.[a-z0-9-]+)+)$`
- **Required:** no
- **Values:** any JSON value
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The one place where members this specification does not define are allowed. Each name is an absolute URI or a reverse-DNS name owned by the writer (`org.example.mytool`), with any JSON value. Readers keep it on round trips through `.kbl.json`; other outputs report `general.extensionDropped`.

**Example**

```json
{ "org.example.mytool": { "colour": "blue", "rev": 3 } }
```

**Invalid example**

Rejected: an extension name is an absolute URI or a reverse-DNS name.

```json
{ "mytool": {} }
```

**Names of the map**

```json
"org.example.mytool"
```

```json
"https://example.org/kbl-ext"
```

Rejected as a name: an extension name is an absolute URI or a reverse-DNS name with a dot.

```json
"mytool"
```

Rejected as a name: a reverse-DNS name is lower case.

```json
"Org.Example"
```

### `cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to keyboard3 (and keys, flicks, variables with a kbl:parent comment), in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#cldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the root element `keyboard3`, each as its complete XML text, in document order. The `special` children of `keys`, `flicks`, `forms` and `variables`, which have no object of their own here, are kept here too, each string beginning with the XML comment `<!--kbl:parent=keys-->` (or `flicks`, `forms`, `variables`). The CLDR writer puts every one back in place; other outputs report `general.extensionDropped`.

**Example**

```json
[
  "<!--kbl:parent=keys--><special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
