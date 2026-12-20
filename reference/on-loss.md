# `onLoss` and loss kinds reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy)) is the normative text: where the two differ, the specification wins.

What a build or conversion does when the output cannot express part of the file: the policy, and every loss kind with its default.

## Example

[`examples/reference/on-loss.kbl.json`](../examples/reference/on-loss.kbl.json) is a complete, valid file; the lines of `onLoss` are marked. Reference example for onLoss: every kind the file does not list becomes a warning (fatal kinds stay errors), dropped metadata is accepted, and every defaulted Windows choice is an error, except the DLL name, which the Windows section accepts for its own build.

```json {27-33}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kblloss",
    "name": "Loss policy (example)",
    "license": "MIT-0",
    "description": "Reference example for onLoss: every kind the file does not list becomes a warning (fatal kinds stay errors), dropped metadata is accepted, and every defaulted Windows choice is an error, except the DLL name, which the Windows section accepts for its own build."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a"
        }
      }
    ]
  },
  "onLoss": {
    "default": "warning",
    "kinds": {
      "general.metadataDropped": "accept",
      "windowsDefault.*": "error"
    }
  },
  "targets": {
    "windows": {
      "onLoss": {
        "kinds": {
          "windowsDefault.dllName": "accept"
        }
      }
    }
  }
}
```

## Contents

- [`onLoss`](#onloss)

## Fields

### `onLoss`

Loss policy for every output (SPEC §17.2). An output's own onLoss comes first.

- **Type:** [`OnLoss`](#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy)

The file's loss policy for every build and conversion. A target's own `targets.<target>.onLoss` is consulted first, kind by kind (SPEC §17.2). Kinds marked fatal stay errors.

**Examples**

```json
{ "default": "warning" }
```

```json
{ "kinds": { "general.metadataDropped": "accept", "windowsDefault.*": "error" } }
```

## Types on this page

### `Policy` type

error: the build or conversion fails; warning: reported; accept: reported as accepted.

- **Type:** string, one of `"error"`, `"warning"`, `"accept"`
- **Used by:** [`OnLoss.default`](#onlossdefault), [`OnLoss.kinds`](#onlosskinds)
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy)

What a loss or defaulted choice does: `error` makes the build or conversion fail (it writes nothing), `warning` reports it, `accept` still lists it in the report with severity `accept` (it never hides it). Kinds marked fatal in SPEC §17.3 are always `error`.

**Examples**

```json
"error"
```

```json
"warning"
```

```json
"accept"
```

**Invalid example**

Rejected: the policies are error, warning and accept.

```json
"ignore"
```

### `OnLoss` type

Loss policy (SPEC §17.2): a default policy and policies per loss kind or wildcard.

- **Type:** object with `default`, `kinds`
- **Members:** [`default`](#onlossdefault), [`kinds`](#onlosskinds)
- **Used by:** [`targets.windows.onLoss`](targets-windows.md#targetswindowsonloss), [`targets.klc.onLoss`](targets-klc.md#targetsklconloss), [`targets.cldr.onLoss`](targets-cldr.md#targetscldronloss), [`targets.macos.onLoss`](targets-macos.md#targetsmacosonloss), [`targets.xkb.onLoss`](targets-xkb.md#targetsxkbonloss), [`targets.android.onLoss`](targets-android.md#targetsandroidonloss), [`targets.androidime.onLoss`](targets-androidime.md#targetsandroidimeonloss), [`targets.ios.onLoss`](targets-ios.md#targetsiosonloss), [`targets.chromeos.onLoss`](targets-chromeos.md#targetschromeosonloss), [`targets.keyman.onLoss`](targets-keyman.md#targetskeymanonloss), [`targets.qmk.onLoss`](targets-qmk.md#targetsqmkonloss), [`targets.via.onLoss`](targets-qmk.md#targetsviaonloss), [`targets.vial.onLoss`](targets-qmk.md#targetsvialonloss), [`targets.kanata.onLoss`](targets-kanata.md#targetskanataonloss), [`targets.keyd.onLoss`](targets-keyd.md#targetskeydonloss), [`targets.dof.onLoss`](targets-dof.md#targetsdofonloss), [`targets.akl.onLoss`](targets-akl.md#targetsaklonloss), [`targets.kbdgen.onLoss`](targets-kbdgen.md#targetskbdgenonloss), [`onLoss`](#onloss)
- **Specification:** [SPEC §17.1 Loss reports](../SPEC.md#171-loss-reports), [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

How the losses and defaulted choices of a build or conversion are treated. The policy of a kind K in target T is the first that applies: `targets.T.onLoss.kinds[K]`, `onLoss.kinds[K]`, `targets.T.onLoss.kinds["<prefix>.*"]`, `onLoss.kinds["<prefix>.*"]`, `targets.T.onLoss.default`, `onLoss.default`, and finally the kind's default policy in SPEC §17.3. Kinds marked fatal are always `error`, whatever the file says. A build fails, writing nothing, when any entry has severity `error`.

**Examples**

```json
{ "default": "warning" }
```

```json
{ "default": "error", "kinds": { "general.metadataDropped": "accept" } }
```

```json
{ "kinds": { "windowsDefault.*": "error" } }
```

**Invalid examples**

Rejected: OnLoss has only default and kinds.

```json
{ "policy": "error" }
```

Rejected: OnLoss is an object; write {"default": "error"}.

```json
"error"
```

### `OnLoss.default`

Policy for every kind that `kinds` does not name, directly or by its prefix wildcard.

- **Type:** [`Policy`](#policy-type)
- **Required:** no

The policy for a kind that no entry of `kinds` names, by its full name or by its `<prefix>.*` wildcard. Without it, each kind keeps its default policy of SPEC §17.3. In a target's `onLoss`, `default` comes after both `kinds` maps (step 4 of SPEC §17.2).

**Examples**

```json
"warning"
```

```json
"error"
```

### `OnLoss.kinds`

Policy per loss kind, per `<prefix>.*`, or per defaulted-choice kind `<target>Default.<rule>`.

- **Type:** map from string, one of `"cldr.*"`, `"cldr.capsFallbackExpanded"`, `"cldr.controlKeyLeftOut"`, `"cldr.customForm"`, `"cldr.customModifierDropped"`, `"cldr.idShortened"`, `"cldr.keyIdGenerated"`, `"cldr.layerSetDropped"`, `"cldr.positionNotInForm"`, `"cldr.windowsOnlyDropped"`, `"dll.*"`, `"dll.architectureUnsupported"`, `"dll.capsCellUnexpressed"`, `"dll.containerIgnored"`, `"dll.dispatcherNotRead"`, `"dll.duplicateRow"`, `"dll.keyboardTypeNotTrusted"`, `"dll.ligatureMismatch"`, `"dll.malformed"`, `"dll.modifierDropped"`, `"dll.nlsUnreadable"`, `"dll.registrationMissing"`, `"dll.resourceDropped"`, `"dll.unknownFlags"`, `"dll.unreachableColumn"`, `"dll.unreachableData"`, `"dll.unusualShape"`, `"general.*"`, `"general.displayDropped"`, `"general.duplicateDeadKeyEntry"`, `"general.extensionDropped"`, `"general.importInlined"`, `"general.layerOverlap"`, `"general.metadataDropped"`, `"general.noLayers"`, `"general.normalizationNotApplied"`, `"general.outputNormalized"`, `"general.bindingOnModifier"`, `"general.codeUnitsAreText"`, `"general.duplicateScanCode"`, `"general.duplicateVariableId"`, `"general.longPressDefaultInvalid"`, `"general.modifierSetInvalid"`, `"general.multiTapSelf"`, `"general.touchBaseMissing"`, `"general.testsDropped"`, `"general.touchDropped"`, `"general.unresolvedReference"`, `"klc.*"`, `"klc.editorDropped"`, `"klc.impliedRows"`, `"klc.importPinsDropped"`, `"klc.nameTooLong"`, `"klc.notRepresentable"`, `"target.*"`, `"target.notAdded"`, `"windows.*"`, `"windows.altGrConflict"`, `"windows.altOnlyLayer"`, `"windows.architectureUnsupported"`, `"windows.bidiMarksConflict"`, `"windows.capsNotExpressible"`, `"windows.capsUnmatched"`, `"windows.ctrlLetterFallback"`, `"windows.deadCharacterCollision"`, `"windows.deadCharacterInvalid"`, `"windows.deadKeyBaseUnencodable"`, `"windows.deadKeyFirstUnitComposes"`, `"windows.deadKeyNoMatchExpanded"`, `"windows.deadKeyNoMatchNotExpressible"`, `"windows.deadKeyResultUnencodable"`, `"windows.dispatcherNotCompiled"`, `"windows.frameKeyWithoutText"`, `"windows.installerMachinesMissing"`, `"windows.kanaLockNotExpressible"`, `"windows.keyNameShared"`, `"windows.langIdMissing"`, `"windows.ligatureTooLong"`, `"windows.ligatureTruncatedTyped"`, `"windows.lockUnmapped"`, `"windows.markerNotCompiled"`, `"windows.modifierUnmapped"`, `"windows.nlsNotCompiled"`, `"windows.noHardwareLayers"`, `"windows.numpadShiftUnreachable"`, `"windows.outputUnencodable"`, `"windows.pinOverridesModel"`, `"windows.registrationInvalid"`, `"windows.scanCodeMissing"`, `"windows.scanCodeUnsupported"`, `"windows.sgcapsDeadKey"`, `"windows.sgcapsLigature"`, `"windows.sharedVkRowConflict"`, `"windows.sideModifierWidened"`, `"windows.sizeLimit"`, `"windows.stringKeyDuplicate"`, `"windows.stringLanguageUnmapped"`, `"windows.tooManyColumns"`, `"windows.transformNotCompiled"`, `"windows.unreachableState"`, `"windows.versionUnrepresentable"`, `"windows.vkDuplicate"`, `"windows.vkMissing"`, `"windows.wow64Missing"`, `"windowsDefault.*"`, `"windowsDefault.altGr"`, `"windowsDefault.attributes"`, `"windowsDefault.builds"`, `"windowsDefault.deadCharacter"`, `"windowsDefault.dllName"`, `"windowsDefault.enableForSignInAndNewUsers"`, `"windowsDefault.enableForUser"`, `"windowsDefault.kbdVersion"`, `"windowsDefault.keyboardType"`, `"windowsDefault.lrmRlm"`, `"windowsDefault.modNumber"`, `"windowsDefault.modifierBits"`, `"windowsDefault.productCode"`, `"windowsDefault.registration"`, `"windowsDefault.scanCodeFlags"`, `"windowsDefault.scanCodeTableSize"`, `"windowsDefault.shiftLock"`, `"windowsDefault.strings"`, `"windowsDefault.tables"`, `"windowsDefault.uninstallEntry"`, `"windowsDefault.versionInfo"`, `"windowsDefault.vk"`, `"macos.*"`, `"macos.deadKeyEndedByEmptyKey"`, `"macos.deadKeyNoMatchExpanded"`, `"macos.keyCodeDuplicate"`, `"macos.keyCodeMissing"`, `"macos.keyCodeUnknown"`, `"macos.keyMapSetDropped"`, `"macos.lockUnmapped"`, `"macos.malformed"`, `"macos.markerNotCompiled"`, `"macos.modifierUnmapped"`, `"macos.noHardwareLayers"`, `"macos.numLockIgnored"`, `"macos.outputBeyondMaxout"`, `"macos.outputUnencodable"`, `"macos.positionWithoutKey"`, `"macos.rangeActionDropped"`, `"macos.settingNotCompiled"`, `"macos.sideModifierDropped"`, `"macos.sideModifierWidened"`, `"macos.stateNameDuplicate"`, `"macos.stateNotExpressible"`, `"macos.transformNotCompiled"`, `"macos.xmlDetailsIgnored"`, `"macosDefault.*"`, `"macosDefault.bundleId"`, `"macosDefault.bundleName"`, `"macosDefault.bundleVersion"`, `"macosDefault.commandMap"`, `"macosDefault.controlMap"`, `"macosDefault.group"`, `"macosDefault.hardwareRanges"`, `"macosDefault.inputSourceId"`, `"macosDefault.isoKeys"`, `"macosDefault.keyCode"`, `"macosDefault.keyboardId"`, `"macosDefault.language"`, `"macosDefault.layoutName"`, `"macosDefault.localizedNames"`, `"macosDefault.maxout"`, `"macosDefault.standardKeys"`, `"macosDefault.stateName"`, `"xkb.*"`, `"xkb.actionsDropped"`, `"xkb.capsLockNotExpressible"`, `"xkb.capsLockStacks"`, `"xkb.composeBaseNotSingle"`, `"xkb.composeSequenceDropped"`, `"xkb.controlAltLayerDropped"`, `"xkb.customKeyType"`, `"xkb.deadKeyChainCut"`, `"xkb.deadKeyNoCompose"`, `"xkb.deadKeyNoMatchNotCompiled"`, `"xkb.deadKeyStacks"`, `"xkb.deadKeysymDuplicate"`, `"xkb.deadKeysymMissing"`, `"xkb.groupDropped"`, `"xkb.includeUnresolved"`, `"xkb.keyNameDuplicate"`, `"xkb.keyNameMissing"`, `"xkb.keyNameUnknown"`, `"xkb.keyTypeNotExact"`, `"xkb.keyTypeUnknown"`, `"xkb.keysymNotText"`, `"xkb.lockUnmapped"`, `"xkb.malformed"`, `"xkb.markerNotCompiled"`, `"xkb.modifierUnmapped"`, `"xkb.multiCharacterOutput"`, `"xkb.noHardwareLayers"`, `"xkb.numLockKeyReduced"`, `"xkb.outputUnencodable"`, `"xkb.positionWithoutKey"`, `"xkb.settingNotCompiled"`, `"xkb.syntaxDetailsIgnored"`, `"xkb.systemComposeSequences"`, `"xkb.systemLayoutShadowed"`, `"xkb.tooManyLevels"`, `"xkb.transformNotCompiled"`, `"xkb.typeModifierDropped"`, `"xkb.utf8Characters"`, `"xkbDefault.*"`, `"xkbDefault.characters"`, `"xkbDefault.compose"`, `"xkbDefault.deadKeysym"`, `"xkbDefault.description"`, `"xkbDefault.keyName"`, `"xkbDefault.keyType"`, `"xkbDefault.levelThree"`, `"xkbDefault.shortDescription"`, `"xkbDefault.symbolsName"`, `"xkbDefault.variant"`, `"cldr.touchDataDropped"`, `"cldr.valueDropped"`, `"general.deviceClassDerived"`, `"general.rowHeightsMismatch"`, `"android.*"`, `"android.combiningIsDeadKey"`, `"android.deadKeyEntryDiffers"`, `"android.deadKeyNoAccent"`, `"android.kcmFallbackDropped"`, `"android.kcmLabelDropped"`, `"android.kcmModifierDropped"`, `"android.kcmNotOverlay"`, `"android.kcmUsageMapDropped"`, `"android.keyCodeDuplicate"`, `"android.keyCodeMissing"`, `"android.keyCodeUnknown"`, `"android.modifierUnmapped"`, `"android.nameInvalid"`, `"android.noHardwareLayers"`, `"android.numLockKeyReduced"`, `"android.outputMultiCharacter"`, `"android.outputOutsideBmp"`, `"android.outputUnencodable"`, `"android.scanCodeDuplicate"`, `"android.settingNotCompiled"`, `"android.systemKeyKept"`, `"android.transformNotCompiled"`, `"androidDefault.*"`, `"androidDefault.deadKeyAccent"`, `"androidDefault.keyCode"`, `"androidDefault.keyboardLocale"`, `"androidDefault.label"`, `"androidDefault.layoutName"`, `"androidDefault.packageName"`, `"androidDefault.scanCode"`, `"androidime.*"`, `"androidime.flickPathDropped"`, `"androidime.keyCodeMissing"`, `"androidime.layerNotDerived"`, `"androidime.modifierUnmapped"`, `"androidime.nameInvalid"`, `"androidime.noTouchLayout"`, `"androidime.outputUnencodable"`, `"androidime.settingNotCompiled"`, `"androidime.sideModifierWidened"`, `"androidime.tooManyMarkers"`, `"androidime.transformNotCompiled"`, `"androidimeDefault.*"`, `"androidimeDefault.keyCode"`, `"androidimeDefault.language"`, `"androidimeDefault.packageName"`, `"androidimeDefault.physicalKeys"`, `"androidimeDefault.popupColumns"`, `"androidimeDefault.returnKeyLabels"`, `"androidimeDefault.systemRow"`, `"androidimeDefault.touchFromHardware"`, `"ios.*"`, `"ios.flickPathDropped"`, `"ios.functionNotSupported"`, `"ios.hardwareDropped"`, `"ios.layerNotDerived"`, `"ios.noTouchLayout"`, `"ios.outputUnencodable"`, `"ios.tooManyMarkers"`, `"ios.transformNotCompiled"`, `"iosDefault.*"`, `"iosDefault.language"`, `"iosDefault.nextKeyboardKey"`, `"iosDefault.popupColumns"`, `"iosDefault.returnKeyLabels"`, `"iosDefault.systemRow"`, `"iosDefault.touchFromHardware"`, `"chromeos.*"`, `"chromeos.codeDuplicate"`, `"chromeos.codeMissing"`, `"chromeos.controlCharacterDropped"`, `"chromeos.markerNotCompiled"`, `"chromeos.modifierUnmapped"`, `"chromeos.noHardwareLayers"`, `"chromeos.outputUnencodable"`, `"chromeos.positionWithoutCode"`, `"chromeos.reorderNotCompiled"`, `"chromeos.settingNotCompiled"`, `"chromeos.shortcutsFollowSystemLayout"`, `"chromeos.transformNotCompiled"`, `"chromeosDefault.*"`, `"chromeosDefault.code"`, `"chromeosDefault.description"`, `"chromeosDefault.engineId"`, `"chromeosDefault.language"`, `"chromeosDefault.name"`, `"chromeosDefault.systemLayout"`, `"chromeosDefault.version"`, `"keyman.*"`, `"keyman.compilerRejected"`, `"keyman.controlKeyLeftOut"`, `"keyman.desktopOnly"`, `"keyman.kmcVersionUntested"`, `"keyman.noHardwareLayers"`, `"keyman.positionUnreachable"`, `"keyman.touchNotCompiled"`, `"keymanDefault.*"`, `"keymanDefault.copyright"`, `"keymanDefault.form"`, `"keymanDefault.keyboardId"`, `"keymanDefault.kmcVersion"`, `"keymanDefault.languages"`, `"keymanDefault.name"`, `"keymanDefault.packageId"`, `"keymanDefault.route"`, `"keymanDefault.touchFromHardware"`, `"keymanDefault.version"`, `"kbdgen.*"`, `"kbdgen.bundleDataDropped"`, `"kbdgen.deadKeyNotExpressible"`, `"kbdgen.entrySkipped"`, `"kbdgen.geometryDropped"`, `"kbdgen.gestureDropped"`, `"kbdgen.hardwareSectionsDiffer"`, `"kbdgen.layerNotExpressible"`, `"kbdgen.layerUnmapped"`, `"kbdgen.layerUnreachable"`, `"kbdgen.layoutDataDropped"`, `"kbdgen.malformed"`, `"kbdgen.setNotExpressible"`, `"kbdgen.specialKeyDropped"`, `"kbdgen.touchSectionDropped"`, `"kbdgen.transformNotExpressible"`, `"kmn.*"`, `"kmn.beginDropped"`, `"kmn.capsRuleDropped"`, `"kmn.contextRuleAsTransform"`, `"kmn.deadKeyNotExpressible"`, `"kmn.languageUnknown"`, `"kmn.layerNotExpressible"`, `"kmn.malformed"`, `"kmn.mnemonicLayout"`, `"kmn.optionFixed"`, `"kmn.outputNotExpressible"`, `"kmn.passThroughKeys"`, `"kmn.positionNotExpressible"`, `"kmn.ruleNotExpressible"`, `"kmn.settingDropped"`, `"kmn.sourceMissing"`, `"kmn.storeDropped"`, `"kmn.touchLayoutMissing"`, `"kmn.transformNotExpressible"`, `"kmn.transformOrderChanged"`, `"keymantouch.*"`, `"keymantouch.flickPathDropped"`, `"keymantouch.geometryDropped"`, `"keymantouch.keyNotExpressible"`, `"keymantouch.malformed"`, `"keymantouch.modifierOverrideDropped"`, `"keymantouch.noOutput"`, `"keymantouch.outputNeedsRules"`, `"keymantouch.platformDropped"`, `"keymantouch.presentationDropped"`, `"keymantouch.setNotExpressible"`, `"qmk.*"`, `"qmk.boardMissing"`, `"qmk.characterNotTypable"`, `"qmk.deadKeyNotCompiled"`, `"qmk.hostLayoutMissing"`, `"qmk.keycodeMissing"`, `"qmk.keycodeNotImported"`, `"qmk.layerKeyBound"`, `"qmk.layerNotImported"`, `"qmk.malformed"`, `"qmk.matrixMissing"`, `"qmk.noHardwareLayers"`, `"qmk.outputNotOneCharacter"`, `"qmk.positionWithoutBoardKey"`, `"qmk.stateFromHost"`, `"qmk.tooManyLayers"`, `"qmk.transformNotCompiled"`, `"qmk.viaIdMissing"`, `"qmkDefault.*"`, `"qmkDefault.keycode"`, `"qmkDefault.keymap"`, `"qmkDefault.layerCount"`, `"qmkDefault.layers"`, `"qmkDefault.matrix"`, `"qmkDefault.positions"`, `"qmkDefault.viaName"`, `"qmkDefault.vialLayoutOptions"`, `"qmkDefault.vialUid"`, `"kanata.*"`, `"kanata.characterNotTypable"`, `"kanata.deadKeyNotCompiled"`, `"kanata.hostLayoutMissing"`, `"kanata.keyNameDuplicate"`, `"kanata.keyNameMissing"`, `"kanata.layerKeyBound"`, `"kanata.noHardwareLayers"`, `"kanata.outputNotOneCharacter"`, `"kanata.stateFromHost"`, `"kanata.transformNotCompiled"`, `"kanataDefault.*"`, `"kanataDefault.keyName"`, `"kanataDefault.layers"`, `"keyd.*"`, `"keyd.capsLockFromHost"`, `"keyd.characterNotTypable"`, `"keyd.deadKeyCapsLock"`, `"keyd.deadKeyFallback"`, `"keyd.deadKeyNotBuilt"`, `"keyd.entryDropped"`, `"keyd.fileTooLarge"`, `"keyd.includeDropped"`, `"keyd.keyNameDuplicate"`, `"keyd.keyNameMissing"`, `"keyd.layerNotBuilt"`, `"keyd.malformed"`, `"keyd.markerNotCompiled"`, `"keyd.memberDropped"`, `"keyd.noHardwareLayers"`, `"keyd.numLockKeyNotBuilt"`, `"keyd.outputTooLong"`, `"keyd.sectionDropped"`, `"keyd.settingNotCompiled"`, `"keyd.syntaxDetailsIgnored"`, `"keyd.tooManyLayers"`, `"keyd.tooManyMacros"`, `"keyd.transformNotCompiled"`, `"keyd.unicodeNeedsCompose"`, `"keydDefault.*"`, `"keydDefault.capsLock"`, `"keydDefault.deadKeys"`, `"keydDefault.ids"`, `"keydDefault.keyName"`, `"keydDefault.name"`, `"dof.*"`, `"dof.comboDropped"`, `"dof.deadKeyDropped"`, `"dof.layerDropped"`, `"dof.layerKeyDropped"`, `"dof.layerNotExpressible"`, `"dof.malformed"`, `"dof.memberDropped"`, `"dof.outputNotExpressible"`, `"dof.positionNotExpressible"`, `"dof.specialKeyDropped"`, `"dof.transformNotExpressible"`, `"dofDefault.*"`, `"dofDefault.board"`, `"dofDefault.cells"`, `"dofDefault.finger"`, `"dofDefault.layerNames"`, `"akl.*"`, `"akl.comboDropped"`, `"akl.deadKeyDropped"`, `"akl.duplicateOutput"`, `"akl.layerDropped"`, `"akl.layersDropped"`, `"akl.malformed"`, `"akl.memberDropped"`, `"akl.outputNotExpressible"`, `"akl.positionNotExpressible"`, `"akl.ruleDropped"`, `"akl.tokenDropped"`, `"akl.transformNotExpressible"`, `"aklDefault.*"`, `"aklDefault.board"`, `"aklDefault.cells"`, `"aklDefault.finger"` to [`Policy`](#policy-type)
- **Rules:** names: 485 values (listed below)
- **Required:** no
- **Values:** [`Policy`](#policy-type)
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)

A policy per loss kind (SPEC §17.3), per family wildcard `<family>.*` (the part before the dot), or per defaulted-choice kind `<target>Default.<rule>`. A full name wins over a wildcard, and a target's own entry over the file's (SPEC §17.2). Only kinds defined for this version are accepted. A file that wants every Windows choice explicit sets `"windowsDefault.*": "error"`.

**Examples**

```json
{ "windows.altOnlyLayer": "accept" }
```

```json
{ "general.*": "warning", "general.noLayers": "error" }
```

```json
{ "windowsDefault.*": "error" }
```

**Invalid examples**

Rejected: a policy is error, warning or accept.

```json
{ "windows.altOnlyLayer": "ignore" }
```

Rejected: the key is a defined loss kind or wildcard.

```json
{ "general.notAKind": "error" }
```

**Names of the map**

```json
"windows.altOnlyLayer"
```

```json
"general.*"
```

```json
"windowsDefault.dllName"
```

```json
"windowsDefault.*"
```

Rejected as a name: only the kinds of SPEC §17.3 (and their wildcards) are accepted.

```json
"windows.notAKind"
```

Rejected as a name: a wildcard names its family: <family>.*.

```json
"*"
```

## Loss kinds

Every kind a build or a conversion reports, with its default policy: SPEC §17.3 ([SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds)) is the normative table. The `<target>Default.<rule>` kinds come from the rule index of each target's document. `onLoss.kinds` also takes `<family>.*` for a whole family. A **fatal** kind is always `error`, whatever the file says.

### Family `general`

22 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `general.noLayers` | warning | the file has neither `hardware` nor `touch` |
| `general.layerOverlap` | **fatal** | two layers of one set match the same state (§7.3) |
| `general.unresolvedReference` | **fatal** | a KeyId, DeadKeyId, FlickId, FormId, PositionId, VariableId or component is used but not defined (and not implied) |
| `general.duplicateDeadKeyEntry` | warning | an entry of a dead key is unreachable |
| `general.modifierSetInvalid` | **fatal** | a modifier set mixes `ctrl` with `ctrlL`/`ctrlR`, `alt` with `altL`/`altR`, a left with a right variant, or `none`/`other` with anything (§7.1) |
| `general.duplicateScanCode` | **fatal** | two positions have the same `scanCode` |
| `general.duplicateVariableId` | **fatal** | two variables have the same id |
| `general.longPressDefaultInvalid` | **fatal** | `longPressDefaultKeyId` is not in `longPressKeyIds`. In the file: add the key to `longPressKeyIds`, or change `longPressDefaultKeyId` (D313) |
| `general.multiTapSelf` | **fatal** | a key is in its own `multiTapKeyIds`. In the file: take the key's own id out of its `multiTapKeyIds` (D313) |
| `general.bindingOnModifier` | **fatal** | a position that operates a modifier or lock has a binding. In the file: remove the binding (D313) |
| `general.touchBaseMissing` | **fatal** | a touch layer set has no layer `base`. In the file: name the set's first layer `base` (D313) |
| `general.codeUnitsAreText` | warning | a CodeUnits value is valid text and should be a Text |
| `general.importInlined` | accept | an importer inlined imported data (CLDR `import`, implied forms) |
| `general.metadataDropped` | accept | metadata the output format has no field for (authors beyond the first, licence, localised names, description, provenance; `metadata.id` in a format without an id, such as `dof` and `akl`, D331) |
| `general.normalizationNotApplied` | accept | `settings.normalization` is `enabled` and the target does not normalise while typing: each output was NFC-normalised at build time, but text that several keystrokes make together is not (D73) |
| `general.outputNormalized` | accept | an output was changed by build-time NFC (D72, D73): one entry per changed output, its path and the text before and after in `detail`; a Windows limit the normalised output then exceeds reports its own kind |
| `general.touchDropped` | accept | touch layer sets, flicks, long-press and multi-tap are not part of the output |
| `general.deviceClassDerived` | accept | a writer needed a device class for a touch set without `deviceClass` and derived it from `minDeviceWidth` (§9.4; the class in `detail.value`) |
| `general.rowHeightsMismatch` | **fatal** | a touch layer's `rowHeights` does not have exactly one entry per row. In the file: give `rowHeights` one entry per row, or leave it out (D313) |
| `general.displayDropped` | accept | `displays` not part of the output |
| `general.testsDropped` | accept | `tests` not part of the output |
| `general.extensionDropped` | accept | `extensions` or `cldrSpecial` not part of the output |

### Family `target`

1 kind, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `target.notAdded` | **fatal** | a build, a conversion that writes a format, a check for one target or a pin, for an output whose member `targets` lacks (§16, D335); also a build that names no target in a file that adds no build target. In the file: add the member, `"targets": {"<member>": {}}` (the message names it; `detail.member`) |

### Family `windows`

47 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `windows.vkMissing` | error | a position needs a virtual key and has none (no pin, no default). In the file: pin `targets.windows.keys.<p>.vk`. Accepted: the position is left out of the DLL |
| `windows.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard): the DLL would hold only Table A's default rows (D89). In the file: hardware layers. Accepted: the DLL is written with those rows |
| `windows.vkDuplicate` | error | two positions get the same virtual key, except where Table A gives both positions that VK and both keep it (D38), between a position of the file and a Table A row added for a scan code no position uses (D86), in a file with `useTableA: false`, and for `_none_` (D59). In the file: pin another `targets.windows.keys.<p>.vk` for one of them. Accepted: they share the VK's row, the first row wins (`windows.sharedVkRowConflict`) |
| `windows.scanCodeMissing` | error | a position with bindings has no `scanCode`. In the file: give the position a `scanCode`. Accepted: the position is left out |
| `windows.scanCodeUnsupported` | error | a scan code Windows tables cannot hold (an `E1` scan code other than `E11D`). In the file: change the position's `scanCode`. Accepted: the position is left out |
| `windows.sideModifierWidened` | warning | a layer for `ctrlL`/`ctrlR`/`altL` (or `altR` without AltGr) also answers the other side on Windows |
| `windows.altGrConflict` | error | with AltGr, `altR` and Ctrl+Alt states need different outputs in one column. In the file: give the key the same output in both states. Accepted: the column holds its representative's output (`targets/windows.md` §4) |
| `windows.altOnlyLayer` | warning | a layer is reached only with Alt and without Ctrl: Windows never reaches it |
| `windows.tooManyColumns` | error | more than 15 shift-state columns are needed. In the file: fewer distinct modifier states in the hardware layers, or a pinned `targets.windows.modifiers.modNumber` of at most 15 columns. Accepted: the states beyond the 15th column are `SHFT_INVALID` and their layers are left out (D315) |
| `windows.modifierUnmapped` | error | a custom modifier has no Windows bit or no usable virtual key. In the file: pin the component's virtual key (`targets.windows.keys.<p>.vk`) and bit (`targets.windows.modifiers`). Accepted: the layers that need it are left out |
| `windows.lockUnmapped` | error | a custom lock other than the pinned Kana lock. In the file: pin it as `targets.windows.modifiers.kanaLockComponent`. Accepted: the DLL is written without the lock |
| `windows.capsNotExpressible` | error | the Caps Lock outputs of a key cannot be expressed by CAPLOK, SGCAPS or CAPLOKALTGR. In the file: pin `targets.windows.keys.<p>.attributes`, or change the key's Caps Lock outputs. Accepted: the key is written without the Caps Lock attribute those outputs need |
| `windows.capsUnmatched` | warning | in some column the file gives nothing with Caps Lock on (no fallback) where it gives something without; Windows types the output without Caps Lock (one entry per build, D40) |
| `windows.kanaLockNotExpressible` | error | Kana-lock outputs of a key are neither those of the Kana layer nor of the base (KANALOK). In the file: change the key's Kana-lock outputs. Accepted: the key gets no KANALOK |
| `windows.ctrlLetterFallback` | accept | Windows types control characters U+0001–U+001A for Ctrl+letter keys that the file leaves without output |
| `windows.unreachableState` | warning | a layer serves only states that Windows maps to no column (for example states above `wMaxModBits`; a state a pinned `modNumber` does not list gets a column of its own, `targets/windows.md` §4, D299) |
| `windows.sgcapsDeadKey` | error | a key is SGCAPS and dead in a shape Windows cannot express (reference `dll-format` §4.2). In the file: change the key's Caps Lock outputs or dead keys. Accepted: the DLL is written, and that key's Caps Lock state may type differently from the file (the entry names it) |
| `windows.sgcapsLigature` | error | an SGCAPS Caps Lock output needs more than one unit. In the file: a one-unit Caps Lock output. Accepted: the Caps Lock row keeps the first unit |
| `windows.outputUnencodable` | error | an output Windows cannot emit from a key (U+F000 alone; an empty CodeUnits). In the file: change the output. Accepted: the cell is empty |
| `windows.sharedVkRowConflict` | warning | two positions with the same VK (Enter and number-pad Enter) need different cells; Windows has one row per VK, the position with the lower scan code wins |
| `windows.deadKeyFirstUnitComposes` | warning | a pending dead key meets a multi-unit output that has no entry of its own while an entry exists for its first unit: Windows composes the first unit (wb §6.2), the file says `noMatch` |
| `windows.ligatureTooLong` | error | an output of more than 125 units. In the file: a shorter output. Accepted: the cell is empty |
| `windows.ligatureTruncatedTyped` | warning | an output of 17 to 125 units: `ToUnicodeEx` returns it, typing delivers only the first 16 units |
| `windows.markerNotCompiled` | warning | a binding emits a marker that is not a recognised dead-key pattern |
| `windows.transformNotCompiled` | warning | a transform, reorder or backspace transform that is not compiled into dead keys |
| `windows.deadCharacterInvalid` | error | a dead character is not exactly one unit. In the file: pin `targets.windows.deadKeys.<id>.character`. Accepted: the dead key is not written as one; its keys type its spacing text, and the entries of other dead keys whose base or result is it are left out (D316) |
| `windows.deadCharacterCollision` | error | two dead keys get the same dead character. In the file: pin another `targets.windows.deadKeys.<id>.character` for one of them. Accepted: of the two, the dead key whose id is later in code-point order is written as for an accepted `windows.deadCharacterInvalid` (D316) |
| `windows.deadKeyBaseUnencodable` | error | an entry's base is not one unit and not a multi-unit output whose first unit can carry it (`targets/windows.md` §6). In the file: change the entry's base. Accepted: the entry is left out |
| `windows.deadKeyResultUnencodable` | error | an entry's result cannot be encoded (`targets/windows.md` §6). In the file: one-unit results. Accepted: those entries are left out, and Windows types the dead character and then the key (with `noMatch` `emitText`, the key alone) |
| `windows.deadKeyNoMatchExpanded` | accept | `noMatch: emitText` was compiled by adding an entry per reachable character |
| `windows.deadKeyNoMatchNotExpressible` | error | `noMatch` `emitSpacing` or `emitNothing`, or `emitText` for inputs that cannot be enumerated. In the file: `noMatch` `emitBoth`, or enumerable inputs. Accepted: the dead key behaves as `emitBoth` |
| `windows.bidiMarksConflict` | warning | `bidiMarksOnShiftBackspace` hides other Shift+Backspace outputs |
| `windows.numpadShiftUnreachable` | warning | a `numLock` position has an output in a Shift layer that differs from its output without Shift; Windows turns Shift+number-pad into navigation (an equal output is not reported, D297) |
| `windows.frameKeyWithoutText` | warning | Enter, Backspace, Tab or Escape has no base-layer text; many applications need the character |
| `windows.nlsNotCompiled` | warning | `targets.windows.nls` is carried but not built |
| `windows.dispatcherNotCompiled` | warning | `targets.windows.dispatcher` is carried but not built |
| `windows.architectureUnsupported` | error | the file lists a build in `targets.windows.builds` that the tool cannot make yet (`arm64x` for a tool whose ARM64X writer has not passed the test of `targets/windows.md` §2.1, D44; yakbd's has, D66). Defaulted builds the tool cannot make are skipped and listed in `windowsDefault.builds` (D39). In the file: remove the build from `targets.windows.builds`. Accepted: the other builds are made |
| `windows.registrationInvalid` | error | `registration` values that cannot work: a `klid` whose low word is not `langId`, a `layoutId` of `0000` or above `0FFF`, a `langId` of `1000`, `1400` or a transient LANGID; `install.enableForSignInAndNewUsers` `true` with `langId` `0C00` (`targets/windows-install.md` §2). In the file: correct or remove the value. Accepted: the build goes on with the values as written, except a `klid` that does not fit `langId` (or has none), which is left to the installer (D316) |
| `windows.installerMachinesMissing` | warning | an installer lacks the builds for some machine kind (x86, x64, ARM64) and will refuse to install there (`targets/windows-install.md` §3); one entry per installer listing the machine kinds |
| `windows.wow64Missing` | warning | `builds` has `x64` or `arm64x` without `wow64`: 32-bit programs on 64-bit Windows cannot load the layout (reference `installation` §2.1) |
| `windows.pinOverridesModel` | warning | a pinned value makes the Windows layout behave differently from the general data (for example pinned `attributes` that contradict the Caps Lock layers); the pin wins. A pinned `modNumber` that does not list a state and a pinned table narrower than a row it lists are not this: the build adds the column or moves the row (D299) |
| `windows.langIdMissing` | warning | no `registration.langId`, which a DLL needs for its strings and none can be derived (Q2, D284): `validate` for target `windows` reports it (`targets/windows.md` §9, D318, D321; an installer chooses the LANGID at install time). A DLL build takes it as `error` when no `onLoss` policy applies to it (step 5 of §17.2 gives `error` there, D321). In the file: `targets.windows.registration.langId`; `error` in `onLoss` makes `validate` fail without it. Accepted (a DLL build): the strings are written under `0000` |
| `windows.keyNameShared` | error | two positions whose `targets.windows.keys.<p>.name` would fill one key-name entry: scan codes `45` (Num Lock) and `E045` (`coverage/windows.md` §2, D291, D315). In the file: give the name only to the position with scan code `45` (yakbd's report holds the repair in `detail.fix`). Accepted: the name of the position with scan code `45` is written |
| `windows.stringKeyDuplicate` | error | two keys of a `targets.windows.strings` member name one LANGID in different case (`0c09` and `0C09`; D315). In the file: remove one of them. Accepted: the key first in code-point order (upper-case letters sort first) is written |
| `windows.stringLanguageUnmapped` | warning | a localised name whose language has no LANGID |
| `windows.versionUnrepresentable` | warning | `metadata.version` does not fit four 16-bit numbers |
| `windows.sizeLimit` | **fatal** | the DLL would exceed 262,144 bytes |

### Family `klc`

5 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `klc.nameTooLong` | error | DLL name or description beyond the `.klc` limits (8 / 255). In the file: a shorter `targets.windows.dllName` or `metadata.name`. Accepted: the `.klc` holds the value as it is |
| `klc.notRepresentable` | error | a Windows table feature a `.klc` cannot write (scan-code flags other than the defaults, `modNumber` with several states in one column, `extraRows`, keyboard type, version word, ligature beyond 5 units, a one-unit output that is a lone surrogate half (D79), a Ctrl+Alt column without `localeFlags.altGr`, which MSKLC always gives `KLLF_ALTGR`, D93). Before D308 also the two cases of `klc.importPinsDropped`. In the file: remove the feature from `targets.windows`. Accepted: the `.klc` is written without it |
| `klc.importPinsDropped` | warning | pins of a Windows build that a `.klc` file cannot hold and that MSKLC replaces by its own (D308): `useTableA: false` when it changes the scan-code tables (MSKLC adds its default keys, so the built layout has more keys than the source), and the pinned order of the character tables (`tables`; MSKLC orders them itself). The keys of the source type as before; a DLL import pins both. The file is written. `onLoss` (`klc.importPinsDropped`, `klc.*`) or a tool's per-run acceptance makes it `accept` or `error` |
| `klc.editorDropped` | warning | with `msklcEditorCompatible`: something the MSKLC editor would drop or refuse (chained dead keys, E0 scan codes, 5-unit ligatures, keywords in texts) |
| `klc.impliedRows` | accept | the `.klc` importer wrote the rows MSKLC adds to every layout (D36), or the exporter left them out because they equal those rows, or the exported file gains them: a cell the source leaves empty in a state the `.klc` declares (states 0, 1 and 2 always, D78) is one MSKLC fills, so the `.klc` types more than the source (one entry per export, the cells in `detail`) |

### Family `dll`

16 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `dll.malformed` | **fatal** | the input is not a readable layout DLL: not a PE file, no `KbdLayerDescriptor`, a descriptor function of no shape of reference `dll-format` §1.4, a pointer, count or size outside the file or beyond the limits of `dll-format` §1.2 and §4, a loop, a dead-key cell without its following row (`coverage/windows.md` §11) |
| `dll.architectureUnsupported` | **fatal** | a Machine the importer does not read (IA64, ARM32; `coverage/windows.md` §11 item 1). There is no layout to write (D314) |
| `dll.containerIgnored` | accept | PE details that are the writer's choices and not layout data (header values, sections, alignment, padding, time stamp, linker version, debug data, relocations, signature, the shape of the descriptor function) are not kept |
| `dll.resourceDropped` | warning | a resource that cannot be read (skipped, the layout is still imported), resources other than the strings 1000, 1100, 1200 and the version resource, and version-resource fields without a home in `versionInfo` (comments, trademarks, further translations; not the product name and the internal and original file names, which every build writes itself, D298) |
| `dll.keyboardTypeNotTrusted` | accept | `dwType` / `dwSubType` were read and not kept (reference `dll-format` §3: not to be trusted in a file one did not write); kept in `keyboardType` only when the importer is told to |
| `dll.unreachableColumn` | warning | a column of the character tables that no bit combination selects (`ModNumber`); its cells are dropped |
| `dll.duplicateRow` | warning | a second character row for a VK that already has one; only the first is kept (a file holds one row per VK, D27) |
| `dll.ligatureMismatch` | warning | a `WCH_LGTR` cell without a ligature entry (imported as no output), or a ligature entry no cell refers to (dropped) |
| `dll.unknownFlags` | warning | bits outside the defined sets: scan-code flag bits other than the eight of SPEC §16.1, row attribute bits other than the five, locale-flag bits other than the three; dropped |
| `dll.unreachableData` | warning | data the importer drops because Windows never reaches it or the format has no place for it (stray FF rows, empty tables, dead-row cells outside dead columns, second DEADKEY pairs, second E0/E1 entries, second or empty key names, cells beyond column 15; `coverage/windows.md` §11 item 4) |
| `dll.unusualShape` | warning | a shape other writers do not produce, imported as if well formed: a dead-character row whose VK is not `FF`, an SGCAPS row at the end of a table |
| `dll.modifierDropped` | warning | a `VK_TO_BIT` entry with several bits, which no custom component can express (one bit each); dropped, so the rebuilt layout types differently with that key held. The rest is written (D314) |
| `dll.capsCellUnexpressed` | warning | a Caps Lock cell the layers cannot say: a `CAPLOK` / `CAPLOKALTGR` key with one partner column empty, Caps Lock cells beyond column 1, the Caps Lock row of an extra row (`coverage/windows.md` §11 item 5; an SGCAPS `WCH_NONE` cell is the explicit nothing, D64) |
| `dll.nlsUnreadable` | warning | export 2 (`KbdNlsLayerDescriptor`) points at a table that cannot be read; it is dropped, the layout is imported |
| `dll.dispatcherNotRead` | warning | the DLL has dispatcher exports (3, 5, 6), which are code; nothing is carried into `targets.windows.dispatcher` |
| `dll.registrationMissing` | warning | what the person has to supply because no DLL contains it and the importer was not given it or did not find it in the registry (`coverage/windows.md` §11 items 12 and 14, D286, D298): `registration.langId`, and `metadata.id` when it stays `und`; one entry. `klid`, `layoutId`, `layoutText`, `productCode` and the custom-language values, which the installer and the rules give every layout, are not reported |

### Family `cldr`

11 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `cldr.customModifierDropped` | error | a custom modifier or lock, which CLDR cannot express. In the file: `targets.cldr.onLoss` (for a Keyman build on route `ldml`, `targets.keyman.onLoss`). Accepted: the layers that need it are carried in a `special` element (`carryInSpecial`) or left out |
| `cldr.capsFallbackExpanded` | accept | `capsLockFallback` was expressed by writing Caps Lock layers explicitly |
| `cldr.windowsOnlyDropped` | warning | Windows-only data (`settings.capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace`, CodeUnits outputs, `targets.windows`) not representable in CLDR elements; carried in `<special>` when `carryInSpecial` |
| `cldr.positionNotInForm` | error | a bound position has no place in the hardware form's rows (a binding there that types one control character is `cldr.controlKeyLeftOut`). In the file: `hardware.formId` naming a form with the position, or a form of `forms` that has it. Accepted: the binding is carried in a `special` element (`carryInSpecial`) or left out |
| `cldr.controlKeyLeftOut` | accept | a binding that types one control character (U+0000–U+001F, U+007F: Backspace, Tab, Enter, Escape) on a position outside the hardware form's rows: a CLDR keyboard leaves those keys to the system, which does them on its own keys (D317). It is carried in a `special` element (`carryInSpecial`) or left out; one entry per conversion, listing the positions |
| `cldr.customForm` | warning | the form is not one of CLDR's implied forms (CLDR's repository refuses such files) |
| `cldr.keyIdGenerated` | accept | key ids were invented for bindings that had none |
| `cldr.touchDataDropped` | warning | touch data CLDR elements cannot hold: a key's `function` (every value; a key with none of `output`, `deadKey`, `gap`, `layerId` is written as a gap of its width) or `hint`, a layer's `rowHeights` or `returnLayerId`, a set's `orientation`, `deviceClass` or `systemRow`; one entry per key, layer or set; carried in `<special>` when `carryInSpecial` (D267) |
| `cldr.layerSetDropped` | warning | import: a second hardware `<layers>` element (another form); the file holds the first and leaves this one out (D320) |
| `cldr.idShortened` | warning | import: an id longer than the 64 characters of §2.5 becomes its first 55 characters, `-` and the first 8 hex digits of the SHA-256 of its UTF-8 bytes, in every id attribute of the keyboard file; one entry listing them (D320) |
| `cldr.valueDropped` | warning | import: a value the schema refuses (outside a range or a pattern of this format) is left out, the deepest first, until the layout is valid; one entry per value, at its JSON Pointer. When what is left refers to a part left out, the import fails (D320) |

### Family `macos`

23 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `macos.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard). In the file: hardware layers. Accepted: the layout holds only the standard keys (rule `standardKeys`, D312) |
| `macos.keyCodeMissing` | error | a position with bindings has no key code (no pin, no row of `targets/macos-default-keycode.tsv`) and is not a position of another target's table (`macos.positionWithoutKey`). In the file: pin `targets.macos.keys.<p>.keyCode`. Accepted: the position is left out |
| `macos.positionWithoutKey` | warning | a position with bindings that the position table of another target has (`Break`, `SysRq`, `PrintScreen`, media keys) and this target's table has not: the macOS build has no key for it, and its bindings are left out (`targets/macos.md` §2) |
| `macos.keyCodeDuplicate` | error | two positions get the same key code (rules `keyCode`, `isoKeys`). In the file: pin another `targets.macos.keys.<p>.keyCode` for one of them. Accepted: the second position is left out (D316) |
| `macos.sideModifierWidened` | warning | a layer for `ctrlL`, `ctrlR`, `altL` or `altR` is built for either side (`anyControl`, `anyOption`); where two layers then serve the same state, the earlier layer wins (`targets/macos.md` §3) |
| `macos.modifierUnmapped` | error | a layer needs a custom `held` component that is not `modifiers.command`; macOS key maps select by Shift, Option, Control, Command and Caps Lock only. In the file: `targets.macos.modifiers.command` naming the component. Accepted: the layers that need it are left out |
| `macos.lockUnmapped` | error | a layer needs a custom `lock` component; Caps Lock is the only lock of a `.keylayout`. In the file: no member maps a custom lock here, so `onLoss` is the way. Accepted: the layers that need it are left out |
| `macos.settingNotCompiled` | warning | a setting the `.keylayout` cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `macos.numLockIgnored` | accept | a `numLock` position always types its binding: macOS has no Num Lock (the key there is Clear) |
| `macos.outputBeyondMaxout` | error | an output (a key's, a dead-key result, a terminator) has more UTF-16 units than a pinned `maxout`. In the file: raise or remove `targets.macos.maxout`. Accepted: the pinned `maxout` is written |
| `macos.outputUnencodable` | error | an output a `.keylayout` cannot hold: U+0000, or CodeUnits that are not well-formed UTF-16 (a lone surrogate). In the file: change the output. Accepted: the key types nothing there |
| `macos.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `macos.transformNotCompiled` | warning | a transform, reorder or backspace transform; a macOS build compiles `deadKeys` only |
| `macos.deadKeyEndedByEmptyKey` | warning | the layout has dead keys and a key code with a key (a row of `targets/macos-default-keycode.tsv` that is not a modifier, or a pinned code) that types nothing in some key map: pressed while a dead key is pending, macOS emits the terminator and ends the dead key, where the model keeps it pending (`targets/macos.md` §4); one entry per build, the dead keys in `detail` |
| `macos.deadKeyNoMatchExpanded` | accept | `noMatch` other than `emitBoth`, or a dead key pressed while another one is pending, was compiled by giving keys an explicit `when` for the pending state (`targets/macos.md` §4) |
| `macos.stateNameDuplicate` | error | two dead keys get the same state name (rule `stateName`), or a dead key gets the name `none` of the base state. In the file: pin another `targets.macos.deadKeys.<id>.state`. Accepted: a dead key named `none`, and of dead keys with one name every one but the first by id in code-point order, gets a name by rule `stateName` (D316) |
| `macos.malformed` | **fatal** | the input is not a readable `.keylayout`: not well-formed XML, a missing required element or attribute, a reference (`modifiers`, `mapSet`, `action`, `baseMapSet`/`baseIndex`) that resolves to nothing, a loop of `baseMapSet` references (`coverage/macos.md` §2) |
| `macos.xmlDetailsIgnored` | accept | XML details that are not layout data (declaration, DOCTYPE, comments, white space, attribute order, character references against literal characters, action and table numbering) are not kept |
| `macos.keyCodeUnknown` | accept | an imported key code that no row of the position table names became the position `MacKey<code>` with a `keys.<p>.keyCode` pin; a code above 255 is dropped |
| `macos.keyMapSetDropped` | warning | a `<layout>` element that selects another key map set or modifier map than the first one (for example a JIS set); one `.kbl.json` file holds one set (`coverage/macos.md` §3) |
| `macos.sideModifierDropped` | warning | an imported modifier map gives a right-side state (`rightShift`, `rightOption`, `rightControl`) another table than its left-side state; the left side's table is kept |
| `macos.rangeActionDropped` | warning | a `when` with `through` or `multiplier` (range actions, for example hex input) has no counterpart in `deadKeys`; dropped |
| `macos.stateNotExpressible` | warning | an imported state-machine shape the dead-key model cannot say, imported as close as it can: a `when` with both `output` and `next`, a dead key pressed in a state without its own `when` (macOS emits the terminator and starts the new dead key), an action without a `none` state, keys whose actions differ for the same base text (`coverage/macos.md` §4); the shapes in `detail` |

### Family `xkb`

38 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `xkb.noHardwareLayers` | error | the file has no hardware layers (a touch-only keyboard). In the file: hardware layers. Accepted: the symbols section holds only its name, with its registry entry and no Compose file (D312) |
| `xkb.keyNameMissing` | error | a position with bindings has no XKB key name (no pin, no row of `targets/xkb-default-keyname.tsv`) and is not a position of another target's table (`xkb.positionWithoutKey`). In the file: pin `targets.xkb.keys.<p>.keyName`. Accepted: the position is left out |
| `xkb.positionWithoutKey` | warning | a position with bindings that the position table of another target has (`Break`, `SysRq`) and this target's table has not: XKB gives it no key of its own, and its bindings are left out (`targets/xkb.md` §2) |
| `xkb.keyNameDuplicate` | error | two positions get the same key name (rule `keyName`). In the file: pin another `targets.xkb.keys.<p>.keyName` for one of them. Accepted: the second position is left out |
| `xkb.modifierUnmapped` | error | a layer needs a custom `held` component that is neither `modifiers.levelThree` nor `modifiers.levelFive`; XKB levels are selected by Shift, Caps Lock and the two level shifts only. In the file: `targets.xkb.modifiers.levelThree` or `levelFive` naming the component. Accepted: the layers that need it are left out |
| `xkb.lockUnmapped` | error | a layer needs a custom `lock` component; Caps Lock is the only lock an XKB build uses. In the file: no member maps a custom lock here, so `onLoss` is the way. Accepted: the layers that need it are left out |
| `xkb.controlAltLayerDropped` | warning | a layer, or one of its modifier sets, needs Control or an Alt key that is not the level-3 shift; Linux programs read Control and Alt shortcuts from the levels themselves, so the build leaves it out (`targets/xkb.md` §3) |
| `xkb.capsLockNotExpressible` | warning | no stock key type gives every state of a key its output, so the build uses the closest one (rule `keyType`); the keys and the states that differ, all with Caps Lock on, in `detail` |
| `xkb.capsLockStacks` | warning | a key types a letter that Caps Lock leaves lower case (its output with Caps Lock alone is not case-stable): GTK 4 on X11 types its upper case whatever the key type (measured; `targets/xkb.md` §3); one entry per build listing the positions |
| `xkb.customKeyType` | warning | the build wrote a yakbd key type (`customTypes`, or a pin): it works with libxkbcommon 1.13 and later, and on X11 when the types are named when loading the layout; older libxkbcommon and `xkbcomp` without the types fall back to another type (`targets/xkb.md` §5) |
| `xkb.keyTypeNotExact` | warning | a pinned key type does not give some state of the key its output; each level gets the output of the first state that selects it |
| `xkb.tooManyLevels` | error | a yakbd key type would need more than 8 levels, the most that X11 and libxkbcommon before 1.11 accept. In the file: `targets.xkb.customTypes` `false`, or pin `targets.xkb.keys.<p>.type`. Accepted: the key gets the best stock type, as with `customTypes` `false` (D316) |
| `xkb.multiCharacterOutput` | warning | a level types several characters (several keysyms): libxkbcommon and Qt type them and GTK 4 types nothing (measured), an X11 server refuses the whole layout (measured: Xvfb 21.1), so the build adds the X11 section, in which those levels are empty (`targets/xkb.md` §3, §5); the level cannot be the base of a Compose sequence |
| `xkb.outputUnencodable` | error | an output no keysym carries: U+0000, a control character other than Backspace, Tab, Line Feed, Vertical Tab, Return, Escape and Delete, or CodeUnits that are not well-formed UTF-16. In the file: change the output. Accepted: the level is `VoidSymbol` |
| `xkb.utf8Characters` | warning | the file pins `characters` `utf8`: libxkbcommon before 1.9 and `xkbcomp` (X11) reject the symbols file (measured) |
| `xkb.systemLayoutShadowed` | warning | a variant whose symbols name does not begin with `yakbd-`: if the name is a system layout, the user's symbols file hides it, and libxkbcommon before 1.13.2 gives the variant for the layout alone (measured; `targets/xkb.md` §5) |
| `xkb.numLockKeyReduced` | warning | a `numLock` position is built with XKB's `KEYPAD` type: its navigation keysym and, with Num Lock on, its base binding; its other layers are left out; with Num Lock on, Shift gives the base binding with xkeyboard-config 2.48 and later and the navigation keysym (no text) with 2.42 and 2.46 (measured) |
| `xkb.settingNotCompiled` | warning | a setting an XKB layout cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `xkb.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `xkb.transformNotCompiled` | warning | a transform, reorder or backspace transform; an XKB build compiles `deadKeys` only |
| `xkb.deadKeysymMissing` | error | a dead key that a key types gets no keysym: no pin, and rule `deadKeysym` has none left. In the file: pin `targets.xkb.deadKeys.<id>.keysym`. Accepted: the key types `VoidSymbol` there |
| `xkb.deadKeysymDuplicate` | error | two dead keys get the same keysym. In the file: pin another `targets.xkb.deadKeys.<id>.keysym` for one of them. Accepted: the second dead key types `VoidSymbol` |
| `xkb.deadKeyChainCut` | warning | a chain of dead-key results comes back to a dead key already in the sequence; a Compose sequence cannot loop, so the sequence ends there (`targets/xkb.md` §4) |
| `xkb.composeBaseNotSingle` | warning | an entry whose base is more than one character: each step of a Compose sequence is one keysym, so the entry is not written |
| `xkb.deadKeyNoMatchNotCompiled` | warning | `noMatch` is not compiled: what a key without a sequence types after a dead key is decided by the program's input method (`targets/xkb.md` §4); one entry per build, the dead keys and their `noMatch` in `detail` |
| `xkb.deadKeyStacks` | warning | the dead keys work only where the input stack reads the Compose file: measured to work with libxkbcommon, Qt, and GTK 4 on X11 and weston, and to fail in GTK 4 on sway, KWin and mutter without an input method (`targets/xkb.md` §8); one entry per build with dead keys |
| `xkb.systemComposeSequences` | accept | with `include "%L"`, the system's sequences for the same dead keysyms also apply where the file has no entry, and the file's sequences replace the system's for the same keys, in every layout of the user |
| `xkb.malformed` | **fatal** | the input is not a readable symbols or Compose file: a syntax error, an unterminated block or string, invalid UTF-8 (`coverage/xkb.md` §2) |
| `xkb.syntaxDetailsIgnored` | accept | text that is not layout data (comments, white space, section flags, merge modes, how a keysym is spelled, the order of sections) is not kept |
| `xkb.includeUnresolved` | warning | an `include` that names no file and section the importer was given; it is left out |
| `xkb.groupDropped` | warning | groups other than the first (`symbols[Group2]` …); a `.kbl.json` file is one layout |
| `xkb.keyNameUnknown` | accept | an imported key name that no row of the position table names (neither as `keyName` nor as an alias) became the position `Xkb<name>` with a `keys.<p>.keyName` pin |
| `xkb.keysymNotText` | warning | a keysym with no character and no dead-key meaning (function keys, `XF86` keysyms); its level is imported as no binding (`VoidSymbol` is an explicit nothing and reports nothing) |
| `xkb.keyTypeUnknown` | warning | a key type that is neither a stock type of `targets/xkb.md` §3 nor defined in what the importer was given; the key is read with the type libxkbcommon gives a key without one (`coverage/xkb.md` §3) |
| `xkb.typeModifierDropped` | warning | a key type uses modifiers other than Shift, Lock, LevelThree and LevelFive (Control, Alt, NumLock, …); those states are not imported (a `KEYPAD` key becomes a `numLock` position) |
| `xkb.actionsDropped` | warning | explicit actions, `virtualMods`, `repeat`, key behaviours (locks, overlays, radio groups) and `modifier_map` entries other than those of the level shifts have no home |
| `xkb.composeSequenceDropped` | warning | an imported Compose sequence that does not start with a dead keysym of the layout, contains `Multi_key` or a keysym no key types, or has no text result |
| `xkb.deadKeyNoCompose` | warning | the symbols file has dead keysyms and no Compose file was given; the dead keys are imported without entries |

### Family `android`

22 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `android.noHardwareLayers` | error | the file has no hardware layers. In the file: hardware layers. Accepted: the key character map is an overlay with no keys, so the system's map types every key (D312) |
| `android.keyCodeMissing` | warning | a position with bindings has no Android key code (no pin `keys.<p>.keyCode`, no row of `targets/android-default-keycode.tsv`); its bindings are left out |
| `android.keyCodeUnknown` | error | a pinned key code is not a key code name Android 15 knows (`targets/android.md` §2): the system would refuse the whole key character map. In the file: change or remove the pin. Accepted: the position is left out (D316) |
| `android.keyCodeDuplicate` | error | two positions get the same key code (rule `keyCode`). In the file: pin another `targets.android.keys.<p>.keyCode` for one of them. Accepted: the second position is left out (D316) |
| `android.scanCodeDuplicate` | error | two positions get the same scan code (rule `scanCode`). In the file: pin another `targets.android.keys.<p>.scanCode` for one of them. Accepted: the second position is left out (D316) |
| `android.nameInvalid` | error | a pinned `packageName` that is not an Android package name, or a `layoutName` that is not a resource name. In the file: change the pin. Accepted: the value of the default rule is used (D316) |
| `android.systemKeyKept` | warning | a position whose key code is a system key of the position table (Enter, Backspace, Tab, Escape, modifiers, navigation, function keys) binds something other than the control character that key types; Android keeps the key's own behaviour (`targets/android.md` §2) |
| `android.outputMultiCharacter` | warning | an output of more than one UTF-16 unit (a string); a key character map types one character per key and state; left out |
| `android.outputOutsideBmp` | warning | an output that is one character outside the BMP (two UTF-16 units); a key character map holds one UTF-16 unit; left out |
| `android.outputUnencodable` | warning | an output a key character map cannot hold: U+0000 or a lone surrogate; left out |
| `android.combiningIsDeadKey` | warning | an output that is one of Android's combining accents (`targets/android.md` §4): Android makes the key a dead key, where the file types the character |
| `android.deadKeyNoAccent` | warning | a dead key without a pinned `accent` for which no Android accent composes any entry; its keys type its `spacing` when that is one UTF-16 unit, else nothing |
| `android.deadKeyEntryDiffers` | warning | entries of a dead key that Android's composition with its accent (Unicode NFC plus the platform's own pairs) gives differently; the entries in `detail` |
| `android.modifierUnmapped` | warning | a hardware layer needs a custom component (§7.2); Android key events give Shift, Caps Lock, Control and Alt only, so those modifier sets are not compiled |
| `android.numLockKeyReduced` | warning | a `numLock` position is built with Num Lock only: with Num Lock on its base binding (Shift too), without it navigation; its other layers are left out |
| `android.settingNotCompiled` | warning | `capsLockOffBy` `shift` or `bidiMarksOnShiftBackspace`; Android keeps its own Caps Lock and Backspace |
| `android.transformNotCompiled` | warning | a transform, reorder or backspace transform; a key character map has none |
| `android.kcmNotOverlay` | accept | import: the `.kcm` file is a device's base map (`type FULL` and the like), imported as a layout overlay |
| `android.kcmLabelDropped` | accept | import: a key's `label` or `number` that differs from what a build derives is not kept |
| `android.kcmFallbackDropped` | warning | import: `fallback` and `replace` key codes, other than those the build writes itself, have no home |
| `android.kcmUsageMapDropped` | warning | import: `map key usage` lines (HID usages) have no home |
| `android.kcmModifierDropped` | warning | import: a key types something with right Shift alone, Meta, Sym, Fn, Num Lock, Scroll Lock, or both Control or both Alt keys, that a modifier set of this format cannot say; those behaviours are not imported |

### Family `androidime`

11 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `androidime.noTouchLayout` | **fatal** | the file has neither touch layer sets nor hardware layers: there is no keyboard to build (D312). In the file: `touch` or `hardware` |
| `androidime.layerNotDerived` | warning | rule `touchFromHardware` built the touch layout from the hardware layers without modifiers and with Shift only; each other hardware layer (AltGr, Caps Lock, …) is not on the touch keyboard (it still types in physical-key mode) |
| `androidime.transformNotCompiled` | warning | a transform whose `from` cannot be expanded into at most 1024 literal texts, whose `to` uses what a literal rule cannot say, or a `reorders` group (`targets/androidime.md` §4.1); left out |
| `androidime.tooManyMarkers` | warning | the file uses more than 32 markers; outputs and transforms with the others are built without them |
| `androidime.flickPathDropped` | warning | a flick segment with more than one direction; the runtime knows one-direction flicks only |
| `androidime.outputUnencodable` | warning | an output that is not text: CodeUnits that are not well-formed UTF-16, or U+0000; left out |
| `androidime.keyCodeMissing` | warning | physical-key mode: a position with bindings has no Android key code (no pin in `targets.android.keys`, no row of the table of `android`); it is left to the system |
| `androidime.modifierUnmapped` | warning | physical-key mode: a hardware layer needs a custom component (§7.2); Android key events give Shift, Caps Lock, Control and left and right Alt only, so the layer is not compiled |
| `androidime.sideModifierWidened` | warning | physical-key mode: a layer for `ctrlL` or `ctrlR` is built for either Control |
| `androidime.settingNotCompiled` | warning | physical-key mode: `capsLockOffBy` `shift` or `bidiMarksOnShiftBackspace`; Android keeps its own Caps Lock and Backspace |
| `androidime.nameInvalid` | error | a pinned `packageName` the sources cannot use: a segment that is a Java or Kotlin keyword (`targets/androidime.md` §1; D315). In the file: change the pin. Accepted: the value of rule `packageName` is used |

### Family `ios`

8 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `ios.noTouchLayout` | **fatal** | as `androidime.noTouchLayout` |
| `ios.layerNotDerived` | warning | as `androidime.layerNotDerived` (iOS has no physical-key mode, so those layers are lost) |
| `ios.hardwareDropped` | accept | the file has touch layer sets and hardware layers; an iOS keyboard extension cannot serve a physical keyboard, so the hardware layers are not part of the build |
| `ios.transformNotCompiled` | warning | as `androidime.transformNotCompiled` |
| `ios.tooManyMarkers` | warning | as `androidime.tooManyMarkers` |
| `ios.flickPathDropped` | warning | as `androidime.flickPathDropped` |
| `ios.outputUnencodable` | warning | as `androidime.outputUnencodable` |
| `ios.functionNotSupported` | warning | a key with `function` `escape` and no output: a keyboard extension cannot send Escape; the key does nothing |

### Family `chromeos`

12 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `chromeos.noHardwareLayers` | error | the file has no hardware layers: a ChromeOS input method types a physical keyboard. In the file: hardware layers. Accepted: the input method has no key handlers, so its `systemLayout` types every key (D312) |
| `chromeos.codeMissing` | error | a position with bindings has no DOM code (no pin, no row of `targets/chromeos-default-code.tsv`) and is not a position of another target's table. In the file: pin `targets.chromeos.keys.<p>.code`. Accepted: the position is left out |
| `chromeos.positionWithoutCode` | warning | a position with bindings that another target's position table has (`Break`, `SysRq`) and this target's has not; its bindings are left out |
| `chromeos.codeDuplicate` | error | two positions get the same DOM code (rule `code`). In the file: pin another `targets.chromeos.keys.<p>.code` for one of them. Accepted: the second position is left out |
| `chromeos.modifierUnmapped` | warning | a modifier set needs a fifth or later custom component; the runtime tracks four, so the set is left out (`targets/chromeos.md` §3) |
| `chromeos.shortcutsFollowSystemLayout` | warning | Control and Alt presses that type nothing are passed through as shortcuts to the system layout `us`, and the base layer types another ASCII letter than `us` at some positions: there a shortcut follows the `us` letter, not the layout's; one entry per build listing the positions |
| `chromeos.controlCharacterDropped` | warning | an output with a control character other than the backspace action, Return, Tab, Escape and Delete on their own keys and one control character with Control (a shortcut); it is built as nothing |
| `chromeos.outputUnencodable` | warning | an output or dead-key value that is not text (CodeUnits with a lone surrogate); it is built as nothing, the entry left out |
| `chromeos.settingNotCompiled` | warning | `capsLockOffBy` `shift`: Caps Lock is the system's |
| `chromeos.markerNotCompiled` | warning | a binding emits a marker; the output is built without it |
| `chromeos.transformNotCompiled` | warning | a transform that cannot be expanded into literal rules (`targets/androidime.md` §4.1) or that has a marker; left out |
| `chromeos.reorderNotCompiled` | warning | a `reorders` group; left out |

### Family `keyman`

7 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `keyman.noHardwareLayers` | error | route `ldml`: the file has no hardware layers, and the CLDR keyboard source types a physical keyboard (`targets/keyman.md` §9: route `kmn` does not report it). In the file: `targets.keyman.route` `kmn`, or hardware layers. Accepted: the build takes route `kmn` (D312) |
| `keyman.desktopOnly` | accept | every build of route `ldml` (not route `kmn`, `targets/keyman.md` §9): the package holds a keyboard compiled from a CLDR keyboard source, which Keyman for Windows, macOS and Linux run and Keyman for Android, iOS and the web cannot load (`targets/keyman.md` §0) |
| `keyman.touchNotCompiled` | warning | the file has touch layer sets or flicks; they are not part of the package |
| `keyman.positionUnreachable` | warning | a position with bindings that is not in the form of the build (`targets/keyman.md` §2: the number pad, the function keys, Backspace, Enter, …); its bindings are left out and Keyman leaves the key to the system; one entry per position |
| `keyman.controlKeyLeftOut` | accept | bindings that type one control character (U+0000–U+001F, U+007F), on any position, are left out and the key is left to the system, which does Backspace, Tab, Enter and Escape on its own keys and keeps Control shortcuts; one entry per build listing the positions |
| `keyman.compilerRejected` | **fatal** | `kmc` ran and failed; its error messages are in `detail` |
| `keyman.kmcVersionUntested` | warning | `kmc` ran and its version is not `kmcVersion` (rule `kmcVersion`) |

### Family `kbdgen`

15 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `kbdgen.malformed` | **fatal** | the input is not a readable bundle: a file that is not YAML (tab indentation, a duplicate key, an indentation that fits no node, several documents), a missing `project.yaml` or `layouts/`, a layout file that is not a mapping |
| `kbdgen.entrySkipped` | warning | import: a mapping entry or sequence item that holds YAML outside the subset of `coverage/kbdgen.md` §4 (an anchor, alias or tag, a flow mapping, a mapping on one line or in a sequence item, a quoted scalar or flow sequence on several lines) is left out with the lines indented under it; the rest of the file is read (D320) |
| `kbdgen.bundleDataDropped` | accept | bundle-level data with no home, reported in the report of every layout: `project.yaml` `dependencies`, store, signing, version and app data of `targets/*.yaml`, kbdgen's own installer data, `resources/` (`coverage/kbdgen.md` §2; never the values) |
| `kbdgen.layoutDataDropped` | accept | layout data with no home: `decimal`, the sections' `config` (speller packages, locale and id overrides) |
| `kbdgen.hardwareSectionsDiffer` | warning | the `windows`, `macOS` and `chromeOS` sections type differently; the file holds the layers of one of them (`coverage/kbdgen.md` §3.1), the differences are in `detail` |
| `kbdgen.layerUnmapped` | warning | a hardware layer with no modifier set of this format: the macOS Command layers |
| `kbdgen.touchSectionDropped` | warning | the layout has `iOS` and `android` sections that type differently; the `iOS` ones are imported |
| `kbdgen.specialKeyDropped` | warning | a special key `\s{…}` without a home: `keyboardMode` and any name `coverage/kbdgen.md` §3.2 does not list; left out |
| `kbdgen.layerUnreachable` | warning | an imported touch layer that no key of its set and no system-row key switches to (kbdgen's iOS `alt` layers, reached by a template key); kept for export |
| `kbdgen.layerNotExpressible` | warning | export: a hardware layer whose modifier set, or a touch layer whose id, has no kbdgen layer name (Android keeps `default` and `shift` only), or a position outside kbdgen's ISO order |
| `kbdgen.setNotExpressible` | warning | export: a touch set beyond the device blocks kbdgen has (`primary`, `tablet-600`, `iPad-9in`, `iPad-12in`), or a set with `orientation` |
| `kbdgen.geometryDropped` | warning | export: `rowHeights`, `stretch`, `hint`, Android widths, a set with `systemRow: false` (kbdgen adds its own bottom row) |
| `kbdgen.gestureDropped` | warning | export: `multiTapKeyIds`, flicks, and long-press lists that differ between keys of the same text (kbdgen's `longpress` is one list per text) |
| `kbdgen.deadKeyNotExpressible` | warning | export: a dead key's `noMatch` other than `emitBoth`, its `name` or `display`, or a cycle of chained dead keys |
| `kbdgen.transformNotExpressible` | warning | export: CLDR `transforms` (kbdgen's transforms are dead-key trees only) |

### Family `kmn`

19 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `kmn.malformed` | **fatal** | the input is not a keyboard source: an unclosed string or bracket, a line that is neither a statement nor a rule, no `begin`, a begin group that does not exist (`coverage/kmn.md` §4) |
| `kmn.sourceMissing` | **fatal** | a keyboard of a package source (`.kps`) whose `.kmn` is not found; the package's other keyboards are imported. There is no layout to write: put the `.kmn` next to the `.kps`, or give the importer its folder (yakbd's `-include`) (D314) |
| `kmn.touchLayoutMissing` | warning | the touch layout `&LAYOUTFILE` names cannot be read; the layout has no touch sets |
| `kmn.languageUnknown` | warning | neither the source (`&ETHNOLOGUECODE`) nor a package names a language: `metadata.id` is `und-x-` and the keyboard id (D275) |
| `kmn.storeDropped` | accept | system stores without a home: `&VERSION`, `&TARGETS`, `&BITMAP`, `&VISUALKEYBOARD`, `&HOTKEY`, `&DISPLAYMAP`, `&KMW_*`, … (one entry listing them) |
| `kmn.capsRuleDropped` | warning | `&CASEDKEYS`, `&CAPSALWAYSOFF`, `&CAPSONONLY` |
| `kmn.mnemonicLayout` | warning | `&MNEMONICLAYOUT '1'`: keys named by the character of the user's own layout are read as US English positions |
| `kmn.beginDropped` | warning | `begin ANSI` beside `begin Unicode`, `begin NewContext`, `begin PostKeystroke` |
| `kmn.optionFixed` | warning | an option store a rule tests with `if()`, read at its initial value; one entry per store |
| `kmn.ruleNotExpressible` | warning | a rule, or a group, the format cannot hold (`coverage/kmn.md` §3: `notany()`, `nul` contexts, `call()`, `beep`, options set at run time, `baselayout()`, platform names of an operating system or browser, `use()` inside a rule, `nomatch` in the key group, groups nothing reaches); one entry per rule |
| `kmn.deadKeyNotExpressible` | warning | a deadkey rule that is no dead-key entry: the key types nothing (or a marker) without the dead key, or two keys of one text have different results |
| `kmn.passThroughKeys` | accept | import: key states without a rule, where Keyman types the US English character, written as bindings (one entry with the count); export: a layout without hardware layers, where Keyman types US English on a hardware keyboard |
| `kmn.contextRuleAsTransform` | accept | rules with a context became transforms on their key's own output: such a transform also applies when another key types the same text after that context (one entry with the count) |
| `kmn.layerNotExpressible` | warning | export: a hardware layer whose modifier set has a custom modifier (Keyman has none) |
| `kmn.positionNotExpressible` | warning | export: a position with no Keyman virtual key (`coverage/kmn.md` §6) |
| `kmn.outputNotExpressible` | warning | export: CodeUnits that are not text, the backspace action on a key other than Backspace, a variable in an output that is not a string variable |
| `kmn.transformNotExpressible` | warning | export: a transform outside the pattern subset of `coverage/kmn.md` §5, a reorder group, backspace transforms |
| `kmn.transformOrderChanged` | warning | export: a transform longer than an earlier one with a set or marker: Keyman tries longer contexts first, so it may now win |
| `kmn.settingDropped` | warning | export: `settings.bidiMarksOnShiftBackspace` |

### Family `keymantouch`

10 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `keymantouch.malformed` | **fatal** | the input is not a touch layout: invalid JSON, or a file the schema named in `coverage/keymantouch.md` §1 rejects |
| `keymantouch.platformDropped` | warning | the `desktop` platform |
| `keymantouch.presentationDropped` | accept | fonts and font sizes, `displayUnderlying`, `defaultHint` `dot`, key styles (`sp` 1, 2, 8, `dk`), special labels other than those of the functions |
| `keymantouch.modifierOverrideDropped` | warning | a key's `layer` (the modifier state its key event carries for the rules) that names a layer without modifiers, so it has none to carry; a `layer` naming a modifier layer is read (`coverage/keymantouch.md` §3) |
| `keymantouch.keyNotExpressible` | warning | a `K_` key without a character or a function of SPEC §8: `K_ROPT` (hide the keyboard), Control, arrows, … |
| `keymantouch.noOutput` | warning | a key whose output only the `.kmn` rules give (`T_` ids, `K_` ids outside the base and Shift layers), imported without them |
| `keymantouch.setNotExpressible` | warning | export: a second touch set of the same device class, or a set with `orientation` |
| `keymantouch.geometryDropped` | warning | export: `rowHeights` and `stretch` |
| `keymantouch.outputNeedsRules` | warning | export without a `.kmn`: dead keys and markers, which a touch layout cannot type by itself |
| `keymantouch.flickPathDropped` | warning | export: a flick of more than one direction |

### Family `qmk`

17 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `qmk.boardMissing` | **fatal** | a `keymap.json`, VIA or Vial output, or a `keymap.json` import, without `targets.qmk.keyboard`, `layout` or `keys`: nothing says which key of the board is which position. In the file: give the three members (a tool fills them from the board's `info.json`, rule `positions`) |
| `qmk.matrixMissing` | **fatal** | a VIA or Vial output with a `targets.qmk.keys` entry without `matrix`, or with a `matrix` place outside a given `targets.qmk.matrix`: the file has no place for its keycode. In the file: give every key its `matrix` place from the board's `info.json`, and `matrix` the board's size |
| `qmk.viaIdMissing` | **fatal** | a VIA output without `targets.via.vendorId` or `productId`: VIA loads a file only on the board with its USB ids. In the file: give `targets.via.vendorId` and `productId` from the board's `info.json` |
| `qmk.malformed` | **fatal** | the `keymap.json` to import is not a JSON object with `layers` as an array of arrays of strings, or a layer does not have one keycode per entry of `targets.qmk.keys` |
| `qmk.noHardwareLayers` | error | the file has no hardware layers: a programmable keyboard types the hardware layers. In the file: hardware layers. Accepted: the base layer holds the keycode of rule `keycode` for every key, as if nothing were bound |
| `qmk.hostLayoutMissing` | error | a binding types a character and the file has no `hostLayout`: the build cannot know which key types it on the host. In the file: `hostLayout` (a tool fills it from the host's layout file). Accepted: every binding that types a character is left out (`KC_NO` in the base layer, `KC_TRNS` in the others) |
| `qmk.characterNotTypable` | error | a binding types one character that `hostLayout.characters` lacks, or whose host key has no row in `targets/qmk-default-keycode.tsv`; one entry per position and layer. In the file: add the character to the host table, or a host layout that has it. Accepted: the binding is left out (`KC_NO` in the base layer, `KC_TRNS` in the others) |
| `qmk.outputNotOneCharacter` | error | a binding that types no character or more than one (a string, CodeUnits, a marker): a key sends one press. In the file: bind one character, or pin `targets.qmk.keys[].keycode` for the key. Accepted: the binding is left out, as for `qmk.characterNotTypable` |
| `qmk.tooManyLayers` | error | a VIA or Vial output with more built layers (the base layer and `targets.qmk.layers`) than `targets.qmk.layerCount`. In the file: fewer `layers`, or the board's real `layerCount`. Accepted: the layers past `layerCount` are left out, and the keys that turn them on hold `KC_NO` |
| `qmk.positionWithoutBoardKey` | warning | a position bound in a built layer that no `targets.qmk.keys` entry names: the board has no key for it; its bindings are left out |
| `qmk.keycodeMissing` | warning | a board key whose position the base layer does not bind and that has no row in `targets/qmk-default-keycode.tsv` and no pinned `keycode`: it holds `KC_NO` |
| `qmk.deadKeyNotCompiled` | warning | a dead-key binding: the firmware holds no dead-key state; the binding is left out, as for `qmk.characterNotTypable` |
| `qmk.stateFromHost` | warning | a modifier set of the hardware layers that no `targets.qmk.layers` entry builds: the modifier keys reach the host, which types what its layout gives for them; one entry per set (`targets/qmk.md` §4) |
| `qmk.layerKeyBound` | warning | a position in the `keys` of a `targets.qmk.layers` entry has a binding in the base layer: the layer key takes its place, the binding is left out |
| `qmk.transformNotCompiled` | warning | transforms and reorders (§13): the firmware sends each key's own press; they are left out |
| `qmk.keycodeNotImported` | warning | import: a base-layer keycode that is neither a host press of `hostLayout` nor the keycode of rule `keycode` of its key (layer keys, mod-taps, macros, keycodes of other features); the key gets no binding |
| `qmk.layerNotImported` | warning | import: a layer of `keymap.json` other than layer 0; it is left out (one entry per layer) |

### Family `kanata`

10 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `kanata.noHardwareLayers` | error | the file has no hardware layers. In the file: hardware layers. Accepted: `defsrc` lists every row of `targets/kanata-default-keyname.tsv` and the base layer sends each key itself |
| `kanata.hostLayoutMissing` | error | a binding types a character and the file has no `hostLayout`. In the file: `hostLayout`. Accepted: every binding that types a character is left out (`XX` in the base layer, `_` in the others) |
| `kanata.characterNotTypable` | error | a binding types one character that `hostLayout.characters` lacks, or whose host key has no Kanata name; one entry per position and layer. In the file: add the character to the host table. Accepted: the binding is left out (`XX` in the base layer, `_` in the others) |
| `kanata.outputNotOneCharacter` | error | a binding that types no character or more than one (a string, CodeUnits, a marker). In the file: bind one character. Accepted: the binding is left out, as for `kanata.characterNotTypable` |
| `kanata.keyNameMissing` | error | a position the build remaps has no Kanata key name (no pin, no row of `targets/kanata-default-keyname.tsv`). In the file: pin `targets.kanata.keys.<p>.name`. Accepted: the position is left out |
| `kanata.keyNameDuplicate` | error | two positions get the same Kanata key name. In the file: pin another `targets.kanata.keys.<p>.name` for one of them. Accepted: the later position in `defsrc` order is left out |
| `kanata.deadKeyNotCompiled` | warning | a dead-key binding: the build holds no dead-key state; the binding is left out, as for `kanata.characterNotTypable` |
| `kanata.stateFromHost` | warning | a modifier set of the hardware layers that no `targets.kanata.layers` entry builds: the modifier keys reach the host, which types what its layout gives for them; one entry per set (`targets/kanata.md` §3) |
| `kanata.layerKeyBound` | warning | a position in the `keys` of a `targets.kanata.layers` entry has a binding in the base layer: the layer key takes its place, the binding is left out |
| `kanata.transformNotCompiled` | warning | transforms and reorders (§13): Kanata sends each key's own press; they are left out |

### Family `keyd`

24 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `keyd.noHardwareLayers` | error | the file has no hardware layers (0.13). In the file: hardware layers. Accepted: the `.conf` holds `[ids]`, `[global]` and an empty layout section, and keyd passes every key through (`targets/keyd.md` §8) |
| `keyd.keyNameMissing` | error | a position the build writes has no keyd key name (no pin, no row of `targets/keyd-default-keyname.tsv`). In the file: pin `targets.keyd.keys.<p>.name`. Accepted: the position is left out |
| `keyd.keyNameDuplicate` | error | two positions get the same keyd key name. In the file: pin another `targets.keyd.keys.<p>.name` for one of them. Accepted: the later position in the order of `targets/keyd.md` §6.1 is left out |
| `keyd.characterNotTypable` | error | an output has a character keyd cannot send: U+0080, a character above it that keyd's table lacks (`targets/keyd.md` §4), or a control character other than Backspace, Tab, Line Feed, Return, Escape and Delete; keyd itself drops it without a warning (measured); one entry per position and state, or per dead-key entry. In the file: change the output. Accepted: the entry is `noop`; a dead-key entry is not written |
| `keyd.outputTooLong` | error | an output needs a `macro()` of more than 256 keys or an entry of more than 512 bytes, keyd's limits. In the file: a shorter output. Accepted: the entry is `noop` |
| `keyd.tooManyLayers` | error | the sections of the build need more than the 26 layers keyd gives a configuration (`targets/keyd.md` §7). In the file: fewer dead keys in `targets.keyd.deadKeys`, or `targets.keyd.capsLock` `"host"`. Accepted: the dead keys from the first that does not fit on, in `deadKeys` order, are not built |
| `keyd.tooManyMacros` | error | the file needs more than the 256 macros keyd gives a configuration: every entry with a character U+0080 or above or a `macro()` counts one (`targets/keyd.md` §7). In the file: fewer dead keys in `targets.keyd.deadKeys`, `targets.keyd.capsLock` `"host"`, or fewer such outputs. Accepted: such entries after the 256th, in the order of the file, are `noop` |
| `keyd.fileTooLarge` | **fatal** | the written `.conf` would have more than 4096 lines or 65,536 bytes, which keyd refuses. In the file: fewer dead keys in `targets.keyd.deadKeys`, `targets.keyd.capsLock` `"host"`, or shorter outputs |
| `keyd.unicodeNeedsCompose` | warning | the layout sends characters U+0080 and above as keyd's compose sequences: they type only where the display server's layout is US and its input method reads the compose lines the build writes, never on the text console; one entry per build with such characters (`targets/keyd.md` §6.2) |
| `keyd.layerNotBuilt` | warning | a layer, or one of its modifier sets, needs a component other than `shift`, `altR` and `caps`; keyd applies the layout under Control and Alt itself, so the build leaves it out (`targets/keyd.md` §3) |
| `keyd.numLockKeyNotBuilt` | warning | a `numLock` position is left out: keyd would send its character whatever Num Lock says; the host's number pad stays |
| `keyd.capsLockFromHost` | warning | `targets.keyd.capsLock` is `"host"` and some Caps Lock output differs from what the host's US Caps Lock gives, or an output has a character U+0080 and above, whose sequence the host's Caps Lock breaks (measured); one entry per build listing the positions |
| `keyd.deadKeyNotBuilt` | warning | a dead key that `targets.keyd.deadKeys` leaves out, or that `keyd.tooManyLayers` drops: its keys are `noop`, and an entry whose result is that dead key is not written |
| `keyd.deadKeyFallback` | warning | `noMatch` and `spacing` are not compiled: after a dead key, a key without an entry types its own output and the spacing is lost; Space types a space; the dead key again types nothing and stays pending; another dead key becomes pending (`targets/keyd.md` §5); one entry per build with dead keys, the dead keys and their `noMatch` in `detail` |
| `keyd.deadKeyCapsLock` | warning | with `capsLock` `"layer"` and Caps Lock on, a pending dead key composes as though Caps Lock were off (`targets/keyd.md` §5); one entry per build with dead keys and Caps Lock sections |
| `keyd.markerNotCompiled` | warning | a binding emits a marker; the output is written without it |
| `keyd.transformNotCompiled` | warning | a transform, reorder or backspace transform (§13); a keyd build compiles `deadKeys` only |
| `keyd.settingNotCompiled` | warning | a setting keyd cannot express: `capsLockOffBy` `shift`, `bidiMarksOnShiftBackspace` |
| `keyd.malformed` | **fatal** | import: the input is not UTF-8 text, or it has no layout section `[<name>:layout]` (`coverage/keyd.md` §2) |
| `keyd.sectionDropped` | warning | import: a section that is neither `[ids]`, `[global]`, the layout section nor one of the sections its fixed entries and dead keys reach (other layers, `[main]`, `[aliases]`, a second layout), and the `[global]` entries other than `default_layout`; one entry per section |
| `keyd.entryDropped` | warning | import: an entry whose key name keyd's table does not give a position, or whose value is not a character, `noop`, a key of `targets/keyd.md` §4, a `macro()` of those, or the pattern's `layer()`, `oneshot()` and `toggle()` (overloads, chords, keys with modifiers such as `C-a`, function keys) (`coverage/keyd.md` §3) |
| `keyd.includeDropped` | warning | import: an `include` line; the file it names is not read |
| `keyd.memberDropped` | warning | import: an `[ids]` line that is not an item of `targets.keyd.ids` (a mouse id `m:`, another form), or a layout name that is not a `targets.keyd.name`; not kept |
| `keyd.syntaxDetailsIgnored` | accept | import: text that is not layout data (comments, blank lines, CRLF line ends, which of a key's two names is written, the order of entries and sections) is not kept |

### Family `dof`

11 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `dof.malformed` | **fatal** | the input is not a `.dof` file: not JSON, not an object, no `layers.main`, or a layer row that is not a string |
| `dof.memberDropped` | warning | import: a member `coverage/dof.md` §2 does not list |
| `dof.comboDropped` | warning | import: `combos` (keys pressed together) |
| `dof.specialKeyDropped` | warning | import: a modifier, `menu`, `fn` or `del` key on a position that is not that key (`coverage/dof.md` §3); left out |
| `dof.layerKeyDropped` | warning | import: a layer key `@X` that is not in `main` and not in `shift` on a position whose `main` key is a layer key, a magic key whose label is not a marker id or is `repeat`, or a binding on a position that operates a layer's component; left out |
| `dof.layerDropped` | warning | import: a layer whose name is not a modifier component name or is a built-in one, or that no layer key reaches; left out |
| `dof.positionNotExpressible` | warning | export: a bound position without a cell in the grid (`targets/dof.md` §2), or with the cell of a position before it in code-point order; left out |
| `dof.layerNotExpressible` | warning | export: a modifier set other than `[]`, `["shift"]`, one `altR` or custom component, or `shift` and one of those (`targets/dof.md` §4); left out |
| `dof.outputNotExpressible` | warning | export: a binding with variables or markers other than those of the magic group, or CodeUnits; written as `~` |
| `dof.deadKeyDropped` | warning | export: a dead key, written as `~`, and `deadKeys` |
| `dof.transformNotExpressible` | warning | export: transform and reorder groups other than the magic group of `coverage/dof.md` §4 |

### Family `akl`

12 kinds, from [SPEC.md](../SPEC.md).

| kind | default | when |
|---|---|---|
| `akl.malformed` | **fatal** | the input is not a layout `.jsonc`: not JSON with comments, no `layout.fingers` array of strings, or a number of rows other than one to four or six |
| `akl.memberDropped` | warning | import: a member `coverage/akl.md` §2 does not list, a member of `board` other than its five, a non-empty `magic.magicKeys` |
| `akl.tokenDropped` | warning | import: a token of `layout.fingers` or `layout.thumbs` that is not one character, `space`, `␣` or `skip` |
| `akl.layersDropped` | warning | import: the member `layers` (other layers) |
| `akl.comboDropped` | warning | import: `combos` (keys pressed together) |
| `akl.ruleDropped` | warning | import: a magic rule whose `inputs` or `output` is not a non-empty string |
| `akl.positionNotExpressible` | warning | export: a bound position without a cell (`targets/akl.md` §2), or with the cell of a position before it in code-point order; left out |
| `akl.layerDropped` | warning | export: a hardware layer other than `[]`, and a `["shift"]` layer that differs from the implied one (`coverage/akl.md` §3) |
| `akl.outputNotExpressible` | warning | export: a binding that is not one character: several characters, variables, markers, CodeUnits; written as `skip` |
| `akl.deadKeyDropped` | warning | export: a dead key, written as `skip`, and `deadKeys` |
| `akl.duplicateOutput` | warning | export: a character two positions type; the position whose id is later in code-point order is written as `skip` |
| `akl.transformNotExpressible` | warning | export: a transform whose `from` or `to` is not literal text, and reorders |

### Family `windowsDefault`

22 kinds, from [targets/windows.md](../targets/windows.md), [targets/windows-install.md](../targets/windows-install.md).

| kind | default | when |
|---|---|---|
| `windowsDefault.altGr` | accept | the default rule `altGr` decided: locale flags |
| `windowsDefault.attributes` | accept | the default rule `attributes` decided: `CAPLOK`, `SGCAPS`, `CAPLOKALTGR`, `KANALOK` |
| `windowsDefault.builds` | accept | the default rule `builds` decided: which DLL builds |
| `windowsDefault.deadCharacter` | accept | the default rule `deadCharacter` decided: dead character per dead key |
| `windowsDefault.dllName` | accept | the default rule `dllName` decided: file name |
| `windowsDefault.enableForSignInAndNewUsers` | accept | the default rule `enableForSignInAndNewUsers` decided: whether the installer also puts the layout on the sign-in screen and into the profile new accounts are made from |
| `windowsDefault.enableForUser` | accept | the default rule `enableForUser` decided: whether the installer adds the layout to the installing user's input list |
| `windowsDefault.kbdVersion` | accept | the default rule `kbdVersion` decided: version word |
| `windowsDefault.keyboardType` | accept | the default rule `keyboardType` decided: `dwType`, `dwSubType` |
| `windowsDefault.lrmRlm` | accept | the default rule `lrmRlm` decided: locale flags |
| `windowsDefault.modNumber` | accept | the default rule `modNumber` decided: `ModNumber`, columns |
| `windowsDefault.modifierBits` | accept | the default rule `modifierBits` decided: `VK_TO_BIT` |
| `windowsDefault.productCode` | accept | the default rule `productCode` decided: the product GUID: ownership marker of the KLID, key of the uninstall entry, upgrade identity |
| `windowsDefault.registration` | accept | the default rule `registration` decided: `Layout Text`, locale and custom-language values |
| `windowsDefault.scanCodeFlags` | accept | the default rule `scanCodeFlags` decided: flags per scan code |
| `windowsDefault.scanCodeTableSize` | accept | the default rule `scanCodeTableSize` decided: `bMaxVSCtoVK` |
| `windowsDefault.shiftLock` | accept | the default rule `shiftLock` decided: locale flags |
| `windowsDefault.strings` | accept | the default rule `strings` decided: strings 1000, 1100, 1200 |
| `windowsDefault.tables` | accept | the default rule `tables` decided: table widths and row order |
| `windowsDefault.uninstallEntry` | accept | the default rule `uninstallEntry` decided: product name, version and publisher of the uninstall entry |
| `windowsDefault.versionInfo` | accept | the default rule `versionInfo` decided: version resource |
| `windowsDefault.vk` | accept | the default rule `vk` decided: VK per position, standard keys |

### Family `macosDefault`

17 kinds, from [targets/macos.md](../targets/macos.md).

| kind | default | when |
|---|---|---|
| `macosDefault.bundleId` | accept | the default rule `bundleId` decided: `org.yakbd.keyboardlayout.` + slug of `metadata.id` |
| `macosDefault.bundleName` | accept | the default rule `bundleName` decided: bundle name = the layout name |
| `macosDefault.bundleVersion` | accept | the default rule `bundleVersion` decided: the leading `a`, `a.b` or `a.b.c` digits of `metadata.version`; `1.0` if there are none |
| `macosDefault.commandMap` | accept | the default rule `commandMap` decided: a state with Command that no layer serves types as the same state without Command |
| `macosDefault.controlMap` | accept | the default rule `controlMap` decided: a state with Control that no layer serves types as the state without Control, the letters `A`–`Z`, `a`–`z` turned into U+0001–U+001A |
| `macosDefault.group` | accept | the default rule `group` decided: `126` (Unicode) |
| `macosDefault.hardwareRanges` | accept | the default rule `hardwareRanges` decided: one `<layout first="0" last="255">` |
| `macosDefault.inputSourceId` | accept | the default rule `inputSourceId` decided: bundle id + `.` + slug of the layout name |
| `macosDefault.isoKeys` | accept | the default rule `isoKeys` decided: when a layer binds `IntlBackslash`: `Backquote` on 10 and `IntlBackslash` on 50 (the table's two codes swapped) |
| `macosDefault.keyCode` | accept | the default rule `keyCode` decided: key code per position from `targets/macos-default-keycode.tsv` |
| `macosDefault.keyboardId` | accept | the default rule `keyboardId` decided: −2 − (FNV-1a 32 of the UTF-8 input-source id, mod 32767): a number from −32768 to −2 |
| `macosDefault.language` | accept | the default rule `language` decided: the language subtag of `metadata.id` |
| `macosDefault.layoutName` | accept | the default rule `layoutName` decided: layout name: `metadata.name` with `/`, `:` and control characters removed, cut to 128 characters; `metadata.id` if that is empty |
| `macosDefault.localizedNames` | accept | the default rule `localizedNames` decided: `metadata.localizedNames` |
| `macosDefault.maxout` | accept | the default rule `maxout` decided: the longest single output in UTF-16 units: a terminator, a key or a `when` output (at least 1) |
| `macosDefault.standardKeys` | accept | the default rule `standardKeys` decided: standard keys the file leaves unbound get the table's `output` |
| `macosDefault.stateName` | accept | the default rule `stateName` decided: state name of a dead key: its id when that is an XML NMTOKEN of at most 64 characters other than `none`, else `dk<n>` (n = its 1-based place in ascending id order) |

### Family `xkbDefault`

10 kinds, from [targets/xkb.md](../targets/xkb.md).

| kind | default | when |
|---|---|---|
| `xkbDefault.characters` | accept | the default rule `characters` decided: `keysyms`: keysym names and `U` keysyms |
| `xkbDefault.compose` | accept | the default rule `compose` decided: a Compose file when the file has dead keys, beginning with `include "%L"` |
| `xkbDefault.deadKeysym` | accept | the default rule `deadKeysym` decided: `dead_` + the dead key's id when that is a dead keysym; else by its `spacing` (§4 table); else the first free spare keysym |
| `xkbDefault.description` | accept | the default rule `description` decided: `metadata.name` |
| `xkbDefault.keyName` | accept | the default rule `keyName` decided: key name per position from `targets/xkb-default-keyname.tsv` |
| `xkbDefault.keyType` | accept | the default rule `keyType` decided: per key, the first stock type of §3 that gives every state its output; else the closest one (or a yakbd type with `customTypes`) |
| `xkbDefault.levelThree` | accept | the default rule `levelThree` decided: `altR` is the level-3 shift (Right Alt, AltGr) |
| `xkbDefault.shortDescription` | accept | the default rule `shortDescription` decided: the language subtag of `metadata.id` |
| `xkbDefault.symbolsName` | accept | the default rule `symbolsName` decided: symbols file and layout name: `yakbd-` + slug of `metadata.id` |
| `xkbDefault.variant` | accept | the default rule `variant` decided: `basic`: the one section is the file's default, a layout of its own |

### Family `androidDefault`

7 kinds, from [targets/android.md](../targets/android.md).

| kind | default | when |
|---|---|---|
| `androidDefault.deadKeyAccent` | accept | the default rule `deadKeyAccent` decided: the combining character of each dead key: the one whose spacing accent is the dead key's `spacing`, else the one that composes the most entries (the lowest on a tie) |
| `androidDefault.keyCode` | accept | the default rule `keyCode` decided: key code per position from `targets/android-default-keycode.tsv` |
| `androidDefault.keyboardLocale` | accept | the default rule `keyboardLocale` decided: the language subtag of `metadata.id`, then `metadata.locales`, without repeats |
| `androidDefault.label` | accept | the default rule `label` decided: `metadata.name` (`metadata.id` when empty) |
| `androidDefault.layoutName` | accept | the default rule `layoutName` decided: the package slug of `metadata.id` |
| `androidDefault.packageName` | accept | the default rule `packageName` decided: `org.yakbd.keyboard.` + package slug of `metadata.id` + `.kcm` |
| `androidDefault.scanCode` | accept | the default rule `scanCode` decided: scan code per position from `targets/android-default-keycode.tsv` |

### Family `androidimeDefault`

8 kinds, from [targets/androidime.md](../targets/androidime.md).

| kind | default | when |
|---|---|---|
| `androidimeDefault.keyCode` | accept | the default rule `keyCode` decided: key code per position from `targets.android.keys`, else the table of `android` (`targets/android-default-keycode.tsv`) |
| `androidimeDefault.language` | accept | the default rule `language` decided: the language subtag of `metadata.id` |
| `androidimeDefault.packageName` | accept | the default rule `packageName` decided: `org.yakbd.keyboard.` + package slug of `metadata.id` + `.ime` |
| `androidimeDefault.physicalKeys` | accept | the default rule `physicalKeys` decided: `true` when the file has hardware layers, else `false` |
| `androidimeDefault.popupColumns` | accept | the default rule `popupColumns` decided: 8 |
| `androidimeDefault.returnKeyLabels` | accept | the default rule `returnKeyLabels` decided: `default` ⏎ (U+23CE), `go` Go, `search` Search, `send` Send, `next` Next, `done` Done, `previous` Previous |
| `androidimeDefault.systemRow` | accept | the default rule `systemRow` decided: the bottom row of a set with `systemRow`: `layerSwitch`, `nextKeyboard`, `space`, `enter` (§2.1) |
| `androidimeDefault.touchFromHardware` | accept | the default rule `touchFromHardware` decided: a file without touch layer sets gets one, derived from its hardware layers (§2.2) |

### Family `iosDefault`

6 kinds, from [targets/ios.md](../targets/ios.md).

| kind | default | when |
|---|---|---|
| `iosDefault.language` | accept | the default rule `language` decided: the language subtag of `metadata.id` |
| `iosDefault.nextKeyboardKey` | accept | the default rule `nextKeyboardKey` decided: a layer of a set without `systemRow` that places no key with `function` `nextKeyboard` gets one (width 1) at the start of its last row |
| `iosDefault.popupColumns` | accept | the default rule `popupColumns` decided: 8 |
| `iosDefault.returnKeyLabels` | accept | the default rule `returnKeyLabels` decided: `default` ⏎ (U+23CE), `go` Go, `google` Google, `join` Join, `next` Next, `route` Route, `search` Search, `send` Send, `yahoo` Yahoo, `done` Done, `emergencyCall` Emergency, `continue` Continue |
| `iosDefault.systemRow` | accept | the default rule `systemRow` decided: the bottom row of a set with `systemRow`: `layerSwitch`, `nextKeyboard`, `space`, `enter`, as `targets/androidime.md` §2.1 |
| `iosDefault.touchFromHardware` | accept | the default rule `touchFromHardware` decided: a file without touch layer sets gets one, derived from its hardware layers, as `targets/androidime.md` §2.2 |

### Family `chromeosDefault`

7 kinds, from [targets/chromeos.md](../targets/chromeos.md).

| kind | default | when |
|---|---|---|
| `chromeosDefault.code` | accept | the default rule `code` decided: the DOM code per position from `targets/chromeos-default-code.tsv` |
| `chromeosDefault.description` | accept | the default rule `description` decided: `metadata.description`, else `metadata.name`; cut to 132 characters |
| `chromeosDefault.engineId` | accept | the default rule `engineId` decided: `yakbd-` + slug of `metadata.id` (as `targets/macos.md` §1), cut to 64 characters |
| `chromeosDefault.language` | accept | the default rule `language` decided: the language subtag of `metadata.id` |
| `chromeosDefault.name` | accept | the default rule `name` decided: `metadata.name`, cut to 75 characters |
| `chromeosDefault.systemLayout` | accept | the default rule `systemLayout` decided: `us` |
| `chromeosDefault.version` | accept | the default rule `version` decided: the leading `a`, `a.b`, `a.b.c` or `a.b.c.d` digits of `metadata.version` when each is 0–65535, has no leading zero and not all are 0; `1.0` otherwise |

### Family `keymanDefault`

10 kinds, from [targets/keyman.md](../targets/keyman.md).

| kind | default | when |
|---|---|---|
| `keymanDefault.copyright` | accept | the default rule `copyright` decided: `metadata.copyright`; without it the package has no copyright line |
| `keymanDefault.form` | accept | the default rule `form` decided: `abnt2` when the hardware layers bind `IntlBackslash` and `IntlRo`; else `jis` when they bind `IntlRo` or `IntlYen`; else `iso` when they bind `IntlBackslash`; else `us` |
| `keymanDefault.keyboardId` | accept | the default rule `keyboardId` decided: `yakbd_` + slug of `metadata.id`: lower case, each run of characters other than `a`–`z` and `0`–`9` becomes one `_`, no `_` at the start or end |
| `keymanDefault.kmcVersion` | accept | the default rule `kmcVersion` decided: `18.0.255` |
| `keymanDefault.languages` | accept | the default rule `languages` decided: the tag of `metadata.id` up to its first singleton subtag (`-t-`, `-u-`, `-x-`, …), then each of `metadata.locales` the same way, without repeats (a pinned list, too, names each tag once) |
| `keymanDefault.name` | accept | the default rule `name` decided: `metadata.name` |
| `keymanDefault.packageId` | accept | the default rule `packageId` decided: the keyboard id |
| `keymanDefault.route` | accept | the default rule `route` decided: `kmn` when the file has touch layer sets, else `ldml` |
| `keymanDefault.touchFromHardware` | accept | the default rule `touchFromHardware` decided: a touch layout written for a file without touch layer sets (`convert -to keymantouch`) is derived from its hardware layers, as `targets/androidime.md` §2.2 (D312) |
| `keymanDefault.version` | accept | the default rule `version` decided: the leading one, two or three dot-separated integers of `metadata.version`, padded with `.0` to three; `1.0.0` when it has none |

### Family `qmkDefault`

9 kinds, from [targets/qmk.md](../targets/qmk.md).

| kind | default | when |
|---|---|---|
| `qmkDefault.keycode` | accept | the default rule `keycode` decided: the base-layer keycode of a board key whose position the base layer does not bind: its position's keycode in `targets/qmk-default-keycode.tsv`; `KC_NO` for a board key without a position |
| `qmkDefault.keymap` | accept | the default rule `keymap` decided: the keymap name: `yakbd` |
| `qmkDefault.layerCount` | accept | the default rule `layerCount` decided: the board holds 4 layers for VIA and Vial |
| `qmkDefault.layers` | accept | the default rule `layers` decided: no layers above the base layer: every modifier key is the host's own key |
| `qmkDefault.matrix` | accept | the default rule `matrix` decided: the matrix size: one more than the largest row and the largest column of `keys[].matrix` |
| `qmkDefault.positions` | accept | the default rule `positions` decided: when a tool fills `keys` from an `info.json`: the position of each board key by row and place (§3) |
| `qmkDefault.viaName` | accept | the default rule `viaName` decided: the VIA file's name: `metadata.name`, cut to 250 characters |
| `qmkDefault.vialLayoutOptions` | accept | the default rule `vialLayoutOptions` decided: the Vial layout options: `0` |
| `qmkDefault.vialUid` | accept | the default rule `vialUid` decided: the Vial keyboard id: `0` |

### Family `kanataDefault`

2 kinds, from [targets/kanata.md](../targets/kanata.md).

| kind | default | when |
|---|---|---|
| `kanataDefault.keyName` | accept | the default rule `keyName` decided: the Kanata key name of a position: its name in `targets/kanata-default-keyname.tsv` |
| `kanataDefault.layers` | accept | the default rule `layers` decided: no layers above the base layer: every modifier key is the host's own key |

### Family `keydDefault`

5 kinds, from [targets/keyd.md](../targets/keyd.md).

| kind | default | when |
|---|---|---|
| `keydDefault.capsLock` | accept | the default rule `capsLock` decided: `layer` when an output has a character U+0080 or above or Caps Lock does more than swap the case of ASCII letters, else `host` |
| `keydDefault.deadKeys` | accept | the default rule `deadKeys` decided: every dead key a binding of the build types or an entry's result reaches, in code-point order of their ids |
| `keydDefault.ids` | accept | the default rule `ids` decided: the `[ids]` section: `*`, every keyboard |
| `keydDefault.keyName` | accept | the default rule `keyName` decided: the keyd key name of a position: its name in `targets/keyd-default-keyname.tsv` |
| `keydDefault.name` | accept | the default rule `name` decided: the layout's name and section prefix: the slug of `metadata.id` with `_`, at most 15 characters |

### Family `dofDefault`

4 kinds, from [targets/dof.md](../targets/dof.md).

| kind | default | when |
|---|---|---|
| `dofDefault.board` | accept | the default rule `board` decided: the board `ansi` |
| `dofDefault.cells` | accept | the default rule `cells` decided: the cell of each bound position: its cell in the position table of the board (§2) minus the anchor; writing, `Space` without a cell goes to the first free thumb cell; reading, the thumb cell that types a space is the position `Space` (§2) |
| `dofDefault.finger` | accept | the default rule `finger` decided: the finger of a position without `finger`, in a file that writes its fingering cell by cell (§3): the `finger` column of the board's position table, `LT` for `ThumbLeft<n>`, `RT` for `ThumbRight<n>`; for a cell the table has no position for, `LI` in the left half of its row and `RI` in the right half (§3) |
| `dofDefault.layerNames` | accept | the default rule `layerNames` decided: the name of a layer other than `main` and `shift` whose `id` is not a valid name: the component of its modifier set (§4), with `-shift` added for a set that also holds `shift` |

### Family `aklDefault`

3 kinds, from [targets/akl.md](../targets/akl.md).

| kind | default | when |
|---|---|---|
| `aklDefault.board` | accept | the default rule `board` decided: the `board` member `{ "alphaTopRow": 0, "isRowStaggered": true, "mirrorLeftRowStagger": false, "rowOrColumnStagger": [0, 0.25, 0.75], "splitAngle": 0 }` (a row-staggered PC keyboard) |
| `aklDefault.cells` | accept | the default rule `cells` decided: the cell of each bound position: its cell in `targets/akl-default-cell.tsv`, or the thumb cell of `ThumbLeft<n>` / `ThumbRight<n>` (§2); writing, `Space` without a pin goes to the first free `leftThumb` cell; reading, the thumb cell that types a space is the position `Space` (§2) |
| `aklDefault.finger` | accept | the default rule `finger` decided: the finger of a position without `finger`: the `finger` column of `targets/akl-default-cell.tsv`; for a cell the table has no position for, `LI` in the left half of its row and `RI` in the right half (§3) |
