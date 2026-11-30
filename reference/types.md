# Shared types

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §2 Text values](../SPEC.md#2-text-values)) is the normative text: where the two differ, the specification wins.

The value types used on several pages: text, identifiers, modifier sets, and the like.

## Types

### `Text` type

Text (SPEC §2.1): a JSON string of Unicode scalar values; no lone surrogates.

- **Type:** string
- **Used by:** [`metadata.name`](metadata.md#metadataname), [`metadata.localizedNames`](metadata.md#metadatalocalizednames), [`metadata.description`](metadata.md#metadatadescription), [`metadata.authors[].name`](metadata.md#metadataauthorsname), [`metadata.attribution`](metadata.md#metadataattribution), [`metadata.copyright`](metadata.md#metadatacopyright), [`metadata.organization`](metadata.md#metadataorganization), [`metadata.provenance.notes`](metadata.md#metadataprovenancenotes), [`positions.*.name`](positions-forms.md#positionsname), [`positions.*.description`](positions-forms.md#positionsdescription), [`customModifiers.*.description`](modifiers.md#custommodifiersdescription), [`keys.*.hint`](keys.md#keyshint), [`deadKeys.*.name`](dead-keys.md#deadkeysname), [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`displays.baseCharacter`](displays.md#displaysbasecharacter), [`tests[].info.author`](tests.md#testsinfoauthor), [`tests[].suites[].tests[].startContext`](tests.md#testssuitestestsstartcontext), [`tests[].suites[].tests[].steps[].emit`](tests.md#testssuitestestsstepsemit), [`tests[].suites[].tests[].steps[].check`](tests.md#testssuitestestsstepscheck), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells), [`targets.windows.versionInfo.companyName`](targets-windows.md#targetswindowsversioninfocompanyname), [`targets.windows.versionInfo.legalCopyright`](targets-windows.md#targetswindowsversioninfolegalcopyright), [`targets.windows.versionInfo.fileDescription`](targets-windows.md#targetswindowsversioninfofiledescription), [`targets.windows.registration.layoutText`](targets-windows.md#targetswindowsregistrationlayouttext), [`targets.windows.registration.customLanguageName`](targets-windows.md#targetswindowsregistrationcustomlanguagename), [`targets.windows.install.productName`](targets-windows.md#targetswindowsinstallproductname), [`targets.windows.install.publisher`](targets-windows.md#targetswindowsinstallpublisher), [`LangIdText`](targets-windows.md#langidtext-type), [`targets.macos.localizedNames`](targets-macos.md#targetsmacoslocalizednames), [`targets.xkb.description`](targets-xkb.md#targetsxkbdescription), [`targets.android.label`](targets-android.md#targetsandroidlabel), [`targets.androidime.returnKeyLabels`](targets-androidime.md#targetsandroidimereturnkeylabels), [`targets.ios.returnKeyLabels`](targets-ios.md#targetsiosreturnkeylabels), [`MarkedText`](#markedtext-type), [`MarkedText[]`](#markedtext-each-item), [`TextOrUnits`](#textorunits-type)

### `PositionId` type

A position id (SPEC §2.5, §6.1); W3C UI Events code values are recommended.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]{0,63}$`
- **Used by:** [`positions`](positions-forms.md#positions), [`forms.*.rows`](positions-forms.md#formsrows), [`forms.*.rows[]`](positions-forms.md#formsrows-each-item), [`customModifiers.*.positions`](modifiers.md#custommodifierspositions), [`hardware.layers[].bindings`](hardware.md#hardwarelayersbindings), [`tests[].suites[].tests[].steps[].keystroke.position`](tests.md#testssuitestestsstepskeystrokeposition), [`targets.windows.keys`](targets-windows.md#targetswindowskeys), [`targets.windows.tables[].rows`](targets-windows.md#targetswindowstablesrows), [`targets.windows.tables[].rows[]`](targets-windows.md#targetswindowstablesrows-each-item), [`targets.macos.keys`](targets-macos.md#targetsmacoskeys), [`targets.xkb.keys`](targets-xkb.md#targetsxkbkeys), [`targets.android.keys`](targets-android.md#targetsandroidkeys), [`targets.chromeos.keys`](targets-chromeos.md#targetschromeoskeys)
- **Specification:** [SPEC §2.5 Identifiers](../SPEC.md#25-identifiers), [SPEC §6.1 positions](../SPEC.md#61-positions)

**Examples**

```json
"KeyA"
```

```json
"IntlBackslash"
```

```json
"Numpad7"
```

**Invalid example**

Rejected: a position id starts with a letter.

```json
"1Key"
```

### `Id` type

A KeyId, FlickId, LayerId, DeadKeyId, MarkerId or FormId (SPEC §2.5).

- **Type:** string
- **Rules:** matches `^[^\s,]{1,64}$`
- **Used by:** [`forms`](positions-forms.md#forms), [`keys`](keys.md#keys), [`keys.*.deadKey`](keys.md#keysdeadkey), [`keys.*.layerId`](keys.md#keyslayerid), [`keys.*.flickId`](keys.md#keysflickid), [`keys.*.longPressKeyIds`](keys.md#keyslongpresskeyids), [`keys.*.longPressDefaultKeyId`](keys.md#keyslongpressdefaultkeyid), [`keys.*.multiTapKeyIds`](keys.md#keysmultitapkeyids), [`hardware.formId`](hardware.md#hardwareformid), [`hardware.layers[].id`](hardware.md#hardwarelayersid), [`hardware.layers[].bindings.*.key`](hardware.md#hardwarelayersbindingskey), [`hardware.layers[].bindings.*.deadKey`](hardware.md#hardwarelayersbindingsdeadkey), [`touch[].layers[].id`](touch.md#touchlayersid), [`touch[].layers[].rows`](touch.md#touchlayersrows), [`touch[].layers[].rows[]`](touch.md#touchlayersrows-each-item), [`touch[].layers[].returnLayerId`](touch.md#touchlayersreturnlayerid), [`deadKeys`](dead-keys.md#deadkeys), [`flicks`](gestures.md#flicks), [`flicks.*.segments[].keyId`](gestures.md#flickssegmentskeyid), [`displays.entries[].keyId`](displays.md#displaysentrieskeyid), [`tests[].suites[].tests[].steps[].keystroke.key`](tests.md#testssuitestestsstepskeystrokekey), [`targets.android.deadKeys`](targets-android.md#targetsandroiddeadkeys), [`targets.androidime.systemRow[].keyId`](targets-androidime.md#targetsandroidimesystemrowkeyid), [`targets.ios.systemRow[].keyId`](targets-ios.md#targetsiossystemrowkeyid), [`MarkedText[].marker`](#markedtextmarker), [`DeadKeyRef.deadKey`](#deadkeyrefdeadkey)

### `VariableId` type

A variable id (SPEC §13.1).

- **Type:** string
- **Rules:** matches `^[0-9A-Za-z_]{1,32}$`
- **Used by:** [`variables[].id`](variables-transforms.md#variablesid), [`MarkedText[].variable`](#markedtextvariable)

### `MarkedText` type

MarkedText (SPEC §2.3): a Text, or an array of Texts, markers and string variables.

- **Type:** [`Text`](#text-type) or array of ([`Text`](#text-type) or object with `marker` or object with `variable`)
- **One of:**
  - [`Text`](#text-type)
  - array of ([`Text`](#text-type) or object with `marker` or object with `variable`); at least 1 item — Items concatenated in order.
- **Members:** [`MarkedText[]`](#markedtext-each-item)
- **Used by:** [`keys.*.output`](keys.md#keysoutput), [`hardware.layers[].bindings.*.output`](hardware.md#hardwarelayersbindingsoutput), [`deadKeys.*.display`](dead-keys.md#deadkeysdisplay), [`displays.entries[].output`](displays.md#displaysentriesoutput), [`displays.entries[].display`](displays.md#displaysentriesdisplay)

### `MarkedText[]` (each item)

One item.

- **Type:** [`Text`](#text-type) or object with `marker` or object with `variable`
- **One of:**
  - [`Text`](#text-type)
  - object with `marker` — A CLDR marker (SPEC §13.3).
  - object with `variable` — The value of a string variable (SPEC §13.1).
- **Members:** [`MarkedText[].marker`](#markedtextmarker), [`MarkedText[].variable`](#markedtextvariable)

### `MarkedText[].marker`

The marker id.

- **Type:** [`Id`](#id-type)
- **Required:** yes

### `MarkedText[].variable`

The variable id.

- **Type:** [`VariableId`](#variableid-type)
- **Required:** yes

### `Modifiers` type

The modifier sets a layer serves (CLDR's comma-separated layer/@modifiers).

- **Type:** array of array of string
- **Rules:** at least 1 item
- **Members:** [`Modifiers[]`](#modifiers-each-item)
- **Used by:** [`hardware.layers[].modifiers`](hardware.md#hardwarelayersmodifiers), [`touch[].layers[].modifiers`](touch.md#touchlayersmodifiers)

### `Modifiers[]` (each item)

A modifier set (SPEC §7.1): components active together; [] means none, ["other"] means no other layer matches.

- **Type:** array of string
- **Rules:** no item twice; each item matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Items:** string — A modifier component: shift, ctrl, ctrlL, ctrlR, alt, altL, altR, caps, other, or a name declared in customModifiers (SPEC §7).

### `CodeUnits` type

CodeUnits (SPEC §2.2): exact UTF-16 code units, for values a Text cannot hold (Windows).

- **Type:** object with `utf16`
- **Members:** [`CodeUnits.utf16`](#codeunitsutf16)
- **Used by:** [`hardware.layers[].bindings`](hardware.md#hardwarelayersbindings), [`hardware.layers[].bindings.*`](hardware.md#hardwarelayersbindings-each-value), [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells), [`TextOrUnits`](#textorunits-type)

### `CodeUnits.utf16`

The UTF-16 code units, each four hex digits.

- **Type:** array of string
- **Rules:** at least 1 item; each item matches `^[0-9A-Fa-f]{4}$`
- **Required:** yes
- **Items:** string — One UTF-16 code unit.

### `TextOrUnits` type

A Text or a CodeUnits value.

- **Type:** [`Text`](#text-type) or [`CodeUnits`](#codeunits-type)
- **One of:**
  - [`Text`](#text-type)
  - [`CodeUnits`](#codeunits-type)
- **Used by:** [`deadKeys.*.spacing`](dead-keys.md#deadkeysspacing), [`targets.windows.deadKeys.*.character`](targets-windows.md#targetswindowsdeadkeyscharacter)

### `DeadKeyRef` type

Another dead key.

- **Type:** object with `deadKey`
- **Members:** [`DeadKeyRef.deadKey`](#deadkeyrefdeadkey)
- **Used by:** [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells)

### `DeadKeyRef.deadKey`

The DeadKeyId.

- **Type:** [`Id`](#id-type)
- **Required:** yes
