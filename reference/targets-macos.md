# `targets.macos` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos)) is the normative text: where the two differ, the specification wins.

The macOS (`.keylayout` bundle) build options of a layout. The target's build rules: [targets/macos.md](../targets/macos.md).

## Example

[`examples/reference/targets-macos.kbl.json`](../examples/reference/targets-macos.kbl.json) is a complete, valid file; the lines of `targets.macos` are marked. Reference example for targets.macos: an ISO layout with an Option layer, a Caps Lock layer, a Command component, two dead keys and a multi-character output, with every targets.macos member pinned.

```json {219-295}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "fo-t-k0-macref",
    "name": "Nordic reference (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "description": "Reference example for targets.macos: an ISO layout with an Option layer, a Caps Lock layer, a Command component, two dead keys and a multi-character output, with every targets.macos member pinned.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "settings": {
    "capsLockFallback": false
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "Backquote": {
      "scanCode": "29"
    },
    "IntlBackslash": {
      "scanCode": "56"
    },
    "Space": {
      "scanCode": "39"
    },
    "MetaLeft": {
      "scanCode": "E05B"
    },
    "MetaRight": {
      "scanCode": "E05C"
    }
  },
  "customModifiers": {
    "cmd": {
      "kind": "held",
      "positions": [
        "MetaLeft",
        "MetaRight"
      ]
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "ng",
          "KeyE": "e",
          "KeyA": "a",
          "KeyO": "o",
          "KeyU": "u",
          "Backquote": "§",
          "IntlBackslash": "<",
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ],
          [
            "shift",
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "NG",
          "KeyE": "E",
          "KeyA": "A",
          "KeyO": "O",
          "KeyU": "U",
          "Backquote": "±",
          "IntlBackslash": ">",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "NG",
          "KeyE": "E",
          "KeyA": "A",
          "KeyO": "O",
          "KeyU": "U",
          "Backquote": "§",
          "IntlBackslash": "<",
          "Space": " "
        }
      },
      {
        "id": "option",
        "modifiers": [
          [
            "alt"
          ],
          [
            "alt",
            "caps"
          ]
        ],
        "bindings": {
          "KeyE": {
            "deadKey": "acute"
          },
          "KeyU": {
            "deadKey": "diaeresis"
          },
          "KeyA": "æ",
          "KeyO": "ø",
          "Space": " "
        }
      },
      {
        "id": "command",
        "modifiers": [
          [
            "cmd"
          ],
          [
            "cmd",
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyE": "e",
          "KeyA": "a",
          "KeyO": "o",
          "KeyU": "u"
        }
      }
    ]
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": "u",
          "result": "ú"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
    },
    "diaeresis": {
      "spacing": "¨",
      "entries": [
        {
          "base": "a",
          "result": "ä"
        },
        {
          "base": "o",
          "result": "ö"
        },
        {
          "base": "u",
          "result": "ü"
        },
        {
          "base": " ",
          "result": "¨"
        }
      ]
    }
  },
  "targets": {
    "macos": {
      "layoutName": "Nordic reference",
      "bundleName": "Nordic reference",
      "bundleId": "org.example.keyboardlayout.nordic-reference",
      "inputSourceId": "org.example.keyboardlayout.nordic-reference.nordic-reference",
      "language": "fo",
      "localizedNames": {
        "en": "Nordic reference",
        "de": "Nordisch (Referenz)"
      },
      "bundleVersion": "1.2.0",
      "icon": {
        "icns": "aWNucwAAAAg=",
        "template": true
      },
      "group": 126,
      "id": -12000,
      "maxout": 2,
      "hardwareRanges": [
        {
          "first": 0,
          "last": 255
        }
      ],
      "keys": {
        "KeyQ": {
          "keyCode": 12
        },
        "KeyE": {
          "keyCode": 14
        },
        "KeyA": {
          "keyCode": 0
        },
        "KeyO": {
          "keyCode": 31
        },
        "KeyU": {
          "keyCode": 32
        },
        "Backquote": {
          "keyCode": 10
        },
        "IntlBackslash": {
          "keyCode": 50
        },
        "Space": {
          "keyCode": 49
        },
        "MetaLeft": {
          "keyCode": 55
        },
        "MetaRight": {
          "keyCode": 54
        }
      },
      "standardKeys": true,
      "commandMap": "withoutCommand",
      "controlMap": "controlCharacters",
      "modifiers": {
        "command": "cmd"
      },
      "deadKeys": {
        "acute": {
          "state": "acute"
        },
        "diaeresis": {
          "state": "diaeresis"
        }
      },
      "onLoss": {
        "kinds": {
          "macos.deadKeyEndedByEmptyKey": "accept",
          "macos.sideModifierWidened": "error"
        }
      }
    }
  }
}
```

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

macOS build choices: the .keylayout and its bundle (SPEC §16.4, targets/macos.md).

- **Type:** object
- **Required:** no
- **Members:** [`layoutName`](#targetsmacoslayoutname), [`bundleName`](#targetsmacosbundlename), [`bundleId`](#targetsmacosbundleid), [`inputSourceId`](#targetsmacosinputsourceid), [`language`](#targetsmacoslanguage), [`localizedNames`](#targetsmacoslocalizednames), [`bundleVersion`](#targetsmacosbundleversion), [`icon`](#targetsmacosicon), [`group`](#targetsmacosgroup), [`id`](#targetsmacosid), [`maxout`](#targetsmacosmaxout), [`hardwareRanges`](#targetsmacoshardwareranges), [`keys`](#targetsmacoskeys), [`standardKeys`](#targetsmacosstandardkeys), [`commandMap`](#targetsmacoscommandmap), [`controlMap`](#targetsmacoscontrolmap), [`modifiers`](#targetsmacosmodifiers), [`deadKeys`](#targetsmacosdeadkeys), [`onLoss`](#targetsmacosonloss)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index)

macOS: a `.keylayout` file in a `.bundle`. Every member overrides one default rule of `targets/macos.md`. Each default used is reported as `macosDefault.<rule>`.

**Examples**

```json
{ "layoutName": "Faroese (example)", "bundleId": "org.example.keyboards.fo", "language": "fo" }
```

```json
{
  "bundleId": "org.example.keyboardlayout.nordic",
  "modifiers": { "command": "cmd" },
  "onLoss": { "kinds": { "macos.sideModifierWidened": "error" } }
}
```

**Invalid example**

Rejected: A layout name has no / or : or control character..

```json
{ "layoutName": "Faroese/Example" }
```

### `targets.macos.layoutName`

The layout name: keyboard/@name, the .keylayout and .icns file names and the KLInfo_<name> key of Info.plist (rule layoutName).

- **Type:** string
- **Rules:** matches `^[^/:\x00-\x1f\x7f]{1,128}$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The name of the layout inside its bundle: the `name` attribute of `<keyboard>`, the file names `Resources/<layoutName>.keylayout` and `Resources/<layoutName>.icns`, the `KLInfo_<layoutName>` dictionary of `Info.plist` and the key of every `InfoPlist.strings` line.

- Default (rule `layoutName`): `metadata.name` with `/`, `:` and control characters removed, cut to 128 characters; `metadata.id` when nothing is left. Reported as `macosDefault.layoutName`.
- 1–128 characters, no `/`, `:` or control character, because it is a file name.
- It is also the default of `bundleName`, and its slug is part of the default `inputSourceId`.

**Examples**

```json
"Nordic Extended"
```

```json
"Nordic Extended (ISO)"
```

**Invalid examples**

Rejected: a layout name is a file name and holds no slash.

```json
"a/b"
```

Rejected: a layout name holds no colon.

```json
"Nordic: Extended"
```

Rejected: a layout name has at least one character.

```json
""
```

### `targets.macos.bundleName`

The bundle folder name <bundleName>.bundle (without .bundle) and CFBundleName of Info.plist (rule bundleName).

- **Type:** string
- **Rules:** matches `^[^/:\x00-\x1f\x7f]{1,128}$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The name of the bundle folder, `<bundleName>.bundle`, and the `CFBundleName` of its `Info.plist`.

- Default (rule `bundleName`): the layout name (`layoutName`, pinned or by its rule). Reported as `macosDefault.bundleName`.
- The same form as `layoutName`: 1–128 characters, no `/`, `:` or control character. It is written without `.bundle`.

**Examples**

```json
"Nordic Extended"
```

```json
"Nordic Layouts"
```

**Invalid examples**

Rejected: a bundle name is a folder name and holds no slash.

```json
"Nordic/Extended"
```

Rejected: a bundle name has at most 128 characters.

```json
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### `targets.macos.bundleId`

CFBundleIdentifier of Info.plist, a reverse-DNS name of at least two labels (rule bundleId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The bundle's `CFBundleIdentifier`, a reverse-DNS name: two or more dot-separated labels of ASCII letters, digits and `-`, at most 255 characters.

- Default (rule `bundleId`): `org.yakbd.keyboardlayout.` followed by the slug of `metadata.id` (lower case, every run of other characters than `a`–`z`, `0`–`9` replaced by one `-`). Reported as `macosDefault.bundleId`.
- An author who owns a domain pins it (D125).
- The default `inputSourceId` extends it.

**Examples**

```json
"org.example.keyboardlayout.nordic"
```

```json
"org.yakbd.keyboardlayout.fo-t-k0-macref"
```

**Invalid examples**

Rejected: a bundle id has at least two dot-separated labels.

```json
"layout"
```

Rejected: a label holds only ASCII letters, digits and hyphens.

```json
"org.example.keyboard_layout"
```

Rejected: a label is not empty.

```json
"org..example"
```

### `targets.macos.inputSourceId`

TISInputSourceID in KLInfo_<layoutName>, the reverse-DNS id the system enables and selects the layout by (rule inputSourceId).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$`; at most 255 characters
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The `TISInputSourceID` of the layout's `KLInfo_<layoutName>` dictionary: the id by which the system enables and selects the layout.

- Default (rule `inputSourceId`): the bundle id (`bundleId`), `.` and the slug of the layout name. Reported as `macosDefault.inputSourceId`.
- The same form as `bundleId`.
- Rule `keyboardId` hashes it (FNV-1a over its UTF-8 bytes) to give the default `id`, so changing it changes the default `id`.

**Example**

```json
"org.example.keyboardlayout.nordic.nordic-extended"
```

**Invalid examples**

Rejected: an input-source id has at least two dot-separated labels.

```json
"nordic-extended"
```

Rejected: a label holds no space.

```json
"org.example.nordic extended"
```

### `targets.macos.language`

TISIntendedLanguage in KLInfo_<layoutName>: the BCP 47 tag of the language the layout is for (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The `TISIntendedLanguage` of the layout's `KLInfo_<layoutName>` dictionary, a BCP 47 tag.

- Default (rule `language`): the language subtag of `metadata.id` (`fo` for `fo-t-k0-macref`). Reported as `macosDefault.language`.

**Examples**

```json
"fo"
```

```json
"en-US"
```

```json
"und"
```

**Invalid examples**

Rejected: a language subtag has 2–8 letters.

```json
"f"
```

Rejected: BCP 47 subtags are separated by hyphens.

```json
"fo_FO"
```

### `targets.macos.localizedNames`

The layout name per language, each written as Resources/<tag>.lproj/InfoPlist.strings (rule localizedNames).

- **Type:** map from string to [`Text`](types.md#text-type)
- **Rules:** names match `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Values:** [`Text`](types.md#text-type) — The layout name shown in that language (one InfoPlist.strings line).
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The name the system shows for the layout, per language. Each entry becomes `Resources/<tag>.lproj/InfoPlist.strings` holding the one line `"<layoutName>" = "<name>";` (UTF-8, `"` and `\` escaped).

- Default (rule `localizedNames`): `metadata.localizedNames`. Reported as `macosDefault.localizedNames`.
- Keys are BCP 47 tags. A hyphenated tag (`en-US`) and names with letters outside ASCII were both measured to be used (D130).

**Examples**

```json
{ "en": "Nordic Extended", "de": "Nordisch erweitert" }
```

```json
{ "en-US": "Nordic Extended" }
```

**Invalid examples**

Rejected: a key is a BCP 47 tag with hyphens.

```json
{ "en_US": "Nordic Extended" }
```

Rejected: a localised name is a string.

```json
{ "en": 1 }
```

### `targets.macos.bundleVersion`

CFBundleShortVersionString and CFBundleVersion of Info.plist: a, a.b or a.b.c in digits (rule bundleVersion).

- **Type:** string
- **Rules:** matches `^[0-9]{1,9}(\.[0-9]{1,9}){0,2}$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The bundle version, written both as `CFBundleShortVersionString` and as `CFBundleVersion`: one to three dot-separated numbers of up to 9 digits.

- Default (rule `bundleVersion`): the leading `a`, `a.b` or `a.b.c` digits of `metadata.version`, or `1.0` when there are none. Reported as `macosDefault.bundleVersion`.

**Examples**

```json
"1.0"
```

```json
"0.2.0"
```

```json
"3"
```

**Invalid examples**

Rejected: a bundle version has at most three parts.

```json
"1.2.3.4"
```

Rejected: a bundle version holds only digits and dots.

```json
"1.0-beta"
```

Rejected: a bundle version starts with a digit.

```json
"v1.0"
```

### `targets.macos.icon`

The layout's icon, written as Resources/<layoutName>.icns. Without it, the system shows its generic icon.

- **Type:** object with `icns`, `template`
- **Required:** no
- **Members:** [`icns`](#targetsmacosiconicns), [`template`](#targetsmacosicontemplate)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The layout's icon, held in the file. No default rule: without `icon` the bundle has no `.icns` file and the system shows its generic icon.

- `icns` is required in it, and `template` defaults to `false`.

**Examples**

```json
{ "icns": "aWNucwAAAAg=", "template": true }
```

```json
{ "icns": "aWNucwAAAAg=" }
```

**Invalid examples**

Rejected: an icon needs its icns data.

```json
{ "template": true }
```

Rejected: an icon has only icns and template.

```json
{ "png": "aWNucwAAAAg=" }
```

### `targets.macos.icon.icns`

The bytes of the .icns file, base64 (RFC 4648 §4, no line breaks), written as Resources/<layoutName>.icns.

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9+/]+={0,2}$`
- **Required:** yes
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

The icon file itself, base64-encoded with the standard alphabet and no line breaks. The build decodes it into `Resources/<layoutName>.icns`. The file holds the icon because a `.kbl.json` file is self-contained (SPEC §1, D120).

**Example**

```json
"aWNucwAAAAg="
```

**Invalid examples**

Rejected: base64 without spaces or line breaks.

```json
"aWNu cwAAAAg="
```

Rejected: the bare base64 text, not a data URL.

```json
"data:image/icns;base64,aWNucwAAAAg="
```

Rejected: the icon is not empty.

```json
""
```

### `targets.macos.icon.template`

TISIconIsTemplate in KLInfo_<layoutName>: the icon is a template image that the system tints. Default false.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [coverage/macos §5 Bundle](../coverage/macos.md#5-bundle)

Written as `TISIconIsTemplate` in the layout's `KLInfo_<layoutName>` dictionary. `true`: the icon is a template image the system tints. Absent: `false`.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: template is a JSON boolean.

```json
"true"
```

### `targets.macos.group`

keyboard/@group, the script code of the layout, 0–32767, where 126 is Unicode (rule group).

- **Type:** integer
- **Rules:** from 0 to 32767
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation)

The `group` attribute of `<keyboard>`, the layout's script code.

- Default (rule `group`): `126` (Unicode). Reported as `macosDefault.group`.
- `group` 126 with a negative `id` marks a Unicode layout (TN2056).

**Example**

```json
126
```

**Invalid examples**

Rejected: a group is at most 32767.

```json
32768
```

Rejected: a group is not negative.

```json
-1
```

Rejected: a group is an integer.

```json
126.5
```

### `targets.macos.id`

keyboard/@id, a 32-bit signed integer. Unicode layouts use negative ids (rule keyboardId).

- **Type:** integer
- **Rules:** from -2147483648 to 2147483647
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation)

The `id` attribute of `<keyboard>`, also the `KeyboardLayout ID` of the enabled-input-sources entry an installer writes.

- Default (rule `keyboardId`): −2 − (FNV-1a 32 of the UTF-8 input-source id, mod 32767), a number from −32768 to −2, so the same file always gets the same id. Reported as `macosDefault.keyboardId`.
- Unicode layouts (`group` 126) use negative ids; the system renumbers on a clash (TN2056).

**Examples**

```json
-5205
```

```json
-32768
```

**Invalid examples**

Rejected: an id is a 32-bit signed integer.

```json
2147483648
```

Rejected: an id is an integer.

```json
-1.5
```

### `targets.macos.maxout`

keyboard/@maxout: the most UTF-16 units of any one output. A terminator and the key output after it count separately (rule maxout).

- **Type:** integer
- **Rules:** from 1 to 65535
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §5 Files and installation](../targets/macos.md#5-files-and-installation), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

The `maxout` attribute of `<keyboard>`, the longest output of the layout in UTF-16 units.

- Default (rule `maxout`): the longest single output (a terminator, a key output or a `when` output), at least 1. Reported as `macosDefault.maxout`.
- macOS applies it to each output on its own: a terminator and the key output typed after it in the same press count separately (measured, D128).
- An output longer than a pinned value reports `macos.outputBeyondMaxout` (an error by default).

**Examples**

```json
1
```

```json
2
```

**Invalid examples**

Rejected: maxout is at least 1.

```json
0
```

Rejected: maxout is at most 65535.

```json
65536
```

### `targets.macos.hardwareRanges`

The <layout> elements, in order, each a range of hardware keyboard types, all selecting the one key map set (rule hardwareRanges).

- **Type:** array of object with `first`, `last`
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#targetsmacoshardwareranges-each-item)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers), [coverage/macos §3 Modifiers and key maps](../coverage/macos.md#3-modifiers-and-key-maps)

The `<layouts>` element: one `<layout first last>` per entry, in this order. Every range gets the build's one modifier map and one key map set, so the ranges only say which hardware keyboard types the layout claims.

- Default (rule `hardwareRanges`): one range `0`–`255`, so every hardware keyboard type gets the same tables. TN2056 has the first `<layout>` also serve types no range names (measured). Reported as `macosDefault.hardwareRanges`.
- At least one range; both ends 0–255.
- An importer keeps only the first `<layout>`'s key map set (`macos.keyMapSetDropped` for the others).

**Examples**

```json
[{ "first": 0, "last": 255 }]
```

```json
[{ "first": 0, "last": 17 }, { "first": 18, "last": 255 }]
```

**Invalid examples**

Rejected: hardwareRanges has at least one range.

```json
[]
```

Rejected: a range needs first and last.

```json
[{ "first": 0 }]
```

Rejected: a hardware keyboard type is at most 255.

```json
[{ "first": 0, "last": 256 }]
```

### `targets.macos.hardwareRanges[]` (each item)

One <layout first last> element: a range of hardware keyboard types served by the key map set.

- **Type:** object with `first`, `last`
- **Members:** [`first`](#targetsmacoshardwarerangesfirst), [`last`](#targetsmacoshardwarerangeslast)

### `targets.macos.hardwareRanges[].first`

layout/@first: the first hardware keyboard type, 0–255, of the range this <layout> serves.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

The `first` attribute of one `<layout>` element: the lowest hardware keyboard type of the range, 0–255.

**Examples**

```json
0
```

```json
18
```

**Invalid example**

Rejected: a hardware keyboard type is at most 255.

```json
256
```

### `targets.macos.hardwareRanges[].last`

layout/@last: the last hardware keyboard type, 0–255, of the range this <layout> serves.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

The `last` attribute of one `<layout>` element: the highest hardware keyboard type of the range, 0–255.

**Examples**

```json
255
```

```json
17
```

**Invalid example**

Rejected: a hardware keyboard type is not negative.

```json
-1
```

### `targets.macos.keys`

The macOS virtual key code per position, overriding the position table (rules keyCode, isoKeys).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `keyCode`
- **Required:** no
- **Each value:** [`*`](#targetsmacoskeys-each-value)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §2 Position table](../targets/macos.md#2-position-table), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Pins of the key code of positions, by PositionId. A position not listed takes its code from the position table `targets/macos-default-keycode.tsv` (rules `keyCode`, `isoKeys`).

- Every key is a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`).
- A position with bindings and no code: `macos.positionWithoutKey` (a warning) when another target's position table has it, else `macos.keyCodeMissing` (an error). A pin builds it.
- Positions that operate Shift, Option, Control, Caps Lock or Command need no code: macOS reads those keys itself.
- `yakbd pin` writes a code for every position of the layout.

**Examples**

```json
{ "Backquote": { "keyCode": 10 }, "IntlBackslash": { "keyCode": 50 } }
```

```json
{ "KeyA": { "keyCode": 0 }, "MacKey93": { "keyCode": 93 } }
```

**Invalid examples**

Rejected: a key code is at most 255.

```json
{ "KeyA": { "keyCode": 256 } }
```

Rejected: a key entry needs keyCode.

```json
{ "KeyA": {} }
```

Rejected: the member is keyCode.

```json
{ "KeyA": { "code": 0 } }
```

### `targets.macos.keys.*` (each value)

The macOS data of one position: its virtual key code.

- **Type:** object with `keyCode`
- **Members:** [`keyCode`](#targetsmacoskeyskeycode)

### `targets.macos.keys.*.keyCode`

The position's macOS virtual key code, key/@code, 0–255 (rules keyCode, isoKeys).

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §2 Position table](../targets/macos.md#2-position-table)

The `code` attribute of the position's `<key>` elements, a macOS virtual key code 0–255.

- Default (rule `keyCode`): the code of `targets/macos-default-keycode.tsv` for the position's name (the codes of ANSI hardware), with rule `isoKeys` giving `Backquote` 10 and `IntlBackslash` 50 when a hardware layer binds `IntlBackslash`. Reported as `macosDefault.keyCode` and `macosDefault.isoKeys`.
- A pin on `Backquote` or `IntlBackslash` turns rule `isoKeys` off for both.
- Two positions with one code report `macos.keyCodeDuplicate` (error).

**Examples**

```json
0
```

```json
10
```

```json
50
```

**Invalid examples**

Rejected: a key code is at most 255.

```json
256
```

Rejected: a key code is a decimal JSON integer.

```json
"0x32"
```

### `targets.macos.standardKeys`

With true, standard keys (Return, Tab, Delete, Escape, arrows, …) that a key map leaves unbound get the outputs of the position table (rule standardKeys, default true).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §2 Position table](../targets/macos.md#2-position-table), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

Whether the build fills in the standard keys. `true` (the default, rule `standardKeys`): in every key map, a key code whose table row has an `output` (Return, Tab, Delete, Escape, Clear, the number pad, Help, Home, End, Page Up, Page Down, Forward Delete, the arrows, the function keys) and to which the key map gives nothing gets that output, whether or not the file has the position. `false`: no such outputs.

- An explicit nothing (`{"output": ""}`) is not filled. A binding always wins.
- Reported as `macosDefault.standardKeys` when absent.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: standardKeys is a JSON boolean.

```json
"true"
```

### `targets.macos.commandMap`

What a state with Command that no layer serves types: withoutCommand, the key map of the same state without Command, or base, the base key map (rule commandMap).

- **Type:** string, one of `"withoutCommand"`, `"base"`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

Fills the states with Command that no layer serves (a state with Command is served only through a modifier set that holds `modifiers.command`, so without that component every Command state is filled by this rule).

- `withoutCommand` (the default, rule `commandMap`): the key map of the same state without Command (Command-Option-E types what Option-E types; programs read shortcuts from it).
- `base`: the key map of the base state.
- For a state with Control too, `controlMap` then builds the state without Command if no layer serves it.
- Reported as `macosDefault.commandMap` when absent.

**Examples**

```json
"withoutCommand"
```

```json
"base"
```

**Invalid examples**

Rejected: commandMap is withoutCommand or base.

```json
"optionToo"
```

Rejected: the values are case-sensitive.

```json
"WithoutCommand"
```

### `targets.macos.controlMap`

What a state with Control that no layer serves types: the key map without Control with A–Z, a–z turned into U+0001–U+001A, that key map unchanged, or nothing (rule controlMap).

- **Type:** string, one of `"controlCharacters"`, `"withoutControl"`, `"nothing"`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

Fills the states with Control that no layer serves.

- `controlCharacters` (the default, rule `controlMap`): the key map of the same state without Control, where each output that is exactly one letter `A`–`Z` or `a`–`z` becomes the control character U+0001–U+001A of that letter (Control-C types U+0003, as on Windows).
- `withoutControl`: that key map unchanged.
- `nothing`: no output.
- A layer that serves the state always wins. Reported as `macosDefault.controlMap` when absent.

**Examples**

```json
"controlCharacters"
```

```json
"withoutControl"
```

```json
"nothing"
```

**Invalid examples**

Rejected: controlMap is controlCharacters, withoutControl or nothing.

```json
"control"
```

Rejected: the value for no output is nothing.

```json
"none"
```

### `targets.macos.modifiers`

Which custom components are macOS modifier keys: command, the custom component that is the Command key.

- **Type:** object with `command`
- **Required:** no
- **Members:** [`command`](#targetsmacosmodifierscommand)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers)

Maps custom components (SPEC §7.2) to macOS modifier keys. Shift, Option (`alt`), Control (`ctrl`) and Caps Lock (`caps`) are built in; only Command needs a custom component. No default (no rule exists for it).

**Example**

```json
{ "command": "cmd" }
```

**Invalid examples**

Rejected: modifiers has only command.

```json
{ "option": "opt" }
```

Rejected: a component name is not empty.

```json
{ "command": "" }
```

### `targets.macos.modifiers.command`

The custom held component (SPEC §7.2) that is the Command key; layers that use it serve the Command states.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §3 Modifiers and layers](../targets/macos.md#3-modifiers-and-layers), [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

Names a custom `held` component of `customModifiers` (SPEC §7.2) as macOS's Command key. Its layers serve the states with Command; every other Command state is filled by `commandMap`.

- No default: without it no layer is reached with Command.
- It must be a component of `customModifiers` (SPEC §19 item 1, `general.unresolvedReference`).
- Any other custom `held` component a layer needs reports `macos.modifierUnmapped`.

**Examples**

```json
"cmd"
```

```json
"command"
```

**Invalid examples**

Rejected: a component name starts with a letter.

```json
"1cmd"
```

Rejected: a component name holds only letters and digits.

```json
"cmd-left"
```

### `targets.macos.deadKeys`

The .keylayout state name per dead key, by dead-key id (rule stateName).

- **Type:** map from [`Id`](types.md#id-type) to object with `state`
- **Required:** no
- **Each value:** [`*`](#targetsmacosdeadkeys-each-value)
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §4 Dead keys](../targets/macos.md#4-dead-keys), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Pins of the state names of dead keys, by dead-key id. A dead key not listed gets its name by rule `stateName`.

- Every key is a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).
- State names must differ from each other and from `none` (`macos.stateNameDuplicate`).

**Example**

```json
{ "acute": { "state": "acute" }, "acuteCircumflex": { "state": "acute-circumflex" } }
```

**Invalid examples**

Rejected: a state name is an XML NMTOKEN, without spaces.

```json
{ "acute": { "state": "acute circumflex" } }
```

Rejected: a dead-key entry has only state.

```json
{ "acute": { "name": "acute" } }
```

Rejected: each key is a DeadKeyId, without spaces.

```json
{ "dead acute": { "state": "acute" } }
```

### `targets.macos.deadKeys.*` (each value)

The macOS data of one dead key: its .keylayout state name.

- **Type:** object with `state`
- **Members:** [`state`](#targetsmacosdeadkeysstate)

### `targets.macos.deadKeys.*.state`

The dead key's .keylayout state name, an XML NMTOKEN of 1–64 characters other than none (rule stateName).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9._:-]{1,64}$`
- **Required:** no
- **Specification:** [SPEC §16.4 targets.macos](../SPEC.md#164-targetsmacos), [targets/macos §1 Rule index](../targets/macos.md#1-rule-index), [targets/macos §4 Dead keys](../targets/macos.md#4-dead-keys)

The name of the `.keylayout` state the dead key puts the machine in (the `state`/`next` of its `<when>` elements and its terminator).

- Default (rule `stateName`): the dead key's id when that is an XML NMTOKEN of at most 64 characters other than `none`, else `dk<n>` (n = its 1-based place in ascending id order). Reported as `macosDefault.stateName`.
- `none` is the base state: a pin of `none`, or two dead keys with one name, report `macos.stateNameDuplicate` (an error).

**Examples**

```json
"acute"
```

```json
"acute-circumflex"
```

```json
"dk1"
```

**Invalid examples**

Rejected: a state name is an XML NMTOKEN, without spaces.

```json
"acute circumflex"
```

Rejected: a state name has at least one character.

```json
""
```

Rejected: a state name has at most 64 characters.

```json
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### `targets.macos.onLoss`

The loss policy of macOS builds, applied before the file-wide onLoss (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/macos §0 Principles](../targets/macos.md#0-principles)

Policies for the loss kinds and defaulted choices of macOS builds and `.keylayout` imports. A kind is looked up here first, then in the file-wide `onLoss`, then by its `macos.*` wildcard here and there, then the `default`s, then its default policy (SPEC §17.2).

- The kinds are `macos.*` (SPEC §17.3) and `macosDefault.<rule>` (the rule index of `targets/macos.md`, default policy `accept`). `"macosDefault.*": "error"` makes the file fully explicit.
- `macos.malformed` is fatal whatever the file says.

**Examples**

```json
{ "kinds": { "macos.sideModifierWidened": "error", "macos.deadKeyEndedByEmptyKey": "accept" } }
```

```json
{ "default": "warning", "kinds": { "macosDefault.*": "error" } }
```

**Invalid examples**

Rejected: macos.controlMapUsed is not a loss kind.

```json
{ "kinds": { "macos.controlMapUsed": "accept" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "kinds": { "macos.keyCodeMissing": "ignore" } }
```
