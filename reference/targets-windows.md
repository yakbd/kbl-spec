# `targets.windows` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.1 targets.windows](../SPEC.md#161-targetswindows)) is the normative text: where the two differ, the specification wins.

The Windows (layout DLL and installer) build options of a layout. The target's build rules: [targets/windows.md](../targets/windows.md) and [targets/windows-install.md](../targets/windows-install.md).

## Example

*No example yet: `examples/reference/targets-windows.kbl.json`.*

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

## Fields

### `targets.windows`

Windows build choices (SPEC §16.1, targets/windows.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.windows.dllName`](#targetswindowsdllname), [`targets.windows.builds`](#targetswindowsbuilds), [`targets.windows.useTableA`](#targetswindowsusetablea), [`targets.windows.localeFlags`](#targetswindowslocaleflags), [`targets.windows.kbdVersion`](#targetswindowskbdversion), [`targets.windows.keyboardType`](#targetswindowskeyboardtype), [`targets.windows.modifiers`](#targetswindowsmodifiers), [`targets.windows.keys`](#targetswindowskeys), [`targets.windows.scanCodeTableSize`](#targetswindowsscancodetablesize), [`targets.windows.tables`](#targetswindowstables), [`targets.windows.extraRows`](#targetswindowsextrarows), [`targets.windows.deadKeys`](#targetswindowsdeadkeys), [`targets.windows.strings`](#targetswindowsstrings), [`targets.windows.versionInfo`](#targetswindowsversioninfo), [`targets.windows.registration`](#targetswindowsregistration), [`targets.windows.install`](#targetswindowsinstall), [`targets.windows.nls`](#targetswindowsnls), [`targets.windows.dispatcher`](#targetswindowsdispatcher), [`targets.windows.onLoss`](#targetswindowsonloss)

### `targets.windows.dllName`

DLL file name without .dll (rule dllName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]{0,7}$`
- **Required:** no

### `targets.windows.builds`

DLL builds to make (rule builds).

- **Type:** array of string, one of `"x86"`, `"x64"`, `"wow64"`, `"arm64x"`
- **Rules:** at least 1 item; no item twice
- **Required:** no
- **Items:** string, one of `"x86"`, `"x64"`, `"wow64"`, `"arm64x"` — One build.

### `targets.windows.useTableA`

false: rule vk uses no Table A at all, the file's VKs are exactly its pins (default true; targets/windows.md §5).

- **Type:** boolean
- **Required:** no

### `targets.windows.localeFlags`

fLocaleFlags low word.

- **Type:** object with `altGr`, `shiftLock`, `lrmRlm`
- **Required:** no
- **Members:** [`targets.windows.localeFlags.altGr`](#targetswindowslocaleflagsaltgr), [`targets.windows.localeFlags.shiftLock`](#targetswindowslocaleflagsshiftlock), [`targets.windows.localeFlags.lrmRlm`](#targetswindowslocaleflagslrmrlm)

### `targets.windows.localeFlags.altGr`

KLLF_ALTGR (rule altGr).

- **Type:** boolean
- **Required:** no

### `targets.windows.localeFlags.shiftLock`

KLLF_SHIFTLOCK (rule shiftLock).

- **Type:** boolean
- **Required:** no

### `targets.windows.localeFlags.lrmRlm`

KLLF_LRM_RLM (rule lrmRlm).

- **Type:** boolean
- **Required:** no

### `targets.windows.kbdVersion`

High word of fLocaleFlags (rule kbdVersion).

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no

### `targets.windows.keyboardType`

dwType and dwSubType (rule keyboardType).

- **Type:** object with `type`, `subType`
- **Required:** no
- **Members:** [`targets.windows.keyboardType.type`](#targetswindowskeyboardtypetype), [`targets.windows.keyboardType.subType`](#targetswindowskeyboardtypesubtype)

### `targets.windows.keyboardType.type`

dwType.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes

### `targets.windows.keyboardType.subType`

dwSubType.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes

### `targets.windows.modifiers`

MODIFIERS (rules modifierBits, modNumber).

- **Type:** object with `bits`, `modNumber`, `kanaLockComponent`
- **Required:** no
- **Members:** [`targets.windows.modifiers.bits`](#targetswindowsmodifiersbits), [`targets.windows.modifiers.modNumber`](#targetswindowsmodifiersmodnumber), [`targets.windows.modifiers.kanaLockComponent`](#targetswindowsmodifierskanalockcomponent)

### `targets.windows.modifiers.bits`

VK_TO_BIT entries in order.

- **Type:** array of object with `vk`, `bit`, `component`
- **Rules:** at least 1 item
- **Required:** no
- **Members:** [`targets.windows.modifiers.bits[]`](#targetswindowsmodifiersbits-each-item)

### `targets.windows.modifiers.bits[]` (each item)

One entry.

- **Type:** object with `vk`, `bit`, `component`
- **Members:** [`targets.windows.modifiers.bits[].vk`](#targetswindowsmodifiersbitsvk), [`targets.windows.modifiers.bits[].bit`](#targetswindowsmodifiersbitsbit), [`targets.windows.modifiers.bits[].component`](#targetswindowsmodifiersbitscomponent)

### `targets.windows.modifiers.bits[].vk`

The modifier VK.

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes

### `targets.windows.modifiers.bits[].bit`

Its modifier bit (1, 2, 4, 8, 16, 32, 64, 128).

- **Type:** number, one of `1`, `2`, `4`, `8`, `16`, `32`, `64`, `128`
- **Required:** yes

### `targets.windows.modifiers.bits[].component`

The kbl component it stands for.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** yes

### `targets.windows.modifiers.modNumber`

ModNumber: column per bit combination (index), null = SHFT_INVALID.

- **Type:** array of (integer or null)
- **Rules:** at least 1 item; at most 256 items
- **Required:** no
- **Items:** integer or null — Column index or null.

### `targets.windows.modifiers.kanaLockComponent`

The custom lock that is Windows' Kana lock (KANALOK).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no

### `targets.windows.keys`

Windows data per position.

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `vk`, `scanCodeFlags`, `attributes`
- **Required:** no
- **Members:** [`targets.windows.keys.*`](#targetswindowskeys-each-value)

### `targets.windows.keys.*` (each value)

Windows data of one position.

- **Type:** object with `vk`, `scanCodeFlags`, `attributes`
- **Members:** [`targets.windows.keys.*.vk`](#targetswindowskeysvk), [`targets.windows.keys.*.scanCodeFlags`](#targetswindowskeysscancodeflags), [`targets.windows.keys.*.attributes`](#targetswindowskeysattributes)

### `targets.windows.keys.*.vk`

Virtual key of the position (rule vk).

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** no

### `targets.windows.keys.*.scanCodeFlags`

Scan-code flags (rule scanCodeFlags).

- **Type:** array of string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`, `"unicode"`, `"injectedVk"`, `"mappedVk"`, `"break"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`, `"unicode"`, `"injectedVk"`, `"mappedVk"`, `"break"` — KBDEXT, KBDMULTIVK, KBDSPECIAL, KBDNUMPAD, KBDUNICODE, KBDINJECTEDVK, KBDMAPPEDVK, KBDBREAK.

### `targets.windows.keys.*.attributes`

Row attributes (rule attributes).

- **Type:** array of string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"` — One attribute.

### `targets.windows.scanCodeTableSize`

bMaxVSCtoVK (rule scanCodeTableSize).

- **Type:** integer
- **Rules:** from 1 to 255
- **Required:** no

### `targets.windows.tables`

Character tables in order (rule tables).

- **Type:** array of object with `width`, `rows`
- **Required:** no
- **Members:** [`targets.windows.tables[]`](#targetswindowstables-each-item)

### `targets.windows.tables[]` (each item)

One table.

- **Type:** object with `width`, `rows`
- **Members:** [`targets.windows.tables[].width`](#targetswindowstableswidth), [`targets.windows.tables[].rows`](#targetswindowstablesrows)

### `targets.windows.tables[].width`

Number of columns of the table.

- **Type:** integer
- **Rules:** from 1 to 15
- **Required:** yes

### `targets.windows.tables[].rows`

Rows in order: a position, or a VK of extraRows.

- **Type:** array of ([`PositionId`](types.md#positionid-type) or object with `vk`)
- **Required:** yes
- **Members:** [`targets.windows.tables[].rows[]`](#targetswindowstablesrows-each-item)

### `targets.windows.tables[].rows[]` (each item)

A row.

- **Type:** [`PositionId`](types.md#positionid-type) or object with `vk`
- **One of:**
  - [`PositionId`](types.md#positionid-type)
  - object with `vk` — A VK of extraRows.
- **Members:** [`targets.windows.tables[].rows[].vk`](#targetswindowstablesrowsvk)

### `targets.windows.tables[].rows[].vk`

The VK.

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes

### `targets.windows.extraRows`

Rows for VKs no position produces.

- **Type:** array of object with `vk`, `attributes`, `cells`
- **Required:** no
- **Members:** [`targets.windows.extraRows[]`](#targetswindowsextrarows-each-item)

### `targets.windows.extraRows[]` (each item)

One row.

- **Type:** object with `vk`, `attributes`, `cells`
- **Members:** [`targets.windows.extraRows[].vk`](#targetswindowsextrarowsvk), [`targets.windows.extraRows[].attributes`](#targetswindowsextrarowsattributes), [`targets.windows.extraRows[].cells`](#targetswindowsextrarowscells)

### `targets.windows.extraRows[].vk`

The row's VK.

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes

### `targets.windows.extraRows[].attributes`

Row attributes.

- **Type:** array of string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"CAPLOK"`, `"SGCAPS"`, `"CAPLOKALTGR"`, `"KANALOK"`, `"GRPSELTAP"` — One attribute.

### `targets.windows.extraRows[].cells`

Cells per column.

- **Type:** array of ([`Text`](types.md#text-type) or [`CodeUnits`](types.md#codeunits-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or null)
- **Rules:** at least 1 item; at most 15 items
- **Required:** yes
- **Items:** [`Text`](types.md#text-type) or [`CodeUnits`](types.md#codeunits-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or null

### `targets.windows.deadKeys`

Windows data per dead key.

- **Type:** map from string to object with `character`
- **Required:** no
- **Members:** [`targets.windows.deadKeys.*`](#targetswindowsdeadkeys-each-value)

### `targets.windows.deadKeys.*` (each value)

Windows data of one dead key.

- **Type:** object with `character`
- **Members:** [`targets.windows.deadKeys.*.character`](#targetswindowsdeadkeyscharacter)

### `targets.windows.deadKeys.*.character`

The dead character, one unit (rule deadCharacter).

- **Type:** [`TextOrUnits`](types.md#textorunits-type)
- **Required:** no

### `targets.windows.strings`

DLL strings (rule strings).

- **Type:** object with `layoutName`, `languageName`, `localeName`
- **Required:** no
- **Members:** [`targets.windows.strings.layoutName`](#targetswindowsstringslayoutname), [`targets.windows.strings.languageName`](#targetswindowsstringslanguagename), [`targets.windows.strings.localeName`](#targetswindowsstringslocalename)

### `targets.windows.strings.layoutName`

String 1000 per LANGID.

- **Type:** [`LangIdText`](#langidtext-type)
- **Required:** no

### `targets.windows.strings.languageName`

String 1100 per LANGID.

- **Type:** [`LangIdText`](#langidtext-type)
- **Required:** no

### `targets.windows.strings.localeName`

String 1200, a locale name.

- **Type:** string
- **Required:** no

### `targets.windows.versionInfo`

Version resource (rule versionInfo).

- **Type:** object
- **Required:** no
- **Members:** [`targets.windows.versionInfo.fileVersion`](#targetswindowsversioninfofileversion), [`targets.windows.versionInfo.productVersion`](#targetswindowsversioninfoproductversion), [`targets.windows.versionInfo.companyName`](#targetswindowsversioninfocompanyname), [`targets.windows.versionInfo.legalCopyright`](#targetswindowsversioninfolegalcopyright), [`targets.windows.versionInfo.fileDescription`](#targetswindowsversioninfofiledescription)

### `targets.windows.versionInfo.fileVersion`

FileVersion.

- **Type:** [`Version4`](#version4-type)
- **Required:** no

### `targets.windows.versionInfo.productVersion`

ProductVersion.

- **Type:** [`Version4`](#version4-type)
- **Required:** no

### `targets.windows.versionInfo.companyName`

CompanyName.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.versionInfo.legalCopyright`

LegalCopyright.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.versionInfo.fileDescription`

FileDescription.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.registration`

Registry data for the installer (rule registration).

- **Type:** object
- **Required:** no
- **Members:** [`targets.windows.registration.klid`](#targetswindowsregistrationklid), [`targets.windows.registration.langId`](#targetswindowsregistrationlangid), [`targets.windows.registration.layoutId`](#targetswindowsregistrationlayoutid), [`targets.windows.registration.layoutText`](#targetswindowsregistrationlayouttext), [`targets.windows.registration.localeName`](#targetswindowsregistrationlocalename), [`targets.windows.registration.customLanguageName`](#targetswindowsregistrationcustomlanguagename), [`targets.windows.registration.productCode`](#targetswindowsregistrationproductcode)

### `targets.windows.registration.klid`

KLID, 8 hex digits.

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{8}$`
- **Required:** no

### `targets.windows.registration.langId`

LANGID, 4 hex digits (no default).

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{4}$`
- **Required:** no

### `targets.windows.registration.layoutId`

Layout Id, 4 hex digits.

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{4}$`
- **Required:** no

### `targets.windows.registration.layoutText`

Layout Text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.registration.localeName`

Layout Locale Name (custom locales).

- **Type:** string
- **Required:** no

### `targets.windows.registration.customLanguageName`

Custom Language Name.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.registration.productCode`

Product GUID, {XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}: ownership marker, uninstall-entry key, upgrade identity (rule productCode, targets/windows-install.md §2).

- **Type:** string
- **Rules:** matches `^\{[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}\}$`
- **Required:** no

### `targets.windows.install`

Installer choices (targets/windows-install.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.windows.install.enableForUser`](#targetswindowsinstallenableforuser), [`targets.windows.install.enableForSignInAndNewUsers`](#targetswindowsinstallenableforsigninandnewusers), [`targets.windows.install.productName`](#targetswindowsinstallproductname), [`targets.windows.install.productVersion`](#targetswindowsinstallproductversion), [`targets.windows.install.publisher`](#targetswindowsinstallpublisher)

### `targets.windows.install.enableForUser`

Add the layout to the installing user's input list (rule enableForUser, default true).

- **Type:** boolean
- **Required:** no

### `targets.windows.install.enableForSignInAndNewUsers`

Also add the layout to the sign-in screen and to accounts created later (rule enableForSignInAndNewUsers, default false; targets/windows-install.md §7.1).

- **Type:** boolean
- **Required:** no

### `targets.windows.install.productName`

Display name of the uninstall entry (rule uninstallEntry).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.install.productVersion`

Version shown in the uninstall entry, free text (rule uninstallEntry).

- **Type:** string
- **Rules:** at least 1 character
- **Required:** no

### `targets.windows.install.publisher`

Publisher of the uninstall entry (rule uninstallEntry).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `targets.windows.nls`

KbdNlsLayerDescriptor table: carried, not compiled.

- **Type:** object
- **Required:** no
- **Members:** [`targets.windows.nls.oemIdentifier`](#targetswindowsnlsoemidentifier), [`targets.windows.nls.layoutInformation`](#targetswindowsnlslayoutinformation), [`targets.windows.nls.vkToF`](#targetswindowsnlsvktof), [`targets.windows.nls.mouseVKeys`](#targetswindowsnlsmousevkeys)

### `targets.windows.nls.oemIdentifier`

OEMIdentifier.

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no

### `targets.windows.nls.layoutInformation`

LayoutInformation.

- **Type:** integer
- **Rules:** from 0 to 65535
- **Required:** no

### `targets.windows.nls.vkToF`

VK_F entries.

- **Type:** array of object
- **Required:** no
- **Members:** [`targets.windows.nls.vkToF[]`](#targetswindowsnlsvktof-each-item)

### `targets.windows.nls.vkToF[]` (each item)

One VK_F entry.

- **Type:** object
- **Members:** [`targets.windows.nls.vkToF[].vk`](#targetswindowsnlsvktofvk), [`targets.windows.nls.vkToF[].procType`](#targetswindowsnlsvktofproctype), [`targets.windows.nls.vkToF[].procCurrent`](#targetswindowsnlsvktofproccurrent), [`targets.windows.nls.vkToF[].procSwitch`](#targetswindowsnlsvktofprocswitch), [`targets.windows.nls.vkToF[].proc`](#targetswindowsnlsvktofproc), [`targets.windows.nls.vkToF[].procAlt`](#targetswindowsnlsvktofprocalt)

### `targets.windows.nls.vkToF[].vk`

Vk.

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes

### `targets.windows.nls.vkToF[].procType`

NLSFEProcType 0–2.

- **Type:** integer
- **Rules:** from 0 to 2
- **Required:** yes

### `targets.windows.nls.vkToF[].procCurrent`

NLSFEProcCurrent.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

### `targets.windows.nls.vkToF[].procSwitch`

NLSFEProcSwitch.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

### `targets.windows.nls.vkToF[].proc`

NLSFEProc[8].

- **Type:** array of object with `index`, `param`
- **Rules:** at least 8 items; at most 8 items
- **Required:** yes
- **Members:** [`targets.windows.nls.vkToF[].proc[]`](#targetswindowsnlsvktofproc-each-item)

### `targets.windows.nls.vkToF[].proc[]` (each item)

A VK_FPARAM entry.

- **Type:** object with `index`, `param`
- **Members:** [`targets.windows.nls.vkToF[].proc[].index`](#targetswindowsnlsvktofprocindex), [`targets.windows.nls.vkToF[].proc[].param`](#targetswindowsnlsvktofprocparam)

### `targets.windows.nls.vkToF[].proc[].index`

NLSFEProcIndex, 0–15.

- **Type:** integer
- **Rules:** from 0 to 15
- **Required:** yes

### `targets.windows.nls.vkToF[].proc[].param`

NLSFEProcParam.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes

### `targets.windows.nls.vkToF[].procAlt`

NLSFEProcAlt[8].

- **Type:** array of object with `index`, `param`
- **Rules:** at least 8 items; at most 8 items
- **Required:** yes
- **Members:** [`targets.windows.nls.vkToF[].procAlt[]`](#targetswindowsnlsvktofprocalt-each-item)

### `targets.windows.nls.vkToF[].procAlt[]` (each item)

A VK_FPARAM entry.

- **Type:** object with `index`, `param`
- **Members:** [`targets.windows.nls.vkToF[].procAlt[].index`](#targetswindowsnlsvktofprocaltindex), [`targets.windows.nls.vkToF[].procAlt[].param`](#targetswindowsnlsvktofprocaltparam)

### `targets.windows.nls.vkToF[].procAlt[].index`

NLSFEProcIndex, 0–15.

- **Type:** integer
- **Rules:** from 0 to 15
- **Required:** yes

### `targets.windows.nls.vkToF[].procAlt[].param`

NLSFEProcParam.

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** yes

### `targets.windows.nls.mouseVKeys`

pusMouseVKey entries.

- **Type:** array of object with `vk`, `flags`
- **Required:** no
- **Members:** [`targets.windows.nls.mouseVKeys[]`](#targetswindowsnlsmousevkeys-each-item)

### `targets.windows.nls.mouseVKeys[]` (each item)

One entry.

- **Type:** object with `vk`, `flags`
- **Members:** [`targets.windows.nls.mouseVKeys[].vk`](#targetswindowsnlsmousevkeysvk), [`targets.windows.nls.mouseVKeys[].flags`](#targetswindowsnlsmousevkeysflags)

### `targets.windows.nls.mouseVKeys[].vk`

Vk.

- **Type:** string
- **Rules:** matches `^([A-Za-z0-9_]{1,32}|0[xX][0-9A-Fa-f]{2})$`
- **Required:** yes

### `targets.windows.nls.mouseVKeys[].flags`

Flags.

- **Type:** array of string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"ext"`, `"multiVk"`, `"special"`, `"numpad"` — A flag.

### `targets.windows.dispatcher`

Multi-table dispatcher data: carried, not compiled.

- **Type:** object with `tables`, `realDllFile`
- **Required:** no
- **Members:** [`targets.windows.dispatcher.tables`](#targetswindowsdispatchertables), [`targets.windows.dispatcher.realDllFile`](#targetswindowsdispatcherrealdllfile)

### `targets.windows.dispatcher.tables`

KBDTABLE_DESC entries (at most 8).

- **Type:** array of object with `dllName`, `type`, `subType`
- **Rules:** at most 8 items
- **Required:** no
- **Members:** [`targets.windows.dispatcher.tables[]`](#targetswindowsdispatchertables-each-item)

### `targets.windows.dispatcher.tables[]` (each item)

One entry.

- **Type:** object with `dllName`, `type`, `subType`
- **Members:** [`targets.windows.dispatcher.tables[].dllName`](#targetswindowsdispatchertablesdllname), [`targets.windows.dispatcher.tables[].type`](#targetswindowsdispatchertablestype), [`targets.windows.dispatcher.tables[].subType`](#targetswindowsdispatchertablessubtype)

### `targets.windows.dispatcher.tables[].dllName`

Layout DLL file name.

- **Type:** string
- **Required:** yes

### `targets.windows.dispatcher.tables[].type`

dwType.

- **Type:** integer
- **Rules:** at least 0
- **Required:** yes

### `targets.windows.dispatcher.tables[].subType`

dwSubType.

- **Type:** integer
- **Rules:** at least 0
- **Required:** yes

### `targets.windows.dispatcher.realDllFile`

File name returned by KbdLayerRealDllFile.

- **Type:** string
- **Required:** no

### `targets.windows.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no

## Types on this page

### `LangIdText` type

Text per Windows LANGID (four hex digits).

- **Type:** map from string to [`Text`](types.md#text-type)
- **Rules:** names match `^[0-9A-Fa-f]{4}$`
- **Values:** [`Text`](types.md#text-type)
- **Used by:** [`targets.windows.strings.layoutName`](#targetswindowsstringslayoutname), [`targets.windows.strings.languageName`](#targetswindowsstringslanguagename)

### `Version4` type

A Windows four-part version a.b.c.d (each 0–65535).

- **Type:** string
- **Rules:** matches `^\d{1,5}\.\d{1,5}\.\d{1,5}\.\d{1,5}$`
- **Used by:** [`targets.windows.versionInfo.fileVersion`](#targetswindowsversioninfofileversion), [`targets.windows.versionInfo.productVersion`](#targetswindowsversioninfoproductversion)
