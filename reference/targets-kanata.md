# `targets.kanata` reference

> Reference of the `.kbl.json` format, version 0.8, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.14 targets.kanata](../SPEC.md#1614-targetskanata)) is the normative text: where the two differ, the specification wins.

The Kanata configuration build options of a layout. The target's build rules: [targets/kanata.md](../targets/kanata.md).

## Example

[`examples/reference/targets-kanata.kbl.json`](../examples/reference/targets-kanata.kbl.json) is a complete, valid file; the lines of `targets.kanata` are marked. Reference example for targets.kanata: three keys and an AltGr layer, typed on a host set to US International.

```json {69-99}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.8/kbl.schema.json",
  "kbl": "0.8",
  "metadata": {
    "id": "en-t-k0-kblkan",
    "name": "Three keys and AltGr for Kanata (example)",
    "version": "1.0.0",
    "license": "MIT-0",
    "description": "Reference example for targets.kanata: three keys and an AltGr layer, typed on a host set to US International.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyQ": {},
    "KeyW": {},
    "KeyE": {},
    "AltRight": {
      "name": "AltGr"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e"
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€"
        }
      }
    ]
  },
  "targets": {
    "hostLayout": {
      "name": "US International",
      "characters": {
        "q": {
          "position": "KeyQ"
        },
        "w": {
          "position": "KeyW"
        },
        "e": {
          "position": "KeyE"
        },
        "€": {
          "position": "Digit5",
          "modifiers": [
            "altR"
          ]
        }
      }
    },
    "kanata": {
      "keys": {
        "KeyQ": {
          "name": "q"
        },
        "KeyW": {
          "name": "w"
        },
        "KeyE": {
          "name": "e"
        },
        "AltRight": {
          "name": "ralt"
        }
      },
      "layers": [
        {
          "modifiers": [
            "altR"
          ],
          "keys": [
            "AltRight"
          ]
        }
      ],
      "onLoss": {
        "kinds": {
          "kanataDefault.*": "error"
        }
      }
    }
  }
}
```

## Contents

- [`targets.kanata`](#targetskanata)
  - [`targets.kanata.keys`](#targetskanatakeys)
    - [`targets.kanata.keys.*`](#targetskanatakeys-each-value)
      - [`targets.kanata.keys.*.name`](#targetskanatakeysname)
  - [`targets.kanata.layers`](#targetskanatalayers)
  - [`targets.kanata.onLoss`](#targetskanataonloss)

## Fields

### `targets.kanata`

Kanata (SPEC §16.14, targets/kanata.md): one .kbd configuration file; characters come from targets.hostLayout.

- **Type:** object with `keys`, `layers`, `onLoss`
- **Required:** no
- **Members:** [`keys`](#targetskanatakeys), [`layers`](#targetskanatalayers), [`onLoss`](#targetskanataonloss)
- **Since:** 0.8
- **Specification:** [SPEC §16.14 targets.kanata](../SPEC.md#1614-targetskanata), [targets/kanata §1 Rule index](../targets/kanata.md#1-rule-index)

Kanata: one `.kbd` configuration file. Every member overrides one default rule of `targets/kanata.md`; each default used is reported as `kanataDefault.<rule>`.

**Examples**

```json
{ "layers": [{ "modifiers": ["altR"], "keys": ["AltRight"] }] }
```

```json
{
  "keys": { "IntlBackslash": { "name": "102d" } },
  "layers": [{ "modifiers": ["altR"], "keys": ["AltRight"] }]
}
```

### `targets.kanata.keys`

Per position: its Kanata key name; positions left out take the table's name (rule keyName, targets/kanata-default-keyname.tsv).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `name`
- **Required:** no
- **Each value:** [`*`](#targetskanatakeys-each-value)
- **Since:** 0.8
- **Specification:** [SPEC §16.14 targets.kanata](../SPEC.md#1614-targetskanata), [targets/kanata §2 Position table](../targets/kanata.md#2-position-table)

A map from position id to the Kanata name of its key. A pin overrides the position table for that position only.

- **Default** (rule `keyName`, `kanataDefault.keyName`): for a position not in the map, its name in `targets/kanata-default-keyname.tsv`.
- A position the build needs without a name is `kanata.keyNameMissing`; two with one name, `kanata.keyNameDuplicate`. Every key of the map names a position of the file (SPEC §19 item 1).

**Example**

```json
{ "IntlBackslash": { "name": "102d" } }
```

**Invalid example**

Rejected: each entry is an object with a name.

```json
{ "KeyA": "a" }
```

### `targets.kanata.keys.*` (each value)

The Kanata key of one position.

- **Type:** object with `name`
- **Members:** [`name`](#targetskanatakeysname)

### `targets.kanata.keys.*.name`

The Kanata key name of this position's key (rule keyName).

- **Type:** string
- **Rules:** matches `^[!#-'*-:<-~]{1,32}$`
- **Required:** yes

The name Kanata knows the position's key by, written in `defsrc` and wherever the key is sent.

- **Default** (rule `keyName`, `kanataDefault.keyName`): the name of the position in `targets/kanata-default-keyname.tsv`.
- 1 to 32 printable ASCII characters other than space, `"`, `(`, `)` and `;`.

**Examples**

```json
"a"
```

```json
"grv"
```

```json
"102d"
```

**Invalid examples**

Rejected: a Kanata key name has no parentheses.

```json
"(a)"
```

Rejected: a Kanata key name has at least one character.

```json
""
```

### `targets.kanata.layers`

The layers built above the base layer, at most 15 (rule layers: none). Layer n of the Kanata file is entry n-1.

- **Type:** array of [`RemapLayer`](types.md#remaplayer-type)
- **Rules:** at most 15 items
- **Required:** no
- **Items:** [`RemapLayer`](types.md#remaplayer-type)
- **Since:** 0.8
- **Specification:** [targets/kanata §3 Layers and modifiers](../targets/kanata.md#3-layers-and-modifiers)

The layers built above the base layer; entry 1 is layer 1. Each types one modifier state while one of its keys is held (`RemapLayer`).

- **Default** (rule `layers`, `kanataDefault.layers`): none. Every modifier key stays the host's own key, and every modifier state other than the base state types what the host layout gives for the held modifiers and the base layer's press (`kanata.stateFromHost`, one entry per state not built).
- A state built here types its own bindings, and its keys send no modifier to the host.
- At most 15, as for `targets.qmk.layers`.

**Examples**

```json
[{ "modifiers": ["altR"], "keys": ["AltRight"] }]
```

```json
[]
```

**Invalid example**

Rejected: layers is an array.

```json
{ "modifiers": ["altR"], "keys": ["AltRight"] }
```

### `targets.kanata.onLoss`

Loss policy for the Kanata output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/kanata §0 Principles](../targets/kanata.md#0-principles)

The loss policy of the Kanata build (SPEC §17.2), for its `kanata.*` losses, its defaulted choices `kanataDefault.*` and the `general.*` losses it reports.

- Kinds of the target with their default policies (SPEC §17.3): `kanata.noHardwareLayers`, `kanata.hostLayoutMissing`, `kanata.characterNotTypable`, `kanata.outputNotOneCharacter`, `kanata.keyNameMissing` and `kanata.keyNameDuplicate` (errors); `kanata.deadKeyNotCompiled`, `kanata.stateFromHost`, `kanata.layerKeyBound` and `kanata.transformNotCompiled` (warnings).

**Example**

```json
{ "kinds": { "kanata.characterNotTypable": "accept" } }
```

**Invalid example**

Rejected: kanata.noSuchKind is not a loss kind.

```json
{ "kinds": { "kanata.noSuchKind": "error" } }
```
