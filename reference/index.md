# The `.kbl.json` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §3 Top level](../SPEC.md#3-top-level)) is the normative text: where the two differ, the specification wins.

Every member of a `.kbl.json` file, generated from the schema source with its documentation and examples.

A YAKBD keyboard-layout file. Normative text: SPEC.md. This schema checks structure only (SPEC §19 lists further rules).

## Pages

- [`metadata`](metadata.md) — Who made the layout, what it is called, where it came from.
- [`settings`](settings.md) — Switches that change how the whole layout behaves.
- [`positions` and `forms`](positions-forms.md) — The physical keys (positions) and the hardware arrangements they form.
- [`customModifiers`](modifiers.md) — Modifier and lock components beyond the built-in ones.
- [`keys`](keys.md) — The bag of keys: what a key types and its touch gestures, referred to by layers.
- [`hardware`](hardware.md) — The layers of the physical keyboard and what each position does in them.
- [`touch`](touch.md) — Touch layouts: layer sets for on-screen keyboards, with rows, sizes and layer switches.
- [`deadKeys`](dead-keys.md) — Dead keys and their tables.
- [`flicks`](gestures.md) — Flick gestures of touch keys (long press and multi-tap are members of `keys`).
- [`displays`](displays.md) — What key caps show where the output is not a good label.
- [`variables` and `transforms`](variables-transforms.md) — Variables, and the transforms and reorders applied to the text after each input.
- [`tests`](tests.md) — Test files: keystrokes and the text they must produce.
- [`targets.windows`](targets-windows.md) — The Windows (layout DLL and installer) build options of a layout. The target's build rules: [targets/windows.md](../targets/windows.md) and [targets/windows-install.md](../targets/windows-install.md).
- [`targets.klc`](targets-klc.md) — The `.klc` (MSKLC source) build options of a layout. Every other `.klc` value comes from [`targets.windows`](targets-windows.md) and the Windows default rules.
- [`targets.cldr`](targets-cldr.md) — The CLDR Keyboard 3.0 XML build options of a layout. What the XML holds and how it maps: [coverage/cldr-keyboard3.md](../coverage/cldr-keyboard3.md).
- [`targets.macos`](targets-macos.md) — The macOS (`.keylayout` bundle) build options of a layout. The target's build rules: [targets/macos.md](../targets/macos.md).
- [`targets.xkb`](targets-xkb.md) — The Linux (XKB and Compose) build options of a layout. The target's build rules: [targets/xkb.md](../targets/xkb.md).
- [`targets.android`](targets-android.md) — The Android physical keyboard build options of a layout. The target's build rules: [targets/android.md](../targets/android.md).
- [`targets.androidime`](targets-androidime.md) — The Android on-screen keyboard build options of a layout. The target's build rules: [targets/androidime.md](../targets/androidime.md).
- [`targets.ios`](targets-ios.md) — The iOS on-screen keyboard build options of a layout. The target's build rules: [targets/ios.md](../targets/ios.md).
- [`targets.chromeos`](targets-chromeos.md) — The ChromeOS input method build options of a layout. The target's build rules: [targets/chromeos.md](../targets/chromeos.md).
- [`targets.keyman`](targets-keyman.md) — The Keyman package build options of a layout. The target's build rules: [targets/keyman.md](../targets/keyman.md).
- [`hostLayout`, `targets.qmk`, `targets.via` and `targets.vial`](targets-qmk.md) — The host table, the QMK keymap.json output with its board, and the VIA and Vial outputs, which read that board. The rules: [targets/qmk.md](../targets/qmk.md).
- [`targets.kanata`](targets-kanata.md) — The Kanata configuration build options of a layout. The target's build rules: [targets/kanata.md](../targets/kanata.md).
- [`targets.keyd`](targets-keyd.md) — The keyd configuration build options of a layout. The target's build rules: [targets/keyd.md](../targets/keyd.md); what a keyd file holds and its import: [coverage/keyd.md](../coverage/keyd.md). New in 0.13.
- [`targets.dof`](targets-dof.md) — The `.dof` layout file build options of a layout. The format's rules: [targets/dof.md](../targets/dof.md); what each member becomes: [coverage/dof.md](../coverage/dof.md).
- [`targets.akl`](targets-akl.md) — The akl.gg layout `.jsonc` build options of a layout. The format's rules: [targets/akl.md](../targets/akl.md); what each member becomes: [coverage/akl.md](../coverage/akl.md).
- [`targets.kbdgen`](targets-kbdgen.md) — The kbdgen bundle build options of a layout. What each part of a bundle becomes: [coverage/kbdgen.md](../coverage/kbdgen.md).
- [`onLoss` and loss kinds](on-loss.md) — What a build or conversion does when the output cannot express part of the file: the policy, and every loss kind with its default.
- [`extensions` and `cldrSpecial`](extensions.md) — Members the specification does not define, and CLDR `special` elements kept verbatim.
- [Shared types](types.md) — The value types used on several pages: text, identifiers, modifier sets, and the like.
- [Example files](examples.md) — The complete sample layouts of the specification, each one valid.

## The whole file

Every member of a file, in the order of the specification. `[]` is an item of an array, `.*` the value of any key of a map. A type documented once under its own name is linked where it is used.

- [`$schema`](#schema)
- [`kbl`](#kbl)
- [`targets`](#targets)
  - [`targets.windows`](targets-windows.md#targetswindows)
    - [`targets.windows.dllName`](targets-windows.md#targetswindowsdllname)
    - [`targets.windows.builds`](targets-windows.md#targetswindowsbuilds)
    - [`targets.windows.useTableA`](targets-windows.md#targetswindowsusetablea)
    - [`targets.windows.localeFlags`](targets-windows.md#targetswindowslocaleflags)
      - [`targets.windows.localeFlags.altGr`](targets-windows.md#targetswindowslocaleflagsaltgr)
      - [`targets.windows.localeFlags.shiftLock`](targets-windows.md#targetswindowslocaleflagsshiftlock)
      - [`targets.windows.localeFlags.lrmRlm`](targets-windows.md#targetswindowslocaleflagslrmrlm)
    - [`targets.windows.kbdVersion`](targets-windows.md#targetswindowskbdversion)
    - [`targets.windows.keyboardType`](targets-windows.md#targetswindowskeyboardtype)
      - [`targets.windows.keyboardType.type`](targets-windows.md#targetswindowskeyboardtypetype)
      - [`targets.windows.keyboardType.subType`](targets-windows.md#targetswindowskeyboardtypesubtype)
    - [`targets.windows.modifiers`](targets-windows.md#targetswindowsmodifiers)
      - [`targets.windows.modifiers.bits`](targets-windows.md#targetswindowsmodifiersbits)
        - [`targets.windows.modifiers.bits[]`](targets-windows.md#targetswindowsmodifiersbits-each-item)
          - [`targets.windows.modifiers.bits[].vk`](targets-windows.md#targetswindowsmodifiersbitsvk)
          - [`targets.windows.modifiers.bits[].bit`](targets-windows.md#targetswindowsmodifiersbitsbit)
          - [`targets.windows.modifiers.bits[].component`](targets-windows.md#targetswindowsmodifiersbitscomponent)
      - [`targets.windows.modifiers.modNumber`](targets-windows.md#targetswindowsmodifiersmodnumber)
      - [`targets.windows.modifiers.kanaLockComponent`](targets-windows.md#targetswindowsmodifierskanalockcomponent)
    - [`targets.windows.keys`](targets-windows.md#targetswindowskeys)
      - [`targets.windows.keys.*`](targets-windows.md#targetswindowskeys-each-value)
        - [`targets.windows.keys.*.vk`](targets-windows.md#targetswindowskeysvk)
        - [`targets.windows.keys.*.scanCodeFlags`](targets-windows.md#targetswindowskeysscancodeflags)
        - [`targets.windows.keys.*.attributes`](targets-windows.md#targetswindowskeysattributes)
        - [`targets.windows.keys.*.name`](targets-windows.md#targetswindowskeysname)
    - [`targets.windows.scanCodeTableSize`](targets-windows.md#targetswindowsscancodetablesize)
    - [`targets.windows.tables`](targets-windows.md#targetswindowstables)
      - [`targets.windows.tables[]`](targets-windows.md#targetswindowstables-each-item)
        - [`targets.windows.tables[].width`](targets-windows.md#targetswindowstableswidth)
        - [`targets.windows.tables[].rows`](targets-windows.md#targetswindowstablesrows)
          - [`targets.windows.tables[].rows[]`](targets-windows.md#targetswindowstablesrows-each-item)
            - [`targets.windows.tables[].rows[].vk`](targets-windows.md#targetswindowstablesrowsvk)
    - [`targets.windows.extraRows`](targets-windows.md#targetswindowsextrarows)
      - [`targets.windows.extraRows[]`](targets-windows.md#targetswindowsextrarows-each-item)
        - [`targets.windows.extraRows[].vk`](targets-windows.md#targetswindowsextrarowsvk)
        - [`targets.windows.extraRows[].attributes`](targets-windows.md#targetswindowsextrarowsattributes)
        - [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells)
          - [`targets.windows.extraRows[].cells[]`](targets-windows.md#targetswindowsextrarowscells-each-item)
    - [`targets.windows.deadKeys`](targets-windows.md#targetswindowsdeadkeys)
      - [`targets.windows.deadKeys.*`](targets-windows.md#targetswindowsdeadkeys-each-value)
        - [`targets.windows.deadKeys.*.character`](targets-windows.md#targetswindowsdeadkeyscharacter)
    - [`targets.windows.strings`](targets-windows.md#targetswindowsstrings)
      - [`targets.windows.strings.layoutName`](targets-windows.md#targetswindowsstringslayoutname)
      - [`targets.windows.strings.languageName`](targets-windows.md#targetswindowsstringslanguagename)
      - [`targets.windows.strings.localeName`](targets-windows.md#targetswindowsstringslocalename)
    - [`targets.windows.versionInfo`](targets-windows.md#targetswindowsversioninfo)
      - [`targets.windows.versionInfo.fileVersion`](targets-windows.md#targetswindowsversioninfofileversion)
      - [`targets.windows.versionInfo.productVersion`](targets-windows.md#targetswindowsversioninfoproductversion)
      - [`targets.windows.versionInfo.companyName`](targets-windows.md#targetswindowsversioninfocompanyname)
      - [`targets.windows.versionInfo.legalCopyright`](targets-windows.md#targetswindowsversioninfolegalcopyright)
      - [`targets.windows.versionInfo.fileDescription`](targets-windows.md#targetswindowsversioninfofiledescription)
    - [`targets.windows.registration`](targets-windows.md#targetswindowsregistration)
      - [`targets.windows.registration.klid`](targets-windows.md#targetswindowsregistrationklid)
      - [`targets.windows.registration.langId`](targets-windows.md#targetswindowsregistrationlangid)
      - [`targets.windows.registration.layoutId`](targets-windows.md#targetswindowsregistrationlayoutid)
      - [`targets.windows.registration.layoutText`](targets-windows.md#targetswindowsregistrationlayouttext)
      - [`targets.windows.registration.localeName`](targets-windows.md#targetswindowsregistrationlocalename)
      - [`targets.windows.registration.customLanguageName`](targets-windows.md#targetswindowsregistrationcustomlanguagename)
      - [`targets.windows.registration.productCode`](targets-windows.md#targetswindowsregistrationproductcode)
    - [`targets.windows.install`](targets-windows.md#targetswindowsinstall)
      - [`targets.windows.install.enableForUser`](targets-windows.md#targetswindowsinstallenableforuser)
      - [`targets.windows.install.enableForSignInAndNewUsers`](targets-windows.md#targetswindowsinstallenableforsigninandnewusers)
      - [`targets.windows.install.productName`](targets-windows.md#targetswindowsinstallproductname)
      - [`targets.windows.install.productVersion`](targets-windows.md#targetswindowsinstallproductversion)
      - [`targets.windows.install.publisher`](targets-windows.md#targetswindowsinstallpublisher)
    - [`targets.windows.nls`](targets-windows.md#targetswindowsnls)
      - [`targets.windows.nls.oemIdentifier`](targets-windows.md#targetswindowsnlsoemidentifier)
      - [`targets.windows.nls.layoutInformation`](targets-windows.md#targetswindowsnlslayoutinformation)
      - [`targets.windows.nls.vkToF`](targets-windows.md#targetswindowsnlsvktof)
        - [`targets.windows.nls.vkToF[]`](targets-windows.md#targetswindowsnlsvktof-each-item)
          - [`targets.windows.nls.vkToF[].vk`](targets-windows.md#targetswindowsnlsvktofvk)
          - [`targets.windows.nls.vkToF[].procType`](targets-windows.md#targetswindowsnlsvktofproctype)
          - [`targets.windows.nls.vkToF[].procCurrent`](targets-windows.md#targetswindowsnlsvktofproccurrent)
          - [`targets.windows.nls.vkToF[].procSwitch`](targets-windows.md#targetswindowsnlsvktofprocswitch)
          - [`targets.windows.nls.vkToF[].proc`](targets-windows.md#targetswindowsnlsvktofproc)
            - [`targets.windows.nls.vkToF[].proc[]`](targets-windows.md#targetswindowsnlsvktofproc-each-item)
              - [`targets.windows.nls.vkToF[].proc[].index`](targets-windows.md#targetswindowsnlsvktofprocindex)
              - [`targets.windows.nls.vkToF[].proc[].param`](targets-windows.md#targetswindowsnlsvktofprocparam)
          - [`targets.windows.nls.vkToF[].procAlt`](targets-windows.md#targetswindowsnlsvktofprocalt)
            - [`targets.windows.nls.vkToF[].procAlt[]`](targets-windows.md#targetswindowsnlsvktofprocalt-each-item)
              - [`targets.windows.nls.vkToF[].procAlt[].index`](targets-windows.md#targetswindowsnlsvktofprocaltindex)
              - [`targets.windows.nls.vkToF[].procAlt[].param`](targets-windows.md#targetswindowsnlsvktofprocaltparam)
      - [`targets.windows.nls.mouseVKeys`](targets-windows.md#targetswindowsnlsmousevkeys)
        - [`targets.windows.nls.mouseVKeys[]`](targets-windows.md#targetswindowsnlsmousevkeys-each-item)
          - [`targets.windows.nls.mouseVKeys[].vk`](targets-windows.md#targetswindowsnlsmousevkeysvk)
          - [`targets.windows.nls.mouseVKeys[].flags`](targets-windows.md#targetswindowsnlsmousevkeysflags)
    - [`targets.windows.dispatcher`](targets-windows.md#targetswindowsdispatcher)
      - [`targets.windows.dispatcher.tables`](targets-windows.md#targetswindowsdispatchertables)
        - [`targets.windows.dispatcher.tables[]`](targets-windows.md#targetswindowsdispatchertables-each-item)
          - [`targets.windows.dispatcher.tables[].dllName`](targets-windows.md#targetswindowsdispatchertablesdllname)
          - [`targets.windows.dispatcher.tables[].type`](targets-windows.md#targetswindowsdispatchertablestype)
          - [`targets.windows.dispatcher.tables[].subType`](targets-windows.md#targetswindowsdispatchertablessubtype)
      - [`targets.windows.dispatcher.realDllFile`](targets-windows.md#targetswindowsdispatcherrealdllfile)
    - [`targets.windows.onLoss`](targets-windows.md#targetswindowsonloss)
    - [`targets.windows.indicatorIcon`](targets-windows.md#targetswindowsindicatoricon)
      - [`targets.windows.indicatorIcon.ico`](targets-windows.md#targetswindowsindicatoriconico)
      - [`targets.windows.indicatorIcon.placement`](targets-windows.md#targetswindowsindicatoriconplacement)
  - [`targets.klc`](targets-klc.md#targetsklc)
    - [`targets.klc.msklcEditorCompatible`](targets-klc.md#targetsklcmsklceditorcompatible)
    - [`targets.klc.versionLine`](targets-klc.md#targetsklcversionline)
    - [`targets.klc.onLoss`](targets-klc.md#targetsklconloss)
  - [`targets.cldr`](targets-cldr.md#targetscldr)
    - [`targets.cldr.conformsTo`](targets-cldr.md#targetscldrconformsto)
    - [`targets.cldr.locale`](targets-cldr.md#targetscldrlocale)
    - [`targets.cldr.carryInSpecial`](targets-cldr.md#targetscldrcarryinspecial)
    - [`targets.cldr.onLoss`](targets-cldr.md#targetscldronloss)
  - [`targets.macos`](targets-macos.md#targetsmacos)
    - [`targets.macos.layoutName`](targets-macos.md#targetsmacoslayoutname)
    - [`targets.macos.bundleName`](targets-macos.md#targetsmacosbundlename)
    - [`targets.macos.bundleId`](targets-macos.md#targetsmacosbundleid)
    - [`targets.macos.inputSourceId`](targets-macos.md#targetsmacosinputsourceid)
    - [`targets.macos.language`](targets-macos.md#targetsmacoslanguage)
    - [`targets.macos.localizedNames`](targets-macos.md#targetsmacoslocalizednames)
    - [`targets.macos.bundleVersion`](targets-macos.md#targetsmacosbundleversion)
    - [`targets.macos.icon`](targets-macos.md#targetsmacosicon)
      - [`targets.macos.icon.icns`](targets-macos.md#targetsmacosiconicns)
      - [`targets.macos.icon.template`](targets-macos.md#targetsmacosicontemplate)
    - [`targets.macos.group`](targets-macos.md#targetsmacosgroup)
    - [`targets.macos.id`](targets-macos.md#targetsmacosid)
    - [`targets.macos.maxout`](targets-macos.md#targetsmacosmaxout)
    - [`targets.macos.hardwareRanges`](targets-macos.md#targetsmacoshardwareranges)
      - [`targets.macos.hardwareRanges[]`](targets-macos.md#targetsmacoshardwareranges-each-item)
        - [`targets.macos.hardwareRanges[].first`](targets-macos.md#targetsmacoshardwarerangesfirst)
        - [`targets.macos.hardwareRanges[].last`](targets-macos.md#targetsmacoshardwarerangeslast)
    - [`targets.macos.keys`](targets-macos.md#targetsmacoskeys)
      - [`targets.macos.keys.*`](targets-macos.md#targetsmacoskeys-each-value)
        - [`targets.macos.keys.*.keyCode`](targets-macos.md#targetsmacoskeyskeycode)
    - [`targets.macos.standardKeys`](targets-macos.md#targetsmacosstandardkeys)
    - [`targets.macos.commandMap`](targets-macos.md#targetsmacoscommandmap)
    - [`targets.macos.controlMap`](targets-macos.md#targetsmacoscontrolmap)
    - [`targets.macos.modifiers`](targets-macos.md#targetsmacosmodifiers)
      - [`targets.macos.modifiers.command`](targets-macos.md#targetsmacosmodifierscommand)
    - [`targets.macos.deadKeys`](targets-macos.md#targetsmacosdeadkeys)
      - [`targets.macos.deadKeys.*`](targets-macos.md#targetsmacosdeadkeys-each-value)
        - [`targets.macos.deadKeys.*.state`](targets-macos.md#targetsmacosdeadkeysstate)
    - [`targets.macos.onLoss`](targets-macos.md#targetsmacosonloss)
  - [`targets.xkb`](targets-xkb.md#targetsxkb)
    - [`targets.xkb.symbolsName`](targets-xkb.md#targetsxkbsymbolsname)
    - [`targets.xkb.variant`](targets-xkb.md#targetsxkbvariant)
    - [`targets.xkb.description`](targets-xkb.md#targetsxkbdescription)
    - [`targets.xkb.shortDescription`](targets-xkb.md#targetsxkbshortdescription)
    - [`targets.xkb.languages`](targets-xkb.md#targetsxkblanguages)
    - [`targets.xkb.characters`](targets-xkb.md#targetsxkbcharacters)
    - [`targets.xkb.keys`](targets-xkb.md#targetsxkbkeys)
      - [`targets.xkb.keys.*`](targets-xkb.md#targetsxkbkeys-each-value)
        - [`targets.xkb.keys.*.keyName`](targets-xkb.md#targetsxkbkeyskeyname)
        - [`targets.xkb.keys.*.type`](targets-xkb.md#targetsxkbkeystype)
    - [`targets.xkb.customTypes`](targets-xkb.md#targetsxkbcustomtypes)
    - [`targets.xkb.modifiers`](targets-xkb.md#targetsxkbmodifiers)
      - [`targets.xkb.modifiers.levelThree`](targets-xkb.md#targetsxkbmodifierslevelthree)
      - [`targets.xkb.modifiers.levelFive`](targets-xkb.md#targetsxkbmodifierslevelfive)
    - [`targets.xkb.deadKeys`](targets-xkb.md#targetsxkbdeadkeys)
      - [`targets.xkb.deadKeys.*`](targets-xkb.md#targetsxkbdeadkeys-each-value)
        - [`targets.xkb.deadKeys.*.keysym`](targets-xkb.md#targetsxkbdeadkeyskeysym)
    - [`targets.xkb.compose`](targets-xkb.md#targetsxkbcompose)
      - [`targets.xkb.compose.write`](targets-xkb.md#targetsxkbcomposewrite)
      - [`targets.xkb.compose.includeLocale`](targets-xkb.md#targetsxkbcomposeincludelocale)
    - [`targets.xkb.onLoss`](targets-xkb.md#targetsxkbonloss)
  - [`targets.android`](targets-android.md#targetsandroid)
    - [`targets.android.packageName`](targets-android.md#targetsandroidpackagename)
    - [`targets.android.label`](targets-android.md#targetsandroidlabel)
    - [`targets.android.layoutName`](targets-android.md#targetsandroidlayoutname)
    - [`targets.android.keyboardLocale`](targets-android.md#targetsandroidkeyboardlocale)
    - [`targets.android.keyboardLayoutType`](targets-android.md#targetsandroidkeyboardlayouttype)
    - [`targets.android.keys`](targets-android.md#targetsandroidkeys)
      - [`targets.android.keys.*`](targets-android.md#targetsandroidkeys-each-value)
        - [`targets.android.keys.*.keyCode`](targets-android.md#targetsandroidkeyskeycode)
        - [`targets.android.keys.*.scanCode`](targets-android.md#targetsandroidkeysscancode)
    - [`targets.android.deadKeys`](targets-android.md#targetsandroiddeadkeys)
      - [`targets.android.deadKeys.*`](targets-android.md#targetsandroiddeadkeys-each-value)
        - [`targets.android.deadKeys.*.accent`](targets-android.md#targetsandroiddeadkeysaccent)
    - [`targets.android.onLoss`](targets-android.md#targetsandroidonloss)
  - [`targets.androidime`](targets-androidime.md#targetsandroidime)
    - [`targets.androidime.packageName`](targets-androidime.md#targetsandroidimepackagename)
    - [`targets.androidime.language`](targets-androidime.md#targetsandroidimelanguage)
    - [`targets.androidime.physicalKeys`](targets-androidime.md#targetsandroidimephysicalkeys)
    - [`targets.androidime.returnKeyLabels`](targets-androidime.md#targetsandroidimereturnkeylabels)
    - [`targets.androidime.popupColumns`](targets-androidime.md#targetsandroidimepopupcolumns)
    - [`targets.androidime.systemRow`](targets-androidime.md#targetsandroidimesystemrow)
      - [`targets.androidime.systemRow[]`](targets-androidime.md#targetsandroidimesystemrow-each-item)
        - [`targets.androidime.systemRow[].keyId`](targets-androidime.md#targetsandroidimesystemrowkeyid)
    - [`targets.androidime.onLoss`](targets-androidime.md#targetsandroidimeonloss)
  - [`targets.ios`](targets-ios.md#targetsios)
    - [`targets.ios.language`](targets-ios.md#targetsioslanguage)
    - [`targets.ios.returnKeyLabels`](targets-ios.md#targetsiosreturnkeylabels)
    - [`targets.ios.popupColumns`](targets-ios.md#targetsiospopupcolumns)
    - [`targets.ios.systemRow`](targets-ios.md#targetsiossystemrow)
      - [`targets.ios.systemRow[]`](targets-ios.md#targetsiossystemrow-each-item)
        - [`targets.ios.systemRow[].keyId`](targets-ios.md#targetsiossystemrowkeyid)
    - [`targets.ios.onLoss`](targets-ios.md#targetsiosonloss)
  - [`targets.chromeos`](targets-chromeos.md#targetschromeos)
    - [`targets.chromeos.name`](targets-chromeos.md#targetschromeosname)
    - [`targets.chromeos.engineId`](targets-chromeos.md#targetschromeosengineid)
    - [`targets.chromeos.version`](targets-chromeos.md#targetschromeosversion)
    - [`targets.chromeos.language`](targets-chromeos.md#targetschromeoslanguage)
    - [`targets.chromeos.description`](targets-chromeos.md#targetschromeosdescription)
    - [`targets.chromeos.systemLayout`](targets-chromeos.md#targetschromeossystemlayout)
    - [`targets.chromeos.keys`](targets-chromeos.md#targetschromeoskeys)
      - [`targets.chromeos.keys.*`](targets-chromeos.md#targetschromeoskeys-each-value)
        - [`targets.chromeos.keys.*.code`](targets-chromeos.md#targetschromeoskeyscode)
    - [`targets.chromeos.onLoss`](targets-chromeos.md#targetschromeosonloss)
  - [`targets.keyman`](targets-keyman.md#targetskeyman)
    - [`targets.keyman.keyboardId`](targets-keyman.md#targetskeymankeyboardid)
    - [`targets.keyman.packageId`](targets-keyman.md#targetskeymanpackageid)
    - [`targets.keyman.name`](targets-keyman.md#targetskeymanname)
    - [`targets.keyman.version`](targets-keyman.md#targetskeymanversion)
    - [`targets.keyman.copyright`](targets-keyman.md#targetskeymancopyright)
    - [`targets.keyman.languages`](targets-keyman.md#targetskeymanlanguages)
    - [`targets.keyman.kmcVersion`](targets-keyman.md#targetskeymankmcversion)
    - [`targets.keyman.route`](targets-keyman.md#targetskeymanroute)
    - [`targets.keyman.onLoss`](targets-keyman.md#targetskeymanonloss)
  - [`targets.qmk`](targets-qmk.md#targetsqmk)
    - [`targets.qmk.keyboard`](targets-qmk.md#targetsqmkkeyboard)
    - [`targets.qmk.layout`](targets-qmk.md#targetsqmklayout)
    - [`targets.qmk.keymap`](targets-qmk.md#targetsqmkkeymap)
    - [`targets.qmk.keys`](targets-qmk.md#targetsqmkkeys)
      - [`targets.qmk.keys[]`](targets-qmk.md#targetsqmkkeys-each-item)
        - [`targets.qmk.keys[].position`](targets-qmk.md#targetsqmkkeysposition)
        - [`targets.qmk.keys[].matrix`](targets-qmk.md#targetsqmkkeysmatrix)
        - [`targets.qmk.keys[].keycode`](targets-qmk.md#targetsqmkkeyskeycode)
    - [`targets.qmk.matrix`](targets-qmk.md#targetsqmkmatrix)
      - [`targets.qmk.matrix.rows`](targets-qmk.md#targetsqmkmatrixrows)
      - [`targets.qmk.matrix.cols`](targets-qmk.md#targetsqmkmatrixcols)
    - [`targets.qmk.layers`](targets-qmk.md#targetsqmklayers)
    - [`targets.qmk.layerCount`](targets-qmk.md#targetsqmklayercount)
    - [`targets.qmk.onLoss`](targets-qmk.md#targetsqmkonloss)
  - [`targets.via`](targets-qmk.md#targetsvia)
    - [`targets.via.name`](targets-qmk.md#targetsvianame)
    - [`targets.via.vendorId`](targets-qmk.md#targetsviavendorid)
    - [`targets.via.productId`](targets-qmk.md#targetsviaproductid)
    - [`targets.via.onLoss`](targets-qmk.md#targetsviaonloss)
  - [`targets.vial`](targets-qmk.md#targetsvial)
    - [`targets.vial.uid`](targets-qmk.md#targetsvialuid)
    - [`targets.vial.layoutOptions`](targets-qmk.md#targetsviallayoutoptions)
    - [`targets.vial.onLoss`](targets-qmk.md#targetsvialonloss)
  - [`targets.kanata`](targets-kanata.md#targetskanata)
    - [`targets.kanata.keys`](targets-kanata.md#targetskanatakeys)
      - [`targets.kanata.keys.*`](targets-kanata.md#targetskanatakeys-each-value)
        - [`targets.kanata.keys.*.name`](targets-kanata.md#targetskanatakeysname)
    - [`targets.kanata.layers`](targets-kanata.md#targetskanatalayers)
    - [`targets.kanata.onLoss`](targets-kanata.md#targetskanataonloss)
  - [`targets.dof`](targets-dof.md#targetsdof)
    - [`targets.dof.board`](targets-dof.md#targetsdofboard)
      - [`targets.dof.board[]`](targets-dof.md#targetsdofboard-each-item)
    - [`targets.dof.boardKeys`](targets-dof.md#targetsdofboardkeys)
      - [`targets.dof.boardKeys[]`](targets-dof.md#targetsdofboardkeys-each-item)
        - [`targets.dof.boardKeys[][]`](targets-dof.md#targetsdofboardkeys-each-item-of-each-item)
    - [`targets.dof.anchor`](targets-dof.md#targetsdofanchor)
    - [`targets.dof.fingering`](targets-dof.md#targetsdoffingering)
    - [`targets.dof.languages`](targets-dof.md#targetsdoflanguages)
      - [`targets.dof.languages.*`](targets-dof.md#targetsdoflanguages-each-value)
    - [`targets.dof.keys`](targets-dof.md#targetsdofkeys)
      - [`targets.dof.keys.*`](targets-dof.md#targetsdofkeys-each-value)
        - [`targets.dof.keys.*.row`](targets-dof.md#targetsdofkeysrow)
        - [`targets.dof.keys.*.column`](targets-dof.md#targetsdofkeyscolumn)
    - [`targets.dof.year`](targets-dof.md#targetsdofyear)
    - [`targets.dof.link`](targets-dof.md#targetsdoflink)
    - [`targets.dof.onLoss`](targets-dof.md#targetsdofonloss)
  - [`targets.akl`](targets-akl.md#targetsakl)
    - [`targets.akl.board`](targets-akl.md#targetsaklboard)
      - [`targets.akl.board.alphaTopRow`](targets-akl.md#targetsaklboardalphatoprow)
      - [`targets.akl.board.isRowStaggered`](targets-akl.md#targetsaklboardisrowstaggered)
      - [`targets.akl.board.mirrorLeftRowStagger`](targets-akl.md#targetsaklboardmirrorleftrowstagger)
      - [`targets.akl.board.rowOrColumnStagger`](targets-akl.md#targetsaklboardroworcolumnstagger)
        - [`targets.akl.board.rowOrColumnStagger[]`](targets-akl.md#targetsaklboardroworcolumnstagger-each-item)
      - [`targets.akl.board.splitAngle`](targets-akl.md#targetsaklboardsplitangle)
    - [`targets.akl.keys`](targets-akl.md#targetsaklkeys)
      - [`targets.akl.keys.*`](targets-akl.md#targetsaklkeys-each-value)
        - [`targets.akl.keys.*.row`](targets-akl.md#targetsaklkeysrow)
        - [`targets.akl.keys.*.column`](targets-akl.md#targetsaklkeyscolumn)
    - [`targets.akl.onLoss`](targets-akl.md#targetsaklonloss)
  - [`targets.kbdgen`](targets-kbdgen.md#targetskbdgen)
    - [`targets.kbdgen.android`](targets-kbdgen.md#targetskbdgenandroid)
      - [`targets.kbdgen.android.packageId`](targets-kbdgen.md#targetskbdgenandroidpackageid)
    - [`targets.kbdgen.macos`](targets-kbdgen.md#targetskbdgenmacos)
      - [`targets.kbdgen.macos.packageId`](targets-kbdgen.md#targetskbdgenmacospackageid)
      - [`targets.kbdgen.macos.bundleName`](targets-kbdgen.md#targetskbdgenmacosbundlename)
      - [`targets.kbdgen.macos.version`](targets-kbdgen.md#targetskbdgenmacosversion)
    - [`targets.kbdgen.onLoss`](targets-kbdgen.md#targetskbdgenonloss)
  - [`targets.keyd`](targets-keyd.md#targetskeyd)
    - [`targets.keyd.ids`](targets-keyd.md#targetskeydids)
      - [`targets.keyd.ids[]`](targets-keyd.md#targetskeydids-each-item)
    - [`targets.keyd.name`](targets-keyd.md#targetskeydname)
    - [`targets.keyd.keys`](targets-keyd.md#targetskeydkeys)
      - [`targets.keyd.keys.*`](targets-keyd.md#targetskeydkeys-each-value)
        - [`targets.keyd.keys.*.name`](targets-keyd.md#targetskeydkeysname)
    - [`targets.keyd.capsLock`](targets-keyd.md#targetskeydcapslock)
    - [`targets.keyd.deadKeys`](targets-keyd.md#targetskeyddeadkeys)
    - [`targets.keyd.onLoss`](targets-keyd.md#targetskeydonloss)
- [`metadata`](metadata.md#metadata)
  - [`metadata.id`](metadata.md#metadataid)
  - [`metadata.locales`](metadata.md#metadatalocales)
    - [`metadata.locales[]`](metadata.md#metadatalocales-each-item)
  - [`metadata.name`](metadata.md#metadataname)
  - [`metadata.localizedNames`](metadata.md#metadatalocalizednames)
    - [`metadata.localizedNames.*`](metadata.md#metadatalocalizednames-each-value)
  - [`metadata.description`](metadata.md#metadatadescription)
  - [`metadata.authors`](metadata.md#metadataauthors)
    - [`metadata.authors[]`](metadata.md#metadataauthors-each-item)
      - [`metadata.authors[].name`](metadata.md#metadataauthorsname)
      - [`metadata.authors[].email`](metadata.md#metadataauthorsemail)
      - [`metadata.authors[].url`](metadata.md#metadataauthorsurl)
  - [`metadata.attribution`](metadata.md#metadataattribution)
  - [`metadata.layoutPattern`](metadata.md#metadatalayoutpattern)
  - [`metadata.indicator`](metadata.md#metadataindicator)
  - [`metadata.version`](metadata.md#metadataversion)
  - [`metadata.license`](metadata.md#metadatalicense)
  - [`metadata.copyright`](metadata.md#metadatacopyright)
  - [`metadata.organization`](metadata.md#metadataorganization)
  - [`metadata.draft`](metadata.md#metadatadraft)
  - [`metadata.provenance`](metadata.md#metadataprovenance)
    - [`metadata.provenance.source`](metadata.md#metadataprovenancesource)
    - [`metadata.provenance.format`](metadata.md#metadataprovenanceformat)
    - [`metadata.provenance.cldrConformsTo`](metadata.md#metadataprovenancecldrconformsto)
    - [`metadata.provenance.cldrImports`](metadata.md#metadataprovenancecldrimports)
      - [`metadata.provenance.cldrImports[]`](metadata.md#metadataprovenancecldrimports-each-item)
    - [`metadata.provenance.notes`](metadata.md#metadataprovenancenotes)
- [`settings`](settings.md#settings)
  - [`settings.normalization`](settings.md#settingsnormalization)
  - [`settings.capsLockFallback`](settings.md#settingscapslockfallback)
  - [`settings.capsLockOffBy`](settings.md#settingscapslockoffby)
  - [`settings.bidiMarksOnShiftBackspace`](settings.md#settingsbidimarksonshiftbackspace)
- [`positions`](positions-forms.md#positions)
  - [`positions.*`](positions-forms.md#positions-each-value)
    - [`positions.*.scanCode`](positions-forms.md#positionsscancode)
    - [`positions.*.numLock`](positions-forms.md#positionsnumlock)
    - [`positions.*.description`](positions-forms.md#positionsdescription)
    - [`positions.*.finger`](positions-forms.md#positionsfinger)
- [`forms`](positions-forms.md#forms)
  - [`forms.*`](positions-forms.md#forms-each-value)
    - [`forms.*.rows`](positions-forms.md#formsrows)
      - [`forms.*.rows[]`](positions-forms.md#formsrows-each-item)
    - [`forms.*.cldrSpecial`](positions-forms.md#formscldrspecial)
      - [`forms.*.cldrSpecial[]`](positions-forms.md#formscldrspecial-each-item)
- [`customModifiers`](modifiers.md#custommodifiers)
  - [`customModifiers.*`](modifiers.md#custommodifiers-each-value)
    - [`customModifiers.*.kind`](modifiers.md#custommodifierskind)
    - [`customModifiers.*.positions`](modifiers.md#custommodifierspositions)
    - [`customModifiers.*.fallback`](modifiers.md#custommodifiersfallback)
    - [`customModifiers.*.description`](modifiers.md#custommodifiersdescription)
- [`keys`](keys.md#keys)
  - [`keys.*`](keys.md#keys-each-value)
    - [`keys.*.output`](keys.md#keysoutput)
    - [`keys.*.deadKey`](keys.md#keysdeadkey)
    - [`keys.*.gap`](keys.md#keysgap)
    - [`keys.*.width`](keys.md#keyswidth)
    - [`keys.*.stretch`](keys.md#keysstretch)
    - [`keys.*.layerId`](keys.md#keyslayerid)
    - [`keys.*.flickId`](keys.md#keysflickid)
    - [`keys.*.longPressKeyIds`](keys.md#keyslongpresskeyids)
      - [`keys.*.longPressKeyIds[]`](keys.md#keyslongpresskeyids-each-item)
    - [`keys.*.longPressDefaultKeyId`](keys.md#keyslongpressdefaultkeyid)
    - [`keys.*.multiTapKeyIds`](keys.md#keysmultitapkeyids)
      - [`keys.*.multiTapKeyIds[]`](keys.md#keysmultitapkeyids-each-item)
    - [`keys.*.function`](keys.md#keysfunction)
    - [`keys.*.hint`](keys.md#keyshint)
- [`hardware`](hardware.md#hardware)
  - [`hardware.formId`](hardware.md#hardwareformid)
  - [`hardware.minDeviceWidth`](hardware.md#hardwaremindevicewidth)
  - [`hardware.layers`](hardware.md#hardwarelayers)
    - [`hardware.layers[]`](hardware.md#hardwarelayers-each-item)
      - [`hardware.layers[].id`](hardware.md#hardwarelayersid)
      - [`hardware.layers[].modifiers`](hardware.md#hardwarelayersmodifiers)
      - [`hardware.layers[].bindings`](hardware.md#hardwarelayersbindings)
        - [`hardware.layers[].bindings.*`](hardware.md#hardwarelayersbindings-each-value)
          - [`hardware.layers[].bindings.*.output`](hardware.md#hardwarelayersbindingsoutput)
          - [`hardware.layers[].bindings.*.key`](hardware.md#hardwarelayersbindingskey)
          - [`hardware.layers[].bindings.*.deadKey`](hardware.md#hardwarelayersbindingsdeadkey)
      - [`hardware.layers[].cldrSpecial`](hardware.md#hardwarelayerscldrspecial)
        - [`hardware.layers[].cldrSpecial[]`](hardware.md#hardwarelayerscldrspecial-each-item)
  - [`hardware.cldrSpecial`](hardware.md#hardwarecldrspecial)
    - [`hardware.cldrSpecial[]`](hardware.md#hardwarecldrspecial-each-item)
- [`touch`](touch.md#touch)
  - [`touch[]`](touch.md#touch-each-item)
    - [`touch[].minDeviceWidth`](touch.md#touchmindevicewidth)
    - [`touch[].layers`](touch.md#touchlayers)
      - [`touch[].layers[]`](touch.md#touchlayers-each-item)
        - [`touch[].layers[].id`](touch.md#touchlayersid)
        - [`touch[].layers[].modifiers`](touch.md#touchlayersmodifiers)
        - [`touch[].layers[].rows`](touch.md#touchlayersrows)
          - [`touch[].layers[].rows[]`](touch.md#touchlayersrows-each-item)
            - [`touch[].layers[].rows[][]`](touch.md#touchlayersrows-each-item-of-each-item)
        - [`touch[].layers[].cldrSpecial`](touch.md#touchlayerscldrspecial)
          - [`touch[].layers[].cldrSpecial[]`](touch.md#touchlayerscldrspecial-each-item)
        - [`touch[].layers[].rowHeights`](touch.md#touchlayersrowheights)
          - [`touch[].layers[].rowHeights[]`](touch.md#touchlayersrowheights-each-item)
        - [`touch[].layers[].returnLayerId`](touch.md#touchlayersreturnlayerid)
    - [`touch[].cldrSpecial`](touch.md#touchcldrspecial)
      - [`touch[].cldrSpecial[]`](touch.md#touchcldrspecial-each-item)
    - [`touch[].orientation`](touch.md#touchorientation)
    - [`touch[].deviceClass`](touch.md#touchdeviceclass)
    - [`touch[].systemRow`](touch.md#touchsystemrow)
- [`deadKeys`](dead-keys.md#deadkeys)
  - [`deadKeys.*`](dead-keys.md#deadkeys-each-value)
    - [`deadKeys.*.spacing`](dead-keys.md#deadkeysspacing)
    - [`deadKeys.*.name`](dead-keys.md#deadkeysname)
    - [`deadKeys.*.entries`](dead-keys.md#deadkeysentries)
      - [`deadKeys.*.entries[]`](dead-keys.md#deadkeysentries-each-item)
        - [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase)
        - [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult)
    - [`deadKeys.*.noMatch`](dead-keys.md#deadkeysnomatch)
    - [`deadKeys.*.display`](dead-keys.md#deadkeysdisplay)
- [`flicks`](gestures.md#flicks)
  - [`flicks.*`](gestures.md#flicks-each-value)
    - [`flicks.*.segments`](gestures.md#flickssegments)
      - [`flicks.*.segments[]`](gestures.md#flickssegments-each-item)
        - [`flicks.*.segments[].directions`](gestures.md#flickssegmentsdirections)
          - [`flicks.*.segments[].directions[]`](gestures.md#flickssegmentsdirections-each-item)
        - [`flicks.*.segments[].keyId`](gestures.md#flickssegmentskeyid)
    - [`flicks.*.cldrSpecial`](gestures.md#flickscldrspecial)
      - [`flicks.*.cldrSpecial[]`](gestures.md#flickscldrspecial-each-item)
- [`displays`](displays.md#displays)
  - [`displays.entries`](displays.md#displaysentries)
    - [`displays.entries[]`](displays.md#displaysentries-each-item)
      - [`displays.entries[].output`](displays.md#displaysentriesoutput)
      - [`displays.entries[].keyId`](displays.md#displaysentrieskeyid)
      - [`displays.entries[].display`](displays.md#displaysentriesdisplay)
  - [`displays.baseCharacter`](displays.md#displaysbasecharacter)
  - [`displays.cldrSpecial`](displays.md#displayscldrspecial)
    - [`displays.cldrSpecial[]`](displays.md#displayscldrspecial-each-item)
- [`variables`](variables-transforms.md#variables)
  - [`variables[]`](variables-transforms.md#variables-each-item)
    - [`variables[].id`](variables-transforms.md#variablesid)
    - [`variables[].type`](variables-transforms.md#variablestype)
    - [`variables[].value`](variables-transforms.md#variablesvalue)
- [`transforms`](variables-transforms.md#transforms)
  - [`transforms.simple`](variables-transforms.md#transformssimple)
    - [`transforms.simple[]`](variables-transforms.md#transformssimple-each-item)
  - [`transforms.backspace`](variables-transforms.md#transformsbackspace)
    - [`transforms.backspace[]`](variables-transforms.md#transformsbackspace-each-item)
  - [`transforms.cldrSpecial`](variables-transforms.md#transformscldrspecial)
    - [`transforms.cldrSpecial.simple`](variables-transforms.md#transformscldrspecialsimple)
      - [`transforms.cldrSpecial.simple[]`](variables-transforms.md#transformscldrspecialsimple-each-item)
    - [`transforms.cldrSpecial.backspace`](variables-transforms.md#transformscldrspecialbackspace)
      - [`transforms.cldrSpecial.backspace[]`](variables-transforms.md#transformscldrspecialbackspace-each-item)
- [`tests`](tests.md#tests)
  - [`tests[]`](tests.md#tests-each-item)
    - [`tests[].info`](tests.md#testsinfo)
      - [`tests[].info.name`](tests.md#testsinfoname)
      - [`tests[].info.author`](tests.md#testsinfoauthor)
      - [`tests[].info.keyboard`](tests.md#testsinfokeyboard)
    - [`tests[].repertoires`](tests.md#testsrepertoires)
      - [`tests[].repertoires[]`](tests.md#testsrepertoires-each-item)
        - [`tests[].repertoires[].name`](tests.md#testsrepertoiresname)
        - [`tests[].repertoires[].chars`](tests.md#testsrepertoireschars)
        - [`tests[].repertoires[].type`](tests.md#testsrepertoirestype)
    - [`tests[].suites`](tests.md#testssuites)
      - [`tests[].suites[]`](tests.md#testssuites-each-item)
        - [`tests[].suites[].name`](tests.md#testssuitesname)
        - [`tests[].suites[].tests`](tests.md#testssuitestests)
          - [`tests[].suites[].tests[]`](tests.md#testssuitestests-each-item)
            - [`tests[].suites[].tests[].name`](tests.md#testssuitestestsname)
            - [`tests[].suites[].tests[].startContext`](tests.md#testssuitestestsstartcontext)
            - [`tests[].suites[].tests[].steps`](tests.md#testssuitestestssteps)
              - [`tests[].suites[].tests[].steps[]`](tests.md#testssuitestestssteps-each-item)
                - [`tests[].suites[].tests[].steps[].keystroke`](tests.md#testssuitestestsstepskeystroke)
                  - [`tests[].suites[].tests[].steps[].keystroke.key`](tests.md#testssuitestestsstepskeystrokekey)
                  - [`tests[].suites[].tests[].steps[].keystroke.flick`](tests.md#testssuitestestsstepskeystrokeflick)
                    - [`tests[].suites[].tests[].steps[].keystroke.flick[]`](tests.md#testssuitestestsstepskeystrokeflick-each-item)
                  - [`tests[].suites[].tests[].steps[].keystroke.longPress`](tests.md#testssuitestestsstepskeystrokelongpress)
                  - [`tests[].suites[].tests[].steps[].keystroke.tapCount`](tests.md#testssuitestestsstepskeystroketapcount)
                  - [`tests[].suites[].tests[].steps[].keystroke.position`](tests.md#testssuitestestsstepskeystrokeposition)
                  - [`tests[].suites[].tests[].steps[].keystroke.modifiers`](tests.md#testssuitestestsstepskeystrokemodifiers)
                    - [`tests[].suites[].tests[].steps[].keystroke.modifiers[]`](tests.md#testssuitestestsstepskeystrokemodifiers-each-item)
                  - [`tests[].suites[].tests[].steps[].keystroke.locks`](tests.md#testssuitestestsstepskeystrokelocks)
                    - [`tests[].suites[].tests[].steps[].keystroke.locks[]`](tests.md#testssuitestestsstepskeystrokelocks-each-item)
                - [`tests[].suites[].tests[].steps[].emit`](tests.md#testssuitestestsstepsemit)
                - [`tests[].suites[].tests[].steps[].backspace`](tests.md#testssuitestestsstepsbackspace)
                - [`tests[].suites[].tests[].steps[].check`](tests.md#testssuitestestsstepscheck)
            - [`tests[].suites[].tests[].cldrSpecial`](tests.md#testssuitestestscldrspecial)
              - [`tests[].suites[].tests[].cldrSpecial[]`](tests.md#testssuitestestscldrspecial-each-item)
        - [`tests[].suites[].cldrSpecial`](tests.md#testssuitescldrspecial)
          - [`tests[].suites[].cldrSpecial[]`](tests.md#testssuitescldrspecial-each-item)
    - [`tests[].cldrSpecial`](tests.md#testscldrspecial)
      - [`tests[].cldrSpecial[]`](tests.md#testscldrspecial-each-item)
- [`hostLayout`](targets-qmk.md#hostlayout)
  - [`hostLayout.name`](targets-qmk.md#hostlayoutname)
  - [`hostLayout.characters`](targets-qmk.md#hostlayoutcharacters)
    - [`hostLayout.characters.*`](targets-qmk.md#hostlayoutcharacters-each-value)
      - [`hostLayout.characters.*.position`](targets-qmk.md#hostlayoutcharactersposition)
      - [`hostLayout.characters.*.modifiers`](targets-qmk.md#hostlayoutcharactersmodifiers)
- [`onLoss`](on-loss.md#onloss)
- [`extensions`](extensions.md#extensions)
- [`cldrSpecial`](extensions.md#cldrspecial)
  - [`cldrSpecial[]`](extensions.md#cldrspecial-each-item)

## Types

- [`Pattern` type](variables-transforms.md#pattern-type)
- [`TransformGroup` type](variables-transforms.md#transformgroup-type)
  - [`TransformGroup.transforms`](variables-transforms.md#transformgrouptransforms)
    - [`TransformGroup.transforms[]`](variables-transforms.md#transformgrouptransforms-each-item)
      - [`TransformGroup.transforms[].from`](variables-transforms.md#transformgrouptransformsfrom)
      - [`TransformGroup.transforms[].to`](variables-transforms.md#transformgrouptransformsto)
  - [`TransformGroup.cldrSpecial`](variables-transforms.md#transformgroupcldrspecial)
    - [`TransformGroup.cldrSpecial[]`](variables-transforms.md#transformgroupcldrspecial-each-item)
- [`ReorderGroup` type](variables-transforms.md#reordergroup-type)
  - [`ReorderGroup.reorders`](variables-transforms.md#reordergroupreorders)
    - [`ReorderGroup.reorders[]`](variables-transforms.md#reordergroupreorders-each-item)
      - [`ReorderGroup.reorders[].from`](variables-transforms.md#reordergroupreordersfrom)
      - [`ReorderGroup.reorders[].before`](variables-transforms.md#reordergroupreordersbefore)
      - [`ReorderGroup.reorders[].order`](variables-transforms.md#reordergroupreordersorder)
      - [`ReorderGroup.reorders[].tertiary`](variables-transforms.md#reordergroupreorderstertiary)
      - [`ReorderGroup.reorders[].tertiaryBase`](variables-transforms.md#reordergroupreorderstertiarybase)
      - [`ReorderGroup.reorders[].preBase`](variables-transforms.md#reordergroupreordersprebase)
  - [`ReorderGroup.cldrSpecial`](variables-transforms.md#reordergroupcldrspecial)
    - [`ReorderGroup.cldrSpecial[]`](variables-transforms.md#reordergroupcldrspecial-each-item)
- [`LangIdText` type](targets-windows.md#langidtext-type)
- [`Version4` type](targets-windows.md#version4-type)
- [`Policy` type](on-loss.md#policy-type)
- [`OnLoss` type](on-loss.md#onloss-type)
  - [`OnLoss.default`](on-loss.md#onlossdefault)
  - [`OnLoss.kinds`](on-loss.md#onlosskinds)
- [`Text` type](types.md#text-type)
- [`PositionId` type](types.md#positionid-type)
- [`Id` type](types.md#id-type)
- [`VariableId` type](types.md#variableid-type)
- [`MarkedText` type](types.md#markedtext-type)
  - [`MarkedText[]`](types.md#markedtext-each-item)
    - [`MarkedText[].marker`](types.md#markedtextmarker)
    - [`MarkedText[].variable`](types.md#markedtextvariable)
- [`ModifierSet` type](types.md#modifierset-type)
  - [`ModifierSet[]`](types.md#modifierset-each-item)
- [`Modifiers` type](types.md#modifiers-type)
- [`CodeUnits` type](types.md#codeunits-type)
  - [`CodeUnits.utf16`](types.md#codeunitsutf16)
    - [`CodeUnits.utf16[]`](types.md#codeunitsutf16-each-item)
- [`TextOrUnits` type](types.md#textorunits-type)
- [`DeadKeyRef` type](types.md#deadkeyref-type)
  - [`DeadKeyRef.deadKey`](types.md#deadkeyrefdeadkey)
- [`RemapLayer` type](types.md#remaplayer-type)
  - [`RemapLayer.modifiers`](types.md#remaplayermodifiers)
  - [`RemapLayer.keys`](types.md#remaplayerkeys)

## Fields

### `$schema`

The URL of the schema the file follows, informative; SHOULD be the $id of the version kbl names.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §1.1 Versions](../SPEC.md#11-versions), [SPEC §3 Top level](../SPEC.md#3-top-level)

The URL of the JSON Schema the file follows. Informative: readers go by `kbl`. When present it SHOULD be the `$id` of the version `kbl` names: for 0.13 `https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json`, for 0.12 `https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json`.

**Example**

```json
"https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json"
```

### `kbl`

The format version, "0.13".

- **Type:** `"0.13"`
- **Required:** yes
- **Specification:** [SPEC §1.1 Versions](../SPEC.md#11-versions)

The format version of the file, `"0.13"`. Required. A reader rejects a file whose version it does not implement. It never guesses. 0.13 is 0.12 with the output `targets.keyd` and its loss kinds (SPEC §1.1): a 0.12 file becomes a 0.13 file by changing `kbl` to `"0.13"` and `$schema` to the 0.13 `$id`, and means what it meant. A file that uses nothing new in 0.13 may stay a 0.12 file.

**Example**

```json
"0.13"
```

**Invalid examples**

Rejected: the 0.13 schema reads only 0.13 files; a 0.12 file is checked against the 0.12 schema.

```json
"0.12"
```

Rejected: kbl is a string.

```json
0.13
```

### `targets`

The outputs added to the file (SPEC §16): one member per output. An output can be built or written only when its member is present ({} = added with the default rules).

- **Type:** object
- **Required:** no
- **Members:** [`windows`](targets-windows.md#targetswindows), [`klc`](targets-klc.md#targetsklc), [`cldr`](targets-cldr.md#targetscldr), [`macos`](targets-macos.md#targetsmacos), [`xkb`](targets-xkb.md#targetsxkb), [`android`](targets-android.md#targetsandroid), [`androidime`](targets-androidime.md#targetsandroidime), [`ios`](targets-ios.md#targetsios), [`chromeos`](targets-chromeos.md#targetschromeos), [`keyman`](targets-keyman.md#targetskeyman), [`qmk`](targets-qmk.md#targetsqmk), [`via`](targets-qmk.md#targetsvia), [`vial`](targets-qmk.md#targetsvial), [`kanata`](targets-kanata.md#targetskanata), [`dof`](targets-dof.md#targetsdof), [`akl`](targets-akl.md#targetsakl), [`kbdgen`](targets-kbdgen.md#targetskbdgen), [`keyd`](targets-keyd.md#targetskeyd)
- **Specification:** [SPEC §16 targets](../SPEC.md#16-targets), [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy)

One member per output: the build targets `windows`, `macos`, `xkb`, `android`, `androidime`, `ios`, `chromeos`, `keyman`, `qmk`, `kanata`, `keyd` and the formats `klc`, `cldr`, `via`, `vial`, `dof`, `akl`, `kbdgen`. An output is **added** when its member is present, and only an added output can be built or written: any other is refused as `target.notAdded` (fatal; the way through is to add the member). `{}` adds an output with its default rules. Each output is a translation of the core that loses what the output cannot express. Its member holds the settings only that output needs. Where a member is silent, the output's default rules apply, and each use of one is reported as `<target>Default.<rule>` (accept by default). **Pinning** writes those defaults into the file (`yakbd pin`). An output's own `onLoss` is looked up before the file-wide `onLoss` (SPEC §17.2).

**Examples**

```json
{ "windows": { "registration": { "langId": "0438" } } }
```

```json
{ "macos": {}, "xkb": {} }
```

```json
{
  "windows": { "dllName": "kbldoc", "registration": { "langId": "0438" } },
  "klc": { "versionLine": "1.0" },
  "cldr": { "conformsTo": 45 }
}
```

**Invalid examples**

Rejected: Unknown target: the members are the outputs of SPEC §16..

```json
{ "notATarget": {} }
```

Rejected: The host table is shared data at the top level, not an output..

```json
{ "hostLayout": { "characters": {} } }
```

Rejected: Target names are lower case..

```json
{ "Windows": { "registration": { "langId": "0438" } } }
```
