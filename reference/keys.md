# `keys` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §8 keys](../SPEC.md#8-keys)) is the normative text: where the two differ, the specification wins.

The bag of keys: what a key types and its touch gestures, referred to by layers.

## Example

*No example yet: `examples/reference/keys.kbl.json`.*

## Contents

- [`keys`](#keys)
  - [`keys.*`](#keys-each-value)
    - [`keys.*.output`](#keysoutput)
    - [`keys.*.deadKey`](#keysdeadkey)
    - [`keys.*.gap`](#keysgap)
    - [`keys.*.width`](#keyswidth)
    - [`keys.*.stretch`](#keysstretch)
    - [`keys.*.layerId`](#keyslayerid)
    - [`keys.*.flickId`](#keysflickid)
    - [`keys.*.longPressKeyIds`](#keyslongpresskeyids)
    - [`keys.*.longPressDefaultKeyId`](#keyslongpressdefaultkeyid)
    - [`keys.*.multiTapKeyIds`](#keysmultitapkeyids)
    - [`keys.*.function`](#keysfunction)
    - [`keys.*.hint`](#keyshint)

## Fields

### `keys`

CLDR's bag of keys by KeyId (SPEC §8).

- **Type:** map from [`Id`](types.md#id-type) to object
- **Required:** no
- **Members:** [`keys.*`](#keys-each-value)

### `keys.*` (each value)

A CLDR key: an output with gestures (SPEC §8).

- **Type:** object
- **Rules:** needs at least one of `output`, `deadKey`, `gap`, `layerId`, `function`; never `output` and `deadKey` together
- **Members:** [`keys.*.output`](#keysoutput), [`keys.*.deadKey`](#keysdeadkey), [`keys.*.gap`](#keysgap), [`keys.*.width`](#keyswidth), [`keys.*.stretch`](#keysstretch), [`keys.*.layerId`](#keyslayerid), [`keys.*.flickId`](#keysflickid), [`keys.*.longPressKeyIds`](#keyslongpresskeyids), [`keys.*.longPressDefaultKeyId`](#keyslongpressdefaultkeyid), [`keys.*.multiTapKeyIds`](#keysmultitapkeyids), [`keys.*.function`](#keysfunction), [`keys.*.hint`](#keyshint)
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys)

**Examples**

```json
{ "output": "a", "longPressKeyIds": ["a-acute"] }
```

```json
{ "function": "shift", "layerId": "shift" }
```

**Invalid examples**

Rejected: a key has output or deadKey, not both.

```json
{ "output": "a", "deadKey": "acute" }
```

Rejected: a key needs output, deadKey, gap, layerId or function.

```json
{ "width": 2 }
```

### `keys.*.output`

Emitted text (CLDR key/@output).

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no

### `keys.*.deadKey`

The key is this dead key.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `keys.*.gap`

The key is empty space (CLDR key/@gap).

- **Type:** `true`
- **Required:** no

### `keys.*.width`

Width in key units, default 1 (CLDR key/@width).

- **Type:** number
- **Rules:** from 0.01 to 100
- **Required:** no
- **Specification:** [SPEC §8 keys](../SPEC.md#8-keys), [SPEC §9.4 touch](../SPEC.md#94-touch)

**Examples**

```json
1.5
```

```json
0.5
```

**Invalid examples**

Rejected: the width is at least 0.01.

```json
0
```

Rejected: the width is at most 100.

```json
101
```

### `keys.*.stretch`

May be stretched in a touch row (CLDR key/@stretch).

- **Type:** `true`
- **Required:** no

### `keys.*.layerId`

Switches the touch layout to this layer (CLDR key/@layerId).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `keys.*.flickId`

The key's flicks (CLDR key/@flickId).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `keys.*.longPressKeyIds`

Long-press choices in order.

- **Type:** array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** no
- **Items:** [`Id`](types.md#id-type)

### `keys.*.longPressDefaultKeyId`

Default long-press choice.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `keys.*.multiTapKeyIds`

Keys for 2, 3, … taps.

- **Type:** array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** no
- **Items:** [`Id`](types.md#id-type)

### `keys.*.function`

Informative identity of a touch key.

- **Type:** string, one of `"backspace"`, `"enter"`, `"tab"`, `"escape"`, `"shift"`, `"capsLock"`, `"space"`, `"nextKeyboard"`
- **Required:** no

### `keys.*.hint`

A small secondary label on the touch key cap, such as its long-press default.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
