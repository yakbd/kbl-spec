# `targets.macos` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos)) is the normative text: where the two differ, the specification wins.

The macOS (`.keylayout` bundle) build options of a layout. The target's build rules: [targets/macos.md](../targets/macos.md).

## Example

*No example yet: `examples/reference/targets-macos.kbl.json`.*

## Contents

- [`targets.macos`](#targetsmacos)
  - [`targets.macos.layoutName`](#targetsmacoslayoutname)
  - [`targets.macos.bundleName`](#targetsmacosbundlename)
  - [`targets.macos.bundleId`](#targetsmacosbundleid)
  - [`targets.macos.inputSourceId`](#targetsmacosinputsourceid)
  - [`targets.macos.language`](#targetsmacoslanguage)
  - [`targets.macos.localizedNames`](#targetsmacoslocalizednames)
  - [`targets.macos.bundleVersion`](#targetsmacosbundleversion)
  - [`targets.macos.icon`](#targetsmacosicon)
    - [`targets.macos.icon.icns`](#targetsmacosiconicns)
    - [`targets.macos.icon.template`](#targetsmacosicontemplate)
  - [`targets.macos.group`](#targetsmacosgroup)
  - [`targets.macos.id`](#targetsmacosid)
  - [`targets.macos.maxout`](#targetsmacosmaxout)
  - [`targets.macos.hardwareRanges`](#targetsmacoshardwareranges)
    - [`targets.macos.hardwareRanges[]`](#targetsmacoshardwareranges-each-item)
      - [`targets.macos.hardwareRanges[].first`](#targetsmacoshardwarerangesfirst)
      - [`targets.macos.hardwareRanges[].last`](#targetsmacoshardwarerangeslast)
  - [`targets.macos.keys`](#targetsmacoskeys)
    - [`targets.macos.keys.*`](#targetsmacoskeys-each-value)
      - [`targets.macos.keys.*.keyCode`](#targetsmacoskeyskeycode)
  - [`targets.macos.standardKeys`](#targetsmacosstandardkeys)
  - [`targets.macos.commandMap`](#targetsmacoscommandmap)
  - [`targets.macos.controlMap`](#targetsmacoscontrolmap)
  - [`targets.macos.modifiers`](#targetsmacosmodifiers)
    - [`targets.macos.modifiers.command`](#targetsmacosmodifierscommand)
  - [`targets.macos.deadKeys`](#targetsmacosdeadkeys)
    - [`targets.macos.deadKeys.*`](#targetsmacosdeadkeys-each-value)
      - [`targets.macos.deadKeys.*.state`](#targetsmacosdeadkeysstate)
  - [`targets.macos.onLoss`](#targetsmacosonloss)

## Fields

### `targets.macos`

macOS build choices (SPEC §16.4, targets/macos.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.macos.layoutName`](#targetsmacoslayoutname), [`targets.macos.bundleName`](#targetsmacosbundlename), [`targets.macos.bundleId`](#targetsmacosbundleid), [`targets.macos.inputSourceId`](#targetsmacosinputsourceid), [`targets.macos.language`](#targetsmacoslanguage), [`targets.macos.localizedNames`](#targetsmacoslocalizednames), [`targets.macos.bundleVersion`](#targetsmacosbundleversion), [`targets.macos.icon`](#targetsmacosicon), [`targets.macos.group`](#targetsmacosgroup), [`targets.macos.id`](#targetsmacosid), [`targets.macos.maxout`](#targetsmacosmaxout), [`targets.macos.hardwareRanges`](#targetsmacoshardwareranges), [`targets.macos.keys`](#targetsmacoskeys), [`targets.macos.standardKeys`](#targetsmacosstandardkeys), [`targets.macos.commandMap`](#targetsmacoscommandmap), [`targets.macos.controlMap`](#targetsmacoscontrolmap), [`targets.macos.modifiers`](#targetsmacosmodifiers), [`targets.macos.deadKeys`](#targetsmacosdeadkeys), [`targets.macos.onLoss`](#targetsmacosonloss)

### `targets.macos.layoutName`

Layout name: keyboard/@name, the .keylayout and .icns file names, the KLInfo_<name> key (rule layoutName).

- **Type:** string
- **Rules:** matches `^[^/:\x00-\x1f\x7f]{1,128}$`
- **Required:** no

### `targets.macos.bundleName`

Bundle folder name without .bundle, and CFBundleName (rule bundleName).

- **Type:** string
- **Rules:** matches `^[^/:\x00-\x1f\x7f]{1,128}$`
- **Required:** no

### `targets.macos.bundleId`

CFBundleIdentifier (rule bundleId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$`; at most 255 characters
- **Required:** no

### `targets.macos.inputSourceId`

TISInputSourceID, the input-source id the system selects by (rule inputSourceId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$`; at most 255 characters
- **Required:** no

### `targets.macos.language`

TISIntendedLanguage, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no

### `targets.macos.localizedNames`

Localised layout names, one InfoPlist.strings per language (rule localizedNames).

- **Type:** map from string to [`Text`](types.md#text-type)
- **Rules:** names match `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Values:** [`Text`](types.md#text-type)

### `targets.macos.bundleVersion`

CFBundleShortVersionString and CFBundleVersion (rule bundleVersion).

- **Type:** string
- **Rules:** matches `^[0-9]{1,9}(\.[0-9]{1,9}){0,2}$`
- **Required:** no

### `targets.macos.icon`

The layout's icon, Resources/<layoutName>.icns (no default: the system's generic icon).

- **Type:** object with `icns`, `template`
- **Required:** no
- **Members:** [`targets.macos.icon.icns`](#targetsmacosiconicns), [`targets.macos.icon.template`](#targetsmacosicontemplate)

### `targets.macos.icon.icns`

The .icns file, base64 (RFC 4648 §4, no line breaks).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9+/]+={0,2}$`
- **Required:** yes

### `targets.macos.icon.template`

TISIconIsTemplate: the icon is a template image the system tints. Default false.

- **Type:** boolean
- **Required:** no

### `targets.macos.group`

keyboard/@group, the script code; 126 = Unicode (rule group).

- **Type:** integer
- **Rules:** from 0 to 32767
- **Required:** no

### `targets.macos.id`

keyboard/@id; Unicode layouts use negative ids (rule keyboardId).

- **Type:** integer
- **Rules:** from -2147483648 to 2147483647
- **Required:** no

### `targets.macos.maxout`

keyboard/@maxout: most UTF-16 units of one output; a terminator and a key output count separately (rule maxout).

- **Type:** integer
- **Rules:** from 1 to 65535
- **Required:** no

### `targets.macos.hardwareRanges`

The <layout> elements, in order, all selecting the one key map set (rule hardwareRanges).

- **Type:** array of object with `first`, `last`
- **Rules:** at least 1 item
- **Required:** no
- **Members:** [`targets.macos.hardwareRanges[]`](#targetsmacoshardwareranges-each-item)

### `targets.macos.hardwareRanges[]` (each item)

One <layout> element.

- **Type:** object with `first`, `last`
- **Members:** [`targets.macos.hardwareRanges[].first`](#targetsmacoshardwarerangesfirst), [`targets.macos.hardwareRanges[].last`](#targetsmacoshardwarerangeslast)

### `targets.macos.hardwareRanges[].first`

layout/@first, first hardware keyboard type.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

### `targets.macos.hardwareRanges[].last`

layout/@last, last hardware keyboard type.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

### `targets.macos.keys`

macOS data per position.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyCode`
- **Required:** no
- **Members:** [`targets.macos.keys.*`](#targetsmacoskeys-each-value)

### `targets.macos.keys.*` (each value)

macOS data of one position.

- **Type:** object with `keyCode`
- **Members:** [`targets.macos.keys.*.keyCode`](#targetsmacoskeyskeycode)

### `targets.macos.keys.*.keyCode`

Virtual key code, key/@code (rule keyCode).

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

### `targets.macos.standardKeys`

true: unbound standard keys (Return, Tab, arrows, …) get the outputs of the position table (rule standardKeys, default true).

- **Type:** boolean
- **Required:** no

### `targets.macos.commandMap`

States with Command that no layer serves: the table of the same state without Command, or the base table (rule commandMap).

- **Type:** string, one of `"withoutCommand"`, `"base"`
- **Required:** no

### `targets.macos.controlMap`

States with Control that no layer serves: the table without Control with ASCII letters turned into U+0001–U+001A, that table unchanged, or no output (rule controlMap).

- **Type:** string, one of `"controlCharacters"`, `"withoutControl"`, `"nothing"`
- **Required:** no

### `targets.macos.modifiers`

Which custom components are macOS modifier keys.

- **Type:** object with `command`
- **Required:** no
- **Members:** [`targets.macos.modifiers.command`](#targetsmacosmodifierscommand)

### `targets.macos.modifiers.command`

The custom held component that is the Command key.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no

### `targets.macos.deadKeys`

macOS data per dead key.

- **Type:** map from string to object with `state`
- **Required:** no
- **Members:** [`targets.macos.deadKeys.*`](#targetsmacosdeadkeys-each-value)

### `targets.macos.deadKeys.*` (each value)

macOS data of one dead key.

- **Type:** object with `state`
- **Members:** [`targets.macos.deadKeys.*.state`](#targetsmacosdeadkeysstate)

### `targets.macos.deadKeys.*.state`

The dead key's state name (rule stateName).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9._:-]{1,64}$`
- **Required:** no

### `targets.macos.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
