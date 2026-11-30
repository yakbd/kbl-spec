# `settings` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §5 settings](../SPEC.md#5-settings)) is the normative text: where the two differ, the specification wins.

Switches that change how the whole layout behaves.

## Example

*No example yet: `examples/reference/settings.kbl.json`.*

## Contents

- [`settings`](#settings)
  - [`settings.normalization`](#settingsnormalization)
  - [`settings.capsLockFallback`](#settingscapslockfallback)
  - [`settings.capsLockOffBy`](#settingscapslockoffby)
  - [`settings.bidiMarksOnShiftBackspace`](#settingsbidimarksonshiftbackspace)

## Fields

### `settings`

Behaviour settings (SPEC §5).

- **Type:** object
- **Required:** no
- **Members:** [`settings.normalization`](#settingsnormalization), [`settings.capsLockFallback`](#settingscapslockfallback), [`settings.capsLockOffBy`](#settingscapslockoffby), [`settings.bidiMarksOnShiftBackspace`](#settingsbidimarksonshiftbackspace)

### `settings.normalization`

CLDR normalisation: enabled (default) or disabled.

- **Type:** string, one of `"enabled"`, `"disabled"`
- **Required:** no

### `settings.capsLockFallback`

With Caps Lock on and no binding in the matched layer, resolve again without Caps Lock (default true).

- **Type:** boolean
- **Required:** no

### `settings.capsLockOffBy`

What turns Caps Lock off: capsLock (default) or shift (Shift Lock).

- **Type:** string, one of `"capsLock"`, `"shift"`
- **Required:** no

### `settings.bidiMarksOnShiftBackspace`

Left/right Shift + Backspace type LRM/RLM (default false).

- **Type:** boolean
- **Required:** no
