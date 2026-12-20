# `targets.keyd` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd)) is the normative text: where the two differ, the specification wins.

The keyd configuration build options of a layout. The target's build rules: [targets/keyd.md](../targets/keyd.md); what a keyd file holds and its import: [coverage/keyd.md](../coverage/keyd.md). New in 0.13.

## Example

[`examples/reference/targets-keyd.kbl.json`](../examples/reference/targets-keyd.kbl.json) is a complete, valid file; the lines of `targets.keyd` are marked. Reference example for targets.keyd: four keys with Shift and AltGr outputs and a dead acute, with every member of targets.keyd written out (pinned).

```json {106-134}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-kblkeyd",
    "name": "Four keys and a dead key for keyd (example)",
    "version": "1.0.0",
    "license": "MIT-0",
    "description": "Reference example for targets.keyd: four keys with Shift and AltGr outputs and a dead acute, with every member of targets.keyd written out (pinned).",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyA": {},
    "Quote": {},
    "Equal": {},
    "Space": {},
    "AltRight": {}
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a",
          "Quote": "ø",
          "Equal": {
            "deadKey": "acute"
          },
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "Quote": "Ø",
          "Equal": "`",
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "Quote": "Ø"
        }
      },
      {
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "a",
          "Quote": "ø"
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyA": "å"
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
          "base": "A",
          "result": "Á"
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
    }
  },
  "targets": {
    "keyd": {
      "ids": [
        "*"
      ],
      "name": "fo_kblkeyd",
      "capsLock": "layer",
      "deadKeys": [
        "acute"
      ],
      "keys": {
        "KeyA": {
          "name": "a"
        },
        "Quote": {
          "name": "apostrophe"
        },
        "Equal": {
          "name": "equal"
        },
        "Space": {
          "name": "space"
        }
      },
      "onLoss": {
        "kinds": {
          "keyd.unicodeNeedsCompose": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.keyd`](#targetskeyd)
  - [`targets.keyd.ids`](#targetskeydids)
    - [`targets.keyd.ids[]`](#targetskeydids-each-item)
  - [`targets.keyd.name`](#targetskeydname)
  - [`targets.keyd.keys`](#targetskeydkeys)
    - [`targets.keyd.keys.*`](#targetskeydkeys-each-value)
      - [`targets.keyd.keys.*.name`](#targetskeydkeysname)
  - [`targets.keyd.capsLock`](#targetskeydcapslock)
  - [`targets.keyd.deadKeys`](#targetskeyddeadkeys)
  - [`targets.keyd.onLoss`](#targetskeydonloss)

## Fields

### `targets.keyd`

keyd (SPEC §16.20, targets/keyd.md): one keyd configuration file (.conf) in the shape of keyd's layouts, and the compose lines its characters need. New in 0.13.

- **Type:** object
- **Required:** no
- **Members:** [`ids`](#targetskeydids), [`name`](#targetskeydname), [`keys`](#targetskeydkeys), [`capsLock`](#targetskeydcapslock), [`deadKeys`](#targetskeyddeadkeys), [`onLoss`](#targetskeydonloss)
- **Since:** 0.13
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §1 Rule index](../targets/keyd.md#1-rule-index)

keyd: one `.conf` file for keyd, the Linux key remapping daemon, and the compose lines its characters need. Every member overrides one default rule of `targets/keyd.md`. Each default used is reported as `keydDefault.<rule>`. New in 0.13.

**Examples**

```json
{}
```

```json
{ "name": "fo_demo", "capsLock": "layer" }
```

```json
{
  "ids": ["*", "-046d:c52b"],
  "name": "fo_demo",
  "capsLock": "layer",
  "deadKeys": ["acute"],
  "keys": { "IntlBackslash": { "name": "102nd" } }
}
```

**Invalid example**

Rejected: keyd sends its characters through its own compose sequences: there is no host layout member.

```json
{ "hostLayout": "us" }
```

### `targets.keyd.ids`

The [ids] section: which keyboards the configuration applies to (rule ids: ["*"]).

- **Type:** array of string
- **Rules:** at least 1 item; at most 64 items; no item twice
- **Required:** no
- **Each item:** [`[]`](#targetskeydids-each-item)
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §1 Rule index](../targets/keyd.md#1-rule-index)

The lines of the configuration's `[ids]` section, in order: which keyboards keyd remaps with this layout **[KEYD]**. keyd checks nothing here (an id it does not know matches no device), so the schema does: 1 to 64 lines, each once.

- **Default** (rule `ids`, `keydDefault.ids`): `["*"]`, every keyboard.
- A device id may be in only one of the configurations keyd loads **[KEYD]**: the installer of a tool decides how a second layout file meets that.

**Examples**

```json
["*"]
```

```json
["*", "-046d:c52b"]
```

```json
["0001:0001:09b4e68d"]
```

**Invalid examples**

Rejected: the section has at least one line.

```json
[]
```

Rejected: each line once.

```json
["*", "*"]
```

### `targets.keyd.ids[]` (each item)

One line of the [ids] section: *, a device id vendor:product[:extra] in lower-case hex, or such an id after - (left out) or k: (keyboards only).

- **Type:** string
- **Rules:** matches `^(\*|(-|k:)?[0-9a-f]{4}:[0-9a-f]{4}(:[0-9a-f]{8})?)$`

One line of keyd's `[ids]` section **[KEYD]**: `*` (every keyboard), a device id as `keyd monitor` prints it (`vendor:product`, four lower-case hex digits each, optionally `:` and eight more), the same id after `-` (that device is left out, with `*`) or after `k:` (only the device's keyboard part).

**Examples**

```json
"*"
```

```json
"-046d:c52b"
```

```json
"k:0001:0001"
```

```json
"0001:0001:09b4e68d"
```

**Invalid examples**

Rejected: a mouse id (m:) has no place in a layout.

```json
"m:046d:c52b"
```

Rejected: the hex digits of a device id are lower case.

```json
"046D:C52B"
```

Rejected: a device id is vendor:product in hex.

```json
"hello"
```

### `targets.keyd.name`

The layout's section name and the prefix of its other sections: 1 to 15 lower-case letters, digits and _, not a keyd layer name (rule name).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9_]{0,14}$`
- **Required:** no
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §1 Rule index](../targets/keyd.md#1-rule-index)

The name of the layout section `[<name>:layout]`, the prefix of every other section the build writes (`<name>_shift`, `<name>_d1`, …) and the value of `default_layout`.

- **Default** (rule `name`, `keydDefault.name`): the slug of `metadata.id` with `_` (`fo-t-k0-keyd` → `fo_t_k0_keyd`), cut to 15 characters.
- 1 to 15 characters `a`–`z`, `0`–`9`, `_`, the first a letter or digit: the longest section name, `[<name>_caps+<name>_altgr+<name>_shift]`, then stays within keyd's 64 characters. Not `main`, `control`, `shift`, `meta`, `alt` or `altgr`, keyd's own layers **[KEYD]**.

**Examples**

```json
"fo_t_k0_keyd"
```

```json
"de"
```

**Invalid examples**

Rejected: a name of keyd's own layers cannot be the layout's name.

```json
"shift"
```

Rejected: a name has lower-case letters, digits and _ only.

```json
"fo-keyd"
```

Rejected: a name has at most 15 characters.

```json
"faroese_with_dead_keys"
```

### `targets.keyd.keys`

Per position: its keyd key name. Positions left out take the table's name (rule keyName, targets/keyd-default-keyname.tsv).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `name`
- **Required:** no
- **Each value:** [`*`](#targetskeydkeys-each-value)
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §2 Position table](../targets/keyd.md#2-position-table)

A map from position id to the keyd name of its key. A pin overrides the position table for that position only.

- **Default** (rule `keyName`, `keydDefault.keyName`): for a position not in the map, its name in `targets/keyd-default-keyname.tsv`.
- A position the build writes without a name is `keyd.keyNameMissing`. Two positions with one name are `keyd.keyNameDuplicate`. Every key of the map names a position of the file (SPEC §19 item 1).

**Example**

```json
{ "IntlBackslash": { "name": "102nd" } }
```

**Invalid example**

Rejected: each entry is an object with a name.

```json
{ "KeyA": "a" }
```

### `targets.keyd.keys.*` (each value)

The keyd key of one position.

- **Type:** object with `name`
- **Members:** [`name`](#targetskeydkeysname)

### `targets.keyd.keys.*.name`

The keyd key name of this position's key (rule keyName).

- **Type:** string
- **Rules:** matches `^[a-z0-9][a-z0-9-]{0,31}$`
- **Required:** yes

The name keyd knows the position's key by, written on the left of an entry.

- **Default** (rule `keyName`, `keydDefault.keyName`): the name of the position in `targets/keyd-default-keyname.tsv`.
- 1 to 32 lower-case letters, digits and `-`, the first a letter or digit: keyd's names and alternative names of its keys, without the eleven punctuation names (`'` is `apostrophe`).

**Examples**

```json
"apostrophe"
```

```json
"102nd"
```

```json
"f13"
```

**Invalid examples**

Rejected: a punctuation key goes by its alternative name (apostrophe).

```json
"'"
```

Rejected: keyd's key names are lower case.

```json
"A"
```

### `targets.keyd.capsLock`

layer: Caps Lock toggles a keyd layer with the file's Caps Lock outputs; host: Caps Lock reaches the host (rule capsLock).

- **Type:** string, one of `"layer"`, `"host"`
- **Required:** no
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §3 States and sections](../targets/keyd.md#3-states-and-sections)

Who handles Caps Lock.

- `layer`: keyd keeps Caps Lock to itself (`capslock = toggle(<name>_caps)`) and types the file's Caps Lock outputs from its own sections. The host never sees Caps Lock on.
- `host`: keyd passes Caps Lock to the host, whose US layout capitalises the ASCII letters keyd sends. keyd's sequences for other characters then type nothing or the lower case (measured), reported as `keyd.capsLockFromHost` where the file says otherwise.
- **Default** (rule `capsLock`, `keydDefault.capsLock`): `layer` when an output of the layout has a character U+0080 or above, or a position's output with Caps Lock differs from its output without Caps Lock with its ASCII letters' case swapped; otherwise `host`.

**Examples**

```json
"layer"
```

```json
"host"
```

**Invalid example**

Rejected: capsLock is layer or host.

```json
"toggle"
```

### `targets.keyd.deadKeys`

The dead keys built as keyd oneshot layers, in the order their layers are numbered (rule deadKeys).

- **Type:** array of [`Id`](types.md#id-type)
- **Rules:** at most 26 items; no item twice
- **Required:** no
- **Items:** [`Id`](types.md#id-type) — The DeadKeyId of a dead key of `deadKeys`.
- **Specification:** [SPEC §16.20 targets.keyd](../SPEC.md#1620-targetskeyd), [targets/keyd §5 Dead keys](../targets/keyd.md#5-dead-keys)

The dead keys the build writes as `oneshot` layers (`<name>_d1`, `<name>_d2`, … in this order). A dead key left out of the list is not built: its keys type nothing (`keyd.deadKeyNotBuilt`). The list is the way through keyd's limits (26 layers, 256 macros): fewer dead keys, fewer layers and macros.

- **Default** (rule `deadKeys`, `keydDefault.deadKeys`): every dead key that a binding of the build types or an entry's result reaches, in code-point order of their ids.
- Every item names a dead key of `deadKeys` (SPEC §19 item 1).

**Examples**

```json
["acute", "grave"]
```

```json
[]
```

**Invalid example**

Rejected: each dead key once.

```json
["acute", "acute"]
```

### `targets.keyd.onLoss`

Loss policy for the keyd output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/keyd §0 Principles](../targets/keyd.md#0-principles)

The loss policy of the keyd build and import (SPEC §17.2), for its `keyd.*` losses, its defaulted choices `keydDefault.*` and the `general.*` losses it reports.

- Export kinds of the target with their default policies (SPEC §17.3): `keyd.noHardwareLayers`, `keyd.keyNameMissing`, `keyd.keyNameDuplicate`, `keyd.characterNotTypable`, `keyd.outputTooLong`, `keyd.tooManyLayers` and `keyd.tooManyMacros` (errors); `keyd.fileTooLarge` (fatal); the others warnings.

**Examples**

```json
{ "kinds": { "keyd.characterNotTypable": "accept" } }
```

```json
{ "kinds": { "keyd.unicodeNeedsCompose": "accept", "keydDefault.*": "error" } }
```

**Invalid example**

Rejected: keyd.noSuchKind is not a loss kind.

```json
{ "kinds": { "keyd.noSuchKind": "error" } }
```
