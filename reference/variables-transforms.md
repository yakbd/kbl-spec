# `variables` and `transforms` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §13.1 variables](../SPEC.md#131-variables), [SPEC §13.2 transforms](../SPEC.md#132-transforms)) is the normative text: where the two differ, the specification wins.

Variables, and the transforms and reorders applied to the text after each input.

## Example

*No example yet: `examples/reference/variables-transforms.kbl.json`.*

## Contents

- [`variables`](#variables)
  - [`variables[]`](#variables-each-item)
    - [`variables[].id`](#variablesid)
    - [`variables[].type`](#variablestype)
    - [`variables[].value`](#variablesvalue)
- [`transforms`](#transforms)
  - [`transforms.simple`](#transformssimple)
  - [`transforms.backspace`](#transformsbackspace)
  - [`transforms.cldrSpecial`](#transformscldrspecial)
    - [`transforms.cldrSpecial.simple`](#transformscldrspecialsimple)
    - [`transforms.cldrSpecial.backspace`](#transformscldrspecialbackspace)

## Fields

### `variables`

CLDR variables in order (SPEC §13.1).

- **Type:** array of object with `id`, `type`, `value`
- **Required:** no
- **Members:** [`variables[]`](#variables-each-item)

### `variables[]` (each item)

A CLDR variable (SPEC §13.1).

- **Type:** object with `id`, `type`, `value`
- **Members:** [`variables[].id`](#variablesid), [`variables[].type`](#variablestype), [`variables[].value`](#variablesvalue)

### `variables[].id`

Unique id.

- **Type:** [`VariableId`](types.md#variableid-type)
- **Required:** yes

### `variables[].type`

string, set or uset.

- **Type:** string, one of `"string"`, `"set"`, `"uset"`
- **Required:** yes

### `variables[].value`

Value in CLDR syntax.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes

### `transforms`

CLDR transforms (SPEC §13.2).

- **Type:** object with `simple`, `backspace`, `cldrSpecial`
- **Required:** no
- **Members:** [`transforms.simple`](#transformssimple), [`transforms.backspace`](#transformsbackspace), [`transforms.cldrSpecial`](#transformscldrspecial)

### `transforms.simple`

Groups applied after each input.

- **Type:** array of ([`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type))
- **Required:** no
- **Items:** [`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type) — A transform group: transforms or reorders, never both (SPEC §13.2).

### `transforms.backspace`

Groups applied on the backspace action.

- **Type:** array of ([`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type))
- **Required:** no
- **Items:** [`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type) — A transform group: transforms or reorders, never both (SPEC §13.2).

### `transforms.cldrSpecial`

special children of the transforms elements.

- **Type:** object with `simple`, `backspace`
- **Required:** no
- **Members:** [`transforms.cldrSpecial.simple`](#transformscldrspecialsimple), [`transforms.cldrSpecial.backspace`](#transformscldrspecialbackspace)

### `transforms.cldrSpecial.simple`

Complete XML text of each CLDR <special> element whose parent corresponds to transforms type=simple, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `transforms.cldrSpecial.backspace`

Complete XML text of each CLDR <special> element whose parent corresponds to transforms type=backspace, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

## Types on this page

### `Pattern` type

A CLDR transform/reorder pattern or variable value, verbatim in CLDR syntax (SPEC §2.4).

- **Type:** string
- **Used by:** [`variables[].value`](#variablesvalue), [`TransformGroup.transforms[].from`](#transformgrouptransformsfrom), [`TransformGroup.transforms[].to`](#transformgrouptransformsto), [`ReorderGroup.reorders[].from`](#reordergroupreordersfrom), [`ReorderGroup.reorders[].before`](#reordergroupreordersbefore)

### `TransformGroup` type

A group of transforms.

- **Type:** object with `transforms`, `cldrSpecial`
- **Members:** [`TransformGroup.transforms`](#transformgrouptransforms), [`TransformGroup.cldrSpecial`](#transformgroupcldrspecial)
- **Used by:** [`transforms.simple`](#transformssimple), [`transforms.backspace`](#transformsbackspace)

### `TransformGroup.transforms`

Rules in order; the first match applies.

- **Type:** array of object with `from`, `to`
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`TransformGroup.transforms[]`](#transformgrouptransforms-each-item)

### `TransformGroup.transforms[]` (each item)

A transform.

- **Type:** object with `from`, `to`
- **Members:** [`TransformGroup.transforms[].from`](#transformgrouptransformsfrom), [`TransformGroup.transforms[].to`](#transformgrouptransformsto)

### `TransformGroup.transforms[].from`

Match pattern.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes

### `TransformGroup.transforms[].to`

Replacement; absent deletes.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** no

### `TransformGroup.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this transformGroup, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `ReorderGroup` type

A group of reorders.

- **Type:** object with `reorders`, `cldrSpecial`
- **Members:** [`ReorderGroup.reorders`](#reordergroupreorders), [`ReorderGroup.cldrSpecial`](#reordergroupcldrspecial)
- **Used by:** [`transforms.simple`](#transformssimple), [`transforms.backspace`](#transformsbackspace)

### `ReorderGroup.reorders`

Reorder rules.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`ReorderGroup.reorders[]`](#reordergroupreorders-each-item)

### `ReorderGroup.reorders[]` (each item)

A reorder rule.

- **Type:** object
- **Members:** [`ReorderGroup.reorders[].from`](#reordergroupreordersfrom), [`ReorderGroup.reorders[].before`](#reordergroupreordersbefore), [`ReorderGroup.reorders[].order`](#reordergroupreordersorder), [`ReorderGroup.reorders[].tertiary`](#reordergroupreorderstertiary), [`ReorderGroup.reorders[].tertiaryBase`](#reordergroupreorderstertiarybase), [`ReorderGroup.reorders[].preBase`](#reordergroupreordersprebase)

### `ReorderGroup.reorders[].from`

Characters matched.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes

### `ReorderGroup.reorders[].before`

Required preceding context.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** no

### `ReorderGroup.reorders[].order`

Primary weights.

- **Type:** integer or array of integer
- **Rules:** each item from -128 to 127
- **Required:** no
- **Items:** integer — A weight.
- **One of:**
  - integer; from -128 to 127 — One value for all.
  - array of integer; at least 1 item — One value per element; the last repeats.

### `ReorderGroup.reorders[].tertiary`

Tertiary weights.

- **Type:** integer or array of integer
- **Rules:** each item from -128 to 127
- **Required:** no
- **Items:** integer — A weight.
- **One of:**
  - integer; from -128 to 127 — One value for all.
  - array of integer; at least 1 item — One value per element; the last repeats.

### `ReorderGroup.reorders[].tertiaryBase`

May carry tertiary characters.

- **Type:** boolean or array of boolean
- **Required:** no
- **Items:** boolean — A value.
- **One of:**
  - boolean — One value for all.
  - array of boolean; at least 1 item — One value per element; the last repeats.

### `ReorderGroup.reorders[].preBase`

Typed before the base.

- **Type:** boolean or array of boolean
- **Required:** no
- **Items:** boolean — A value.
- **One of:**
  - boolean — One value for all.
  - array of boolean; at least 1 item — One value per element; the last repeats.

### `ReorderGroup.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this transformGroup, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
