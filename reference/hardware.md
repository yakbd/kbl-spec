# `hardware` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §9.1 hardware](../SPEC.md#91-hardware)) is the normative text: where the two differ, the specification wins.

The layers of the physical keyboard and what each position does in them.

## Examples

[`examples/reference/hardware.kbl.json`](../examples/reference/hardware.kbl.json) is a complete, valid file; the lines of `hardware` are marked. Reference example for hardware: a form, base, Shift, Caps Lock and AltGr layers, the shorthand and object bindings, CodeUnits, the explicit nothing that stops Caps Lock fallback (Digit1 with Caps Lock), and an absent binding that falls back (KeyQ with Caps Lock).

```json {43-112}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "de-t-k0-kblhw",
    "name": "Hardware layers (example)",
    "license": "MIT-0",
    "description": "Reference example for hardware: a form, base, Shift, Caps Lock and AltGr layers, the shorthand and object bindings, CodeUnits, the explicit nothing that stops Caps Lock fallback (Digit1 with Caps Lock), and an absent binding that falls back (KeyQ with Caps Lock)."
  },
  "settings": {
    "capsLockFallback": true
  },
  "positions": {
    "Digit1": {
      "scanCode": "02"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "forms": {
    "row": {
      "rows": [
        [
          "Digit1"
        ],
        [
          "KeyQ",
          "KeyE"
        ],
        [
          "Space"
        ]
      ]
    }
  },
  "hardware": {
    "formId": "row",
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "Digit1": "1",
          "KeyQ": "q",
          "KeyE": "e",
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ],
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "Digit1": "!",
          "KeyQ": "Q",
          "KeyE": "E",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "Digit1": {
            "output": ""
          },
          "KeyE": "E"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "ctrl",
            "alt"
          ],
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€",
          "KeyQ": "@",
          "Digit1": {
            "utf16": [
              "D800"
            ]
          }
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "hardware"
      },
      "suites": [
        {
          "name": "resolution",
          "tests": [
            {
              "name": "Caps Lock",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyQ",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit1",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyE",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "qE"
                }
              ]
            },
            {
              "name": "AltGr",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyE",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "check": "€"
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

[`examples/reference/hardware-altgr-letters.kbl.json`](../examples/reference/hardware-altgr-letters.kbl.json) is a complete, valid file; the lines of `hardware` are marked. Reference example for hardware: an AltGr layer that adds the letters á, ð and ó, with their capitals on Shift+AltGr. Caps Lock gives the capitals on the base keys and on AltGr, and Shift with Caps Lock gives lower case again, so the file has Caps Lock layers for both. On Windows the AltGr keys become CAPLOKALTGR (Windows build rules §6, rule 2). Its AltGr layer lists only ["altR"]; in a file whose AltGr layer also lists the twin ["ctrl", "alt"] (an import of a Windows layout with AltGr does), each new AltGr layer lists its own twin too, as in ["shift", "altR"] with ["shift", "ctrl", "alt"] (RECIPES, layers in brief). metadata.id names the language (Faroese) and registration.langId the matching LANGID 0438.

```json {24-136}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "fo-t-k0-kblaltgr",
    "name": "AltGr letters (example)",
    "license": "MIT-0",
    "description": "Reference example for hardware: an AltGr layer that adds the letters á, ð and ó, with their capitals on Shift+AltGr. Caps Lock gives the capitals on the base keys and on AltGr, and Shift with Caps Lock gives lower case again, so the file has Caps Lock layers for both. On Windows the AltGr keys become CAPLOKALTGR (Windows build rules §6, rule 2). Its AltGr layer lists only [\"altR\"]; in a file whose AltGr layer also lists the twin [\"ctrl\", \"alt\"] (an import of a Windows layout with AltGr does), each new AltGr layer lists its own twin too, as in [\"shift\", \"altR\"] with [\"shift\", \"ctrl\", \"alt\"] (RECIPES, layers in brief). metadata.id names the language (Faroese) and registration.langId the matching LANGID 0438."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "KeyO": {
      "scanCode": "18"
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
          "KeyA": "a",
          "KeyD": "d",
          "KeyO": "o",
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
          "KeyA": "A",
          "KeyD": "D",
          "KeyO": "O",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyD": "D",
          "KeyO": "O"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "a",
          "KeyD": "d",
          "KeyO": "o"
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
          "KeyA": "á",
          "KeyD": "ð",
          "KeyO": "ó"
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
          "KeyA": "Á",
          "KeyD": "Ð",
          "KeyO": "Ó"
        }
      },
      {
        "id": "capsAltgr",
        "modifiers": [
          [
            "caps",
            "altR"
          ]
        ],
        "bindings": {
          "KeyA": "Á",
          "KeyD": "Ð",
          "KeyO": "Ó"
        }
      },
      {
        "id": "capsAltgrShift",
        "modifiers": [
          [
            "caps",
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyA": "á",
          "KeyD": "ð",
          "KeyO": "ó"
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "altgr letters"
      },
      "suites": [
        {
          "name": "letters",
          "tests": [
            {
              "name": "AltGr+d",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyD",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "check": "ð"
                }
              ]
            },
            {
              "name": "Shift+AltGr+d",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyD",
                    "modifiers": [
                      "shift",
                      "altR"
                    ]
                  }
                },
                {
                  "check": "Ð"
                }
              ]
            },
            {
              "name": "Caps Lock, a",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyA",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "A"
                }
              ]
            },
            {
              "name": "Caps Lock, AltGr+a",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyA",
                    "modifiers": [
                      "altR"
                    ],
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "Á"
                }
              ]
            },
            {
              "name": "Caps Lock, Shift+AltGr+o",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyO",
                    "modifiers": [
                      "shift",
                      "altR"
                    ],
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "ó"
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
        "langId": "0438"
      }
    }
  }
}
```

## Contents

- [`hardware`](#hardware)
  - [`hardware.formId`](#hardwareformid)
  - [`hardware.minDeviceWidth`](#hardwaremindevicewidth)
  - [`hardware.layers`](#hardwarelayers)
    - [`hardware.layers[]`](#hardwarelayers-each-item)
      - [`hardware.layers[].id`](#hardwarelayersid)
      - [`hardware.layers[].modifiers`](#hardwarelayersmodifiers)
      - [`hardware.layers[].bindings`](#hardwarelayersbindings)
        - [`hardware.layers[].bindings.*`](#hardwarelayersbindings-each-value)
          - [`hardware.layers[].bindings.*.output`](#hardwarelayersbindingsoutput)
          - [`hardware.layers[].bindings.*.key`](#hardwarelayersbindingskey)
          - [`hardware.layers[].bindings.*.deadKey`](#hardwarelayersbindingsdeadkey)
      - [`hardware.layers[].cldrSpecial`](#hardwarelayerscldrspecial)
        - [`hardware.layers[].cldrSpecial[]`](#hardwarelayerscldrspecial-each-item)
  - [`hardware.cldrSpecial`](#hardwarecldrspecial)
    - [`hardware.cldrSpecial[]`](#hardwarecldrspecial-each-item)

## Fields

### `hardware`

The physical keyboard's layers (SPEC §9.1), at most one hardware layer set.

- **Type:** object
- **Required:** no
- **Members:** [`formId`](#hardwareformid), [`minDeviceWidth`](#hardwaremindevicewidth), [`layers`](#hardwarelayers), [`cldrSpecial`](#hardwarecldrspecial)
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware)

The layers of the physical keyboard. A file has at most one hardware layer set, as in CLDR. A file needs `hardware` or `touch` to describe a usable layout: with neither, every build reports `general.noLayers`.

**Example**

```json
{ "formId": "iso", "layers": [{ "modifiers": [[]], "bindings": { "KeyA": "a" } }] }
```

**Invalid example**

Rejected: hardware has at least one layer.

```json
{ "layers": [] }
```

### `hardware.formId`

The form the layout was designed on (CLDR layers/@formId); MUST be in `forms`.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware), [SPEC §6.2 forms](../SPEC.md#62-forms)

The form the layout was designed on (CLDR `layers/@formId`). When given it MUST be a key of `forms` (`general.unresolvedReference`), also for CLDR's implied forms `us`, `iso`, `abnt2`, `jis`, `ks`.

**Examples**

```json
"iso"
```

```json
"us"
```

### `hardware.minDeviceWidth`

CLDR layers/@minDeviceWidth, millimetres, 1–999.

- **Type:** integer
- **Rules:** from 1 to 999
- **Required:** no
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware)

CLDR's `layers/@minDeviceWidth` for the hardware layers, in millimetres (1–999).

**Example**

```json
150
```

**Invalid example**

Rejected: the width is 1 to 999 mm.

```json
0
```

### `hardware.layers`

The hardware layers; at least one.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#hardwarelayers-each-item)
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware)

The hardware layers. Order carries no meaning for resolution: each modifier state matches at most one layer (SPEC §7.3). The base layer is the one whose modifier set is `[]`. A key's output in a state (SPEC §9.3) is the binding of the layer that matches the state. If that layer does not list the key, or no layer matches, and Caps Lock is on, the same state without Caps Lock is tried (`settings.capsLockFallback`, default `true`), then without each custom lock that has `fallback`. Otherwise the key types nothing (an `["other"]` layer serves states no layer matches). So a Caps Lock layer lists only the keys Caps Lock changes, and `{"output": ""}` stops the fallback for one key.

**Example**

```json
[
  { "modifiers": [[]], "bindings": { "KeyA": "a" } },
  { "modifiers": [["shift"]], "bindings": { "KeyA": "A" } }
]
```

**Invalid example**

Rejected: hardware has at least one layer; leave hardware out instead.

```json
[]
```

### `hardware.layers[]` (each item)

A hardware layer (SPEC §9.1): the modifier sets it serves and a binding per position.

- **Type:** object
- **Members:** [`id`](#hardwarelayersid), [`modifiers`](#hardwarelayersmodifiers), [`bindings`](#hardwarelayersbindings), [`cldrSpecial`](#hardwarelayerscldrspecial)
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware)

One layer of the physical keyboard: the modifier sets it serves (`modifiers`) and what each position does in it (`bindings`). The binding of a key press is found by SPEC §9.3's resolution.

**Examples**

```json
{ "modifiers": [[]], "bindings": { "KeyA": "a" } }
```

```json
{ "id": "caps", "modifiers": [["caps"]], "bindings": { "KeyA": "A" } }
```

**Invalid examples**

Rejected: a hardware layer needs bindings.

```json
{ "modifiers": [[]] }
```

Rejected: a hardware layer needs modifiers.

```json
{ "bindings": { "KeyA": "a" } }
```

### `hardware.layers[].id`

The layer's id (CLDR layer/@id); optional on hardware.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware)

An optional id for the layer (CLDR `layer/@id`). Hardware layers are chosen by their modifier sets, not by id.

**Examples**

```json
"base"
```

```json
"altgr"
```

### `hardware.layers[].modifiers`

The modifier sets this layer serves; the layer applies when one of them matches.

- **Type:** [`Modifiers`](types.md#modifiers-type)
- **Required:** yes
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware), [SPEC §7.3 Matching](../SPEC.md#73-matching)

The modifier states this layer serves (CLDR's comma-separated list), an array of modifier sets: the layer applies when any one of them matches (SPEC §7.3). A set matches **exactly**: every component it names is active and every other one is not, Caps Lock included. So `["altR"]` serves AltGr alone, not Shift+AltGr (`["shift", "altR"]`) and not AltGr with Caps Lock on (`["caps", "altR"]`). Each of those needs a set of its own, in this layer or another. `ctrl` and `alt` accept either side, `ctrlL`/`ctrlR`/`altL`/`altR` one side only. No two layers may match the same state (`general.layerOverlap`, fatal).

**Examples**

```json
[[]]
```

```json
[["shift"]]
```

```json
[["ctrl", "alt"], ["altR"]]
```

**Invalid example**

Rejected: modifiers is an array of sets: [["shift"]].

```json
["shift"]
```

### `hardware.layers[].bindings`

Binding per position; an absent position does nothing in this layer.

- **Type:** map from [`PositionId`](types.md#positionid-type) to (string or object with `output` or object with `key` or object with `deadKey` or [`CodeUnits`](types.md#codeunits-type))
- **Required:** yes
- **Each value:** [`*`](#hardwarelayersbindings-each-value)
- **Specification:** [SPEC §9.1 hardware](../SPEC.md#91-hardware), [SPEC §9.2 Bindings](../SPEC.md#92-bindings)

What each position does in this layer, an object from PositionId to Binding (SPEC §9.2). A position not listed does nothing in this layer, but Caps Lock and lock fallback may then find a binding in another (SPEC §9.3). `{"output": ""}` is the explicit nothing that stops the fallback. Each position must be defined in `positions`, and a position that operates a modifier may not be bound (`general.bindingOnModifier`).

**Example**

```json
{ "KeyA": "a", "KeyQ": { "deadKey": "circumflex" }, "Backspace": "\b" }
```

**Invalid example**

Rejected: an empty text is not a binding; write {"output": ""}.

```json
{ "KeyA": "" }
```

### `hardware.layers[].bindings.*` (each value)

What a position does in a layer (SPEC §9.2): text, a Key, a dead key or CodeUnits.

- **Type:** string or object with `output` or object with `key` or object with `deadKey` or [`CodeUnits`](types.md#codeunits-type)
- **One of:**
  - string; at least 1 character — Shorthand for {"output": text}: the key emits this non-empty Text.
  - object with `output` — The key emits this MarkedText.
  - object with `key` — The key behaves as this Key of `keys` (or an implied key).
  - object with `deadKey` — The key is this dead key.
  - [`CodeUnits`](types.md#codeunits-type)
- **Members:** [`output`](#hardwarelayersbindingsoutput), [`key`](#hardwarelayersbindingskey), [`deadKey`](#hardwarelayersbindingsdeadkey)
- **Specification:** [SPEC §9.2 Bindings](../SPEC.md#92-bindings), [SPEC §9.3 Resolution](../SPEC.md#93-resolution)

What a position does in one hardware layer. A non-empty Text is shorthand for `{"output": text}`; `{"output": MarkedText}` emits text with markers or variables; `{"key": KeyId}` behaves as that Key of `keys` (or an implied key, SPEC §8); `{"deadKey": DeadKeyId}` is that dead key; CodeUnits emit exact UTF-16 units (Windows only). `{"output": ""}` is the **explicit nothing**: resolution stops there, so Caps Lock and lock fallback do not apply and a pending dead key is not disturbed. Where fallback should apply, leave the position out instead (D64). A text of exactly U+0008 is the backspace action (SPEC §14.3). A position that operates a modifier may not have a binding (`general.bindingOnModifier`).

**Examples**

```json
"a"
```

```json
{ "output": "" }
```

```json
{ "key": "a-acute" }
```

```json
{ "deadKey": "acute" }
```

```json
{ "utf16": ["D800"] }
```

```json
"\b"
```

*as object with `output`:*

```json
{ "output": ["e", { "marker": "acute" }] }
```

*as object with `key`:*

```json
{ "key": "space" }
```

**Invalid examples**

Rejected: the shorthand is non-empty; the explicit nothing is {"output": ""}; the shorthand is non-empty; the explicit nothing is {"output": ""}.

```json
""
```

Rejected: a binding is one of its forms, never two at once.

```json
{ "key": "a", "deadKey": "acute" }
```

Rejected: an absent position does nothing; there is no null binding.

```json
null
```

### `hardware.layers[].bindings.*.output`

The emitted text; "" is the explicit nothing, which stops resolution.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** yes

The text the key emits, a MarkedText. `""` is the explicit nothing: resolution stops, so Caps Lock and lock fallback do not apply, and a pending dead key stays pending (SPEC §9.2).

**Examples**

```json
"é"
```

```json
""
```

```json
["e", { "marker": "acute" }]
```

### `hardware.layers[].bindings.*.key`

The KeyId of a Key of `keys` or an implied key.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

The position behaves as this Key: a KeyId of `keys`, or an implied key (`a`, `1`, `space`, …). It must resolve (`general.unresolvedReference`).

**Examples**

```json
"a-acute"
```

```json
"space"
```

### `hardware.layers[].bindings.*.deadKey`

The DeadKeyId of a dead key of `deadKeys`.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

The position is this dead key of `deadKeys`: pressing it makes the dead key pending (SPEC §14.2). It must be defined (`general.unresolvedReference`).

**Example**

```json
"acute"
```

### `hardware.layers[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layer, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#hardwarelayerscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this layer, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `hardware.layers[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `hardware.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to the hardware layers element, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#hardwarecldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to the hardware layers element, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `hardware.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
