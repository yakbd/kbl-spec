# `targets.android` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.6 targets.android](../SPEC.md#166-targetsandroid)) is the normative text: where the two differ, the specification wins.

The Android physical keyboard build options of a layout. The target's build rules: [targets/android.md](../targets/android.md).

## Example

*No example yet: `examples/reference/targets-android.kbl.json`.*

## Contents

- [`targets.android`](#targetsandroid)
  - [`targets.android.packageName`](#targetsandroidpackagename)
  - [`targets.android.label`](#targetsandroidlabel)
  - [`targets.android.layoutName`](#targetsandroidlayoutname)
  - [`targets.android.keyboardLocale`](#targetsandroidkeyboardlocale)
  - [`targets.android.keyboardLayoutType`](#targetsandroidkeyboardlayouttype)
  - [`targets.android.keys`](#targetsandroidkeys)
    - [`targets.android.keys.*`](#targetsandroidkeys-each-value)
      - [`targets.android.keys.*.keyCode`](#targetsandroidkeyskeycode)
      - [`targets.android.keys.*.scanCode`](#targetsandroidkeysscancode)
  - [`targets.android.deadKeys`](#targetsandroiddeadkeys)
    - [`targets.android.deadKeys.*`](#targetsandroiddeadkeys-each-value)
      - [`targets.android.deadKeys.*.accent`](#targetsandroiddeadkeysaccent)
  - [`targets.android.onLoss`](#targetsandroidonloss)

## Fields

### `targets.android`

Android physical-keyboard build choices (SPEC §16.6, targets/android.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.android.packageName`](#targetsandroidpackagename), [`targets.android.label`](#targetsandroidlabel), [`targets.android.layoutName`](#targetsandroidlayoutname), [`targets.android.keyboardLocale`](#targetsandroidkeyboardlocale), [`targets.android.keyboardLayoutType`](#targetsandroidkeyboardlayouttype), [`targets.android.keys`](#targetsandroidkeys), [`targets.android.deadKeys`](#targetsandroiddeadkeys), [`targets.android.onLoss`](#targetsandroidonloss)

### `targets.android.packageName`

The Java package of the layout's receiver class (rule packageName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$`; at most 255 characters
- **Required:** no

### `targets.android.label`

The layout's name in the physical-keyboard settings (rule label).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.android.layoutName`

The keyboard-layout name and the raw resource res/raw/<layoutName>.kcm (rule layoutName).

- **Type:** string
- **Rules:** matches `^[a-z][a-z0-9_]{0,99}$`
- **Required:** no

### `targets.android.keyboardLocale`

android:keyboardLocale, the languages the layout is for (rule keyboardLocale).

- **Type:** array of string
- **Rules:** at least 1 item; each item matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Items:** string — A BCP 47 tag.

### `targets.android.keyboardLayoutType`

android:keyboardLayoutType (no default: not written).

- **Type:** string, one of `"qwerty"`, `"qwertz"`, `"azerty"`, `"dvorak"`, `"colemak"`, `"workman"`, `"turkish_q"`, `"turkish_f"`, `"extended"`
- **Required:** no

### `targets.android.keys`

Android data per position.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyCode`, `scanCode`
- **Required:** no
- **Members:** [`targets.android.keys.*`](#targetsandroidkeys-each-value)

### `targets.android.keys.*` (each value)

Android data of one position.

- **Type:** object with `keyCode`, `scanCode`
- **Members:** [`targets.android.keys.*.keyCode`](#targetsandroidkeyskeycode), [`targets.android.keys.*.scanCode`](#targetsandroidkeysscancode)

### `targets.android.keys.*.keyCode`

The Android key code, a KEYCODE_ name (rule keyCode).

- **Type:** string
- **Rules:** matches `^KEYCODE_[A-Z0-9_]{1,40}$`
- **Required:** no

### `targets.android.keys.*.scanCode`

The Linux input scan code of the key, for a map key line (rule scanCode).

- **Type:** integer
- **Rules:** from 0 to 1023
- **Required:** no

### `targets.android.deadKeys`

Android data per dead key.

- **Type:** map from [`Id`](types.md#id-type) to object with `accent`
- **Required:** no
- **Members:** [`targets.android.deadKeys.*`](#targetsandroiddeadkeys-each-value)

### `targets.android.deadKeys.*` (each value)

Android data of one dead key.

- **Type:** object with `accent`
- **Members:** [`targets.android.deadKeys.*.accent`](#targetsandroiddeadkeysaccent)

### `targets.android.deadKeys.*.accent`

The combining character Android composes this dead key with (rule deadKeyAccent).

- **Type:** string
- **Rules:** matches `^[̀-̵̀-̓]$`
- **Required:** no

### `targets.android.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
