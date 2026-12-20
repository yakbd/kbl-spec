# Shared types

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §2 Text values](../SPEC.md#2-text-values)) is the normative text: where the two differ, the specification wins.

The value types used on several pages: text, identifiers, modifier sets, and the like.

## Types

### `Text` type

Text (SPEC §2.1): a JSON string of Unicode scalar values; no lone surrogates.

- **Type:** string
- **Used by:** [`metadata.name`](metadata.md#metadataname), [`metadata.localizedNames`](metadata.md#metadatalocalizednames), [`metadata.localizedNames.*`](metadata.md#metadatalocalizednames-each-value), [`metadata.description`](metadata.md#metadatadescription), [`metadata.authors[].name`](metadata.md#metadataauthorsname), [`metadata.attribution`](metadata.md#metadataattribution), [`metadata.copyright`](metadata.md#metadatacopyright), [`metadata.organization`](metadata.md#metadataorganization), [`metadata.provenance.notes`](metadata.md#metadataprovenancenotes), [`positions.*.description`](positions-forms.md#positionsdescription), [`customModifiers.*.description`](modifiers.md#custommodifiersdescription), [`keys.*.hint`](keys.md#keyshint), [`deadKeys.*.name`](dead-keys.md#deadkeysname), [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`displays.baseCharacter`](displays.md#displaysbasecharacter), [`tests[].info.author`](tests.md#testsinfoauthor), [`tests[].suites[].tests[].startContext`](tests.md#testssuitestestsstartcontext), [`tests[].suites[].tests[].steps[].emit`](tests.md#testssuitestestsstepsemit), [`tests[].suites[].tests[].steps[].check`](tests.md#testssuitestestsstepscheck), [`targets.windows.keys.*.name`](targets-windows.md#targetswindowskeysname), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells), [`targets.windows.extraRows[].cells[]`](targets-windows.md#targetswindowsextrarowscells-each-item), [`targets.windows.versionInfo.companyName`](targets-windows.md#targetswindowsversioninfocompanyname), [`targets.windows.versionInfo.legalCopyright`](targets-windows.md#targetswindowsversioninfolegalcopyright), [`targets.windows.versionInfo.fileDescription`](targets-windows.md#targetswindowsversioninfofiledescription), [`targets.windows.registration.layoutText`](targets-windows.md#targetswindowsregistrationlayouttext), [`targets.windows.registration.customLanguageName`](targets-windows.md#targetswindowsregistrationcustomlanguagename), [`targets.windows.install.productName`](targets-windows.md#targetswindowsinstallproductname), [`targets.windows.install.publisher`](targets-windows.md#targetswindowsinstallpublisher), [`LangIdText`](targets-windows.md#langidtext-type), [`targets.macos.localizedNames`](targets-macos.md#targetsmacoslocalizednames), [`targets.xkb.description`](targets-xkb.md#targetsxkbdescription), [`targets.android.label`](targets-android.md#targetsandroidlabel), [`targets.androidime.returnKeyLabels`](targets-androidime.md#targetsandroidimereturnkeylabels), [`targets.ios.returnKeyLabels`](targets-ios.md#targetsiosreturnkeylabels), [`MarkedText`](#markedtext-type), [`MarkedText[]`](#markedtext-each-item), [`TextOrUnits`](#textorunits-type)
- **Specification:** [SPEC §2.1 Text](../SPEC.md#21-text)

A JSON string holding Unicode scalar values. It must not contain a lone surrogate (an unpaired `\uD800`–`\uDFFF` escape): many JSON readers silently replace one by U+FFFD. Control characters, U+0000 and noncharacters are allowed, written with JSON escapes. A Text has no escape syntax of its own: `\` and `$` are ordinary characters (unlike a Pattern). A value a Text cannot hold is written as CodeUnits.

**Examples**

```json
"é"
```

```json
"ß"
```

```json
"\u0000"
```

**Invalid example**

Rejected: a Text is a JSON string, not a code point number.

```json
233
```

### `PositionId` type

A position id (SPEC §2.5, §6.1): a letter, then up to 63 letters, digits or _; W3C UI Events code values are recommended.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]{0,63}$`
- **Used by:** [`positions`](positions-forms.md#positions), [`forms.*.rows`](positions-forms.md#formsrows), [`forms.*.rows[]`](positions-forms.md#formsrows-each-item), [`customModifiers.*.positions`](modifiers.md#custommodifierspositions), [`hardware.layers[].bindings`](hardware.md#hardwarelayersbindings), [`tests[].suites[].tests[].steps[].keystroke.position`](tests.md#testssuitestestsstepskeystrokeposition), [`targets.windows.keys`](targets-windows.md#targetswindowskeys), [`targets.windows.tables[].rows`](targets-windows.md#targetswindowstablesrows), [`targets.windows.tables[].rows[]`](targets-windows.md#targetswindowstablesrows-each-item), [`targets.macos.keys`](targets-macos.md#targetsmacoskeys), [`targets.xkb.keys`](targets-xkb.md#targetsxkbkeys), [`targets.android.keys`](targets-android.md#targetsandroidkeys), [`targets.chromeos.keys`](targets-chromeos.md#targetschromeoskeys), [`targets.qmk.keys[].position`](targets-qmk.md#targetsqmkkeysposition), [`targets.kanata.keys`](targets-kanata.md#targetskanatakeys), [`targets.keyd.keys`](targets-keyd.md#targetskeydkeys), [`targets.dof.keys`](targets-dof.md#targetsdofkeys), [`targets.akl.keys`](targets-akl.md#targetsaklkeys), [`RemapLayer.keys`](#remaplayerkeys)
- **Specification:** [SPEC §2.5 Identifiers](../SPEC.md#25-identifiers), [SPEC §6.1 positions](../SPEC.md#61-positions)

The name of a physical key: an ASCII letter, then up to 63 ASCII letters, digits or underscores. The W3C UI Events `KeyboardEvent.code` values (`KeyA`, `Digit1`, `IntlBackslash`, …; SPEC Appendix A) are recommended, and every target's position table uses them. Other names are allowed. Position names are the format's one way to name a physical key.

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

**Invalid examples**

Rejected: a position id starts with a letter.

```json
"1Key"
```

Rejected: a position id has letters, digits and _ only.

```json
"Key-A"
```

### `Id` type

A KeyId, FlickId, LayerId, DeadKeyId, MarkerId or FormId (SPEC §2.5): 1–64 characters, no blank, no comma.

- **Type:** string
- **Rules:** matches `^[^\s,]{1,64}$`
- **Used by:** [`forms`](positions-forms.md#forms), [`keys`](keys.md#keys), [`keys.*.deadKey`](keys.md#keysdeadkey), [`keys.*.layerId`](keys.md#keyslayerid), [`keys.*.flickId`](keys.md#keysflickid), [`keys.*.longPressKeyIds`](keys.md#keyslongpresskeyids), [`keys.*.longPressKeyIds[]`](keys.md#keyslongpresskeyids-each-item), [`keys.*.longPressDefaultKeyId`](keys.md#keyslongpressdefaultkeyid), [`keys.*.multiTapKeyIds`](keys.md#keysmultitapkeyids), [`keys.*.multiTapKeyIds[]`](keys.md#keysmultitapkeyids-each-item), [`hardware.formId`](hardware.md#hardwareformid), [`hardware.layers[].id`](hardware.md#hardwarelayersid), [`hardware.layers[].bindings.*.key`](hardware.md#hardwarelayersbindingskey), [`hardware.layers[].bindings.*.deadKey`](hardware.md#hardwarelayersbindingsdeadkey), [`touch[].layers[].id`](touch.md#touchlayersid), [`touch[].layers[].rows`](touch.md#touchlayersrows), [`touch[].layers[].rows[]`](touch.md#touchlayersrows-each-item), [`touch[].layers[].rows[][]`](touch.md#touchlayersrows-each-item-of-each-item), [`touch[].layers[].returnLayerId`](touch.md#touchlayersreturnlayerid), [`deadKeys`](dead-keys.md#deadkeys), [`flicks`](gestures.md#flicks), [`flicks.*.segments[].keyId`](gestures.md#flickssegmentskeyid), [`displays.entries[].keyId`](displays.md#displaysentrieskeyid), [`tests[].suites[].tests[].steps[].keystroke.key`](tests.md#testssuitestestsstepskeystrokekey), [`targets.windows.deadKeys`](targets-windows.md#targetswindowsdeadkeys), [`targets.macos.deadKeys`](targets-macos.md#targetsmacosdeadkeys), [`targets.xkb.deadKeys`](targets-xkb.md#targetsxkbdeadkeys), [`targets.android.deadKeys`](targets-android.md#targetsandroiddeadkeys), [`targets.androidime.systemRow[].keyId`](targets-androidime.md#targetsandroidimesystemrowkeyid), [`targets.ios.systemRow[].keyId`](targets-ios.md#targetsiossystemrowkeyid), [`targets.keyd.deadKeys`](targets-keyd.md#targetskeyddeadkeys), [`MarkedText[].marker`](#markedtextmarker), [`DeadKeyRef.deadKey`](#deadkeyrefdeadkey)
- **Specification:** [SPEC §2.5 Identifiers](../SPEC.md#25-identifiers)

The identifier of a key, flick, layer, dead key, marker or form: 1 to 64 characters, none of them white space or a comma (CLDR uses XML NMTOKENs; any such token is accepted). Where an id refers to something, it must be defined, or be an implied key (SPEC §8), or SPEC §19 reports `general.unresolvedReference`.

**Examples**

```json
"acute"
```

```json
"a-acute"
```

```json
"shift"
```

```json
"ü"
```

**Invalid examples**

Rejected: an id contains no white space.

```json
"dead acute"
```

Rejected: an id contains no comma.

```json
"a,b"
```

Rejected: an id has at least one character.

```json
""
```

### `VariableId` type

A variable id (SPEC §13.1): 1–32 ASCII letters, digits or underscores, as CLDR.

- **Type:** string
- **Rules:** matches `^[0-9A-Za-z_]{1,32}$`
- **Used by:** [`variables[].id`](variables-transforms.md#variablesid), [`MarkedText[].variable`](#markedtextvariable)
- **Specification:** [SPEC §2.5 Identifiers](../SPEC.md#25-identifiers), [SPEC §13.1 variables](../SPEC.md#131-variables)

The id of a CLDR variable: 1 to 32 ASCII letters, digits or underscores. Ids are unique across all variable types (`general.duplicateVariableId`), and a use must name a defined variable (`general.unresolvedReference`).

**Examples**

```json
"vowels"
```

```json
"virama"
```

```json
"c_1"
```

**Invalid examples**

Rejected: a variable id has no hyphen: letters, digits and _ only.

```json
"dead-key"
```

Rejected: a variable id is ASCII only.

```json
"é"
```

### `MarkedText` type

MarkedText (SPEC §2.3): a Text, or an array of Texts, markers and string variables.

- **Type:** [`Text`](#text-type) or array of ([`Text`](#text-type) or object with `marker` or object with `variable`)
- **One of:**
  - [`Text`](#text-type)
  - array of ([`Text`](#text-type) or object with `marker` or object with `variable`); at least 1 item — Items concatenated in order; at least one.
- **Each item:** [`[]`](#markedtext-each-item)
- **Used by:** [`keys.*.output`](keys.md#keysoutput), [`hardware.layers[].bindings.*.output`](hardware.md#hardwarelayersbindingsoutput), [`deadKeys.*.display`](dead-keys.md#deadkeysdisplay), [`displays.entries[].output`](displays.md#displaysentriesoutput), [`displays.entries[].display`](displays.md#displaysentriesdisplay)
- **Specification:** [SPEC §2.3 MarkedText](../SPEC.md#23-markedtext)

A Text, or an array whose items are Texts, markers `{"marker": id}` (SPEC §13.3) and string variables `{"variable": id}` (SPEC §13.1), concatenated in order. The array form exists because CLDR allows markers and variables inside key outputs and displays. An array of only Texts equals their concatenation, so write the plain Text instead.

**Examples**

```json
"é"
```

```json
["e", { "marker": "acute" }]
```

```json
[{ "variable": "virama" }]
```

*as array of (Text or object with `marker` or object with `variable`):*

```json
["a", { "marker": "acute" }]
```

**Invalid examples**

Rejected: the array form has at least one item; the array form has at least one item; write "" for no text.

```json
[]
```

Rejected: a variable id has letters, digits and _ only.

```json
[{ "variable": "dead-key" }]
```

Rejected: an item is a Text, a marker or a variable, one at a time.

```json
[{ "marker": "m", "variable": "v" }]
```

### `MarkedText[]` (each item)

One item: literal Text, a marker or a string variable.

- **Type:** [`Text`](#text-type) or object with `marker` or object with `variable`
- **One of:**
  - [`Text`](#text-type)
  - object with `marker` — A CLDR marker (SPEC §13.3): an invisible item in the input context.
  - object with `variable` — The value of a string variable (SPEC §13.1), inserted at this point.
- **Members:** [`marker`](#markedtextmarker), [`variable`](#markedtextvariable)

**Examples**

```json
"a"
```

```json
{ "marker": "acute" }
```

```json
{ "variable": "virama" }
```

### `MarkedText[].marker`

The MarkerId of the marker inserted at this point.

- **Type:** [`Id`](#id-type)
- **Required:** yes

The id of the marker inserted here. Transforms match it with `\m{id}` (or any marker with `\m{.}`). It never reaches the application.

**Examples**

```json
"acute"
```

```json
"m1"
```

### `MarkedText[].variable`

The id of a string variable whose value is inserted at this point.

- **Type:** [`VariableId`](#variableid-type)
- **Required:** yes

The id of a variable of type `string` in `variables`, whose value is inserted here. It must be defined (`general.unresolvedReference`).

**Example**

```json
"virama"
```

### `ModifierSet` type

A modifier set (SPEC §7.1): components active together; [] means none, ["other"] means no other layer matches.

- **Type:** array of string
- **Rules:** no item twice
- **Each item:** [`[]`](#modifierset-each-item)
- **Used by:** [`Modifiers`](#modifiers-type), [`RemapLayer.modifiers`](#remaplayermodifiers)
- **Specification:** [SPEC §7.1 Components](../SPEC.md#71-components), [SPEC §7.3 Matching](../SPEC.md#73-matching)

The modifier components that must be active together. Every component not in the set must be inactive (SPEC §7.3). `[]` is CLDR's `none` (nothing active), and `["other"]` is CLDR's `other` (used when no other layer matches) and stands alone. `ctrl` is either Control key, `ctrlL`/`ctrlR` that key and not the other (likewise for Alt). A set may not mix `ctrl` with `ctrlL`/`ctrlR`, `alt` with `altL`/`altR`, or a left with a right variant (`general.modifierSetInvalid`, fatal), and each component used must be built-in or declared (`general.unresolvedReference`). Components are unique.

**Examples**

```json
[]
```

```json
["shift"]
```

```json
["ctrlR", "altR"]
```

```json
["caps", "shift"]
```

```json
["other"]
```

**Invalid examples**

Rejected: a component appears once in a set.

```json
["shift", "shift"]
```

Rejected: a modifier set is an array of components.

```json
"shift"
```

### `ModifierSet[]` (each item)

A component that must be active: built-in (shift, ctrl, ctrlL, …, caps), other, or a custom one.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Specification:** [SPEC §7.1 Components](../SPEC.md#71-components), [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

A modifier component: one of the built-in components `shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps` and the special value `other`, or a name declared in `customModifiers`. An ASCII letter, then up to 31 letters or digits.

**Examples**

```json
"shift"
```

```json
"altR"
```

```json
"caps"
```

**Invalid example**

Rejected: a component has letters and digits only.

```json
"alt-gr"
```

### `Modifiers` type

The modifier sets a layer serves, at least one (CLDR's comma-separated layer/@modifiers).

- **Type:** array of [`ModifierSet`](#modifierset-type)
- **Rules:** at least 1 item
- **Items:** [`ModifierSet`](#modifierset-type)
- **Used by:** [`hardware.layers[].modifiers`](hardware.md#hardwarelayersmodifiers), [`touch[].layers[].modifiers`](touch.md#touchlayersmodifiers)
- **Specification:** [SPEC §7.1 Components](../SPEC.md#71-components), [SPEC §9.1 hardware](../SPEC.md#91-hardware)

The modifier sets a layer serves: the layer applies when any one of them matches the modifier state (SPEC §7.3). This is CLDR's comma-separated `layer/@modifiers` list, so it is an array of arrays even for one set. Within one layer set no two layers may match the same state (`general.layerOverlap`, fatal).

**Examples**

```json
[[]]
```

```json
[["shift"]]
```

```json
[["ctrl", "alt"], ["altR"]]
```

```json
[["caps"]]
```

**Invalid examples**

Rejected: modifiers is an array of sets; write [["shift"]].

```json
["shift"]
```

Rejected: a layer serves at least one set; [[]] is the set with nothing held.

```json
[]
```

### `CodeUnits` type

CodeUnits (SPEC §2.2): exact UTF-16 code units, for values a Text cannot hold (Windows).

- **Type:** object with `utf16`
- **Members:** [`utf16`](#codeunitsutf16)
- **Used by:** [`hardware.layers[].bindings`](hardware.md#hardwarelayersbindings), [`hardware.layers[].bindings.*`](hardware.md#hardwarelayersbindings-each-value), [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells), [`targets.windows.extraRows[].cells[]`](targets-windows.md#targetswindowsextrarowscells-each-item), [`TextOrUnits`](#textorunits-type)
- **Specification:** [SPEC §2.2 CodeUnits](../SPEC.md#22-codeunits), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

Exact UTF-16 code units, `{"utf16": [...]}`, for the Windows targets, which can emit sequences that are not valid Unicode text: a lone surrogate, or the values `F000`–`F002`. Write anything a Text can hold as a Text: a CodeUnits value that is a valid sequence of whole characters (such as the surrogate pair `D83D DE00`) is reported as `general.codeUnitsAreText` (SPEC §19). CodeUnits are never normalised.

**Examples**

```json
{ "utf16": ["D800"] }
```

```json
{ "utf16": ["DFFF"] }
```

**Invalid examples**

Rejected: CodeUnits holds at least one unit.

```json
{ "utf16": [] }
```

Rejected: a code unit is four hexadecimal digits.

```json
{ "utf16": ["12G4"] }
```

Rejected: utf16 is an array of units.

```json
{ "utf16": "D800" }
```

### `CodeUnits.utf16`

The UTF-16 code units in order, each four hex digits; at least one.

- **Type:** array of string
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#codeunitsutf16-each-item)

The exact UTF-16 code units, in order, each written as four hexadecimal digits (either case). Use it only for what a Text cannot hold, such as a lone surrogate or `F000`–`F002`.

**Examples**

```json
["D800"]
```

```json
["F001"]
```

```json
["0041", "DC00"]
```

**Invalid example**

Rejected: CodeUnits holds at least one unit.

```json
[]
```

### `CodeUnits.utf16[]` (each item)

One UTF-16 code unit: exactly four hexadecimal digits, either case.

- **Type:** string
- **Rules:** matches `^[0-9A-Fa-f]{4}$`

**Examples**

```json
"D800"
```

```json
"f001"
```

**Invalid examples**

Rejected: a code unit has exactly four hex digits.

```json
"E9"
```

Rejected: a code unit is 16 bits; a character above U+FFFF is two units.

```json
"1F600"
```

### `TextOrUnits` type

A Text, or a CodeUnits value for what a Text cannot hold.

- **Type:** [`Text`](#text-type) or [`CodeUnits`](#codeunits-type)
- **One of:**
  - [`Text`](#text-type)
  - [`CodeUnits`](#codeunits-type)
- **Used by:** [`deadKeys.*.spacing`](dead-keys.md#deadkeysspacing), [`targets.windows.deadKeys.*.character`](targets-windows.md#targetswindowsdeadkeyscharacter)
- **Specification:** [SPEC §2.1 Text](../SPEC.md#21-text), [SPEC §2.2 CodeUnits](../SPEC.md#22-codeunits)

A Text (SPEC §2.1), or CodeUnits (SPEC §2.2) for a value only the Windows targets can emit. Prefer the Text form whenever it can hold the value.

**Examples**

```json
"´"
```

```json
{ "utf16": ["D800"] }
```

### `DeadKeyRef` type

A reference to a dead key of `deadKeys`, {"deadKey": DeadKeyId}.

- **Type:** object with `deadKey`
- **Members:** [`deadKey`](#deadkeyrefdeadkey)
- **Used by:** [`deadKeys.*.entries[].base`](dead-keys.md#deadkeysentriesbase), [`deadKeys.*.entries[].result`](dead-keys.md#deadkeysentriesresult), [`targets.windows.extraRows[].cells`](targets-windows.md#targetswindowsextrarowscells), [`targets.windows.extraRows[].cells[]`](targets-windows.md#targetswindowsextrarowscells-each-item)
- **Specification:** [SPEC §10 deadKeys](../SPEC.md#10-deadkeys)

Names a dead key of `deadKeys` where a value may be either text or a dead key: a dead-key entry's `base` (that dead key pressed while another is pending) or `result` (a chained dead key, now pending), and a Windows table cell. The id must be defined (`general.unresolvedReference`).

**Example**

```json
{ "deadKey": "acute" }
```

**Invalid example**

Rejected: a dead-key reference is an object {"deadKey": id}.

```json
"acute"
```

### `DeadKeyRef.deadKey`

The DeadKeyId of a dead key of `deadKeys`.

- **Type:** [`Id`](#id-type)
- **Required:** yes

The id of the dead key referred to, a key of `deadKeys`. It must be defined (`general.unresolvedReference`).

**Example**

```json
"acute"
```

### `RemapLayer` type

A layer built for one modifier state, turned on while one of its keys is held (targets/qmk.md §4, targets/kanata.md §3).

- **Type:** object with `modifiers`, `keys`
- **Members:** [`modifiers`](#remaplayermodifiers), [`keys`](#remaplayerkeys)
- **Used by:** [`targets.qmk.layers`](targets-qmk.md#targetsqmklayers), [`targets.kanata.layers`](targets-kanata.md#targetskanatalayers)
- **Specification:** [targets/qmk §4 Layers and modifiers](../targets/qmk.md#4-layers-and-modifiers), [targets/kanata §3 Layers and modifiers](../targets/kanata.md#3-layers-and-modifiers)

A layer of the firmware (QMK, VIA, Vial) or of Kanata that types one modifier state of the hardware layers: while one of `keys` is held, each position types its binding for `modifiers`, sent as the host press of `hostLayout`. A position the base layer binds and that state does not types nothing; the other positions fall through to the base layer.

**Examples**

```json
{ "modifiers": ["altR"], "keys": ["AltRight"] }
```

```json
{ "modifiers": ["shift"], "keys": ["ShiftLeft", "ShiftRight"] }
```

**Invalid example**

Rejected: a layer needs keys.

```json
{ "modifiers": ["altR"] }
```

### `RemapLayer.modifiers`

The modifier state whose bindings this layer types (SPEC §7.3).

- **Type:** [`ModifierSet`](#modifierset-type)
- **Required:** yes
- **Specification:** [targets/qmk §4 Layers and modifiers](../targets/qmk.md#4-layers-and-modifiers), [targets/kanata §3 Layers and modifiers](../targets/kanata.md#3-layers-and-modifiers)

The modifier state of the hardware layers this layer types: each position types its binding for this state (SPEC §9.3). With `[]` the layer types the bindings of the base layer.

**Examples**

```json
["shift"]
```

```json
["altR"]
```

```json
["shift", "altR"]
```

### `RemapLayer.keys`

The positions whose key turns the layer on while held; at least one, each once.

- **Type:** array of [`PositionId`](#positionid-type)
- **Rules:** at least 1 item; no item twice
- **Required:** yes
- **Items:** [`PositionId`](#positionid-type)
- **Specification:** [targets/qmk §4 Layers and modifiers](../targets/qmk.md#4-layers-and-modifiers), [targets/kanata §3 Layers and modifiers](../targets/kanata.md#3-layers-and-modifiers)

The positions whose key turns this layer on while it is held, in place of what it does in the base layer (`qmk.layerKeyBound`, `kanata.layerKeyBound` when it has a binding there). Such a key no longer sends its own key to the host: a Shift key that is a layer key sends no Shift. Each must be a position of the file (SPEC §19 item 1).

**Examples**

```json
["ShiftLeft", "ShiftRight"]
```

```json
["AltRight"]
```

**Invalid examples**

Rejected: a layer has at least one key.

```json
[]
```

Rejected: a key appears once.

```json
["AltRight", "AltRight"]
```
