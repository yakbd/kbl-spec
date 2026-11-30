# `targets.chromeos` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.9 targets.chromeos](../SPEC.md#169-targetschromeos)) is the normative text: where the two differ, the specification wins.

The ChromeOS input method build options of a layout. The target's build rules: [targets/chromeos.md](../targets/chromeos.md).

## Example

*No example yet: `examples/reference/targets-chromeos.kbl.json`.*

## Contents

- [`targets.chromeos`](#targetschromeos)
  - [`targets.chromeos.name`](#targetschromeosname)
  - [`targets.chromeos.engineId`](#targetschromeosengineid)
  - [`targets.chromeos.version`](#targetschromeosversion)
  - [`targets.chromeos.language`](#targetschromeoslanguage)
  - [`targets.chromeos.description`](#targetschromeosdescription)
  - [`targets.chromeos.systemLayout`](#targetschromeossystemlayout)
  - [`targets.chromeos.keys`](#targetschromeoskeys)
    - [`targets.chromeos.keys.*`](#targetschromeoskeys-each-value)
      - [`targets.chromeos.keys.*.code`](#targetschromeoskeyscode)
  - [`targets.chromeos.onLoss`](#targetschromeosonloss)

## Fields

### `targets.chromeos`

ChromeOS input-method build choices (SPEC §16.9, targets/chromeos.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.chromeos.name`](#targetschromeosname), [`targets.chromeos.engineId`](#targetschromeosengineid), [`targets.chromeos.version`](#targetschromeosversion), [`targets.chromeos.language`](#targetschromeoslanguage), [`targets.chromeos.description`](#targetschromeosdescription), [`targets.chromeos.systemLayout`](#targetschromeossystemlayout), [`targets.chromeos.keys`](#targetschromeoskeys), [`targets.chromeos.onLoss`](#targetschromeosonloss)

### `targets.chromeos.name`

The extension's name and the input method's name in the ChromeOS settings: manifest name and input_components name, at most 75 characters (rule name).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,75}$`
- **Required:** no

### `targets.chromeos.engineId`

The input component's id (input_components id), the engine id chrome.input.ime names; not Chrome's extension id (rule engineId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`
- **Required:** no

### `targets.chromeos.version`

The manifest version: one to four dot-separated integers 0-65535 without leading zeros; Chrome also refuses all zeros (rule version).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]{0,4})(\.(0|[1-9][0-9]{0,4})){0,3}$`
- **Required:** no

### `targets.chromeos.language`

The input component's language, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no

### `targets.chromeos.description`

The manifest description, at most 132 characters (rule description).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,132}$`
- **Required:** no

### `targets.chromeos.systemLayout`

The input component's layouts entry: the system keyboard layout ChromeOS keeps under the input method, which gives the keys the layout leaves to the system, Control and Alt shortcuts among them (rule systemLayout).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9][A-Za-z0-9:()_+-]{0,63}$`
- **Required:** no

### `targets.chromeos.keys`

Per position: its DOM code (rule code, targets/chromeos-default-code.tsv).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `code`
- **Required:** no
- **Members:** [`targets.chromeos.keys.*`](#targetschromeoskeys-each-value)

### `targets.chromeos.keys.*` (each value)

One position's ChromeOS key.

- **Type:** object with `code`
- **Members:** [`targets.chromeos.keys.*.code`](#targetschromeoskeyscode)

### `targets.chromeos.keys.*.code`

The DOM KeyboardEvent code of the position (rule code).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,63}$`
- **Required:** yes

### `targets.chromeos.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
