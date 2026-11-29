# Target `ios`: default rules and pinning (0.3, normative)

How a `.kbl.json` file becomes an iOS on-screen keyboard: the sources of one keyboard extension for this one layout
(SPEC §16.8), when `targets.ios` is silent. The build compiles the layout and writes a folder with it, the Swift
sources of the YAKBD keyboard that the tool carries and the extension's `Info.plist`; a developer adds them as a
keyboard extension target to their own app (D277). The app, its bundle ids, version and signing are the
developer's, never the file's. This target
has no position table: touch keys are KeyIds (SPEC §16), and it compiles only the touch layers. iOS facts are cited
as **[APL]** (Apple's public developer documentation, recorded in `CLEAN-ROOM.md`, "iOS") or **unmeasured** (this
specification's choice, the iOS behaviour behind it not yet measured; §7).

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16), knowingly wrong for many layouts; a layout that needs anything
   else says it in `targets.ios`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `iosDefault.<rule>` (SPEC §17.1) with its value in `detail.value`; policy
   `accept` by default, `"iosDefault.*": "error"` makes a file fully explicit.
4. **One layout, one keyboard** (D150): every build takes one `.kbl.json` file and writes the sources of one keyboard
   extension, the layout embedded in it. The extension does not ask for full access.
5. What the touch model says is compiled as §2 and §3 say; the rest is a loss of SPEC §17.3. How the build stores
   the compiled layout (the touch runtime file) is build output, not part of this format (`targets/androidime.md`
   §0 item 5, D280).

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `language` | the language subtag of `metadata.id` | `language` | 4 |
| `touchFromHardware` | a file without touch layer sets gets one, derived from its hardware layers, as `targets/androidime.md` §2.2 | `touch` in the file | 2 |
| `systemRow` | the bottom row of a set with `systemRow`: `layerSwitch`, `nextKeyboard`, `space`, `enter`, as `targets/androidime.md` §2.1 | `systemRow` | 2 |
| `nextKeyboardKey` | a layer of a set without `systemRow` that places no key with `function` `nextKeyboard` gets one (width 1) at the start of its last row | a `nextKeyboard` key in the layer | 2 |
| `returnKeyLabels` | `default` ⏎ (U+23CE), `go` Go, `google` Google, `join` Join, `next` Next, `route` Route, `search` Search, `send` Send, `yahoo` Yahoo, `done` Done, `emergencyCall` Emergency, `continue` Continue | `returnKeyLabels` (per action) | 2 |
| `popupColumns` | 8 | `popupColumns` | 2 |

## 2. Touch layout

The touch layer sets are compiled as SPEC §9.4 and §14.4 say, with the choices of `targets/androidime.md` §2.4; the
keyboard chooses the set by width and orientation (an iPad counts about a fifth narrower than it is, §2.4 there: a set meant for iPads only should use a
`minDeviceWidth` of at most 100).

- **System row** (rule `systemRow`): as `targets/androidime.md` §2.1.
- **Next-keyboard key** (rule `nextKeyboardKey`). Every custom keyboard must offer a way to switch to the next keyboard, and
  shows a next-keyboard key when `needsInputModeSwitchKey` is true **[APL]** (Custom Keyboard guide). A layer of a set without
  `systemRow` that has none gets one at the start of its last row; the runtime hides it when the system does not ask
  for it (`targets/androidime.md` §2.4; measured for `needsInputModeSwitchKey` false, §7).
- **A touch layout from the hardware layers** (rule `touchFromHardware`): as `targets/androidime.md` §2.2, with
  `ios.layerNotDerived` and `ios.noTouchLayout`. A file with touch sets and hardware layers builds its touch sets
  only: `ios.hardwareDropped` (iOS keyboard extensions do not serve physical keyboards; **unmeasured**, no source says otherwise).
- **Return key**: the label is `returnKeyLabels` for the field's `returnKeyType` (UIKit `UIReturnKeyType`; its
  documentation page could not be read here, **unmeasured**); the key inserts U+000A.
- **Popups**: long-press choices, `popupColumns` per row, are drawn inside the keyboard's own view (measured to
  work there, §7); whether an extension could draw above it is **unmeasured**.
- **Escape**: a keyboard extension cannot send Escape; a key with `function` `escape` and no output does nothing
  (`ios.functionNotSupported`).
- **Fields iOS keeps for its own keyboard**: secure text fields and phone-pad fields always get the system keyboard
  (**unmeasured** here); nothing the file can change.

## 3. Dead keys and transforms

`deadKeys` and the machine of SPEC §14.2 are compiled unchanged and run by the keyboard on the text it inserts
through the text document proxy (`insertText`, `deleteBackward`; `targets/androidime.md` §2.4).
Every part of the model is kept; a pending dead key shows nothing in the field. Transforms run as literal rules on
the keyboard's own context, seeded from the proxy's text before the insertion point (`targets/androidime.md` §4.1):
`ios.transformNotCompiled`, `ios.tooManyMarkers` as for Android. With normalisation enabled, outputs are normalised
at build time only (`general.normalizationNotApplied`).

## 4. Files and installation

- **Input:** one `.kbl.json` file. The keyboard's sources are part of the tool (D277).
- **Output:** a folder `<name>-ios/` (`<name>` the slug of `metadata.id` by default) with:
  - `Keyboard/`: what goes into the developer's keyboard extension target: `KeyboardViewController.swift` and
    `Engine/` (Swift with UIKit and Foundation only), `layout.json` (the compiled layout, a resource of the
    extension, D268) and `Info.plist`: `CFBundleDisplayName` `metadata.name` (the keyboard's name in Settings),
    `NSExtensionPointIdentifier` `com.apple.keyboard-service`, the principal class
    `$(PRODUCT_MODULE_NAME).KeyboardViewController`, and `NSExtensionAttributes` with `PrimaryLanguage` `language`,
    `RequestsOpenAccess` false and `IsASCIICapable` and `PrefersRightToLeft` false (a choice, **unmeasured**)
    **[APL]**. The bundle id and the version are the target's build settings (`PRODUCT_BUNDLE_IDENTIFIER`,
    `MARKETING_VERSION`, `CURRENT_PROJECT_VERSION`), set by the developer;
  - `README.md`: the steps to add it to an app.
  The runtime gives each long-press choice the accessibility identifier `lp:<KeyId>`.
- **What a developer does** (the tool's `docs/ios.md` is the reference): in Xcode, add a Custom Keyboard
  Extension target to their app, replace its template files with the contents of `Keyboard/`, and build. The
  extension's bundle id begins with the app's and a dot, or Xcode refuses to embed it (measured with Xcode 26.6,
  §7, also without signing).
- **What a developer needs**: a Mac with Xcode. Without an Apple account: build unsigned and run in the simulator
  (measured, §7). With a free Apple ID: install on one's own devices, valid for 7 days. With a paid Apple Developer
  Program membership: TestFlight, the App Store, and installs that do not expire; each under their own team (these
  three **unmeasured** here).
- **Enable and select**: Settings → General → Keyboard → Keyboards → Add New Keyboard → the keyboard; then the
  globe key switches to it (**unmeasured**). Headless in the simulator: the device's `AppleKeyboards` preference and a
  restart of the simulated device (measured, §7).

## 5. Pinning

`yakbd pin -target ios` writes into `targets.ios` the value of every rule that has a field: `language`, `systemRow`, `returnKeyLabels`, `popupColumns`; rule
`touchFromHardware` pins as on Android (`targets/androidime.md` §6); rule `nextKeyboardKey` pins by writing the key
(id `hw.nextKeyboard`, `function` `nextKeyboard`) into the layers' rows.

## 6. Carried, not compiled

The hardware layers when touch sets exist (`ios.hardwareDropped`); touch layer `modifiers`; `deviceClass`; flick paths
of more than one direction (`ios.flickPathDropped`); `tests`, `extensions`, `cldrSpecial` (`general.testsDropped`,
`general.extensionDropped`).

## 7. Measured and unmeasured (informative)

Measured on GitHub's macOS 26 runners with Xcode 26.6 and an iPhone 11 simulator of iOS 26.5, portrait, unsigned
builds (`CODE_SIGNING_ALLOWED=NO`), projects written by `yakbd compile -target ios` when it still wrote a whole
app (the same Swift sources now come as a folder for the developer's app, D277):

- with a small stub runtime (run 46178236316 of `yakbd/yakbd-cli`, 2026-11-28): both projects of the check (a file
  with touch sets, and one built by rule `touchFromHardware`) build, embed the extension with `RequestsOpenAccess`
  false, and install with `simctl`; `pluginkit` lists the extension; the `AppleKeyboards` preference and a restart
  of the simulated device enable it, and one globe tap reaches it; taps on placement-id accessibility identifiers
  (XCUITest) type the expected text; on this device `needsInputModeSwitchKey` is false and the stub hides its
  next-keyboard key; bundle ids with `-` work; an extension bundle id without the app's id and a dot in front is
  refused by Xcode at build time (step `ValidateEmbeddedBinary`, "Embedded binary's bundle identifier is
  not prefixed with the parent app's bundle identifier", also without signing);
- with the YAKBD runtime (simulator runs 46179726331 and 46183570250, 2026-11-28; the second passed all 48 cases):
  the same steps, and typing by taps: remapped and plain letters, the one-shot Shift layer and its return, dead keys
  (a pending dead key shows nothing) with their bases, space and other keys, long-press choices drawn inside the
  keyboard view and tapped there, Backspace, a symbols layer. The first run found that keys laid out at the first
  layout pass with the screen's height stayed there; the runtime now lays out again on every size change.

In the verification run of 2026-11-29 (simulator runs 46208839569 and 46210388827, yakbd-cli `ea2c83c` and
`00b8234`, the same runner, Xcode and device): 34 of 35 UI cases and all 35 hosted cases pass. Measured: a layout
with Shift tapped twice for Caps Lock; a layout built by rule `touchFromHardware`; a kbdgen bundle (giellalt `fao`)
compiled as it is; long press; multi-tap; flicks in all four directions with a drag of 0.6 key heights; transforms
against the real text document proxy, three of four lines. Two known issues of the iOS runtime prototype:
- a transform whose `from` ends inside a character of the field (`e`, U+0301, then `s`, with a rule from
  U+0301 `s` to `ś`) deletes the whole character on a real proxy: it types `ś` where `eś` is expected (the hosted
  fake proxy and the engine tests pass; the Android runtime types it right);
- a flick released outside the key's button types nothing (no flick and no tap): on the iPhone 11, whose keys are
  taller than wide, sideways drags of 0.8 key heights typed nothing, 0.6 typed the flick; up and down at 0.8 typed.

Not yet measured: the folder added to a host app (the check `tools/ios-check` of `yakbd/yakbd-cli`, run once
per release); the `needsInputModeSwitchKey` true branch (no simulated device with a home button was run);
iPad, landscape and other iOS or Xcode versions with the YAKBD runtime (Xcode 16.4 with iOS 18.5 among them);
Return in a single-line field; the Settings path to add a keyboard; devices. What waits for an Apple account:
installs on devices beyond 7 days, TestFlight, the App Store.
