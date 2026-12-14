# Target `androidime`: default rules and pinning (normative)

How a `.kbl.json` file becomes an Android on-screen keyboard: the sources of one input method for this one layout
(SPEC §16.7), when `targets.androidime` is silent. The build compiles the layout and writes it, with the Kotlin
sources of the YAKBD input method that the tool carries, into a folder that a developer builds into their own app (D277). The app, its application id, name, version and
signing are the developer's, never the file's. This target has no position table:
touch keys are KeyIds. Its physical-key mode uses the table of `android` (SPEC §16, D151). Android facts are cited
as **[AOSP]** (Android's public developer documentation and AOSP source, recorded in `CLEAN-ROOM.md`, "Android") or
**unmeasured** (this specification's choice, the Android behaviour behind it not yet measured; §8).

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): one-line rules, no heuristics, knowingly wrong for many
   layouts. A layout that needs anything else says it in `targets.androidime`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `androidimeDefault.<rule>` (SPEC §17.1) with what it decided in
   `detail.value`; policy `accept` by default, `"androidimeDefault.*": "error"` makes a file fully explicit.
4. **One layout, one keyboard** (D150): every build takes one `.kbl.json` file and writes the sources of one input
   method with one subtype. Two layouts give two folders with two package names, which one app can carry side by side.
5. What the touch model says (SPEC §9.4, §14.4) is compiled as §2 to §4 say. The rest is a loss of a kind of
   SPEC §17.3. The form in which the build stores the compiled layout (the touch runtime file) is build output, an
   internal contract between the tool and the keyboard sources it writes, and not part of this format (D280; the
   tool's `docs/touch-runtime.md` in `yakbd/yakbd-cli`).

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `packageName` | `org.yakbd.keyboard.` + package slug of `metadata.id` + `.ime` | `packageName` | 5 |
| `language` | the language subtag of `metadata.id` | `language` | 5 |
| `touchFromHardware` | a file without touch layer sets gets one, derived from its hardware layers (§2.2) | `touch` in the file | 2 |
| `systemRow` | the bottom row of a set with `systemRow`: `layerSwitch`, `nextKeyboard`, `space`, `enter` (§2.1) | `systemRow` | 2 |
| `returnKeyLabels` | `default` ⏎ (U+23CE), `go` Go, `search` Search, `send` Send, `next` Next, `done` Done, `previous` Previous | `returnKeyLabels` (per action) | 2 |
| `popupColumns` | 8 | `popupColumns` | 2 |
| `physicalKeys` | `true` when the file has hardware layers, else `false` | `physicalKeys` | 3 |
| `keyCode` | key code per position from `targets.android.keys`, else the table of `android` (`targets/android-default-keycode.tsv`) | `targets.android.keys.<p>` | 3 |

**Package slug** (rule `packageName`): `metadata.id` in lower case, every run of characters outside `a`–`z`, `0`–`9`
replaced by one `_`, leading and trailing `_` removed, `layout` if nothing is left, and `l` put in front when it
starts with a digit, and `_` put after it when it is a Java or Kotlin keyword (`is` → `is_`): `fo-t-k0-windows` →
`org.yakbd.keyboard.fo_t_k0_windows.ime`. The package name is the Kotlin package of the sources: segments of
`a`–`z`, `A`–`Z`, `0`–`9` and `_`, each starting with a letter, none a Java or Kotlin keyword (a pinned `packageName` with
such a segment is `androidime.nameInvalid`; accepted, the rule's value is used, D315). A hyphen is not allowed, so the slug of
`targets/macos.md` does not fit. The package also names the input method's resources and asset (§5), so one app can
hold several keyboards. The suffix `.ime` keeps it apart from the receiver package of the same layout's
physical-keyboard build (`targets/android.md`), so one app can hold both.

## 2. Touch layout

The touch layer sets of the file are compiled as SPEC §9.4 and §14.4 say, with the choices of §2.4. The keyboard
chooses the set for its screen at run time.

### 2.1 System row (rule `systemRow`)

A set with `systemRow: true` gets one more row at the bottom of every layer, of height 1 (in `rowHeights` units),
holding the keys of `systemRow` left to right (default `layerSwitch`, `nextKeyboard`, `space`, `enter`):

- `layerSwitch`, width 1.5 (compiled id `@layerSwitch.<the layer it switches to>`, §2.4).
  The set's *letter layers* are `base` and every layer that a key with `function` `shift` or `capsLock` switches to;
  its other layers are *symbol layers*. On a letter layer the key switches to the first symbol layer in file order
  (label `123`), on a symbol layer to `base` (label `ABC`). A set without symbol layers gets no layer-switch key.
- `nextKeyboard`, width 1: `function` `nextKeyboard` (hidden when the system offers its own switch, §2.4).
- `space`, width 5, `stretch`: output `" "`, `function` `space`.
- `enter`, width 1.5: `function` `enter`; its label follows the field's action (rule `returnKeyLabels`).
- `{ "keyId": id }`: the file's key `id`.

The row takes part in the geometry of its layer like any other row (it may be the widest one).

### 2.2 A touch layout from the hardware layers (rule `touchFromHardware`)

A file without `touch` gets one set: no `minDeviceWidth`, no orientation, `systemRow: true`, and two layers, `base`
from the hardware state without modifiers and `shift` (with `returnLayerId: base`) from the state with Shift
(each resolved with SPEC §9.3). The rows are four rows of positions, each position that has a binding in that state
becoming a key of width 1 with the binding's output or dead key:

1. `Digit1` … `Digit0`, `Minus`, `Equal`;
2. `KeyQ` … `KeyP`, `BracketLeft`, `BracketRight`;
3. `KeyA` … `KeyL`, `Semicolon`, `Quote`, `Backslash`;
4. `IntlBackslash`, `KeyZ` … `KeyM`, `Comma`, `Period`, `Slash`;

with a Shift key (width 1.5; on `base` the key `hw.shift` to `shift`, on `shift` the key `hw.unshift` back to `base`) at
the start of row 4 and a Backspace key `hw.backspace` (width 1.5) at its end; a position's key is `hw.<layer>.<position>`
(ids as pinned, §6; compiled with `@` in front, D265). Without a `shift` layer there is no Shift key. A row without
any bound position is left out. Every hardware layer that serves another state (AltGr, Caps Lock, …) is not on the
touch keyboard: `androidime.layerNotDerived`. When no row is left, the layers hold the system row
only, with the Backspace key in a row above it. A file with neither touch sets nor hardware layers cannot be built
(`androidime.noTouchLayout`, fatal, D312). The rule is knowingly crude: no caps lock, no symbols
layer, the digits always in the first row.

### 2.3 Return key, popups, special keys

- The Return key's label is `returnKeyLabels` for the action the field asks for (`EditorInfo` `IME_ACTION_*`;
  `default` for `IME_ACTION_NONE` and `IME_ACTION_UNSPECIFIED`) **[AOSP]** (the `EditorInfo` reference). The runtime performs that action, or types a newline where the
  field is multi-line or asks for no action (`IME_FLAG_NO_ENTER_ACTION`).
- Long-press popups show `popupColumns` choices per row, inside the keyboard's own window.

### 2.4 What the build and the keyboard decide

These hold for `androidime` and `ios` alike (D200, D201, D265).

- **Choosing the set** (SPEC §14.4 step 1). W, the keyboard's width in millimetres, is reckoned as its width in
  density-independent pixels (Android) or points (iOS) × 25.4 / 160. This is exact for Android's nominal density and
  for iPhones to a few per cent. It makes iPads about a fifth narrower than they are (iOS reports no physical size).
  With no candidate set, the keyboard takes the first set of the file. The keyboard's height is the platform's usual
  keyboard height for the device and orientation. The rows share it as `rowHeights` say.
- **Ids.** KeyIds and layer ids are those of the file. Keys the build makes have ids beginning with `@`, so they
  never meet the file's: the system row's `@layerSwitch.<layer>`, `@nextKeyboard`, `@space`, `@enter`; rule
  `nextKeyboardKey` (`ios`) `@nextKeyboard`; rule `touchFromHardware` `@` + the ids that pinning writes (§6). A KeyId
  of the file that begins with `@` gets one more `@` in front. Pinned keys are the file's keys and keep their ids
  without `@`. Each placed key has a placement id, its KeyId, and `<KeyId>#2`, `<KeyId>#3`, … for the second, third,
  … placement of the same key in one layer. Placement ids name keys to test harnesses: the iOS keyboard uses them as
  accessibility identifiers, the Android keyboard in the key-rectangle report of a debug build.
- **Key caps**, in order: the `displays` entry for the key's id; the `displays` entry whose `output` equals the
  key's output; for a dead key its `display`, else its `spacing`; the output without markers, unless that is empty
  or only white space; for a key with a `layerId` and nothing else, the id of that layer; else the keyboard's own
  symbol for the key's `function` (for `enter` the label of `returnKeyLabels`), or nothing. A label that is only
  combining marks stands on `displays.baseCharacter`, else on U+25CC (SPEC §12).
- **Next-keyboard keys.** The keyboard hides every placement of a key with `function` `nextKeyboard` while the
  platform says that the keyboard need not offer one (Android `shouldOfferSwitchingToNextInputMethod` false, iOS
  `needsInputModeSwitchKey` false). The hidden key's width goes to the key of the same row with `function` `space`,
  else to its right neighbour, else to its left neighbour.
- **Gestures** (SPEC §14.4 steps 4 and 5). A long press opens its choices after the platform's long-press delay.
  Taps within 400 ms of each other on the same key, or after a layer switch on a key at the same place, form one
  multi-tap sequence. Past the end of `multiTapKeyIds` the sequence starts again with the first key. A touch that
  moves away from its key by more than half the key's height, and ends there, is a flick in the nearest of the eight
  directions. A direction without a flick is a plain tap. A flick path of more than one direction is left out
  (`androidime.flickPathDropped`, `ios.flickPathDropped`).
- **Keys without output.** `enter`, `escape` and `nextKeyboard` first end a pending dead key as its `noMatch` with
  nothing typed after it (`emitBoth` and `emitSpacing` emit `spacing`), then act. A pending dead key shows nothing in
  the text field. `tab` types U+0009.
- **What cannot be built.** A file whose touch key names in `layerId` a layer that is not in the set where the key
  is placed, or whose target `systemRow` names a key that does not exist, is not built: `general.unresolvedReference`
  (a validator reports both before a build, SPEC §19 item 1, D266).

## 3. Physical keys

With `physicalKeys` (default: when the file has hardware layers), the keyboard also types the hardware layers when a
physical keyboard is used while this input method is active: the runtime receives the key events before the
application and types what the file's layers say (SPEC §9.3, resolved at build time for every combination of the
modifiers below). This lifts the limits of a `.kcm` (strings, every dead key, characters outside the
BMP) for users who install the input method. The physical-keyboard layout chosen in the system settings still
decides what reaches applications whose keys the runtime passes on.

- **Key codes** (rule `keyCode`, D151): a position's Android key code is its pin `targets.android.keys.<p>`, else the
  row of `targets/android-default-keycode.tsv`, the table of the physical-keyboard target, so one layout file maps
  positions to key codes alike in both Android builds. A position with bindings and no code: `androidime.keyCodeMissing`.
- **Modifiers.** Shift, Caps Lock, Control and left and right Alt (`altR` is AltGr) are read from the event's meta
  state; `ctrlL`/`ctrlR` are widened (`androidime.sideModifierWidened`); custom components are not compiled
  (`androidime.modifierUnmapped`); `capsLockOffBy` `shift` and `bidiMarksOnShiftBackspace` are not compiled
  (`androidime.settingNotCompiled`).
- Events in a state with Control or left Alt that no layer names explicitly reach the application (shortcuts): in
  such a state the `["other"]` layer does not apply.
- A key-down event is typed when a layer gives its position a binding in exactly the event's modifier state; the
  keyboard then consumes the key down and its key up, and presses the binding as a touch key press does, without a
  layer switch. Everything else (no binding, no key code, modifier keys, repeats of a key it did not consume) reaches
  the application unchanged, so shortcuts and navigation keys keep working. Keypad positions that need Num Lock
  (SPEC §14.1) are typed only while Num Lock is on. An output that is not well-formed UTF-16 is left out
  (`androidime.outputUnencodable`).

## 4. Dead keys and transforms

`deadKeys` and the machine of SPEC §14.2 are compiled unchanged and run by the keyboard on the text it sends
through the input connection: every part of the model (`spacing`, `entries` in order, chained results, `noMatch`,
the backspace action) is kept. A pending dead key shows nothing in the field. Transforms run as literal rules on
the keyboard's own context (§4.1): what cannot be expanded into literal rules, and `reorders`, report
`androidime.transformNotCompiled`; markers beyond 32 `androidime.tooManyMarkers`. With normalisation enabled,
outputs are normalised at build time only (`general.normalizationNotApplied`).

### 4.1 Literal transforms

The same for `androidime` and `ios` (D202, D209); `targets/chromeos.md` §4 uses the expansion too.

**What the build expands.** A CLDR transform becomes literal rules when its `from` is a sequence of literal
characters, `\u{…}` escapes, `${string variable}`, markers `\m{id}` and `\m{.}` (each marker), character classes
and `$[set variable]` with finitely many single-character members, and at most one capture group `( … )` around one
such class; and its `to` is literal text, `${string variable}`, markers, `$1` (the captured character) and
`$[1:set variable]` (the member of that set at the index of the captured character in its own set). Every
combination becomes one rule, in the order of the class members, the transform's rules in the order of the
transforms, at most 1024 rules per transform. Anything else (quantifiers, `.`, alternation, negated classes,
anchors, several groups, a `reorders` group) is left out and reported as `<target>.transformNotCompiled`.

**Markers** (SPEC §13.3) are numbered in the order of their first use, at most 32 (more: `<target>.tooManyMarkers`;
the outputs and transforms that use the others are built without them). They are never sent to the application.

**Context.** The keyboard keeps its own context: the text before the insertion point as it knows it, markers
included. When typing starts in a field, and whenever the text or the selection changes in a way the keyboard did
not cause, the context is reset to the last 64 characters before the insertion point that the platform reports (no
markers). After each emitted text the groups of `simple` run in order; in each group the first rule whose `from` is
an end of the context replaces it by its `to`, in the context and in the application alike, then the next group
runs. A backspace action runs the groups of `backspace` the same way; when no rule of any group applied, the
platform's own backspace happens. Matching compares code points exactly; there is no normalisation at run time.

**Normalisation.** With `settings.normalization` `enabled`, outputs, dead-key values and `to` are put in NFC when
compiled (`general.outputNormalized` where that changes one) and the build reports `general.normalizationNotApplied`
(D73): text that several key presses make together is not normalised. A `from` stays as the file gives it, never
normalised: it is matched against the context, which holds the key presses as typed, so `from` "a\u{301}" matches
the presses a and U+0301.

## 5. Files and installation

- **Input:** one `.kbl.json` file. The input method's sources are part of the tool (D277).
- **Output:** a folder `<name>-androidime/` for the developer's app module:
  - `src/main/kotlin/<package>/`: the service `<package>.YakbdIme` (an `InputMethodService`), its keyboard view and
    the engine (`<package>.engine`), Kotlin with the Android framework and the Kotlin standard library only;
  - `src/main/res/xml/yakbd_<package with _ for .>.xml`: the input-method declaration with its one subtype, whose
    locale is `language` (`languageTag` and `imeSubtypeLocale`);
  - `src/main/assets/yakbd/<package>.json`: the compiled layout (the touch runtime file, build output, §0 item 5);
  - `service.xml`: the `<service>` element the developer pastes into `<application>` of their manifest
    (`android.permission.BIND_INPUT_METHOD`, the intent filter `android.view.InputMethod`, the meta-data
    `android.view.im` naming the declaration) **[AOSP]**;
  - `README.md`: those steps. The sources need Kotlin and minSdk 35 in the app module.
  The input method asks for no permission: no network, no data collection. The `<service>` has no label of its own, so the
  system settings name the input method by the app's label (**unmeasured**). The app's application id, name,
  version and signing are the developer's.
- **Install**: the developer's app, built and installed as they choose. The measured runs of §8 used `adb install`.
- **Enable and select**: Settings → System → Keyboard → On-screen keyboard, switch it on, then choose
  it with the keyboard switch key or the system's keyboard picker; headless: `adb shell ime enable
  <applicationId>/<package>.YakbdIme` and `adb shell ime set …` (the headless commands measured, §8; the Settings path
  **unmeasured**).

## 6. Pinning

`yakbd pin -target androidime` writes into `targets.androidime` the value of every rule that has a field:
`packageName`, `language`, `systemRow`, `returnKeyLabels`, `popupColumns`,
`physicalKeys`. The `keyCode` rule pins into `targets.android.keys` when the file adds `android` (a pin never adds
an output, SPEC §16), and stays a rule otherwise. Rule `touchFromHardware` pins by writing the
derived set into `touch` and its keys into `keys` (ids `hw.<layer>.<position>`, `hw.shift`, `hw.unshift`,
`hw.backspace`; §2.2).

## 7. Carried, not compiled

Touch layer `modifiers` (shown nowhere); `deviceClass` (a label; the runtime chooses by width and orientation);
flick paths of more than one direction (`androidime.flickPathDropped`); `tests` (`general.testsDropped`);
`extensions` and `cldrSpecial` (`general.extensionDropped`); `displays` entries for keys that are not placed.

## 8. Measured and unmeasured (informative)

Measured with layouts built by `yakbd compile -target androidime` around the YAKBD input-method runtime, when the
build still wrote an APK (the same Kotlin sources, now written as a folder, D277), on emulator images of API 35
and 36 (GitHub Linux runners, emulator runs 46177742516, 46178904953 and 46180043063 of 2026-11-28; the last
passed all eight cases on both levels):

- three APKs with different package names (a file's own `packageName` and the default
  `org.yakbd.keyboard.<slug>.ime`) install side by side with `adb install` and are listed as input methods;
- `adb shell ime enable` and `ime set` select each one headless; the current subtype
  (`InputMethodManager.getCurrentInputMethodSubtype`) is the one of `method.xml` with the language the build wrote
  (`da`; `fo` from rule `language`);
- taps at the key rectangles the runtime reports type the compiled layout:
  letters, a dead key and its base, the one-shot Shift layer, a symbols layer, Backspace and the system row's Return;
- a `uinput` keyboard types the physical keys of §3 with key codes from
  `targets/android-default-keycode.tsv`: an AltGr character, a dead acute with its base, Shift;
- with gesture navigation the input method's `navigationBars` inset is about 0 while the gesture handle lies over the
  bottom row, and a tap there made the system drop the next tap. The runtime therefore pads its bottom by the
  largest of the `navigationBars`, `mandatorySystemGestures` and `tappableElement` insets; with that padding every
  tap of the runs typed.

Earlier, with a test input method built by `aapt2` (not the YAKBD runtime) on emulators of API 34, 35 and 36 by the
Android layout check of `yakbd/yakbd-cli` (`tools/android-check/`, workflow runs of 2026-11-28 on its branch
`android-check`): `ime enable` / `ime set` select an input method headless, and `adb shell input tap` at key
rectangles the input method reports itself types through its keys, on all three (in one run on API 36 the
navigation bar covered the bottom-right key; in one run API 34 did not yet know the input method right after
install). Key events of a `uinput` keyboard reached the input method's `onKeyDown` with their character on API 35
and 36; on API 34 that case did not pass.

In the verification run of 2026-11-29 (emulator runs 46208836456 and 46209965127, yakbd-cli `ea2c83c`, API 35 and
36, 15 of 15 cases on each; the second run repeated two cases after a harness fix): seven APKs of different layouts
install side by side; long press types the held default and a choice reached by moving onto the popup; multi-tap
(also Shift tapped twice for Caps Lock); flicks; transforms, including one whose `from` ends inside a character;
builds of the touch example, of a kbdgen bundle (giellalt `fao`) and of a Keyman package source (`basic_kbdfr.kps`,
converted first) type their expected text; with several input methods enabled the runtime shows its next-keyboard key.

Not yet measured: the folder built into a host app on an emulator (the check of `tools/androidime-check` in
`yakbd/yakbd-cli`, run once per release); the next-keyboard key hidden when
`shouldOfferSwitchingToNextInputMethod` is false (the emulator runs always had several input methods enabled); the
Settings path to enable a keyboard; real devices; API 34.
