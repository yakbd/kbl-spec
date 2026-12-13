# `positions` and `forms` reference

> Reference of the `.kbl.json` format, version 0.8, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §6.1 positions](../SPEC.md#61-positions), [SPEC §6.2 forms](../SPEC.md#62-forms)) is the normative text: where the two differ, the specification wins.

The physical keys (positions) and the hardware arrangements they form.

A form is optional, and a layout needs none to serve a keyboard: one that binds `IntlBackslash` (the extra key left of Z) already works on ISO keyboards, whatever its form. A form changes no Windows, macOS, Linux (XKB), Android, ChromeOS or iOS build; it is read by the YAKBD Editor (which keyboard it draws; without one it draws ISO when `IntlBackslash` is bound, else US), by the CLDR Keyboard 3.0 XML export and the Keyman LDML build (the form they name; without `formId` the file's only form, else the one the ISO, JIS and ABNT2 keys bound need: `iso` when `IntlBackslash` is bound). A file that names one of the implied forms in `hardware.formId` still carries its rows in full in `forms` (SPEC §6.2).

## Example

[`examples/reference/positions-forms.kbl.json`](../examples/reference/positions-forms.kbl.json) is a complete, valid file; the lines of `positions` and `forms` are marked. Reference example for positions and forms: positions with scan codes, names, a Num Lock key and a description; a custom form; a position (Escape) with no binding that still carries its scan code and name.

```json {10-44,45-62}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "en-t-k0-kblpos",
    "name": "Positions and forms (example)",
    "license": "MIT-0",
    "description": "Reference example for positions and forms: positions with scan codes, names, a Num Lock key and a description; a custom form; a position (Escape) with no binding that still carries its scan code and name."
  },
  "positions": {
    "Escape": {
      "scanCode": "01",
      "name": "Esc"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "IntlBackslash": {
      "scanCode": "56",
      "description": "The extra key left of Z on ISO keyboards."
    },
    "Numpad7": {
      "scanCode": "47",
      "name": "Num 7",
      "numLock": true
    },
    "NumpadEnter": {
      "scanCode": "E01C",
      "name": "Num Enter"
    },
    "Space": {
      "scanCode": "39",
      "name": "Space"
    }
  },
  "forms": {
    "mini": {
      "rows": [
        [
          "KeyQ",
          "KeyW"
        ],
        [
          "IntlBackslash",
          "KeyA",
          "KeyS"
        ],
        [
          "Space"
        ]
      ]
    }
  },
  "hardware": {
    "formId": "mini",
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyA": "a",
          "KeyS": "s",
          "IntlBackslash": "<",
          "Numpad7": "7",
          "NumpadEnter": "\r",
          "Space": " "
        }
      }
    ]
  }
}
```

## Contents

- [`positions`](#positions)
  - [`positions.*`](#positions-each-value)
    - [`positions.*.scanCode`](#positionsscancode)
    - [`positions.*.name`](#positionsname)
    - [`positions.*.numLock`](#positionsnumlock)
    - [`positions.*.description`](#positionsdescription)
    - [`positions.*.finger`](#positionsfinger)
- [`forms`](#forms)
  - [`forms.*`](#forms-each-value)
    - [`forms.*.rows`](#formsrows)
      - [`forms.*.rows[]`](#formsrows-each-item)
    - [`forms.*.cldrSpecial`](#formscldrspecial)
      - [`forms.*.cldrSpecial[]`](#formscldrspecial-each-item)

## Fields

### `positions`

Physical keys by PositionId (SPEC §6.1).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object
- **Required:** no
- **Each value:** [`*`](#positions-each-value)
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions)

The physical keys of the hardware keyboard, an object from PositionId to Position. W3C UI Events `code` values (`KeyA`, `Digit1`, …) are the recommended names (SPEC Appendix A); other ids are allowed. Bindings, forms, custom modifiers and target pins name positions by these ids.

**Example**

```json
{
  "KeyA": { "scanCode": "1E" },
  "IntlBackslash": { "scanCode": "56" },
  "Escape": { "scanCode": "01", "name": "Esc" }
}
```

**Invalid example**

Rejected: a position id starts with a letter.

```json
{ "1": { "scanCode": "02" } }
```

### `positions.*` (each value)

A physical key (SPEC §6.1): its scan code, name and Num Lock behaviour.

- **Type:** object
- **Members:** [`scanCode`](#positionsscancode), [`name`](#positionsname), [`numLock`](#positionsnumlock), [`description`](#positionsdescription), [`finger`](#positionsfinger)
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions)

One physical key of a hardware keyboard, which is not the same as a CLDR key (SPEC §8): the layers bind positions to outputs. Every member is optional. A position with no binding anywhere still means something: it can carry a scan code, a name and target data (Escape or F1 on Windows).

**Examples**

```json
{ "scanCode": "1E" }
```

```json
{ "scanCode": "01", "name": "Esc" }
```

```json
{ "scanCode": "47", "numLock": true }
```

```json
{}
```

**Invalid example**

Rejected: virtual keys go in targets.windows.keys, not in positions.

```json
{ "scanCode": "1E", "vk": "A" }
```

### `positions.*.scanCode`

PC scan code (set 1 make code): 2 hex digits, or 4 with the prefix E0 or E1; unique among positions.

- **Type:** string
- **Rules:** matches `^([0-9A-Fa-f]{2}|[Ee][01][0-9A-Fa-f]{2})$`
- **Required:** no
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions)

The key's PC scan code, the set-1 make code: two hexadecimal digits (`"1E"`), or four with the prefix `E0` (`"E01D"`) or `E1` (`"E11D"`, Pause); either case. Two positions may not have the same scan code (`general.duplicateScanCode`, fatal). SPEC Appendix A lists the codes of the recommended position names; a file always states its own.

**Examples**

```json
"1E"
```

```json
"E01D"
```

```json
"E11D"
```

```json
"56"
```

**Invalid examples**

Rejected: a scan code is plain hex digits, no 0x.

```json
"0x1E"
```

Rejected: a four-digit scan code starts with E0 or E1.

```json
"E21D"
```

Rejected: a scan code is a string of hex digits.

```json
30
```

### `positions.*.name`

The key's name as a user interface shows it, such as Esc or Num Enter (Windows key names, .klc KEYNAME).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions)

The key's name as a user interface shows it (`Esc`, `Num Enter`): the Windows key-name tables, `.klc` `KEYNAME` / `KEYNAME_EXT`. It names the physical key; what the key types is in the layers.

**Examples**

```json
"Esc"
```

```json
"Num Enter"
```

```json
"Backspace"
```

### `positions.*.numLock`

true: the key is a number-pad key subject to Num Lock (SPEC §14.1); default false.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions), [SPEC §14.1 Key event](../SPEC.md#141-key-event)

`true`: a number-pad key subject to Num Lock. With Num Lock on and Shift not held, its binding is resolved as usual; otherwise it is a navigation key that produces no text (SPEC §14.1 step 2). Default `false`.

**Example**

```json
true
```

**Invalid example**

Rejected: the value is a JSON boolean.

```json
"on"
```

### `positions.*.description`

Free text about the position.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions)

Free text about the physical key, for people reading the file.

**Example**

```json
"The extra key left of Z on ISO keyboards."
```

### `positions.*.finger`

The finger that presses the key: L or R hand, then P pinky, R ring, M middle, I index, T thumb (since 0.8).

- **Type:** string, one of `"LP"`, `"LR"`, `"LM"`, `"LI"`, `"LT"`, `"RT"`, `"RI"`, `"RM"`, `"RR"`, `"RP"`
- **Required:** no
- **Since:** 0.8
- **Specification:** [SPEC §6.1 positions](../SPEC.md#61-positions), [targets/dof §3 Fingering](../targets/dof.md#3-fingering), [targets/akl §3 Board and fingers](../targets/akl.md#3-board-and-fingers)

The finger that presses the key, as the `.dof` and akl.gg fingerings give it: `L` or `R` for the hand, then `P` (pinky), `R` (ring), `M` (middle), `I` (index) or `T` (thumb). In the order `LP`, `LR`, `LM`, `LI`, `LT`, `RT`, `RI`, `RM`, `RR`, `RP` they are the digits `0` to `9` of those formats.

- Informative: no build changes what a key types because of it. The `dof` and `akl` conversions write and read it (`targets/dof.md` §3, `targets/akl.md` §3).
- Without it those conversions use the `finger` column of their position table (rule `finger`).

**Examples**

```json
"LI"
```

```json
"RP"
```

```json
"LT"
```

**Invalid examples**

Rejected: a finger is a name such as LI; the digits are those of the dof and akl.gg files.

```json
"3"
```

Rejected: the second letter is P, R, M, I or T.

```json
"LX"
```

### `forms`

Hardware forms by FormId (SPEC §6.2).

- **Type:** map from [`Id`](types.md#id-type) to object with `rows`, `cldrSpecial`
- **Rules:** no name `"touch"`
- **Required:** no
- **Each value:** [`*`](#forms-each-value)
- **Specification:** [SPEC §6.2 forms](../SPEC.md#62-forms)

Hardware arrangements by FormId. The ids `us`, `iso`, `abnt2`, `jis` and `ks` mean CLDR's implied forms: a file that uses one MUST still include it here (a file is self-contained), with CLDR's rows translated to positions (SPEC Appendix A). The id `touch` is reserved. `hardware.formId` names the form the layout was designed on.

**Example**

```json
{ "ergo": { "rows": [["KeyQ", "KeyW", "KeyE"], ["KeyA", "KeyS", "KeyD"]] } }
```

**Invalid example**

Rejected: the form id touch is reserved.

```json
{ "touch": { "rows": [["KeyQ"]] } }
```

**Names of the map**

```json
"us"
```

```json
"iso"
```

```json
"ergo60"
```

### `forms.*` (each value)

A hardware form (SPEC §6.2): rows of positions (CLDR form).

- **Type:** object with `rows`, `cldrSpecial`
- **Members:** [`rows`](#formsrows), [`cldrSpecial`](#formscldrspecial)
- **Specification:** [SPEC §6.2 forms](../SPEC.md#62-forms)

A hardware arrangement: rows of positions, top to bottom and left to right (CLDR `form`, whose rows list scan codes; here the scan code lives on the position).

**Example**

```json
{ "rows": [["KeyQ", "KeyW", "KeyE"], ["KeyA", "KeyS", "KeyD"], ["Space"]] }
```

**Invalid example**

Rejected: a form has only rows and cldrSpecial.

```json
{ "rows": [["KeyQ"]], "name": "mini" }
```

### `forms.*.rows`

Rows top to bottom, each a list of positions left to right; only the non-frame keys.

- **Type:** array of array of [`PositionId`](types.md#positionid-type)
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#formsrows-each-item)
- **Specification:** [SPEC §6.2 forms](../SPEC.md#62-forms)

The rows of the form, top to bottom, each an array of PositionIds left to right. As in CLDR, only the non-frame keys are listed (the implied forms in SPEC Appendix A show which). Every position used must be defined in `positions` (`general.unresolvedReference`).

**Example**

```json
[["Digit1", "Digit2", "Digit3"], ["KeyQ", "KeyW", "KeyE"], ["Space"]]
```

**Invalid examples**

Rejected: a form has at least one row.

```json
[]
```

Rejected: rows is an array of rows, each an array.

```json
["KeyQ", "KeyW"]
```

### `forms.*.rows[]` (each item)

One row, its positions left to right.

- **Type:** array of [`PositionId`](types.md#positionid-type)
- **Items:** [`PositionId`](types.md#positionid-type)

**Example**

```json
["KeyZ", "KeyX", "KeyC"]
```

### `forms.*.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this form, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#formscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this form, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `forms.*.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
