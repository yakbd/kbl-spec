# `targets.kbdgen` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen)) is the normative text: where the two differ, the specification wins.

The kbdgen bundle build options of a layout. What each part of a bundle becomes: [coverage/kbdgen.md](../coverage/kbdgen.md).

## Example

[`examples/reference/targets-kbdgen.kbl.json`](../examples/reference/targets-kbdgen.kbl.json) is a complete, valid file; the lines of `targets.kbdgen` are marked. Reference example for targets.kbdgen: a layout of three keys whose kbdgen bundle gets its Android and macOS package data, with a loss policy for the kbdgen kinds.

```json {36-50}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-kblkbdgen",
    "name": "Faroese (kbdgen example)",
    "description": "Reference example for targets.kbdgen: a layout of three keys whose kbdgen bundle gets its Android and macOS package data, with a loss policy for the kbdgen kinds.",
    "license": "MIT-0"
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e"
        }
      }
    ]
  },
  "targets": {
    "kbdgen": {
      "android": {
        "packageId": "org.example.keyboard.fo"
      },
      "macos": {
        "packageId": "org.example.keyboardlayout.fo",
        "bundleName": "Faroese",
        "version": "1.0.0"
      },
      "onLoss": {
        "kinds": {
          "kbdgen.geometryDropped": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`targets.kbdgen`](#targetskbdgen)
  - [`targets.kbdgen.android`](#targetskbdgenandroid)
    - [`targets.kbdgen.android.packageId`](#targetskbdgenandroidpackageid)
  - [`targets.kbdgen.macos`](#targetskbdgenmacos)
    - [`targets.kbdgen.macos.packageId`](#targetskbdgenmacospackageid)
    - [`targets.kbdgen.macos.bundleName`](#targetskbdgenmacosbundlename)
    - [`targets.kbdgen.macos.version`](#targetskbdgenmacosversion)
  - [`targets.kbdgen.onLoss`](#targetskbdgenonloss)

## Fields

### `targets.kbdgen`

The kbdgen bundle output (SPEC §16.19): the bundle data of targets/android.yaml and targets/macos.yaml.

- **Type:** object with `android`, `macos`, `onLoss`
- **Required:** no
- **Members:** [`android`](#targetskbdgenandroid), [`macos`](#targetskbdgenmacos), [`onLoss`](#targetskbdgenonloss)
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §2 Bundle files](../coverage/kbdgen.md#2-bundle-files), [coverage/kbdgen §5 Writing a bundle](../coverage/kbdgen.md#5-writing-a-bundle)

The kbdgen bundle (`.kbdgen` folder) output, one layout per bundle (`coverage/kbdgen.md`). It holds the bundle data that has a home in the file: `android` and `macos`, written to `targets/android.yaml` and `targets/macos.yaml`. The rest of a bundle is written from the core. `{}` adds the output, and a bundle written from it has no `targets/*.yaml`.

**Examples**

```json
{}
```

```json
{
  "macos": { "packageId": "org.example.keyboardlayout.fo", "bundleName": "Faroese", "version": "1.0.0" },
  "android": { "packageId": "org.example.keyboard.fo" }
}
```

**Invalid example**

Rejected: the iOS app data is the developer's: members are android and macos.

```json
{ "ios": { "packageId": "org.example.fo" } }
```

### `targets.kbdgen.android`

The bundle's targets/android.yaml: its packageId.

- **Type:** object with `packageId`
- **Required:** no
- **Members:** [`packageId`](#targetskbdgenandroidpackageid)
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §5 Writing a bundle](../coverage/kbdgen.md#5-writing-a-bundle)

What the bundle's `targets/android.yaml` holds that the file keeps: `packageId`. The writer writes the file when `packageId` is given, with `version` `1.0.0` and `build` 1 (the app's version is the developer's).

**Example**

```json
{ "packageId": "org.example.keyboard.fo" }
```

### `targets.kbdgen.android.packageId`

The packageId of the bundle's targets/android.yaml, an Android package name.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §2 Bundle files](../coverage/kbdgen.md#2-bundle-files)

The `packageId` of `targets/android.yaml` in the bundle, the package of kbdgen's Android keyboard: two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters. No default: a bundle written without it has no `targets/android.yaml`. An import keeps a bundle's `packageId` here when no segment is a Java or Kotlin keyword (else `kbdgen.bundleDataDropped`).

**Example**

```json
"org.example.keyboard.fo"
```

**Invalid example**

Rejected: a package name has at least two segments joined by dots.

```json
"keyboard"
```

### `targets.kbdgen.macos`

The bundle's targets/macos.yaml: packageId, bundleName and version.

- **Type:** object with `packageId`, `bundleName`, `version`
- **Required:** no
- **Members:** [`packageId`](#targetskbdgenmacospackageid), [`bundleName`](#targetskbdgenmacosbundlename), [`version`](#targetskbdgenmacosversion)
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §5 Writing a bundle](../coverage/kbdgen.md#5-writing-a-bundle)

What the bundle's `targets/macos.yaml` holds that the file keeps. The writer writes the file when any member is given.

**Example**

```json
{ "packageId": "org.example.keyboardlayout.fo", "bundleName": "Faroese", "version": "1.0.0" }
```

### `targets.kbdgen.macos.packageId`

The packageId of the bundle's targets/macos.yaml, a reverse-DNS name.

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §2 Bundle files](../coverage/kbdgen.md#2-bundle-files)

The `packageId` of `targets/macos.yaml` in the bundle: two or more dot-separated labels of ASCII letters, digits and `-`, at most 255 characters. No default.

**Example**

```json
"org.example.keyboardlayout.fo"
```

**Invalid example**

Rejected: a package id has at least two dot-separated labels.

```json
"layout"
```

### `targets.kbdgen.macos.bundleName`

The bundleName of the bundle's targets/macos.yaml.

- **Type:** string
- **Rules:** matches `^[^/:\x00-\x1f\x7f]{1,128}$`
- **Required:** no
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §2 Bundle files](../coverage/kbdgen.md#2-bundle-files)

The `bundleName` of `targets/macos.yaml` in the bundle: 1–128 characters, no `/`, `:` or control character. No default.

**Example**

```json
"Faroese"
```

**Invalid example**

Rejected: a bundle name holds no slash.

```json
"a/b"
```

### `targets.kbdgen.macos.version`

The version of the bundle's targets/macos.yaml: a, a.b or a.b.c in digits.

- **Type:** string
- **Rules:** matches `^[0-9]{1,9}(\.[0-9]{1,9}){0,2}$`
- **Required:** no
- **Specification:** [SPEC §16.19 targets.kbdgen](../SPEC.md#1619-targetskbdgen), [coverage/kbdgen §2 Bundle files](../coverage/kbdgen.md#2-bundle-files)

The `version` of `targets/macos.yaml` in the bundle: one to three dot-separated numbers of up to 9 digits. No default.

**Example**

```json
"1.0.0"
```

**Invalid example**

Rejected: a version holds only digits and dots.

```json
"1.0-beta"
```

### `targets.kbdgen.onLoss`

Loss policy for the kbdgen output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [coverage/kbdgen §5 Writing a bundle](../coverage/kbdgen.md#5-writing-a-bundle)

The loss policy of writing and reading a kbdgen bundle (SPEC §17.2), for the `kbdgen.*` losses and the `general.*` losses they report. Looked up before the file-wide `onLoss`.

**Example**

```json
{ "kinds": { "kbdgen.geometryDropped": "accept" } }
```

**Invalid example**

Rejected: kbdgen.noSuchKind is not a loss kind.

```json
{ "kinds": { "kbdgen.noSuchKind": "error" } }
```
