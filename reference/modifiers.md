# `customModifiers` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)) is the normative text: where the two differ, the specification wins.

Modifier and lock components beyond the built-in ones.

## Example

*No example yet: `examples/reference/modifiers.kbl.json`.*

## Contents

- [`customModifiers`](#custommodifiers)
  - [`customModifiers.*`](#custommodifiers-each-value)
    - [`customModifiers.*.kind`](#custommodifierskind)
    - [`customModifiers.*.positions`](#custommodifierspositions)
    - [`customModifiers.*.fallback`](#custommodifiersfallback)
    - [`customModifiers.*.description`](#custommodifiersdescription)

## Fields

### `customModifiers`

Custom modifier components (SPEC §7.2).

- **Type:** map from string to object
- **Rules:** names match `^[A-Za-z][A-Za-z0-9]{0,31}$`; no name is one of `"none"`, `"other"`, `"shift"`, `"ctrl"`, `"ctrlL"`, `"ctrlR"`, `"alt"`, `"altL"`, `"altR"`, `"caps"`
- **Required:** no
- **Members:** [`customModifiers.*`](#custommodifiers-each-value)

### `customModifiers.*` (each value)

A custom modifier component (SPEC §7.2).

- **Type:** object
- **Members:** [`customModifiers.*.kind`](#custommodifierskind), [`customModifiers.*.positions`](#custommodifierspositions), [`customModifiers.*.fallback`](#custommodifiersfallback), [`customModifiers.*.description`](#custommodifiersdescription)

### `customModifiers.*.kind`

held: active while held; lock: toggled.

- **Type:** string, one of `"held"`, `"lock"`
- **Required:** yes

### `customModifiers.*.positions`

The positions that operate it.

- **Type:** array of [`PositionId`](types.md#positionid-type)
- **Rules:** at least 1 item; no item twice
- **Required:** yes
- **Items:** [`PositionId`](types.md#positionid-type)

### `customModifiers.*.fallback`

lock only: with the lock on and no binding in the matched layer, resolve again without it (SPEC §9.3). Default true.

- **Type:** boolean
- **Required:** no

### `customModifiers.*.description`

Free text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
