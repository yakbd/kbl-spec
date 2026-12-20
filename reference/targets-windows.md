# `targets.windows` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows)) is the normative text: where the two differ, the specification wins.

The Windows (layout DLL and installer) build options of a layout. The target's build rules: [targets/windows.md](../targets/windows.md) and [targets/windows-install.md](../targets/windows-install.md).

## Examples

[`examples/reference/targets-windows.kbl.json`](../examples/reference/targets-windows.kbl.json) is a complete, valid file; the lines of `targets.windows` are marked. Reference example for targets.windows: a small QWERTY fragment with an AltGr layer, Caps Lock layers, a grave dead key and a comma on the number-pad decimal key (an extra row), whose Windows choices are pinned. Not a usable layout.

```json {194-385}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-winref",
    "name": "Windows reference example",
    "version": "1.4.0",
    "license": "MIT-0",
    "copyright": "Copyright 2026 The YAKBD contributors",
    "organization": "The YAKBD contributors",
    "description": "Reference example for targets.windows: a small QWERTY fragment with an AltGr layer, Caps Lock layers, a grave dead key and a comma on the number-pad decimal key (an extra row), whose Windows choices are pinned. Not a usable layout.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Digit1": {
      "scanCode": "02"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "Backquote": {
      "scanCode": "29"
    },
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "ShiftRight": {
      "scanCode": "36"
    },
    "Space": {
      "scanCode": "39"
    },
    "CapsLock": {
      "scanCode": "3A"
    },
    "AltRight": {
      "scanCode": "E038"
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
          "Escape": "\u001b",
          "Digit1": "1",
          "Backspace": "\b",
          "Tab": "\t",
          "KeyE": "e",
          "KeyO": "o",
          "Enter": "\r",
          "KeyA": "a",
          "Backquote": {
            "deadKey": "grave"
          },
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "Escape": "\u001b",
          "Digit1": "!",
          "Backspace": "\b",
          "Tab": "\t",
          "KeyE": "E",
          "KeyO": "O",
          "Enter": "\r",
          "KeyA": "A",
          "Backquote": "~",
          "Space": " "
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€",
          "KeyO": "ø"
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyO": "Ø"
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
          "KeyE": "E",
          "KeyO": "O",
          "KeyA": "A"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyE": "e",
          "KeyO": "o",
          "KeyA": "a"
        }
      }
    ]
  },
  "deadKeys": {
    "grave": {
      "spacing": "`",
      "name": "GRAVE ACCENT",
      "entries": [
        {
          "base": "a",
          "result": "à"
        },
        {
          "base": "e",
          "result": "è"
        },
        {
          "base": "o",
          "result": "ò"
        },
        {
          "base": "A",
          "result": "À"
        },
        {
          "base": "E",
          "result": "È"
        },
        {
          "base": "O",
          "result": "Ò"
        },
        {
          "base": " ",
          "result": "`"
        }
      ]
    }
  },
  "targets": {
    "windows": {
      "dllName": "winref",
      "builds": [
        "x86",
        "x64",
        "wow64",
        "arm64x"
      ],
      "useTableA": true,
      "localeFlags": {
        "altGr": true,
        "shiftLock": false,
        "lrmRlm": false
      },
      "kbdVersion": 1,
      "keyboardType": {
        "type": 0,
        "subType": 0
      },
      "modifiers": {
        "bits": [
          {
            "vk": "SHIFT",
            "bit": 1,
            "component": "shift"
          },
          {
            "vk": "CONTROL",
            "bit": 2,
            "component": "ctrl"
          },
          {
            "vk": "MENU",
            "bit": 4,
            "component": "alt"
          }
        ],
        "modNumber": [
          0,
          1,
          null,
          null,
          null,
          null,
          2,
          3
        ]
      },
      "keys": {
        "Escape": {
          "vk": "ESCAPE",
          "name": "Esc"
        },
        "Digit1": {
          "vk": "1"
        },
        "Backspace": {
          "vk": "BACK",
          "name": "Backspace"
        },
        "Tab": {
          "vk": "TAB",
          "name": "Tab"
        },
        "KeyE": {
          "vk": "E",
          "attributes": [
            "CAPLOK"
          ]
        },
        "KeyO": {
          "vk": "O",
          "attributes": [
            "CAPLOK"
          ]
        },
        "Enter": {
          "vk": "RETURN",
          "name": "Enter"
        },
        "KeyA": {
          "vk": "A",
          "attributes": [
            "CAPLOK"
          ]
        },
        "Backquote": {
          "vk": "OEM_3"
        },
        "ShiftLeft": {
          "vk": "LSHIFT",
          "name": "Shift"
        },
        "ShiftRight": {
          "vk": "RSHIFT",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Right Shift"
        },
        "Space": {
          "vk": "SPACE",
          "name": "Space"
        },
        "CapsLock": {
          "vk": "CAPITAL",
          "name": "Caps Lock"
        },
        "AltRight": {
          "vk": "RMENU",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Right Alt"
        }
      },
      "scanCodeTableSize": 127,
      "tables": [
        {
          "width": 1,
          "rows": [
            {
              "vk": "DECIMAL"
            }
          ]
        },
        {
          "width": 2,
          "rows": [
            "Escape",
            "Digit1",
            "Backspace",
            "Tab",
            "Enter",
            "KeyA",
            "Backquote",
            "Space"
          ]
        },
        {
          "width": 3,
          "rows": [
            "KeyE"
          ]
        },
        {
          "width": 4,
          "rows": [
            "KeyO"
          ]
        }
      ],
      "extraRows": [
        {
          "vk": "DECIMAL",
          "cells": [
            ","
          ]
        }
      ],
      "deadKeys": {
        "grave": {
          "character": "`"
        }
      },
      "strings": {
        "layoutName": {
          "0409": "Windows reference example"
        },
        "languageName": {
          "0409": "English"
        },
        "localeName": "en-US"
      },
      "versionInfo": {
        "fileVersion": "1.4.0.0",
        "productVersion": "1.4.0.0",
        "companyName": "The YAKBD contributors",
        "legalCopyright": "Copyright 2026 The YAKBD contributors",
        "fileDescription": "Windows reference example"
      },
      "registration": {
        "langId": "0409",
        "layoutText": "Windows reference example"
      },
      "onLoss": {
        "kinds": {
          "windows.ctrlLetterFallback": "accept",
          "windows.capsUnmatched": "error"
        }
      }
    }
  }
}
```

[`examples/reference/targets-windows-install.kbl.json`](../examples/reference/targets-windows-install.kbl.json) is a complete, valid file; the lines of `targets.windows` are marked. Example for the reference page of targets.windows.registration and targets.windows.install: a layout of a language Windows has no LCID for (LANGID 0C00), with a fixed KLID and Layout Id, the custom-language registry values, a pinned product code and every installer choice.

```json {121-162}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "qaa-Latn-t-k0-kbldoc",
    "name": "Sample language (example)",
    "version": "1.2.0",
    "license": "MIT-0",
    "organization": "Example Keyboards",
    "description": "Example for the reference page of targets.windows.registration and targets.windows.install: a layout of a language Windows has no LCID for (LANGID 0C00), with a fixed KLID and Layout Id, the custom-language registry values, a pinned product code and every installer choice.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "NumpadEnter": {
      "scanCode": "E01C"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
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
          "Escape": "\u001b",
          "Backspace": "\b",
          "Tab": "\t",
          "Enter": "\r",
          "NumpadEnter": "\r",
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyA": "a",
          "Quote": {
            "deadKey": "acute"
          },
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyA": "A",
          "Quote": "\"",
          "Space": " "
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
    }
  },
  "targets": {
    "windows": {
      "dllName": "kbldoc",
      "strings": {
        "localeName": "qaa-Latn"
      },
      "registration": {
        "langId": "0C00",
        "klid": "A0000C00",
        "layoutId": "00C5",
        "layoutText": "Sample language (example)",
        "localeName": "qaa-Latn",
        "customLanguageName": "Sample language",
        "productCode": "{E1541C08-66C4-5759-9CB5-3E55B35BFAD3}"
      },
      "install": {
        "enableForUser": true,
        "enableForSignInAndNewUsers": false,
        "productName": "Sample language keyboard (example)",
        "productVersion": "1.2.0",
        "publisher": "Example Keyboards"
      },
      "keys": {
        "Escape": {
          "name": "Esc"
        },
        "Backspace": {
          "name": "Backspace"
        },
        "Tab": {
          "name": "Tab"
        },
        "Enter": {
          "name": "Enter"
        },
        "NumpadEnter": {
          "name": "Num Enter"
        },
        "Space": {
          "name": "Space"
        }
      }
    }
  }
}
```

## Contents

- [`targets.windows`](#targetswindows)
  - [`targets.windows.dllName`](#targetswindowsdllname)
  - [`targets.windows.builds`](#targetswindowsbuilds)
  - [`targets.windows.useTableA`](#targetswindowsusetablea)
  - [`targets.windows.localeFlags`](#targetswindowslocaleflags)
    - [`targets.windows.localeFlags.altGr`](#targetswindowslocaleflagsaltgr)
    - [`targets.windows.localeFlags.shiftLock`](#targetswindowslocaleflagsshiftlock)
    - [`targets.windows.localeFlags.lrmRlm`](#targetswindowslocaleflagslrmrlm)
  - [`targets.windows.kbdVersion`](#targetswindowskbdversion)
  - [`targets.windows.keyboardType`](#targetswindowskeyboardtype)
    - [`targets.windows.keyboardType.type`](#targetswindowskeyboardtypetype)
    - [`targets.windows.keyboardType.subType`](#targetswindowskeyboardtypesubtype)
  - [`targets.windows.modifiers`](#targetswindowsmodifiers)
    - [`targets.windows.modifiers.bits`](#targetswindowsmodifiersbits)
      - [`targets.windows.modifiers.bits[]`](#targetswindowsmodifiersbits-each-item)
        - [`targets.windows.modifiers.bits[].vk`](#targetswindowsmodifiersbitsvk)
        - [`targets.windows.modifiers.bits[].bit`](#targetswindowsmodifiersbitsbit)
        - [`targets.windows.modifiers.bits[].component`](#targetswindowsmodifiersbitscomponent)
    - [`targets.windows.modifiers.modNumber`](#targetswindowsmodifiersmodnumber)
    - [`targets.windows.modifiers.kanaLockComponent`](#targetswindowsmodifierskanalockcomponent)
  - [`targets.windows.keys`](#targetswindowskeys)
    - [`targets.windows.keys.*`](#targetswindowskeys-each-value)
      - [`targets.windows.keys.*.vk`](#targetswindowskeysvk)
      - [`targets.windows.keys.*.scanCodeFlags`](#targetswindowskeysscancodeflags)
      - [`targets.windows.keys.*.attributes`](#targetswindowskeysattributes)
      - [`targets.windows.keys.*.name`](#targetswindowskeysname)
  - [`targets.windows.scanCodeTableSize`](#targetswindowsscancodetablesize)
  - [`targets.windows.tables`](#targetswindowstables)
    - [`targets.windows.tables[]`](#targetswindowstables-each-item)
      - [`targets.windows.tables[].width`](#targetswindowstableswidth)
      - [`targets.windows.tables[].rows`](#targetswindowstablesrows)
        - [`targets.windows.tables[].rows[]`](#targetswindowstablesrows-each-item)
          - [`targets.windows.tables[].rows[].vk`](#targetswindowstablesrowsvk)
  - [`targets.windows.extraRows`](#targetswindowsextrarows)
    - [`targets.windows.extraRows[]`](#targetswindowsextrarows-each-item)
      - [`targets.windows.extraRows[].vk`](#targetswindowsextrarowsvk)
      - [`targets.windows.extraRows[].attributes`](#targetswindowsextrarowsattributes)
      - [`targets.windows.extraRows[].cells`](#targetswindowsextrarowscells)
        - [`targets.windows.extraRows[].cells[]`](#targetswindowsextrarowscells-each-item)
  - [`targets.windows.deadKeys`](#targetswindowsdeadkeys)
    - [`targets.windows.deadKeys.*`](#targetswindowsdeadkeys-each-value)
      - [`targets.windows.deadKeys.*.character`](#targetswindowsdeadkeyscharacter)
  - [`targets.windows.strings`](#targetswindowsstrings)
    - [`targets.windows.strings.layoutName`](#targetswindowsstringslayoutname)
    - [`targets.windows.strings.languageName`](#targetswindowsstringslanguagename)
    - [`targets.windows.strings.localeName`](#targetswindowsstringslocalename)
  - [`targets.windows.versionInfo`](#targetswindowsversioninfo)
    - [`targets.windows.versionInfo.fileVersion`](#targetswindowsversioninfofileversion)
    - [`targets.windows.versionInfo.productVersion`](#targetswindowsversioninfoproductversion)
    - [`targets.windows.versionInfo.companyName`](#targetswindowsversioninfocompanyname)
    - [`targets.windows.versionInfo.legalCopyright`](#targetswindowsversioninfolegalcopyright)
    - [`targets.windows.versionInfo.fileDescription`](#targetswindowsversioninfofiledescription)
  - [`targets.windows.registration`](#targetswindowsregistration)
    - [`targets.windows.registration.klid`](#targetswindowsregistrationklid)
    - [`targets.windows.registration.langId`](#targetswindowsregistrationlangid)
    - [`targets.windows.registration.layoutId`](#targetswindowsregistrationlayoutid)
    - [`targets.windows.registration.layoutText`](#targetswindowsregistrationlayouttext)
    - [`targets.windows.registration.localeName`](#targetswindowsregistrationlocalename)
    - [`targets.windows.registration.customLanguageName`](#targetswindowsregistrationcustomlanguagename)
    - [`targets.windows.registration.productCode`](#targetswindowsregistrationproductcode)
  - [`targets.windows.install`](#targetswindowsinstall)
    - [`targets.windows.install.enableForUser`](#targetswindowsinstallenableforuser)
    - [`targets.windows.install.enableForSignInAndNewUsers`](#targetswindowsinstallenableforsigninandnewusers)
    - [`targets.windows.install.productName`](#targetswindowsinstallproductname)
    - [`targets.windows.install.productVersion`](#targetswindowsinstallproductversion)
    - [`targets.windows.install.publisher`](#targetswindowsinstallpublisher)
  - [`targets.windows.nls`](#targetswindowsnls)
    - [`targets.windows.nls.oemIdentifier`](#targetswindowsnlsoemidentifier)
    - [`targets.windows.nls.layoutInformation`](#targetswindowsnlslayoutinformation)
    - [`targets.windows.nls.vkToF`](#targetswindowsnlsvktof)
      - [`targets.windows.nls.vkToF[]`](#targetswindowsnlsvktof-each-item)
        - [`targets.windows.nls.vkToF[].vk`](#targetswindowsnlsvktofvk)
        - [`targets.windows.nls.vkToF[].procType`](#targetswindowsnlsvktofproctype)
        - [`targets.windows.nls.vkToF[].procCurrent`](#targetswindowsnlsvktofproccurrent)
        - [`targets.windows.nls.vkToF[].procSwitch`](#targetswindowsnlsvktofprocswitch)
        - [`targets.windows.nls.vkToF[].proc`](#targetswindowsnlsvktofproc)
          - [`targets.windows.nls.vkToF[].proc[]`](#targetswindowsnlsvktofproc-each-item)
            - [`targets.windows.nls.vkToF[].proc[].index`](#targetswindowsnlsvktofprocindex)
            - [`targets.windows.nls.vkToF[].proc[].param`](#targetswindowsnlsvktofprocparam)
        - [`targets.windows.nls.vkToF[].procAlt`](#targetswindowsnlsvktofprocalt)
          - [`targets.windows.nls.vkToF[].procAlt[]`](#targetswindowsnlsvktofprocalt-each-item)
            - [`targets.windows.nls.vkToF[].procAlt[].index`](#targetswindowsnlsvktofprocaltindex)
            - [`targets.windows.nls.vkToF[].procAlt[].param`](#targetswindowsnlsvktofprocaltparam)
    - [`targets.windows.nls.mouseVKeys`](#targetswindowsnlsmousevkeys)
      - [`targets.windows.nls.mouseVKeys[]`](#targetswindowsnlsmousevkeys-each-item)
        - [`targets.windows.nls.mouseVKeys[].vk`](#targetswindowsnlsmousevkeysvk)
        - [`targets.windows.nls.mouseVKeys[].flags`](#targetswindowsnlsmousevkeysflags)
  - [`targets.windows.dispatcher`](#targetswindowsdispatcher)
    - [`targets.windows.dispatcher.tables`](#targetswindowsdispatchertables)
      - [`targets.windows.dispatcher.tables[]`](#targetswindowsdispatchertables-each-item)
        - [`targets.windows.dispatcher.tables[].dllName`](#targetswindowsdispatchertablesdllname)
        - [`targets.windows.dispatcher.tables[].type`](#targetswindowsdispatchertablestype)
        - [`targets.windows.dispatcher.tables[].subType`](#targetswindowsdispatchertablessubtype)
    - [`targets.windows.dispatcher.realDllFile`](#targetswindowsdispatcherrealdllfile)
  - [`targets.windows.onLoss`](#targetswindowsonloss)
  - [`targets.windows.indicatorIcon`](#targetswindowsindicatoricon)
    - [`targets.windows.indicatorIcon.ico`](#targetswindowsindicatoriconico)
    - [`targets.windows.indicatorIcon.placement`](#targetswindowsindicatoriconplacement)

## Fields

### `targets.windows`

Windows build choices (SPEC §16.1, targets/windows.md).

- **Type:** object
- **Required:** no
- **Members:** [`dllName`](#targetswindowsdllname), [`builds`](#targetswindowsbuilds), [`useTableA`](#targetswindowsusetablea), [`localeFlags`](#targetswindowslocaleflags), [`kbdVersion`](#targetswindowskbdversion), [`keyboardType`](#targetswindowskeyboardtype), [`modifiers`](#targetswindowsmodifiers), [`keys`](#targetswindowskeys), [`scanCodeTableSize`](#targetswindowsscancodetablesize), [`tables`](#targetswindowstables), [`extraRows`](#targetswindowsextrarows), [`deadKeys`](#targetswindowsdeadkeys), [`strings`](#targetswindowsstrings), [`versionInfo`](#targetswindowsversioninfo), [`registration`](#targetswindowsregistration), [`install`](#targetswindowsinstall), [`nls`](#targetswindowsnls), [`dispatcher`](#targetswindowsdispatcher), [`onLoss`](#targetswindowsonloss), [`indicatorIcon`](#targetswindowsindicatoricon)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §1 Rule index](../targets/windows.md#1-rule-index), [targets/windows-install §1 Rule index](../targets/windows-install.md#1-rule-index)

Windows: a keyboard layout DLL per build and one installer per platform. Every member overrides one default rule of `targets/windows.md` or `targets/windows-install.md`. What it leaves out comes from those rules and is reported as `windowsDefault.<rule>`. `registration.langId` has no default: an installer without it uses the installing user's keyboard language, and only a bare DLL build needs it (D284). The `.klc` export also takes its values from here (`klc`).

**Examples**

```json
{ "registration": { "langId": "0438" } }
```

```json
{
  "dllName": "kbldoc",
  "builds": ["x64", "wow64"],
  "registration": { "langId": "0438" },
  "install": { "enableForUser": true }
}
```

```json
{
  "dllName": "winref",
  "localeFlags": { "altGr": true },
  "deadKeys": { "grave": { "character": "`" } },
  "onLoss": { "kinds": { "windowsDefault.*": "warning" } }
}
```

**Invalid examples**

Rejected: enableForSignInAndNewUsers is a boolean..

```json
{ "install": { "enableForSignInAndNewUsers": "yes" } }
```

Rejected: A DLL name is a letter and up to 7 letters, digits or underscores, without .dll..

```json
{ "dllName": "kbl.doc" }
```

### `targets.windows.dllName`

The DLL's file name without .dll: a letter, then up to 7 letters, digits or underscores (rule dllName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]{0,7}$`
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

Every build has this file name. Default (rule `dllName`): `metadata.id` in lower case with every character outside `a`–`z` and `0`–`9` removed, prefixed with `k` when that is empty or starts with a digit, cut to 8 characters (`pt-t-k0-abnt2` → `pttk0abn`). The installer never overwrites a foreign file of that name. The DLL importer writes the input file's name in lower case when it fits this pattern.

**Examples**

```json
"winref"
```

```json
"kblfo1"
```

```json
"pttk0abn"
```

**Invalid examples**

Rejected: only letters, digits and underscores.

```json
"win-ref"
```

Rejected: the name starts with a letter.

```json
"1winref"
```

Rejected: at most 8 characters.

```json
"winreference"
```

Rejected: the name is written without .dll.

```json
"winref.dll"
```

### `targets.windows.builds`

The DLL builds to make, each one file, each at most once (rule builds).

- **Type:** array of string, one of `"x86"`, `"x64"`, `"wow64"`, `"arm64x"`
- **Rules:** at least 1 item; no item twice
- **Required:** no
- **Items:** string, one of `"x86"`, `"x64"`, `"wow64"`, `"arm64x"` — A DLL build: x86, x64, wow64 or arm64x (targets/windows.md §2.1).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [targets/windows §2.1 The builds](../targets/windows.md#21-the-builds), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

`x86` (32-bit Windows), `x64` (64-bit processes on x64 Windows), `wow64` (32-bit processes on x64 and ARM64 Windows), `arm64x` (native ARM64 and emulated x64 processes on ARM64 Windows). One installer per platform carries every build and installs the ones the machine needs. Default (rule `builds`): every build the tool can make; the ones it cannot make yet are skipped and listed in `windowsDefault.builds`. A listed build the tool cannot make fails with `windows.architectureUnsupported`, so listing `arm64x` demands ARM64 support and leaving it out of the list makes the installer refuse ARM64 Windows. `x64` or `arm64x` without `wow64` reports `windows.wow64Missing`. `yakbd pin` writes the builds as the tool decided them.

**Examples**

```json
["x86", "x64", "wow64", "arm64x"]
```

```json
["x86", "x64", "wow64"]
```

**Invalid examples**

Rejected: builds, when present, lists at least one build.

```json
[]
```

Rejected: each build appears at most once.

```json
["x64", "x64"]
```

Rejected: unknown build: a plain ARM64 file is not a build, the build is arm64x.

```json
["arm64"]
```

Rejected: build names are lower case.

```json
["X64"]
```

### `targets.windows.useTableA`

With false, rule vk uses no Table A at all and the file's VKs are exactly its pins (default true; targets/windows.md §5).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

With `true` (the default) rule `vk` takes a position's VK from Table A when it has no `keys.<p>.vk` pin, and adds Table A's rows for the scan codes no position uses (Escape, F1, the arrows, …). With `false` (D54) Table A is not used at all: a position's VK is its `keys.<p>.vk` pin or none, and no row is added, so the DLL holds exactly the file's scan codes, and `windows.vkDuplicate` is then not reported (D59). The DLL importer writes `false`. A `.klc` export of such a file reports `klc.notRepresentable` when this changes the tables.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: useTableA is a boolean, not a string.

```json
"false"
```

### `targets.windows.localeFlags`

The low word of fLocaleFlags: KLLF_ALTGR, KLLF_SHIFTLOCK, KLLF_LRM_RLM (rules altGr, shiftLock, lrmRlm).

- **Type:** object with `altGr`, `shiftLock`, `lrmRlm`
- **Required:** no
- **Members:** [`altGr`](#targetswindowslocaleflagsaltgr), [`shiftLock`](#targetswindowslocaleflagsshiftlock), [`lrmRlm`](#targetswindowslocaleflagslrmrlm)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Each flag absent here comes from its rule (`altGr`, `shiftLock`, `lrmRlm`), which reads the general data. A pin wins. The DLL importer pins all three as read.

**Examples**

```json
{ "altGr": true }
```

```json
{ "altGr": true, "shiftLock": false, "lrmRlm": false }
```

**Invalid example**

Rejected: unknown member: the members are altGr, shiftLock, lrmRlm.

```json
{ "KLLF_ALTGR": true }
```

### `targets.windows.localeFlags.altGr`

KLLF_ALTGR: right Alt acts as Ctrl+Alt (rule altGr).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Default (rule `altGr`): `true` when any modifier set of a hardware layer contains `altR`, else `false`. With the flag, a modifier set with `altR` has the state of Ctrl+Alt (6); without it, `altR` is plain Alt and reports `windows.sideModifierWidened`. The `.klc` importer pins `true` when the file has `ATTRIBUTES ALTGR` or a Ctrl+Alt state (D41). A `.klc` export of a Ctrl+Alt column without the flag reports `klc.notRepresentable`.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: a flag is a boolean.

```json
"true"
```

### `targets.windows.localeFlags.shiftLock`

KLLF_SHIFTLOCK: pressing Shift turns Caps Lock off (rule shiftLock).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Default (rule `shiftLock`): `settings.capsLockOffBy == "shift"`. The DLL importer pins the flag and also sets `settings.capsLockOffBy: "shift"` when it is on.

**Examples**

```json
false
```

```json
true
```

**Invalid example**

Rejected: a flag is a boolean.

```json
1
```

### `targets.windows.localeFlags.lrmRlm`

KLLF_LRM_RLM: Shift+Backspace types LRM (left Shift) or RLM (right Shift) (rule lrmRlm).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Default (rule `lrmRlm`): `settings.bidiMarksOnShiftBackspace`. With the flag Windows replaces every Shift column of Backspace: left Shift gives U+200E whatever else is held, only the right Shift U+200F, and a pending dead key stays pending. A layer that binds Backspace with Shift to anything else reports `windows.bidiMarksConflict` (the marks win).

**Examples**

```json
false
```

```json
true
```

**Invalid example**

Rejected: a flag is a boolean.

```json
"yes"
```

### `targets.windows.kbdVersion`

The high word of fLocaleFlags, the version word KBD_VERSION, 0–65535 (rule kbdVersion).

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Default (rule `kbdVersion`): `1`, which ligatures (outputs of several units) need. A pinned `0` in a file with multi-unit outputs reports `windows.pinOverridesModel`. A `.klc` cannot hold the version word (`klc.notRepresentable`).

**Examples**

```json
1
```

```json
0
```

**Invalid examples**

Rejected: the version word is 16 bits.

```json
65536
```

Rejected: the version word is not negative.

```json
-1
```

### `targets.windows.keyboardType`

dwType and dwSubType, the keyboard type and subtype the layout reports (rule keyboardType).

- **Type:** object with `type`, `subType`
- **Required:** no
- **Members:** [`type`](#targetswindowskeyboardtypetype), [`subType`](#targetswindowskeyboardtypesubtype)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Default (rule `keyboardType`): `{"type": 0, "subType": 0}`. Both members are required when the object is given. The DLL importer does not keep a DLL's values (`dll.keyboardTypeNotTrusted`) unless it is told to. A `.klc` cannot hold them (`klc.notRepresentable`).

**Examples**

```json
{ "type": 0, "subType": 0 }
```

```json
{ "type": 4, "subType": 0 }
```

**Invalid examples**

Rejected: subType is required with type.

```json
{ "type": 4 }
```

Rejected: the members are type and subType.

```json
{ "dwType": 4, "dwSubType": 0 }
```

### `targets.windows.keyboardType.type`

dwType: the keyboard type the layout reports, an unsigned 32-bit integer.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Known values:** [Windows keyboard types (dwType)](known-values.md#windowskeyboardtype-windows-keyboard-types-dwtype) (`windowsKeyboardType`, 4 values with labels; other valid values are allowed)
- **Specification:** [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Written into the DLL's `KBDTABLES` as `dwType`, the keyboard type reported by `GetKeyboardType`. Default (rule `keyboardType`): `0`.

**Examples**

```json
0
```

```json
4
```

**Invalid examples**

Rejected: dwType is not negative.

```json
-1
```

Rejected: dwType fits 32 bits.

```json
4294967296
```

### `targets.windows.keyboardType.subType`

dwSubType: the keyboard subtype the layout reports, an unsigned 32-bit integer.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Specification:** [targets/windows §3 Flags](../targets/windows.md#3-flags), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

Written into the DLL's `KBDTABLES` as `dwSubType`, the subtype reported by `GetKeyboardType`. Default (rule `keyboardType`): `0`.

**Examples**

```json
0
```

```json
1
```

**Invalid example**

Rejected: dwSubType is an integer.

```json
0.5
```

### `targets.windows.modifiers`

The MODIFIERS table: modifier VKs and bits, and the column of each bit combination (rules modifierBits, modNumber).

- **Type:** object with `bits`, `modNumber`, `kanaLockComponent`
- **Required:** no
- **Members:** [`bits`](#targetswindowsmodifiersbits), [`modNumber`](#targetswindowsmodifiersmodnumber), [`kanaLockComponent`](#targetswindowsmodifierskanalockcomponent)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §3 Modifiers and shift states (dll §4.1, wb §4, klc §5)](../coverage/windows.md#3-modifiers-and-shift-states-dll-41-wb-4-klc-5)

Pins how modifier keys become shift states and columns. Absent members come from rules `modifierBits` and `modNumber`, computed from the hardware layers and `customModifiers`. Every use is reported as `windowsDefault.modifierBits` or `windowsDefault.modNumber`.

**Examples**

```json
{
  "bits": [
    { "vk": "SHIFT", "bit": 1, "component": "shift" },
    { "vk": "CONTROL", "bit": 2, "component": "ctrl" },
    { "vk": "MENU", "bit": 4, "component": "alt" }
  ],
  "modNumber": [0, 1, null, null, null, null, 2, 3]
}
```

```json
{
  "bits": [
    { "vk": "SHIFT", "bit": 1, "component": "shift" },
    { "vk": "CONTROL", "bit": 2, "component": "ctrl" },
    { "vk": "MENU", "bit": 4, "component": "alt" },
    { "vk": "KANA", "bit": 8, "component": "kana" }
  ],
  "modNumber": [0, 1, 2, null, null, null, 3, null, 4, 5],
  "kanaLockComponent": "kanaLock"
}
```

**Invalid example**

Rejected: unknown member: the member is modNumber.

```json
{ "modNumbers": [0, 1] }
```

### `targets.windows.modifiers.bits`

The VK_TO_BIT entries in order: which virtual key sets which modifier bit (rule modifierBits).

- **Type:** array of object with `vk`, `bit`, `component`
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#targetswindowsmodifiersbits-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §3 Modifiers and shift states (dll §4.1, wb §4, klc §5)](../coverage/windows.md#3-modifiers-and-shift-states-dll-41-wb-4-klc-5)

Pins the `VK_TO_BIT` table. Default (rule `modifierBits`): `SHIFT`→1 (`shift`), `CONTROL`→2 (`ctrl`), `MENU`→4 (`alt`), then one entry per custom modifier of `kind: held` in ascending name order with the bits 8, 16, 32, 128. A custom `lock` is not listed here; the Kana lock is `kanaLockComponent`. The `.klc` importer and the DLL importer pin the table as read. A DLL entry with no bit or with several bits is dropped (`dll.unreachableData`, `dll.modifierDropped`).

**Examples**

```json
[
  { "vk": "SHIFT", "bit": 1, "component": "shift" },
  { "vk": "CONTROL", "bit": 2, "component": "ctrl" },
  { "vk": "MENU", "bit": 4, "component": "alt" }
]
```

```json
[
  { "vk": "SHIFT", "bit": 1, "component": "shift" },
  { "vk": "CONTROL", "bit": 2, "component": "ctrl" },
  { "vk": "MENU", "bit": 4, "component": "alt" },
  { "vk": "KANA", "bit": 8, "component": "kana" },
  { "vk": "OEM_8", "bit": 16, "component": "level3" }
]
```

**Invalid examples**

Rejected: bits, when present, has at least one entry.

```json
[]
```

Rejected: every entry names its component.

```json
[{ "vk": "SHIFT", "bit": 1 }]
```

### `targets.windows.modifiers.bits[]` (each item)

One VK_TO_BIT entry: a modifier key's VK, its bit and the component it stands for.

- **Type:** object with `vk`, `bit`, `component`
- **Members:** [`vk`](#targetswindowsmodifiersbitsvk), [`bit`](#targetswindowsmodifiersbitsbit), [`component`](#targetswindowsmodifiersbitscomponent)

### `targets.windows.modifiers.bits[].vk`

Virtual key that sets this bit, a VK name without VK_ or 0xNN (SPEC §16.1).

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). `SHIFT`, `CONTROL` and `MENU` for the three standard bits. For a custom modifier, the VK of its first position (`keys.<p>.vk`), which has no default: without it the build reports `windows.modifierUnmapped`.

**Examples**

```json
"SHIFT"
```

```json
"MENU"
```

```json
"OEM_8"
```

**Invalid examples**

Rejected: a VK name has only letters, digits and underscores.

```json
"OEM-8"
```

Rejected: a VK name is written without the VK_ prefix: SHIFT.

```json
"VK_SHIFT"
```

Rejected: a VK name has at most 32 characters.

```json
"ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFG"
```

### `targets.windows.modifiers.bits[].bit`

The modifier bit this VK sets: one of 1, 2, 4, 8, 16, 32, 64, 128 (rule modifierBits).

- **Type:** number, one of `1`, `2`, `4`, `8`, `16`, `32`, `64`, `128`
- **Required:** yes
- **Specification:** [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §3 Modifiers and shift states (dll §4.1, wb §4, klc §5)](../coverage/windows.md#3-modifiers-and-shift-states-dll-41-wb-4-klc-5)

The bit of the shift state the key sets. Rule `modifierBits` gives `SHIFT` 1, `CONTROL` 2 and `MENU` 4, then each custom modifier of `kind: held`, in ascending name order, the next of 8, 16, 32 and 128 (hex 08, 10, 20, 80). A fifth custom modifier has no bit (`windows.modifierUnmapped`). An imported DLL keeps its bits as read, and its bit 64 (hex 40), which has no name of its own, becomes a component `bit40`.

**Examples**

```json
1
```

```json
8
```

```json
16
```

**Invalid examples**

Rejected: a modifier bit is a single power of two from 1 to 128.

```json
3
```

Rejected: the highest modifier bit is 128.

```json
256
```

### `targets.windows.modifiers.bits[].component`

The modifier component this bit stands for: shift, ctrl, alt or a custom modifier name.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** yes
- **Specification:** [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

The component of the general data (SPEC §7) that the bit represents: `shift`, `ctrl` or `alt` for the standard bits, otherwise the name of a `customModifiers` entry of `kind: held`. The DLL importer names custom bits after the bit (`kana`, `roya`, `loya`, `grpSelTap`, `bit40`).

**Examples**

```json
"shift"
```

```json
"kana"
```

```json
"level3"
```

**Invalid examples**

Rejected: a component name has only letters and digits.

```json
"level-3"
```

Rejected: a component name starts with a letter.

```json
"3rdLevel"
```

### `targets.windows.modifiers.modNumber`

ModNumber: the column for each bit combination (the array index); null means SHFT_INVALID (rule modNumber).

- **Type:** array of (integer or null)
- **Rules:** at least 1 item; at most 256 items
- **Required:** no
- **Items:** integer or null — The column of one bit combination, or null when it selects none (SHFT_INVALID).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [coverage/windows §3 Modifiers and shift states (dll §4.1, wb §4, klc §5)](../coverage/windows.md#3-modifiers-and-shift-states-dll-41-wb-4-klc-5)

Index *s* is the bit combination (the OR of the bits of `bits`). The value is the column of the character tables it selects, or `null` (`SHFT_INVALID`). The length is `wMaxModBits` + 1. Several combinations may share a column. Default (rule `modNumber`): the distinct states of the hardware layers' modifier sets (sets with `caps` or a lock left out) in ascending order, one column each; an `["other"]` layer gets one more column for the states still invalid. A state with Alt (4) but not Ctrl (2) is never reached (`windows.altOnlyLayer`). More than 15 columns is `windows.tooManyColumns`. A pinned entry is kept as written. A state of the layers that the pin does not list (past its end, or `null`) gets a new column after the pinned ones, in ascending state order, so a new layer needs no edit here (D299, `targets/windows.md` §4).

**Examples**

```json
[0, 1, null, null, null, null, 2, 3]
```

```json
[0, 1, 2, null, null, null, 3, 4]
```

**Invalid examples**

Rejected: modNumber has at least one entry.

```json
[]
```

Rejected: a column is 0 to 14.

```json
[0, 1, 15]
```

Rejected: an invalid combination is written null.

```json
[0, 1, "SHFT_INVALID"]
```

### `targets.windows.modifiers.kanaLockComponent`

The custom lock component that is Windows' Kana lock (KANALOK rows).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Specification:** [targets/windows §4 Modifiers and columns (dll §4.1, wb §4)](../targets/windows.md#4-modifiers-and-columns-dll-41-wb-4), [targets/windows §6 Cells and Caps Lock (dll §4.2, §4.7, wb §5, §9)](../targets/windows.md#6-cells-and-caps-lock-dll-42-47-wb-5-9), [coverage/windows §3 Modifiers and shift states (dll §4.1, wb §4, klc §5)](../coverage/windows.md#3-modifiers-and-shift-states-dll-41-wb-4-klc-5)

Names the `customModifiers` entry of `kind: lock` that Windows treats as the Kana lock. Only then can rule `attributes` give a key `KANALOK` (its Kana-lock output equals the Kana column's cell, `windows.kanaLockNotExpressible` otherwise). No default: any custom lock that is not pinned here reports `windows.lockUnmapped`. The DLL importer writes `kanaLock` when the DLL has `KANALOK` rows.

**Example**

```json
"kanaLock"
```

**Invalid example**

Rejected: a component name has only letters and digits.

```json
"kana lock"
```

### `targets.windows.keys`

Windows data per position (PositionId → WindowsKey): VK, scan-code flags and row attributes.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object
- **Required:** no
- **Each value:** [`*`](#targetswindowskeys-each-value)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §6 Scan codes and virtual keys (dll §4.5, §4.6, wb §3, §13)](../coverage/windows.md#6-scan-codes-and-virtual-keys-dll-45-46-wb-3-13)

Pins the rules `vk`, `scanCodeFlags` and `attributes` per position. Every key must be a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`). Positions not listed take the rules. Table A positions the file does not name are added to the scan-code table by rule `vk` unless `useTableA` is `false`. `yakbd pin` writes an entry for every position in the DLL.

**Examples**

```json
{
  "KeyA": { "vk": "A", "attributes": ["CAPLOK"] },
  "AltRight": { "vk": "RMENU", "scanCodeFlags": ["ext"] }
}
```

```json
{ "KeyY": { "vk": "Z" }, "KeyZ": { "vk": "Y" } }
```

**Invalid examples**

Rejected: a position id starts with a letter.

```json
{ "1Key": { "vk": "A" } }
```

Rejected: each entry is an object with vk, scanCodeFlags or attributes.

```json
{ "KeyA": "A" }
```

### `targets.windows.keys.*` (each value)

The Windows data of one position: its virtual key, scan-code flags, row attributes and key name.

- **Type:** object
- **Members:** [`vk`](#targetswindowskeysvk), [`scanCodeFlags`](#targetswindowskeysscancodeflags), [`attributes`](#targetswindowskeysattributes), [`name`](#targetswindowskeysname)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [targets/windows §6 Cells and Caps Lock (dll §4.2, §4.7, wb §5, §9)](../targets/windows.md#6-cells-and-caps-lock-dll-42-47-wb-5-9)

Each of `vk`, `scanCodeFlags` and `attributes` pins one rule for this position. Absent ones come from those rules. `name` is the key's name in the key-name tables. The position's scan code is `positions.<p>.scanCode`.

**Examples**

```json
{ "vk": "A", "attributes": ["CAPLOK"] }
```

```json
{ "vk": "RMENU", "scanCodeFlags": ["ext"] }
```

```json
{ "vk": "_none_", "scanCodeFlags": ["ext"] }
```

```json
{ "name": "Esc" }
```

**Invalid example**

Rejected: unknown member: the member is scanCodeFlags.

```json
{ "vk": "A", "flags": ["ext"] }
```

### `targets.windows.keys.*.vk`

The virtual key of the position, a VK name without VK_ or 0xNN (rule vk).

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** no
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §6 Scan codes and virtual keys (dll §4.5, §4.6, wb §3, §13)](../coverage/windows.md#6-scan-codes-and-virtual-keys-dll-45-46-wb-3-13)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). Default (rule `vk`): the VK Table A (`targets/windows-default-vk.tsv`) gives the position's name (or its scan code when the name is not in Table A), otherwise none. With `useTableA: false`, only this pin gives it. A position with a binding and no VK reports `windows.vkMissing`. `_none_` (VK `FF`) maps the scan code to nothing, for example to remove a Table A row. Windows has one character row per VK: positions with the same VK share the row of the lowest scan code (`windows.sharedVkRowConflict`), and the same VK on two positions is `windows.vkDuplicate` except in the cases of D38, D59 and D86.

**Examples**

```json
"OEM_102"
```

```json
"A"
```

```json
"_none_"
```

```json
"0xC1"
```

**Invalid examples**

Rejected: a VK name has only letters, digits and underscores.

```json
"VK-A"
```

Rejected: a VK name is written without the VK_ prefix: OEM_1.

```json
"VK_OEM_1"
```

Rejected: a VK name has at most 32 characters.

```json
"ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFG"
```

Rejected: a VK name has at least one character.

```json
""
```

### `targets.windows.keys.*.scanCodeFlags`

The flags of the position's scan-code entry, each at most once (rule scanCodeFlags).

- **Type:** array of string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`, `"unicode"`, `"injectedVk"`, `"mappedVk"`, `"break"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`, `"unicode"`, `"injectedVk"`, `"mappedVk"`, `"break"` — A scan-code flag: ext, multiVk, special, numpad, unicode, injectedVk, mappedVk, break (KBDEXT … KBDBREAK).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §6 Scan codes and virtual keys (dll §4.5, §4.6, wb §3, §13)](../coverage/windows.md#6-scan-codes-and-virtual-keys-dll-45-46-wb-3-13)

The flags written with the VK into the scan-code table: `ext` (`KBDEXT`), `multiVk`, `special`, `numpad`, `unicode`, `injectedVk`, `mappedVk`, `break`. Default (rule `scanCodeFlags`, Table A's `flags` column): `ext` for every `E0` scan code and for 36 and 45; `multiVk` for 37, 45 and 46; `numpad` and `special` for the number-pad scan codes 47–49, 4B–4D, 4F–53; nothing else. `unicode`, `injectedVk`, `mappedVk` and `break` are never set by default and are kept for reading DLLs. An empty array pins no flags. With `vk: "_none_"` the flags alone are written (an `FF` entry with flags).

**Examples**

```json
[]
```

```json
["ext"]
```

```json
["numpad", "special"]
```

**Invalid examples**

Rejected: flag names are lower camel case.

```json
["EXT"]
```

Rejected: each flag appears at most once.

```json
["ext", "ext"]
```

Rejected: unknown scan-code flag.

```json
["extended"]
```

### `targets.windows.keys.*.attributes`

The attributes of the position's character row, each at most once (rule attributes).

- **Type:** array of string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"` — A row attribute: CAPLOK, SGCAPS, CAPLOKALTGR, KANALOK or GRPSELTAP (targets/windows.md §6).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §6 Cells and Caps Lock (dll §4.2, §4.7, wb §5, §9)](../targets/windows.md#6-cells-and-caps-lock-dll-42-47-wb-5-9), [coverage/windows §4 Character tables (dll §4.2, wb §5)](../coverage/windows.md#4-character-tables-dll-42-wb-5)

How Caps Lock and the Kana lock act on the position's row. Default (rule `attributes`), by comparing the Caps Lock layers with the layers without Caps Lock: `CAPLOK` when Caps Lock swaps the base and Shift outputs, `SGCAPS` (with its own Caps Lock row for columns 0 and 1) when it gives other outputs, `CAPLOKALTGR` when it swaps the AltGr and Shift+AltGr outputs, and `KANALOK` when the pinned `modifiers.kanaLockComponent` gives the Kana column's output. `GRPSELTAP` is never set by default (it has no general meaning). What no attribute can say is `windows.capsNotExpressible`. A pin wins. Where it contradicts the layers, the build reports `windows.pinOverridesModel`. An empty array pins no attributes.

**Examples**

```json
[]
```

```json
["CAPLOK"]
```

```json
["CAPLOK", "CAPLOKALTGR"]
```

```json
["SGCAPS"]
```

**Invalid examples**

Rejected: attribute names are upper case.

```json
["caplok"]
```

Rejected: each attribute appears at most once.

```json
["SGCAPS", "SGCAPS"]
```

Rejected: unknown row attribute.

```json
["ALTGR"]
```

### `targets.windows.keys.*.name`

The key's name as Windows shows it, such as Esc or Num Enter: the key-name tables of the DLL, .klc KEYNAME.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §2 KBDTABLES (dll §3)](../coverage/windows.md#2-kbdtables-dll-3)

The key's name as a Windows user interface shows it (`Esc`, `Num Enter`): the key-name tables `pKeyNames` / `pKeyNamesExt` of the layout DLL, `.klc` `KEYNAME` / `KEYNAME_EXT`, at the entry Windows reads for the key (`coverage/windows.md` §2). No default: a position without it has no key name. It names the physical key, and the layers hold what the key types.

**Examples**

```json
"Esc"
```

```json
"Num Enter"
```

```json
"Backspace"
```

### `targets.windows.scanCodeTableSize`

bMaxVSCtoVK, the number of entries of the unprefixed scan-code table, 1–255 (rule scanCodeTableSize).

- **Type:** integer
- **Rules:** from 1 to 255
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §5 Scan codes and virtual keys (dll §4.5, §4.6)](../targets/windows.md#5-scan-codes-and-virtual-keys-dll-45-46), [coverage/windows §6 Scan codes and virtual keys (dll §4.5, §4.6, wb §3, §13)](../coverage/windows.md#6-scan-codes-and-virtual-keys-dll-45-46-wb-3-13)

Default (rule `scanCodeTableSize`): 127 (`7F`), or one more than the highest unprefixed scan code of the DLL when that is higher. The DLL importer pins the value read.

**Examples**

```json
127
```

```json
128
```

**Invalid examples**

Rejected: the table has at least one entry.

```json
0
```

Rejected: at most 255.

```json
256
```

Rejected: a number, not a hex string.

```json
"7F"
```

### `targets.windows.tables`

The character tables in order, each with its width and rows (rule tables).

- **Type:** array of object with `width`, `rows`
- **Required:** no
- **Each item:** [`[]`](#targetswindowstables-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §7 Tables (dll §4.2)](../targets/windows.md#7-tables-dll-42), [coverage/windows §4 Character tables (dll §4.2, wb §5)](../coverage/windows.md#4-character-tables-dll-42-wb-5)

Default (rule `tables`): rows of equal width form one table, tables in ascending width, rows by scan code, then the `extraRows` of that width. A pinned `tables` is built **as listed** (D59): each entry one table, in the listed order and widths, even two tables of one width or widths not ascending, as Windows' own files do. Rows the pin does not list are added by the rule after the listed tables. A listed row that needs more columns than its table moves to a table of the rule after the listed ones (D299). Row order matters to Windows (`VkKeyScanEx`). A `.klc` cannot hold the order (`klc.notRepresentable`).

**Example**

```json
[{ "width": 2, "rows": ["Escape", "KeyA", "Space"] }, { "width": 4, "rows": ["KeyO"] }]
```

**Invalid examples**

Rejected: a table lists its rows.

```json
[{ "width": 2 }]
```

Rejected: a table has at most 15 columns.

```json
[{ "width": 16, "rows": ["KeyA"] }]
```

### `targets.windows.tables[]` (each item)

One character table: its width and its rows in order (rule tables).

- **Type:** object with `width`, `rows`
- **Members:** [`width`](#targetswindowstableswidth), [`rows`](#targetswindowstablesrows)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §7 Tables (dll §4.2)](../targets/windows.md#7-tables-dll-42)

One entry of a pinned `tables` list. A pinned list is built as listed (D59): each entry is one table, in the listed order, with its stated `width` and its rows in the listed order, even when two entries share a width. Rows the pin leaves out are added after the listed tables by rule `tables` (a row's width is one more than its highest non-empty column). A listed row that needs more than its table's `width` moves to a table of the rule after the listed ones (D299).

**Examples**

```json
{ "width": 2, "rows": ["KeyA", "Space"] }
```

```json
{ "width": 1, "rows": [{ "vk": "DECIMAL" }] }
```

**Invalid example**

Rejected: a table lists its rows.

```json
{ "width": 2 }
```

### `targets.windows.tables[].width`

The number of columns (1–15) of every row of this table.

- **Type:** integer
- **Rules:** from 1 to 15
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §7 Tables (dll §4.2)](../targets/windows.md#7-tables-dll-42)

Every row of the table holds this many cells. Default (rule `tables`): a row's width is one more than its highest non-empty column, and rows of equal width form one table. A pinned table keeps its stated width: a listed row that needs more columns leaves it and goes to a table of the rule after the listed tables, so nothing is cut (D299, `targets/windows.md` §7).

**Examples**

```json
2
```

```json
4
```

**Invalid examples**

Rejected: a table has at least one column.

```json
0
```

Rejected: a table has at most 15 columns.

```json
16
```

### `targets.windows.tables[].rows`

The rows of this table in order: a position, or {vk} for a row of extraRows.

- **Type:** array of ([`PositionId`](types.md#positionid-type) or object with `vk`)
- **Required:** yes
- **Each item:** [`[]`](#targetswindowstablesrows-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §7 Tables (dll §4.2)](../targets/windows.md#7-tables-dll-42)

Each row is a PositionId (the row of that position's VK) or `{"vk"}` (an entry of `extraRows`). Default order (rule `tables`): by scan code (unprefixed, then `E0`, then `E1`, each ascending; number-pad rows at their position's scan code), then the extra rows of that width in file order. A row's dead-character row and SGCAPS row follow it by themselves. Every PositionId must be a position of the file (SPEC §19 item 1). A listed row that gives nothing is kept.

**Examples**

```json
["KeyA", "Space"]
```

```json
["Escape", "KeyQ", { "vk": "DECIMAL" }]
```

**Invalid examples**

Rejected: a position id starts with a letter.

```json
["1Key"]
```

Rejected: a {vk} row only names an extra row; its cells are in extraRows.

```json
[{ "vk": "DECIMAL", "cells": [","] }]
```

### `targets.windows.tables[].rows[]` (each item)

One row: a PositionId, or {vk} for a row of extraRows.

- **Type:** [`PositionId`](types.md#positionid-type) or object with `vk`
- **One of:**
  - [`PositionId`](types.md#positionid-type) — A position, for the row of its virtual key.
  - object with `vk` — The row of an extraRows entry, named by its VK.
- **Members:** [`vk`](#targetswindowstablesrowsvk)

### `targets.windows.tables[].rows[].vk`

The VK of an entry of extraRows, a VK name without VK_ or 0xNN.

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §7 Tables (dll §4.2)](../targets/windows.md#7-tables-dll-42)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). It names the entry of `extraRows` with that `vk`.

**Examples**

```json
"DECIMAL"
```

```json
"SEPARATOR"
```

**Invalid example**

Rejected: a VK name has no spaces.

```json
"VK DECIMAL"
```

### `targets.windows.extraRows`

Character rows for virtual keys that no position of the file produces (no default: none).

- **Type:** array of object with `vk`, `attributes`, `cells`
- **Required:** no
- **Each item:** [`[]`](#targetswindowsextrarows-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [coverage/windows §4 Character tables (dll §4.2, wb §5)](../coverage/windows.md#4-character-tables-dll-42-wb-5), [coverage/windows §10 Importer conventions (.klc → .kbl.json)](../coverage/windows.md#10-importer-conventions-klc--kbljson), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

Each entry is one row of the character tables for its `vk`, with its own cells and attributes. The rules compute nothing for it. Absent means none. The `.klc` importer writes an implied MSKLC row here when no position produces its VK, and the DLL importer every row whose VK no scan code gives, in table order. A `.klc` export reports `klc.notRepresentable`.

**Example**

```json
[{ "vk": "DECIMAL", "cells": [","] }]
```

**Invalid examples**

Rejected: an extra row has cells.

```json
[{ "vk": "DECIMAL" }]
```

Rejected: a cell is a Text, CodeUnits, a dead key or null.

```json
[{ "vk": "DECIMAL", "cells": [5] }]
```

### `targets.windows.extraRows[]` (each item)

A character row for a virtual key that no position of the file produces.

- **Type:** object with `vk`, `attributes`, `cells`
- **Members:** [`vk`](#targetswindowsextrarowsvk), [`attributes`](#targetswindowsextrarowsattributes), [`cells`](#targetswindowsextrarowscells)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [coverage/windows §4 Character tables (dll §4.2, wb §5)](../coverage/windows.md#4-character-tables-dll-42-wb-5)

A row of the character tables for a virtual key that no position produces (no default: none). It joins the table of its width after the position rows, in file order (`targets/windows.md` §7). A `.klc` cannot write one (`klc.notRepresentable`).

**Example**

```json
{ "vk": "DECIMAL", "cells": [","] }
```

**Invalid example**

Rejected: an extra row has cells.

```json
{ "vk": "DECIMAL" }
```

### `targets.windows.extraRows[].vk`

The VK of this row (a VK name without VK_ or 0xNN), one that no position of the file produces.

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [coverage/windows §4 Character tables (dll §4.2, wb §5)](../coverage/windows.md#4-character-tables-dll-42-wb-5), [coverage/windows §10 Importer conventions (.klc → .kbl.json)](../coverage/windows.md#10-importer-conventions-klc--kbljson)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). The VK must be one that no position of the file produces. For example, a `.klc` import keeps the implied row of NumpadDivide's `DIVIDE` here when the file maps that scan code to another VK (`coverage/windows.md` §10 item 6). Every extra row is placed in the tables by width, after the positions' rows (rule `tables`), or where a pinned `tables` lists it as `{"vk"}`.

**Examples**

```json
"DECIMAL"
```

```json
"SEPARATOR"
```

```json
"DIVIDE"
```

**Invalid example**

Rejected: a VK name has only letters, digits and underscores.

```json
"VK-DECIMAL"
```

### `targets.windows.extraRows[].attributes`

The attributes of this row, each at most once. No default (none).

- **Type:** array of string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"` — A row attribute: CAPLOK, SGCAPS, CAPLOKALTGR, KANALOK or GRPSELTAP (targets/windows.md §6).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

The row attributes, as for `keys.<p>.attributes`, but taken as written: no rule computes them for an extra row. The DLL importer writes them as read. A Caps Lock row of an extra row has no home (`dll.capsCellUnexpressed`).

**Example**

```json
["CAPLOK"]
```

**Invalid examples**

Rejected: each attribute appears at most once.

```json
["SGCAPS", "SGCAPS"]
```

Rejected: attribute names are upper case.

```json
["capLok"]
```

### `targets.windows.extraRows[].cells`

The row's cells, one per column from column 0 (1–15 cells).

- **Type:** array of ([`Text`](types.md#text-type) or [`CodeUnits`](types.md#codeunits-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or null)
- **Rules:** at least 1 item; at most 15 items
- **Required:** yes
- **Each item:** [`[]`](#targetswindowsextrarowscells-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §6 Cells and Caps Lock (dll §4.2, §4.7, wb §5, §9)](../targets/windows.md#6-cells-and-caps-lock-dll-42-47-wb-5-9)

Cell *i* is the output of column *i* (`modifiers.modNumber`): a Text, a CodeUnits value, `{"deadKey": id}` or `null` (`WCH_NONE`). Cells are taken as written: no NFC normalisation is applied to them (`settings.normalization`). A dead key must be defined in `deadKeys`.

**Examples**

```json
[","]
```

```json
[".", ",", null, { "deadKey": "grave" }]
```

```json
[{ "utf16": ["0000"] }]
```

**Invalid examples**

Rejected: an extra row has at least one cell.

```json
[]
```

Rejected: a cell is a Text, CodeUnits, a dead key or null.

```json
[5]
```

Rejected: a row has at most 15 cells.

```json
["a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a"]
```

### `targets.windows.extraRows[].cells[]` (each item)

A Windows table cell of an extra row: Text, CodeUnits, a dead key, or null (WCH_NONE).

- **Type:** [`Text`](types.md#text-type) or [`CodeUnits`](types.md#codeunits-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or null
- **One of:**
  - [`Text`](types.md#text-type)
  - [`CodeUnits`](types.md#codeunits-type)
  - [`DeadKeyRef`](types.md#deadkeyref-type)
  - null — No character (WCH_NONE).
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows)

One cell of a Windows character row that no position produces (`targets.windows.extraRows`): a Text, CodeUnits, a dead key `{"deadKey": id}`, or `null` for no character (`WCH_NONE`).

**Examples**

```json
"a"
```

```json
{ "utf16": ["DC00"] }
```

```json
{ "deadKey": "acute" }
```

```json
null
```

**Invalid example**

Rejected: a cell is Text, CodeUnits, a dead key or null.

```json
97
```

### `targets.windows.deadKeys`

Windows data per dead key (DeadKeyId → {character}): the dead character of each.

- **Type:** map from [`Id`](types.md#id-type) to object with `character`
- **Required:** no
- **Each value:** [`*`](#targetswindowsdeadkeys-each-value)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §8 Dead keys (dll §4.3, wb §6, §8)](../targets/windows.md#8-dead-keys-dll-43-wb-6-8), [coverage/windows §5 Dead keys (dll §4.3, wb §6, §8)](../coverage/windows.md#5-dead-keys-dll-43-wb-6-8)

Every key must be a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`). Dead keys not listed take their `spacing` as dead character (rule `deadCharacter`). `yakbd pin` writes an entry for every dead key.

**Examples**

```json
{ "grave": { "character": "`" } }
```

```json
{ "acute": { "character": "´" }, "doubleAcute": { "character": "˝" } }
```

**Invalid examples**

Rejected: each entry is an object with character.

```json
{ "grave": "`" }
```

Rejected: unknown member: the member is character.

```json
{ "grave": { "char": "`" } }
```

Rejected: each key is a DeadKeyId, without spaces.

```json
{ "dead grave": { "character": "`" } }
```

### `targets.windows.deadKeys.*` (each value)

The Windows data of one dead key: its dead character.

- **Type:** object with `character`
- **Members:** [`character`](#targetswindowsdeadkeyscharacter)

### `targets.windows.deadKeys.*.character`

The dead character, one UTF-16 unit, written after WCH_DEAD (rule deadCharacter).

- **Type:** [`TextOrUnits`](types.md#textorunits-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §8 Dead keys (dll §4.3, wb §6, §8)](../targets/windows.md#8-dead-keys-dll-43-wb-6-8), [coverage/windows §5 Dead keys (dll §4.3, wb §6, §8)](../coverage/windows.md#5-dead-keys-dll-43-wb-6-8)

The character Windows writes in the dead-character row after a `WCH_DEAD` cell, and the dead character that `pKeyNamesDead` and the `DEADKEY` entries use. Default (rule `deadCharacter`): the dead key's `spacing`. It must be exactly one unit (`windows.deadCharacterInvalid`) and differ from every other dead key's (`windows.deadCharacterCollision`). Both are build checks, not schema rules. It is taken as written, without normalisation. `{"utf16": ["0000"]}` is a dead character of `0000` (nothing pending).

**Examples**

```json
"´"
```

```json
"`"
```

```json
{ "utf16": ["0000"] }
```

**Invalid examples**

Rejected: CodeUnits has at least one unit.

```json
{ "utf16": [] }
```

Rejected: a Text or CodeUnits value, not a number.

```json
180
```

### `targets.windows.strings`

The DLL's string resources 1000, 1100 and 1200 (rule strings).

- **Type:** object with `layoutName`, `languageName`, `localeName`
- **Required:** no
- **Members:** [`layoutName`](#targetswindowsstringslayoutname), [`languageName`](#targetswindowsstringslanguagename), [`localeName`](#targetswindowsstringslocalename)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

Each member absent here comes from rule `strings`. A pin wins. The DLL importer pins every resource language it reads.

**Example**

```json
{
  "layoutName": { "0409": "Windows reference example" },
  "languageName": { "0409": "English" },
  "localeName": "en-US"
}
```

**Invalid example**

Rejected: layoutName maps LANGIDs to texts.

```json
{ "layoutName": "Windows reference example" }
```

### `targets.windows.strings.layoutName`

String 1000 (the layout name) per LANGID.

- **Type:** [`LangIdText`](#langidtext-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

Default (rule `strings`): `{ <langId>: metadata.name }` with the LANGID `registration.langId`. Without a LANGID, the key is `0000` (LANG_NEUTRAL) for an installer, which chooses the LANGID at install time, and a bare DLL build fails (`windows.langIdMissing`, D284). `metadata.localizedNames` are not used (`windows.stringLanguageUnmapped`). Written into every build. This is the name Windows shows for the layout in the input switcher (Windows key + Space), the indicator's flyout and Settings. `registration.layoutText` is only a fallback. A new name shows once Windows loads the new DLL: after an upgrade whose installer says a restart is needed, after the restart (`targets/windows.md` §2.3).

**Examples**

```json
{ "0409": "Windows reference example" }
```

```json
{ "0409": "Faroese (example)", "0438": "Føroyskt (dømi)" }
```

**Invalid examples**

Rejected: a LANGID has four hex digits.

```json
{ "409": "Windows reference example" }
```

Rejected: a LANGID is hex, not a language tag.

```json
{ "en-US": "Windows reference example" }
```

### `targets.windows.strings.languageName`

String 1100 (the language name) per LANGID.

- **Type:** [`LangIdText`](#langidtext-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [targets/windows §9 Registration (inst §3, §6)](../targets/windows.md#9-registration-inst-3-6)

Default (rule `strings`): `{ <langId>: the language subtag of metadata.id }` (`pt` for `pt-t-k0-abnt2`). For `registration.langId` `0C00` (a language without an LCID) it is also the default of `registration.customLanguageName`.

**Examples**

```json
{ "0409": "English" }
```

```json
{ "0409": "Faroese", "0438": "Føroyskt" }
```

**Invalid example**

Rejected: each value is a Text.

```json
{ "0409": 1 }
```

### `targets.windows.strings.localeName`

String 1200, the locale name of the layout.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

Default (rule `strings`): `metadata.id` up to its first singleton extension (`-t-`, `-u-`, `-x-`, …): `pt-t-k0-abnt2` → `pt`. For `registration.langId` `0C00` it is also the default of `registration.localeName`. The DLL importer uses it as `metadata.id` when it is a well-formed BCP 47 tag.

**Examples**

```json
"en-US"
```

```json
"pt"
```

**Invalid example**

Rejected: the locale name is a string.

```json
1033
```

### `targets.windows.versionInfo`

The DLL's version resource: file and product version, company, copyright, description (rule versionInfo).

- **Type:** object
- **Required:** no
- **Members:** [`fileVersion`](#targetswindowsversioninfofileversion), [`productVersion`](#targetswindowsversioninfoproductversion), [`companyName`](#targetswindowsversioninfocompanyname), [`legalCopyright`](#targetswindowsversioninfolegalcopyright), [`fileDescription`](#targetswindowsversioninfofiledescription)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

Each member absent here comes from rule `versionInfo`. A pin wins. The product name and the tool's version are the tool's own and have no member.

**Example**

```json
{
  "fileVersion": "1.4.0.0",
  "productVersion": "1.4.0.0",
  "companyName": "The YAKBD contributors",
  "legalCopyright": "Copyright 2026 The YAKBD contributors",
  "fileDescription": "Windows reference example"
}
```

**Invalid example**

Rejected: unknown member: the members are fileVersion and productVersion.

```json
{ "version": "1.4.0.0" }
```

### `targets.windows.versionInfo.fileVersion`

FileVersion of the version resource, a.b.c.d.

- **Type:** [`Version4`](#version4-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings)

Default (rule `versionInfo`): the first three dot-separated numbers of `metadata.version` followed by `.0` (missing numbers are 0; a part above 65535 or not a number is 0 and reports `windows.versionUnrepresentable`).

**Examples**

```json
"1.4.0.0"
```

```json
"2.0.1.7"
```

**Invalid examples**

Rejected: a version has four parts.

```json
"1.4.0"
```

Rejected: a version has only digits and dots.

```json
"v1.4.0.0"
```

### `targets.windows.versionInfo.productVersion`

ProductVersion of the version resource, a.b.c.d.

- **Type:** [`Version4`](#version4-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings)

Default (rule `versionInfo`): the same value as `fileVersion`'s default, from `metadata.version`.

**Example**

```json
"1.4.0.0"
```

**Invalid example**

Rejected: a version has four parts.

```json
"1.4.0.0.0"
```

### `targets.windows.versionInfo.companyName`

CompanyName of the version resource: who makes this file.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

Default (rule `versionInfo`): `metadata.organization`, absent when that is absent, and never another vendor's name. The DLL importer does not keep a DLL's CompanyName here but in `metadata.attribution` (D58), so a rebuilt file does not name the original vendor as its maker.

**Example**

```json
"The YAKBD contributors"
```

**Invalid example**

Rejected: a Text is a string.

```json
42
```

### `targets.windows.versionInfo.legalCopyright`

LegalCopyright of the version resource.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

Default (rule `versionInfo`): `metadata.copyright`, absent when that is absent. The DLL importer keeps it here and in `metadata.copyright`.

**Example**

```json
"Copyright 2026 The YAKBD contributors"
```

**Invalid example**

Rejected: a Text is a string.

```json
null
```

### `targets.windows.versionInfo.fileDescription`

FileDescription of the version resource.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2 Files and strings](../targets/windows.md#2-files-and-strings)

Default (rule `versionInfo`): `metadata.name`.

**Example**

```json
"Windows reference example"
```

**Invalid example**

Rejected: a Text is a string.

```json
["Windows reference example"]
```

### `targets.windows.registration`

The registry data an installer writes for the layout: LANGID, KLID, Layout Id, names and product code (rule registration; targets/windows-install.md §2).

- **Type:** object
- **Required:** no
- **Members:** [`klid`](#targetswindowsregistrationklid), [`langId`](#targetswindowsregistrationlangid), [`layoutId`](#targetswindowsregistrationlayoutid), [`layoutText`](#targetswindowsregistrationlayouttext), [`localeName`](#targetswindowsregistrationlocalename), [`customLanguageName`](#targetswindowsregistrationcustomlanguagename), [`productCode`](#targetswindowsregistrationproductcode)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §9 Registration (inst §3, §6)](../targets/windows.md#9-registration-inst-3-6), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [coverage/windows §8 Registration and installation (inst §3, §6, §10)](../coverage/windows.md#8-registration-and-installation-inst-3-6-10)

What the installer writes under the layout's key in the registry. Every member is optional: without `langId` an installer chooses the LANGID on the machine (D284), `validate` warns (`windows.langIdMissing`) and only a bare DLL build fails with it (D321). `klid` and `layoutId` are normally left out and chosen on the machine at install time. `layoutText`, `localeName` and `customLanguageName` come from rule `registration`, and `productCode` from rule `productCode`. `localeName` and `customLanguageName` matter only for a `langId` of `0C00`.

The build checks the combination and fails with `windows.registrationInvalid` for a `klid` whose low word is not `langId` (or a `klid` without `langId`), a `layoutId` of `0000` or above `0FFF`, and a reserved or transient `langId`. `Layout File` and `Layout Display Name` follow from `dllName` and have no field. None of these values is part of the DLL itself.

**Examples**

```json
{ "langId": "0438" }
```

```json
{
  "langId": "0438",
  "layoutText": "Faroese (example)",
  "productCode": "{2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79}"
}
```

```json
{
  "langId": "0C00",
  "klid": "A0000C00",
  "layoutId": "00C5",
  "layoutText": "Sample language (example)",
  "localeName": "qaa-Latn",
  "customLanguageName": "Sample language"
}
```

**Invalid example**

Rejected: Unknown member: the DLL's names are in strings, the registry's in layoutText..

```json
{ "langId": "0438", "layoutName": "Faroese" }
```

### `targets.windows.registration.klid`

A fixed KLID, the layout's key under Keyboard Layouts: 8 hex digits whose low word is langId. When it is absent, the installer allocates one on the machine (targets/windows-install.md §5).

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{8}$`
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §5 KLID and Layout Id](../targets/windows-install.md#5-klid-and-layout-id)

The keyboard layout identifier the installer registers the layout under, 8 hex digits.

- **Absent** (the usual case): no default rule. The installer picks one on the machine at install time, the first free `<high word><langId>` with the high word counting up from `A000`. Nothing is reported or pinned for it, because it cannot be known when the file is built.
- **Given**: a demand, not a preference. The installer uses exactly this KLID (an existing key with this product's `productCode` is an upgrade) and refuses when the key exists for another product. Fixed values collide on machines that already use them, so most files leave it out.
- Its low word must equal `langId`. Otherwise the build fails with `windows.registrationInvalid` (a cross-field check, not a schema rule). A high word in `A000`–`AFFF` is the recommended range.

**Examples**

```json
"A0010438"
```

```json
"A0000C00"
```

**Invalid examples**

Rejected: A KLID is 8 hex digits, not a LANGID of 4..

```json
"0438"
```

Rejected: Written without a 0x prefix: exactly 8 hex digits..

```json
"0xA0010438"
```

### `targets.windows.registration.langId`

The LANGID the layout is filed under, 4 hex digits: the KLID's low word and the language of the enabling call. No default: a build without it fails (windows.langIdMissing).

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{4}$`
- **Required:** no
- **Known values:** [Windows LANGIDs](known-values.md#windowslangid-windows-langids) (`windowsLangId`, 250 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §6 Languages](../targets/windows-install.md#6-languages)

The Windows language identifier the layout belongs to, 4 hex digits without a prefix. It becomes the low word of the KLID and the language part of the `<LLLL>:<KLID>` string the installer enables.

- **No default rule** (D30). Without it (D284), an installer chooses the LANGID when the layout is installed: a LANGID given on its command line, else the installing user's current keyboard language (`targets/windows-install.md` §6.1). In that case `validate` reports the warning `windows.langIdMissing` (`error` in `onLoss` makes it fail), `pin` accepts the file, and the strings use the key `0000`. Only a bare DLL build (`yakbd compile -target windows`) fails with `windows.langIdMissing` (D321).
- Known values with their names: the list `windowsLangId` (`reference/known-values.md`), from Microsoft's [MS-LCID].
- **Choosing one**: the language the layout's users type, which is usually the language of `metadata.id`. Find it in the list by its language tag (`fo-FO` → `0438`, `da-DK` → `0406`). The file alone often does not say which language is meant (an import of a Danish layout may become a Faroese one), so a tool or a language model that edits a file takes the language the person names for the layout ("US English" → `0409`), never one inferred from the letters or the file. When the person names none, it asks, or leaves `langId` out and says that an installer then uses the keyboard language the user has switched to when installing. A DLL import takes it from `-langid`, or from the registry of the machine when that names the DLL under one language. When the registry names it under several, the import warns and lists them (`dll.registrationMissing`), and `-langid auto` takes the lowest of them whose Layout Text is a plain layout name ("US", not "Chinese (Traditional) - US Keyboard"; D309). A language the list lacks (no LCID) is `0C00` with `localeName`.
- `0C00` is a language Windows has no LCID for. The layout then also needs `localeName` (the language tag the installer adds to the user's language list) and `customLanguageName`; `install.enableForSignInAndNewUsers` cannot be `true` with it.
- `1000`, `1400` and the transient LANGIDs (`2000`, `2400`, … `4C00`), which Windows assigns per user, fail the build with `windows.registrationInvalid`.

**Examples**

```json
"0438"
```

```json
"0409"
```

```json
"0C00"
```

**Invalid examples**

Rejected: A LANGID is exactly 4 hex digits..

```json
"438"
```

Rejected: Written without a 0x prefix..

```json
"0x0438"
```

Rejected: A LANGID is a hex number, not a language tag..

```json
"fo"
```

### `targets.windows.registration.layoutId`

A fixed Layout Id registry value, 4 hex digits (0001–0FFF). When it is absent, the installer picks a free id from 00FF down to 00C0 on the machine (targets/windows-install.md §5).

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{4}$`
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §5 KLID and Layout Id](../targets/windows-install.md#5-klid-and-layout-id)

The `Layout Id` value written under the layout's KLID. Only 12 bits of it reach the keyboard layout handle.

- **Absent** (the usual case): no default rule. The installer takes the highest id from `00FF` down to `00C0` that no layout of any language uses. Nothing is reported or pinned.
- **Given**: a demand. The installer uses it unless another KLID of the same LANGID already has it, and then refuses. Most files leave it out.
- `0000` and values above `0FFF` fail the build with `windows.registrationInvalid`.
- Upgrade and repair keep the id that was recorded at the first install.

**Examples**

```json
"00C5"
```

```json
"00FF"
```

**Invalid examples**

Rejected: A Layout Id is exactly 4 hex digits..

```json
"C5"
```

Rejected: Written without a 0x prefix..

```json
"0x00C5"
```

### `targets.windows.registration.layoutText`

The Layout Text registry value, the layout's plain name in the registry (rule registration: metadata.name).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §9 Registration (inst §3, §6)](../targets/windows.md#9-registration-inst-3-6), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says)

The `Layout Text` value of the layout's registry key. **Default** (rule `registration` of `targets/windows.md`, reported as `windowsDefault.registration`): `metadata.name`. It is not the name Windows shows: the input switcher, Settings and the indicator's flyout show string 1000 of the DLL (`strings.layoutName`, by default `metadata.name`), which `Layout Display Name` points at. `Layout Text` is only a fallback, shown when `Layout Display Name` is missing. To rename a layout, change `metadata.name` or `strings.layoutName` (`targets/windows.md` §2.3).

**Examples**

```json
"Faroese (example)"
```

```json
"Reference sample (example)"
```

### `targets.windows.registration.localeName`

The Layout Locale Name registry value and the language tag enabled for a 0C00 layout (rule registration: strings.localeName).

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §9 Registration (inst §3, §6)](../targets/windows.md#9-registration-inst-3-6), [targets/windows-install §6 Languages](../targets/windows-install.md#6-languages)

For a layout of a language without an LCID (`langId` `0C00`): the `Layout Locale Name` value, and the language tag the installer adds to the installing user's language list before it enables the layout under the transient LANGID Windows gives that tag. The installer removes the tag again on uninstall when it added it.

**Default** (rule `registration`, `windowsDefault.registration`): `strings.localeName`. For a layout with an ordinary LANGID it plays no part.

**Example**

```json
"qaa-Latn"
```

### `targets.windows.registration.customLanguageName`

The Custom Language Name registry value of a 0C00 layout, the language's name (rule registration: the languageName string).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §9 Registration (inst §3, §6)](../targets/windows.md#9-registration-inst-3-6), [targets/windows-install §6 Languages](../targets/windows-install.md#6-languages)

For a layout of a language without an LCID (`langId` `0C00`): the `Custom Language Name` value. The installer also writes `Custom Language Display Name`, which points at string 1100 of the DLL (`strings.languageName`) and has no field.

**Default** (rule `registration`, `windowsDefault.registration`): the `languageName` string.

**Example**

```json
"Sample language"
```

### `targets.windows.registration.productCode`

The product GUID, {XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}: the ownership marker, the key of the uninstall entry and the upgrade identity (rule productCode, targets/windows-install.md §2).

- **Type:** string
- **Rules:** matches `^\{[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}\}$`
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §8 Uninstall entry, upgrade, repair](../targets/windows-install.md#8-uninstall-entry-upgrade-repair)

The product's identity on the machine: the `Layout Product Code` value that marks the KLID as this product's, the key of the uninstall entry, and what an installer looks for to upgrade in place.

- **Default** (rule `productCode`, reported as `windowsDefault.productCode`): a name-based UUID (version 5) of a fixed namespace and `<metadata.id> <dllName>` in lower case, written in upper case in braces. Every rebuild of the same file gets the same code, so a new version upgrades the installed one without a pin, and two layouts whose default DLL names collide get different codes.
- Changing `metadata.id` or `dllName` therefore makes a new product. A file that renames either and wants to keep upgrading the installed layout pins this value first (`yakbd pin` writes it).

**Examples**

```json
"{2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79}"
```

```json
"{706CBB9E-9327-5859-A4F1-8241F5A4002A}"
```

**Invalid examples**

Rejected: The GUID is written in braces..

```json
"2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79"
```

Rejected: The GUID has hyphens between its 8-4-4-4-12 groups..

```json
"{2BC7A0C6F16B5CCE9C634360BD88AF79}"
```

### `targets.windows.install`

Installer choices: whom the layout is enabled for, and the uninstall entry's name, version and publisher (targets/windows-install.md).

- **Type:** object
- **Required:** no
- **Members:** [`enableForUser`](#targetswindowsinstallenableforuser), [`enableForSignInAndNewUsers`](#targetswindowsinstallenableforsigninandnewusers), [`productName`](#targetswindowsinstallproductname), [`productVersion`](#targetswindowsinstallproductversion), [`publisher`](#targetswindowsinstallpublisher)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §1 Rule index](../targets/windows-install.md#1-rule-index), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [coverage/windows §8 Registration and installation (inst §3, §6, §10)](../coverage/windows.md#8-registration-and-installation-inst-3-6-10)

What an installer built from the file does beyond registering the layout. Every member is optional and has a default rule: `enableForUser` (`true`), `enableForSignInAndNewUsers` (`false`), and `uninstallEntry` for `productName`, `productVersion` and `publisher`. Each default used is reported as `windowsDefault.<rule>`, and `yakbd pin` writes them into the file.

The install itself (files per machine kind, registration, upgrade, repair, uninstall) is installer behaviour, not data: `targets/windows-install.md` §3–§9.

**Examples**

```json
{}
```

```json
{ "enableForUser": true, "enableForSignInAndNewUsers": false }
```

```json
{
  "enableForUser": true,
  "enableForSignInAndNewUsers": true,
  "productName": "Faroese (example)",
  "productVersion": "1.2.3.0",
  "publisher": "Example Keyboards"
}
```

**Invalid example**

Rejected: Unknown member: the option is enableForSignInAndNewUsers..

```json
{ "enableForAllUsers": true }
```

### `targets.windows.install.enableForUser`

Add the layout to the installing user's input list (rule enableForUser, default true).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §7 Enabling (rule enableForUser)](../targets/windows-install.md#7-enabling-rule-enableforuser)

Whether the installer, after registering the layout, adds it to the input list of the user who runs the installer, in that user's own session. **Default** `true` (rule `enableForUser`, reported as `windowsDefault.enableForUser`): the person who installs a layout wants to type with it.

Only that user: other existing accounts are never changed, and the layout never becomes the default input method. `false` installs the layout so that users add it themselves in Settings. A failed enabling keeps the installed layout and ends the run with a result of its own. A tool may let the person running the installer override this value.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: A boolean, not a string..

```json
"true"
```

### `targets.windows.install.enableForSignInAndNewUsers`

Also add the layout to the sign-in screen and to accounts created later (rule enableForSignInAndNewUsers, default false; targets/windows-install.md §7.1).

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §7.1 Sign-in screen and new users (rule enableForSignInAndNewUsers)](../targets/windows-install.md#71-sign-in-screen-and-new-users-rule-enableforsigninandnewusers), [targets/windows-install §9 Uninstall](../targets/windows-install.md#9-uninstall)

Whether the installer also puts the layout on the sign-in screen and into the profile that new accounts are made from. **Default** `false` (rule `enableForSignInAndNewUsers`, reported as `windowsDefault.enableForSignInAndNewUsers`): a layout that fails to load on the sign-in screen is risky, so this is opt-in.

- Independent of `enableForUser`, except that a language those profiles lack must be taken from a user who has it.
- `true` with `registration.langId` `0C00` fails the build (`windows.registrationInvalid`): a transient LANGID is per user.
- Not applied on ARM64 machines. The run says so and records the option as off.
- The field decides a fresh install only. Upgrade and repair keep the recorded state unless a run-time override says otherwise. Uninstall always removes the layout from these places.

**Examples**

```json
false
```

```json
true
```

**Invalid example**

Rejected: A boolean, not a string..

```json
"yes"
```

### `targets.windows.install.productName`

Display name of the uninstall entry (rule uninstallEntry: metadata.name).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §8 Uninstall entry, upgrade, repair](../targets/windows-install.md#8-uninstall-entry-upgrade-repair)

The name the uninstall entry shows in the list of installed programs. **Default** (rule `uninstallEntry`, reported as `windowsDefault.uninstallEntry`): `metadata.name`.

**Examples**

```json
"Faroese (example)"
```

```json
"Reference sample keyboard"
```

### `targets.windows.install.productVersion`

Version shown in the uninstall entry, free text (rule uninstallEntry: the resolved versionInfo.productVersion).

- **Type:** string
- **Rules:** at least 1 character
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §8 Uninstall entry, upgrade, repair](../targets/windows-install.md#8-uninstall-entry-upgrade-repair)

The version the uninstall entry shows, free text of at least one character. **Default** (rule `uninstallEntry`, `windowsDefault.uninstallEntry`): the resolved `versionInfo.productVersion` of the DLL (`targets/windows.md` §2), a four-part `a.b.c.d`.

An installer never installs an older version over a newer one of the same product (`registration.productCode`).

**Examples**

```json
"1.0.0.0"
```

```json
"2.1"
```

**Invalid example**

Rejected: At least one character..

```json
""
```

### `targets.windows.install.publisher`

Publisher of the uninstall entry (rule uninstallEntry: metadata.organization; none when that is absent).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows-install §2 What a file says](../targets/windows-install.md#2-what-a-file-says), [targets/windows-install §8 Uninstall entry, upgrade, repair](../targets/windows-install.md#8-uninstall-entry-upgrade-repair)

The publisher the uninstall entry shows. **Default** (rule `uninstallEntry`, `windowsDefault.uninstallEntry`): `metadata.organization`. When that is absent, the entry has no publisher (never another vendor's name).

**Example**

```json
"Example Keyboards"
```

### `targets.windows.nls`

The KbdNlsLayerDescriptor table of a layout DLL (export 2): carried, not compiled.

- **Type:** object
- **Required:** no
- **Members:** [`oemIdentifier`](#targetswindowsnlsoemidentifier), [`layoutInformation`](#targetswindowsnlslayoutinformation), [`vkToF`](#targetswindowsnlsvktof), [`mouseVKeys`](#targetswindowsnlsmousevkeys)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1), [coverage/windows §11 Importing a layout DLL (DLL → .kbl.json)](../coverage/windows.md#11-importing-a-layout-dll-dll--kbljson)

The DLL importer fills this from the table behind the DLL's export 2 (`KbdNlsLayerDescriptor`). A table it cannot read is dropped, and the layout is still imported (`dll.nlsUnreadable`). The format keeps it so that nothing is lost and `yakbd pin` keeps it, but no build emits it: a build of a file with `nls` reports `windows.nlsNotCompiled` (warning). No default: absent means none.

**Example**

```json
{
  "oemIdentifier": 0,
  "layoutInformation": 0,
  "vkToF": [
    {
      "vk": "CAPITAL",
      "procType": 1,
      "procCurrent": 0,
      "procSwitch": 0,
      "proc": [
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 }
      ],
      "procAlt": [
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 },
        { "index": 0, "param": 0 }
      ]
    }
  ],
  "mouseVKeys": []
}
```

**Invalid example**

Rejected: vkToF is an array of VK_F entries.

```json
{ "vkToF": {} }
```

### `targets.windows.nls.oemIdentifier`

OEMIdentifier of the KbdNlsLayerDescriptor table, 0 to 65535.

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
0
```

**Invalid example**

Rejected: OEMIdentifier is 16 bits.

```json
65536
```

### `targets.windows.nls.layoutInformation`

LayoutInformation of the KbdNlsLayerDescriptor table, 0 to 65535.

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
0
```

**Invalid example**

Rejected: LayoutInformation is not negative.

```json
-1
```

### `targets.windows.nls.vkToF`

The VK_F entries of the KbdNlsLayerDescriptor table, in order.

- **Type:** array of object
- **Required:** no
- **Each item:** [`[]`](#targetswindowsnlsvktof-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
[
  {
    "vk": "CAPITAL",
    "procType": 1,
    "procCurrent": 0,
    "procSwitch": 0,
    "proc": [
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 }
    ],
    "procAlt": [
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 },
      { "index": 0, "param": 0 }
    ]
  }
]
```

**Invalid example**

Rejected: a VK_F entry has all of its members.

```json
[{ "vk": "CAPITAL" }]
```

### `targets.windows.nls.vkToF[]` (each item)

One VK_F entry of the KbdNlsLayerDescriptor table: a VK and its NLSFEProc data.

- **Type:** object
- **Members:** [`vk`](#targetswindowsnlsvktofvk), [`procType`](#targetswindowsnlsvktofproctype), [`procCurrent`](#targetswindowsnlsvktofproccurrent), [`procSwitch`](#targetswindowsnlsvktofprocswitch), [`proc`](#targetswindowsnlsvktofproc), [`procAlt`](#targetswindowsnlsvktofprocalt)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

One `VK_F` entry of `targets.windows.nls` (the `KbdNlsLayerDescriptor` table). The table is filled when a DLL is imported and kept by `pin`, but the build does not emit it (`windows.nlsNotCompiled`).

**Example**

```json
{
  "vk": "CAPITAL",
  "procType": 1,
  "procCurrent": 0,
  "procSwitch": 0,
  "proc": [
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 }
  ],
  "procAlt": [
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 },
    { "index": 0, "param": 0 }
  ]
}
```

**Invalid example**

Rejected: a VK_F entry has all of its members.

```json
{ "vk": "CAPITAL", "procType": 1 }
```

### `targets.windows.nls.vkToF[].vk`

The virtual key of this VK_F entry, a VK name without VK_ or 0xNN.

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
"CAPITAL"
```

**Invalid example**

Rejected: a VK name has no spaces.

```json
"VK CAPITAL"
```

### `targets.windows.nls.vkToF[].procType`

NLSFEProcType of this VK_F entry, 0 to 2.

- **Type:** integer
- **Rules:** from 0 to 2
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
0
```

```json
1
```

```json
2
```

**Invalid example**

Rejected: NLSFEProcType is 0 to 2.

```json
3
```

### `targets.windows.nls.vkToF[].procCurrent`

NLSFEProcCurrent of this VK_F entry, one byte (0–255).

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
0
```

**Invalid example**

Rejected: NLSFEProcCurrent is one byte.

```json
256
```

### `targets.windows.nls.vkToF[].procSwitch`

NLSFEProcSwitch of this VK_F entry, one byte (0–255).

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
0
```

**Invalid example**

Rejected: NLSFEProcSwitch is one byte.

```json
256
```

### `targets.windows.nls.vkToF[].proc`

NLSFEProc: exactly eight VK_FPARAM entries, in order.

- **Type:** array of object with `index`, `param`
- **Rules:** at least 8 items; at most 8 items
- **Required:** yes
- **Each item:** [`[]`](#targetswindowsnlsvktofproc-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
[
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 }
]
```

**Invalid example**

Rejected: NLSFEProc has exactly eight entries.

```json
[
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 }
]
```

### `targets.windows.nls.vkToF[].proc[]` (each item)

One VK_FPARAM entry of NLSFEProc: NLSFEProcIndex and NLSFEProcParam.

- **Type:** object with `index`, `param`
- **Members:** [`index`](#targetswindowsnlsvktofprocindex), [`param`](#targetswindowsnlsvktofprocparam)

### `targets.windows.nls.vkToF[].proc[].index`

NLSFEProcIndex (0–15) of one VK_FPARAM entry of NLSFEProc.

- **Type:** integer
- **Rules:** from 0 to 15
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
0
```

```json
15
```

**Invalid examples**

Rejected: NLSFEProcIndex is 0 to 15.

```json
16
```

Rejected: NLSFEProcIndex is not negative.

```json
-1
```

### `targets.windows.nls.vkToF[].proc[].param`

NLSFEProcParam (an unsigned 32-bit integer) of one VK_FPARAM entry of NLSFEProc.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
0
```

```json
4294967295
```

**Invalid examples**

Rejected: NLSFEProcParam is not negative.

```json
-1
```

Rejected: NLSFEProcParam fits 32 bits.

```json
4294967296
```

### `targets.windows.nls.vkToF[].procAlt`

NLSFEProcAlt: exactly eight VK_FPARAM entries, in order.

- **Type:** array of object with `index`, `param`
- **Rules:** at least 8 items; at most 8 items
- **Required:** yes
- **Each item:** [`[]`](#targetswindowsnlsvktofprocalt-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
[
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 }
]
```

**Invalid example**

Rejected: NLSFEProcAlt has exactly eight entries.

```json
[
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 },
  { "index": 0, "param": 0 }
]
```

### `targets.windows.nls.vkToF[].procAlt[]` (each item)

One VK_FPARAM entry of NLSFEProcAlt: NLSFEProcIndex and NLSFEProcParam.

- **Type:** object with `index`, `param`
- **Members:** [`index`](#targetswindowsnlsvktofprocaltindex), [`param`](#targetswindowsnlsvktofprocaltparam)

### `targets.windows.nls.vkToF[].procAlt[].index`

NLSFEProcIndex (0–15) of one VK_FPARAM entry of NLSFEProcAlt.

- **Type:** integer
- **Rules:** from 0 to 15
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
0
```

```json
15
```

**Invalid examples**

Rejected: NLSFEProcIndex is 0 to 15.

```json
16
```

Rejected: NLSFEProcIndex is not negative.

```json
-1
```

### `targets.windows.nls.vkToF[].procAlt[].param`

NLSFEProcParam (an unsigned 32-bit integer) of one VK_FPARAM entry of NLSFEProcAlt.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
0
```

```json
4294967295
```

**Invalid examples**

Rejected: NLSFEProcParam is not negative.

```json
-1
```

Rejected: NLSFEProcParam fits 32 bits.

```json
4294967296
```

### `targets.windows.nls.mouseVKeys`

The pusMouseVKey entries of the KbdNlsLayerDescriptor table, in order.

- **Type:** array of object with `vk`, `flags`
- **Required:** no
- **Each item:** [`[]`](#targetswindowsnlsmousevkeys-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
[]
```

```json
[{ "vk": "CLEAR", "flags": ["numpad", "special"] }]
```

**Invalid example**

Rejected: every entry names its vk.

```json
[{ "flags": ["ext"] }]
```

### `targets.windows.nls.mouseVKeys[]` (each item)

One pusMouseVKey entry: a VK and its flags.

- **Type:** object with `vk`, `flags`
- **Members:** [`vk`](#targetswindowsnlsmousevkeysvk), [`flags`](#targetswindowsnlsmousevkeysflags)

### `targets.windows.nls.mouseVKeys[].vk`

The virtual key of this pusMouseVKey entry, a VK name without VK_ or 0xNN.

- **Type:** string
- **Rules:** matches `^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes
- **Known values:** [Windows virtual keys](known-values.md#windowsvk-windows-virtual-keys) (`windowsVk`, 247 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits). Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
"CLEAR"
```

**Invalid example**

Rejected: a VK name has at least one character.

```json
""
```

### `targets.windows.nls.mouseVKeys[].flags`

The flags of this pusMouseVKey entry (ext, multiVk, special, numpad), each at most once.

- **Type:** array of string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"` — A flag of the entry: ext, multiVk, special or numpad.
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

The flags stored with the VK, named as in `keys.<p>.scanCodeFlags`. Only these four occur here. Part of `targets.windows.nls`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.nlsNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Examples**

```json
[]
```

```json
["numpad", "special"]
```

**Invalid examples**

Rejected: only ext, multiVk, special and numpad occur here.

```json
["unicode"]
```

Rejected: each flag appears at most once.

```json
["ext", "ext"]
```

### `targets.windows.dispatcher`

Multi-table data of a dispatcher DLL (exports 3, 5, 6): carried, not compiled, and written by hand only.

- **Type:** object with `tables`, `realDllFile`
- **Required:** no
- **Members:** [`tables`](#targetswindowsdispatchertables), [`realDllFile`](#targetswindowsdispatcherrealdllfile)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled), [coverage/windows §1 PE container (dll §1)](../coverage/windows.md#1-pe-container-dll-1)

Only written by hand: a dispatcher DLL's list sits behind code with no public prototype, so the DLL importer cannot read it (`dll.dispatcherNotRead`) and leaves this absent. The format and `yakbd pin` keep it, but no build emits it: a build of a file with `dispatcher` reports `windows.dispatcherNotCompiled` (warning). No default: absent means none.

**Example**

```json
{ "tables": [{ "dllName": "kblref1.dll", "type": 4, "subType": 0 }], "realDllFile": "kblref1.dll" }
```

**Invalid example**

Rejected: every entry has dllName, type and subType.

```json
{ "tables": [{ "dllName": "kblref1.dll" }] }
```

### `targets.windows.dispatcher.tables`

The KBDTABLE_DESC entries of the dispatcher's multi-table list (at most 8), in order.

- **Type:** array of object with `dllName`, `type`, `subType`
- **Rules:** at most 8 items
- **Required:** no
- **Each item:** [`[]`](#targetswindowsdispatchertables-each-item)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.dispatcher`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.dispatcherNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
[{ "dllName": "kblref1.dll", "type": 4, "subType": 0 }]
```

**Invalid example**

Rejected: the list has at most 8 entries.

```json
[
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 },
  { "dllName": "kblref1.dll", "type": 4, "subType": 0 }
]
```

### `targets.windows.dispatcher.tables[]` (each item)

One KBDTABLE_DESC entry: a layout DLL file name with its dwType and dwSubType.

- **Type:** object with `dllName`, `type`, `subType`
- **Members:** [`dllName`](#targetswindowsdispatchertablesdllname), [`type`](#targetswindowsdispatchertablestype), [`subType`](#targetswindowsdispatchertablessubtype)

### `targets.windows.dispatcher.tables[].dllName`

The file name of a layout DLL that this KBDTABLE_DESC entry lists.

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.dispatcher`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.dispatcherNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
"kblref1.dll"
```

**Invalid example**

Rejected: a file name is a string.

```json
1
```

### `targets.windows.dispatcher.tables[].type`

dwType of this KBDTABLE_DESC entry, an unsigned 32-bit integer (compare keyboardType.type).

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.dispatcher`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.dispatcherNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
4
```

**Invalid examples**

Rejected: dwType is not negative.

```json
-1
```

Rejected: dwType is an integer.

```json
1.5
```

Rejected: at most 4294967295.

```json
4294967296
```

### `targets.windows.dispatcher.tables[].subType`

dwSubType of this KBDTABLE_DESC entry, an unsigned 32-bit integer (compare keyboardType.subType).

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.dispatcher`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.dispatcherNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
0
```

**Invalid examples**

Rejected: dwSubType is a number.

```json
"0"
```

Rejected: at most 4294967295.

```json
4294967296
```

### `targets.windows.dispatcher.realDllFile`

The file name that the dispatcher's KbdLayerRealDllFile export returns.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §11 Carried, not compiled](../targets/windows.md#11-carried-not-compiled)

Part of `targets.windows.dispatcher`, which is **carried, not compiled**: the format keeps it so that nothing is lost, `yakbd pin` keeps it, and a build does not emit it (`windows.dispatcherNotCompiled`). The value is kept as written, and this repository's documents give it no further meaning.

**Example**

```json
"kblref1.dll"
```

**Invalid example**

Rejected: a file name is a string.

```json
null
```

### `targets.windows.onLoss`

Loss policy for Windows builds, consulted before the file's onLoss at each step of SPEC §17.2.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/windows §0 Principles](../targets/windows.md#0-principles)

The policies of the entries a Windows build reports: its own kinds `windows.*` (SPEC §17.3), `windowsDefault.<rule>` (the rules of `targets/windows.md` §1, default `accept`), and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard (`"windows.*"`, `"windowsDefault.*"`, `"general.*"`) here then there, `default` here then there, then K's own default. Fatal kinds (`windows.sizeLimit`) are always errors. `{"kinds": {"windowsDefault.*": "error"}}` makes a file fully explicit: every choice left to a default rule fails the build.

**Examples**

```json
{ "kinds": { "windowsDefault.*": "error" } }
```

```json
{ "kinds": { "windows.ctrlLetterFallback": "accept", "windows.capsUnmatched": "error" } }
```

```json
{
  "default": "warning",
  "kinds": { "windows.nlsNotCompiled": "accept", "windows.dispatcherNotCompiled": "accept" }
}
```

**Invalid examples**

Rejected: unknown loss kind.

```json
{ "kinds": { "windows.notAKind": "error" } }
```

Rejected: a policy is error, warning or accept.

```json
{ "kinds": { "windows.altOnlyLayer": "ignore" } }
```

Rejected: policies per kind go under kinds.

```json
{ "windowsDefault.*": "error" }
```

### `targets.windows.indicatorIcon`

The layout's icon in the taskbar's input indicator and the Windows key + Space list. Without it, Windows shows the language's abbreviation.

- **Type:** object with `ico`, `placement`
- **Required:** no
- **Members:** [`ico`](#targetswindowsindicatoriconico), [`placement`](#targetswindowsindicatoriconplacement)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2.2 Indicator icon](../targets/windows.md#22-indicator-icon), [targets/windows-install §7.2 Indicator icon (indicatorIcon)](../targets/windows-install.md#72-indicator-icon-indicatoricon)

The icon Windows shows for the layout in the taskbar's input indicator and in the Windows key + Space list, in place of the language's abbreviation (`ENG`, `DAN`). An installer registers it for every account it adds the layout to (`targets/windows-install.md` §7.2). Microsoft does not document that registration, so the icon is best effort: measured on Windows 11, it shows after the next sign-in. A bare DLL build carries the icon (placement `dll`) but registers nothing.

- `ico` is required, and `placement` defaults to `"dll"`.

**Examples**

```json
{
  "ico": "AAABAAEAEBAAAAEAIABXAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAB5JREFUeNpjUFBQ+E8JZgAR5IJRA0YNGDWA2gZQggF+AV9iDkPcnAAAAABJRU5ErkJggg=="
}
```

```json
{
  "ico": "AAABAAEAEBAAAAEAIABXAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAB5JREFUeNpjUFBQ+E8JZgAR5IJRA0YNGDWA2gZQggF+AV9iDkPcnAAAAABJRU5ErkJggg==",
  "placement": "file"
}
```

**Invalid examples**

Rejected: an indicator icon needs its ico data.

```json
{ "placement": "dll" }
```

Rejected: an indicator icon has only ico and placement.

```json
{
  "png": "AAABAAEAEBAAAAEAIABXAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAB5JREFUeNpjUFBQ+E8JZgAR5IJRA0YNGDWA2gZQggF+AV9iDkPcnAAAAABJRU5ErkJggg=="
}
```

### `targets.windows.indicatorIcon.ico`

The bytes of a .ico file, base64 (RFC 4648 §4, no line breaks): the layout's icon in the taskbar's input indicator.

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9+/]+={0,2}$`
- **Required:** yes
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2.2 Indicator icon](../targets/windows.md#22-indicator-icon)

The icon file itself, base64-encoded with the standard alphabet and no line breaks, held in the file because a `.kbl.json` file is self-contained (SPEC §1). It must be a `.ico` file Windows can read: its header, at least one frame, and every frame a PNG image or a bitmap. A build or `validate` that cannot read it reports the tool diagnostic `icon.invalid` (error, SPEC §17.1). Windows draws the icon as a square of the small-icon size (16 px at 100 % display scaling, up to 40 px at 250 %) from a frame about twice that size, so the frames 16, 20, 24, 28, 32, 40, 48, 56, 64 and 80 serve every scaling. A missing size is the warning `icon.sizesMissing`, and a frame that is not square is the warning `icon.notSquare` (Windows squeezes it into the square). yakbd makes such a file from a PNG and puts it here: `yakbd icon <image.png> -into <layout.kbl.json>` (`targets/windows.md` §2.2).

**Example**

```json
"AAABAAEAEBAAAAEAIABXAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAB5JREFUeNpjUFBQ+E8JZgAR5IJRA0YNGDWA2gZQggF+AV9iDkPcnAAAAABJRU5ErkJggg=="
```

**Invalid examples**

Rejected: base64 without spaces or line breaks.

```json
"AAABAAEAEBAA AAEAIABXAAAAFgAAAA=="
```

Rejected: the bare base64 text, not a data URL.

```json
"data:image/x-icon;base64,AAABAA=="
```

Rejected: the icon is not empty.

```json
""
```

### `targets.windows.indicatorIcon.placement`

Where the installed icon lives: dll (the default) is an icon resource of the layout DLL, and file is a .ico file of its own.

- **Type:** string, one of `"dll"`, `"file"`
- **Required:** no
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows), [targets/windows §2.2 Indicator icon](../targets/windows.md#22-indicator-icon), [targets/windows-install §7.2 Indicator icon (indicatorIcon)](../targets/windows-install.md#72-indicator-icon-indicatoricon)

Where the icon of an installed layout lives, and so what the registration names (`targets/windows-install.md` §7.2).

- `"dll"` (**default** when absent): every build of the layout DLL carries the icon as its first icon resource, and the registration names the DLL in the system folder with index 0. Nothing else is installed. A new icon comes with an upgrade, which replaces a DLL in use only at the next restart.
- `"file"`: the installer writes the icon as a `.ico` file of its own and names that file. The DLL is built without it. A new icon written over that file shows at the next switch to the layout, without a restart.

The default is a plain value of the field, not a default rule: nothing is reported as `windowsDefault.<rule>` for it.

**Examples**

```json
"dll"
```

```json
"file"
```

**Invalid examples**

Rejected: the placements are dll and file.

```json
"exe"
```

Rejected: placements are lower case.

```json
"DLL"
```

## Types on this page

### `LangIdText` type

Text per Windows LANGID (four hex digits).

- **Type:** map from string to [`Text`](types.md#text-type)
- **Rules:** names match `^[0-9A-Fa-f]{4}$`
- **Values:** [`Text`](types.md#text-type)
- **Used by:** [`targets.windows.strings.layoutName`](#targetswindowsstringslayoutname), [`targets.windows.strings.languageName`](#targetswindowsstringslanguagename)
- **Known names:** [Windows LANGIDs](known-values.md#windowslangid-windows-langids) (`windowsLangId`, 250 values with labels; other valid values are allowed)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows)

An object from Windows LANGID (four hexadecimal digits) to Text: one string per language, as Windows string resources hold them.

**Example**

```json
{ "0409": "Example layout" }
```

**Invalid example**

Rejected: keys are LANGIDs, four hex digits.

```json
{ "en-US": "French" }
```

**Names of the map**

```json
"0409"
```

```json
"040C"
```

Rejected as a name: a LANGID is four hex digits, not a BCP 47 tag.

```json
"en-US"
```

### `Version4` type

A Windows four-part version a.b.c.d (each 0–65535).

- **Type:** string
- **Rules:** matches `^(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])$`
- **Used by:** [`targets.windows.versionInfo.fileVersion`](#targetswindowsversioninfofileversion), [`targets.windows.versionInfo.productVersion`](#targetswindowsversioninfoproductversion)
- **Specification:** [SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows)

A version as Windows version resources hold it: four dot-separated decimal numbers `a.b.c.d`, each 0–65535.

**Examples**

```json
"1.0.0.0"
```

```json
"2.3.1.0"
```

**Invalid examples**

Rejected: a Windows version has four parts.

```json
"1.0.0"
```

Rejected: each part of a Windows version is at most 65535.

```json
"1.0.65536.0"
```
