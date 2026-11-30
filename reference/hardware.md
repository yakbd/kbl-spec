# `hardware` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §9.1 hardware](../SPEC.md#91-hardware)) is the normative text: where the two differ, the specification wins.

The layers of the physical keyboard and what each position does in them.

## Example

*No example yet: `examples/reference/hardware.kbl.json`.*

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
  - [`hardware.cldrSpecial`](#hardwarecldrspecial)

## Fields

### `hardware`

The physical keyboard's layers (SPEC §9.1).

- **Type:** object
- **Required:** no
- **Members:** [`hardware.formId`](#hardwareformid), [`hardware.minDeviceWidth`](#hardwaremindevicewidth), [`hardware.layers`](#hardwarelayers), [`hardware.cldrSpecial`](#hardwarecldrspecial)

### `hardware.formId`

The form the layout was designed on (CLDR layers/@formId).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `hardware.minDeviceWidth`

CLDR layers/@minDeviceWidth, millimetres.

- **Type:** integer
- **Rules:** from 1 to 999
- **Required:** no

### `hardware.layers`

The layers.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`hardware.layers[]`](#hardwarelayers-each-item)

### `hardware.layers[]` (each item)

A hardware layer (SPEC §9.1).

- **Type:** object
- **Members:** [`hardware.layers[].id`](#hardwarelayersid), [`hardware.layers[].modifiers`](#hardwarelayersmodifiers), [`hardware.layers[].bindings`](#hardwarelayersbindings), [`hardware.layers[].cldrSpecial`](#hardwarelayerscldrspecial)

### `hardware.layers[].id`

Layer id (CLDR layer/@id).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `hardware.layers[].modifiers`

The modifier sets this layer serves.

- **Type:** [`Modifiers`](types.md#modifiers-type)
- **Required:** yes

### `hardware.layers[].bindings`

Binding per position; an absent position does nothing in this layer.

- **Type:** map from [`PositionId`](types.md#positionid-type) to (string or object with `output` or object with `key` or object with `deadKey` or [`CodeUnits`](types.md#codeunits-type))
- **Required:** yes
- **Members:** [`hardware.layers[].bindings.*`](#hardwarelayersbindings-each-value)

### `hardware.layers[].bindings.*` (each value)

What a position does in a layer (SPEC §9.2).

- **Type:** string or object with `output` or object with `key` or object with `deadKey` or [`CodeUnits`](types.md#codeunits-type)
- **One of:**
  - string; at least 1 character — Shorthand: the key emits this Text.
  - object with `output` — The key emits this MarkedText.
  - object with `key` — The key behaves as this Key of `keys` (or an implied key).
  - object with `deadKey` — The key is this dead key.
  - [`CodeUnits`](types.md#codeunits-type)
- **Members:** [`hardware.layers[].bindings.*.output`](#hardwarelayersbindingsoutput), [`hardware.layers[].bindings.*.key`](#hardwarelayersbindingskey), [`hardware.layers[].bindings.*.deadKey`](#hardwarelayersbindingsdeadkey)

### `hardware.layers[].bindings.*.output`

The emitted text.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** yes

### `hardware.layers[].bindings.*.key`

The KeyId.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `hardware.layers[].bindings.*.deadKey`

The DeadKeyId.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `hardware.layers[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layer, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `hardware.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to the hardware layers element, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
