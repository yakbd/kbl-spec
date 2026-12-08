# `settings` reference

> Reference of the `.kbl.json` format, version 0.5, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §5 settings](../SPEC.md#5-settings)) is the normative text: where the two differ, the specification wins.

Switches that change how the whole layout behaves.

## Example

[`examples/reference/settings.kbl.json`](../examples/reference/settings.kbl.json) is a complete, valid file; the lines of `settings` are marked. Reference example for settings: Caps Lock fallback (the caps layer lists only KeyA, so KeyB falls back to the base layer), Caps Lock released by Shift, and left/right Shift + Backspace typing LRM/RLM.

```json {10-15}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "en-t-k0-kblset",
    "name": "Settings (example)",
    "license": "MIT-0",
    "description": "Reference example for settings: Caps Lock fallback (the caps layer lists only KeyA, so KeyB falls back to the base layer), Caps Lock released by Shift, and left/right Shift + Backspace typing LRM/RLM."
  },
  "settings": {
    "normalization": "enabled",
    "capsLockFallback": true,
    "capsLockOffBy": "shift",
    "bidiMarksOnShiftBackspace": true
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "Backspace": {
      "scanCode": "0E",
      "name": "Backspace"
    },
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "ShiftRight": {
      "scanCode": "36"
    },
    "CapsLock": {
      "scanCode": "3A"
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
          "KeyB": "b",
          "Backspace": "\b"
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
          "KeyB": "B",
          "Backspace": "\b"
        }
      },
      {
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A"
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "settings"
      },
      "suites": [
        {
          "name": "fallback and bidi marks",
          "tests": [
            {
              "name": "caps falls back for KeyB",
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
                  "keystroke": {
                    "position": "KeyB",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "Ab"
                }
              ]
            },
            {
              "name": "right Shift + Backspace types RLM",
              "steps": [
                {
                  "keystroke": {
                    "position": "Backspace",
                    "modifiers": [
                      "shiftR"
                    ]
                  }
                },
                {
                  "check": "\u200F"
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

- [`settings`](#settings)
  - [`settings.normalization`](#settingsnormalization)
  - [`settings.capsLockFallback`](#settingscapslockfallback)
  - [`settings.capsLockOffBy`](#settingscapslockoffby)
  - [`settings.bidiMarksOnShiftBackspace`](#settingsbidimarksonshiftbackspace)

## Fields

### `settings`

Behaviour settings (SPEC §5): normalisation, Caps Lock fallback and release, bidi marks.

- **Type:** object
- **Required:** no
- **Members:** [`normalization`](#settingsnormalization), [`capsLockFallback`](#settingscapslockfallback), [`capsLockOffBy`](#settingscapslockoffby), [`bidiMarksOnShiftBackspace`](#settingsbidimarksonshiftbackspace)
- **Specification:** [SPEC §5 settings](../SPEC.md#5-settings)

Settings that change how keys behave across the whole layout. Every member is optional and has a default, so an absent `settings` means: normalisation enabled, Caps Lock fallback on, Caps Lock turned off by Caps Lock, no bidi marks on Shift + Backspace.

**Examples**

```json
{}
```

```json
{ "capsLockFallback": false }
```

```json
{ "normalization": "disabled", "capsLockOffBy": "shift" }
```

**Invalid example**

Rejected: settings has only the four members of SPEC §5.

```json
{ "capsLock": "fallback" }
```

### `settings.normalization`

CLDR normalisation: enabled (default; NFC output, NFD matching) or disabled (exact code points).

- **Type:** string, one of `"enabled"`, `"disabled"`
- **Required:** no
- **Specification:** [SPEC §5 settings](../SPEC.md#5-settings)

CLDR `settings/@normalization`. `enabled` (the default): output, matching and context are normalised as CLDR describes (NFC output, NFD matching), using UAX #15 for Unicode 18.0.0. `disabled`: exact code points everywhere. A target that does not normalise while typing normalises each output at build time instead (`general.outputNormalized`, `general.normalizationNotApplied`); CodeUnits are never normalised.

**Examples**

```json
"enabled"
```

```json
"disabled"
```

**Invalid example**

Rejected: the values are enabled and disabled.

```json
"NFC"
```

### `settings.capsLockFallback`

With Caps Lock on and no binding in the matched layer, resolve again without Caps Lock (default true).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §5 settings](../SPEC.md#5-settings), [SPEC §9.3 Resolution](../SPEC.md#93-resolution)

With Caps Lock on, when the layer for the full modifier state has no binding for the key, resolve the key again without Caps Lock (SPEC §9.3). Default `true`: Caps Lock layers need only the keys Caps Lock changes. CLDR has no such rule, so a file imported from CLDR has `false`. The explicit nothing `{"output": ""}` stops the fallback for one key.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: the value is a JSON boolean.

```json
"true"
```

### `settings.capsLockOffBy`

What turns Caps Lock off: capsLock (default) or shift (Shift Lock, typewriter rule).

- **Type:** string, one of `"capsLock"`, `"shift"`
- **Required:** no
- **Specification:** [SPEC §5 settings](../SPEC.md#5-settings)

What turns Caps Lock off: `capsLock` (the default), pressing Caps Lock again; or `shift`, pressing Shift ("Shift Lock", the typewriter rule; Windows `KLLF_SHIFTLOCK`). Not in CLDR: a CLDR writer reports `cldr.windowsOnlyDropped` for `shift`.

**Examples**

```json
"capsLock"
```

```json
"shift"
```

**Invalid example**

Rejected: the values are capsLock and shift.

```json
"shiftLock"
```

### `settings.bidiMarksOnShiftBackspace`

Left/right Shift + Backspace type LRM/RLM (default false).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §5 settings](../SPEC.md#5-settings), [SPEC §14.1 Key event](../SPEC.md#141-key-event)

`true`: left Shift + Backspace types U+200E LEFT-TO-RIGHT MARK and right Shift + Backspace U+200F RIGHT-TO-LEFT MARK, whatever else is held, without disturbing a pending dead key (SPEC §14.1 step 3). Default `false`. Not in CLDR (`cldr.windowsOnlyDropped`); Windows `KLLF_LRM_RLM`. Tests press the sides with `shiftL`/`shiftR`.

**Example**

```json
true
```

**Invalid example**

Rejected: the value is a JSON boolean.

```json
1
```
