# Status

Format version: **0.12** (tag `v0.12.1`, D339), a reset (D334): a core that defines the layout, and outputs under
`targets`, each built only when the file adds it (D335 to D338). The versions 0.4 to 0.8 and the previews 0.1–0.3 are
withdrawn. **0.13** (tag `v0.13.0`): 0.12 with the output `targets.keyd` (D340). Last update: 2026-12-20.

## In short

- **What it is**: version 0.12 of the `.kbl.json` format, a reset of 0.8 (D334): an output (a member of `targets`) is
  built only when the file adds it, with the fatal kind `target.notAdded` otherwise (D335); each output has one member,
  with `targets.via`, `targets.vial` and `targets.kbdgen` new and the host table at the top level as `hostLayout`
  (D336); data only one output reads is in its member (D337); an import adds the member of its source (D338).
  Version 0.13 adds the keyd target (`targets.keyd`, `targets/keyd.md`, `coverage/keyd.md`, D340 to D347). The
  specification (`SPEC.md`), the target documents, the JSON Schemas `schema/0.12/` and `schema/0.13/` and the
  examples are complete and agree with each other. `npm test` checks that.
- **What you can rely on**: within 0.12 a valid file stays valid and keeps its meaning. New minor versions get their
  own schema path. The rules, and when 1.0 comes, are in [`COMPATIBILITY.md`](COMPATIBILITY.md).
- **Targets**: Windows (layout DLLs for x86, x64, WOW64 and ARM64X, and their installation), macOS
  (`targets/macos.md`: a `.keylayout` file in a layout bundle) and Linux XKB (`targets/xkb.md`: a symbols file,
  its registry entry and a Compose file, installed per user). Conversions to and from `.klc`, CLDR Keyboard 3.0,
  `.keylayout` and XKB symbols files are specified. 0.13 adds keyd (`targets/keyd.md`: one `.conf` file in the shape
  of keyd's layouts and the compose lines its characters need), written and read.
- **Touch and the mobile targets**: touch geometry in the core (row heights, widths, one-shot layers, orientation,
  device class, system row, next-keyboard key; SPEC §8, §9.4, §14.4) and five targets, each with its document and
  loss kinds: `android` (physical keyboards: a `.kcm` with its resources; `targets/android.md`), `androidime`
  (the sources of an on-screen input method for one layout; `targets/androidime.md`), `ios` (the sources of one
  keyboard extension; `targets/ios.md`); these three write folders for a developer's own app (D277), the last two
  with the compiled layout in a form that is the tool's, not the format's (D280); `chromeos`
  (a Manifest V3 input-method extension; `targets/chromeos.md`) and `keyman` (a `.kmp`, from the CLDR source or from
  `.kmn`; `targets/keyman.md`). Formats read and written: `.kcm`, kbdgen bundles, `.kmn` and Keyman touch layouts
  (`coverage/kcm.md`, `coverage/kbdgen.md`, `coverage/kmn.md`, `coverage/keymantouch.md`); ChromeOS has no importer.
- **Measured** (each target's "Measured and unmeasured" section has the details and run numbers): Android
  physical keyboards on emulators of API 35 and 36 (API 34 does not apply a layout); the Android on-screen keyboard
  on emulators of API 35 and 36 (install side by side, headless selection, its subtype language, typing by taps,
  long press, multi-tap and flicks, and by physical keys); iOS in an iPhone 11 simulator of iOS 26.5 with Xcode 26.6, unsigned (build, install, enable,
  typing by taps, long press, multi-tap and flicks, in a test host app around the written sources); Keyman with `kmc` 18.0.255, Keyman for Linux (ibus) and KeymanWeb
  in headless Chromium, in containers; ChromeOS against a fake of `chrome.input.ime` only. **Not measured**: real
  devices of any of these platforms, a Chromebook, Keyman for Windows, macOS, Android and iOS, iOS devices and
  TestFlight (they need an Apple Developer account), the system settings paths that enable a keyboard by hand.
- **Tested**: layouts built from these files load, type and install correctly on Windows 10 and Windows 11 virtual
  machines (x64, x86, ARM64 in an emulated guest); see "Verified on Windows" below. Not tested: a physical ARM64 PC.
  macOS layout bundles built by `yakbd` were installed, selected and typed on GitHub's macOS 15 and 26
  runners (Apple silicon); the Linux behaviour the XKB target relies on was measured with test layouts in containers
  (Debian 13, Ubuntu 26.04, Fedora 45, Arch Linux; X11, weston, sway, KWin, mutter). Not tested: an Intel Mac, the
  steps in System Settings, a full GNOME Shell session, real keyboards (`targets/xkb.md` §8).
- **Implementation**: the `yakbd` tool ([`yakbd/yakbd-cli`](https://github.com/yakbd/yakbd-cli)) implements this
  specification.
- **Changes**: every change to the shape of the format (schema, `targets.windows`, loss kinds, default rules) is
  listed in the changelog at the end of this file, with the commit.

## Details

The rest of this file is the detailed record: the state of each part, what was verified on Windows (the VM test
numbers refer to `targets/windows-vm-tests.md`, the D numbers to `DECISIONS.md`), and the changelog.

| part | state |
|---|---|
| `SPEC.md` | complete first draft. **Stable**: file rules, Text / CodeUnits / MarkedText / Pattern, top-level shape, `metadata`, `settings`, `positions`, `forms`, modifier sets and matching, `keys`, `hardware` / `touch` layers and bindings, resolution (§9.3), `deadKeys` and the dead-key machine (§14.2), `variables` / `transforms` (CLDR verbatim), `tests`, `targets.*` field names, loss report and `onLoss` resolution. **May still grow**: the loss-kind list (§17.3: new kinds are added, existing ids keep their meaning) |
| `targets/windows.md` | complete first draft, following the owner's rule D16 (simple, fixed defaults; each use reported as `windowsDefault.<rule>`). **Stable**: rule names, Table A, cell encoding, Caps Lock attributes, dead-key encoding incl. the multi-unit recipe, pinning, the four builds and where they go (§2.1, D45). **Settled**: Table A = `targets/windows-default-vk.tsv` (D29), LANGID required (D30). **Settled [VM]**: `arm64x` in yakbd's default build set (gate D44 passed, VM-6, D66). **Settled [VM]**: Caps Lock rows hold columns 0 and 1 only (D65, VM-8, D67) |
| `targets/windows-install.md` | normative: fields and rules (`productCode`, `enableForUser`, `enableForSignInAndNewUsers`, `uninstallEntry`), machine kinds and refusals (D46), KLID / Layout Id allocation (D47), languages, enabling, upgrade, uninstall. **Stable for the tool**: everything; the custom-language route is confirmed for enabling (VM-5), settled with its uninstall (VM-5); the sign-in screen and new users (§7.1, D87, D94, D97–D99) verified on Windows 11 (VM-18 to VM-27). Container and signing settled by the owner (D76): unsigned `.exe` only, behaving like `msiexec`; no MSI |
| `schema/0.12/kbl.schema.json` | the only schema (D334); closed objects, descriptions everywhere; generated from the zod source `src/schema.ts` (D70), checked by `npm test`; its hash is pinned since 0.12 was released, re-pinned for `v0.12.1` (reworded descriptions, D339) |
| `reference/`, `llm/` | generated by `tools/gen-docs.ts` from the documentation keys of `src/schema.ts` and the documents (`npm run docs`, checked fresh by `npm test`): one reference page per member group and target with every field and example; `llms-full.txt`, `llms-small.txt`, `kbl-docs.json` and its schema for language models and tools |
| `examples/` | (a) `minimal-qwerty`, (b) `latin-altgr-deadkeys`, (c) `cldr-pt-abnt2` (from CLDR release-49), (d) `windows-features` (now with `install`), (e) `dll-import-shape` (the shape the DLL importer writes), (f) `macos-option-deadkeys` (Option layer, per-key Caps Lock, chained dead keys, ISO key, `targets.macos` pins), (g) `xkb-caps-deadkeys` (Caps Lock that leaves an AltGr letter alone through a yakbd key type, a dead key, `targets.xkb` pins), (h) `touch-qwerty` (the touch core: phone and tablet sets, row heights, one-shot shift and caps lock, next-keyboard key, hints, `systemRow`), (i) `touch-onscreen-targets` (phone set with the target's bottom row, tablet set with its own, dead key on touch and hardware, `targets.androidime` and `targets.ios` pins), (j) `qmk-ansi-colemak` (a 60 % ANSI board typing Colemak through a US host table for QMK and VIA, modifiers left to the host), (k) `qmk-ortho-altgr-layer` (a 4 × 12 board with an AltGr layer built for QMK and Kanata, board keys without positions), (l) `dof-lyng` and (m) `akl-lyng` (what the `dof` and `akl` imports write for the fixtures of `testdata/formats/`: fingers, a custom layer, magic and repeat keys as markers and transforms), (n) `keyd-latin-deadkey` (0.13: Shift, AltGr and Shift+AltGr outputs, Caps Lock layers, a dead key composing in four states and a two-character AltGr output, built for keyd with the default rules; its `.conf` was typed in keyd's test harness); `examples/reference/<page>.kbl.json`: one complete example per page of the generated reference (metadata, settings, positions-forms, modifiers, keys, hardware, touch, dead-keys, gestures, displays, variables-transforms, tests, on-loss, extensions, and the target pages), and more per page as `<page>-<name>.kbl.json` (`hardware-altgr-letters`: AltGr letters with Shift and Caps Lock; `dead-keys-number-row`: fraction dead keys on the number row and what Windows types for a multi-character result; `keys-ligature`: several characters on one key); all validate |
| `coverage/cldr-keyboard3.md`, `coverage/windows.md` | complete first drafts; `coverage/windows.md` §11 (DLL import conventions, D53–D55) |
| `DECISIONS.md` D1–D112, D120–D131, D135–D156, D165–D170, D180–D184, D190–D195, D200–D209, D250–D253, D265–D270, D275–D281; `OPEN-QUESTIONS.md` Q1–Q20 (all closed) | current |
| Touch-target and their coverage pages (`targets/android.md`, `androidime.md`, `ios.md`, `chromeos.md`, `keyman.md`; `coverage/kcm.md`, `kbdgen.md`, `kmn.md`, `keymantouch.md`, `chromeos.md`) | normative; each has a "Measured and unmeasured" section (informative) |
| CI | `.github/workflows/validate.yml`: push to `main` (paths filter) and manual runs only; Node 22, `npm ci`, `npm test` |

**Verified on Windows** (yakbd VM runs 1 to 5, `targets/windows-vm-tests.md`; disposable guests: Windows 11 25H2
build 26200 x64, Windows 11 26H2 build 26300.9457 ARM64 under emulation, Windows 10 22H2 x64 and x86, Windows 11 Pro 25H2 build 26200.8037 x64):

- DLL builds `x64`, `wow64` and `arm64x` (shape `arm64x-x64`) load and type in native ARM64, x64 and x86 processes,
  also after sign-in with `ctfmon.exe` (VM-6); writer rules W-1, W-2; VM-1 to VM-9 settled.
- The installer: install, enable, typing in every process kind, reinstall, upgrade in place, repair of a lost KLID,
  foreign-file refusal, several layouts of one language, the payload shape check and re-enabling after a repair
  that takes a new Layout Id (VM run 3, x64 only; D68, D69), the custom-language route (VM-5), uninstall leaving
  nothing; on x64 and on ARM64 (cold boot included).
- Native 32-bit Windows: the `x86` build from an x86-only installer, the x64-only installer refused, the installer
  scenarios and typing (VM-10, 53/53); Windows 10 x64 the same, including a layout file whose deletion is deferred to
  the restart (VM-11, 87/87).
- Real-user paths on Windows 11 (VM-13): double-click with UAC consent and over-the-shoulder elevation by a standard
  user (enabled for that user only), the repair seen by a second user at sign-in and the only-layout repair (D69),
  a deletion deferred to the restart. The `msiexec` command line and exit codes, restarts included (VM-14, 21/21).
- Uninstall through Settings by an administrator and by a standard user (VM-16, by hand): elevation prompt first,
  `/x {product code}`, exit 0, entry, KLID key and files gone; every signed-in user's own entries are removed whoever runs the uninstaller
  (VM-13 run 2, the same code path); a session keeps the layout loaded until sign-out.
- Sign-in screen and new users (VM-18, VM-21, VM-22, Windows 11 x64; D87, D97) for a layout whose language the sign-in
  screen and the Default profile already have, and (VM-25) for one whose language they lack, taken from the installing
  user or (VM-27) through `InstallLayoutOrTip` as LocalSystem, with the display language unchanged: install with enabling off, the sign-in list before and after a restart,
  a new account with the layout loaded and typing, repair and override, uninstall (also after Windows' own copy).
- CLDR `release-49` test cases a Windows build can express (VM-24, 13/0 in 64- and 32-bit processes).
- Rule `vk` after D86 (VM-17, 33/0 in both process kinds; Slash kept in `e0-used`).
- MSKLC comparison (VM-12): yakbd's builds of the cases type as expected (32/32); yakbd imports MSKLC's DLLs exactly
  where they build; every remaining difference is a predicted MSKLC behaviour or a recorded convention (VM-15,
  D81–D86).
- DLL import: every Windows layout file of the x64 guest round-trips (216/216 x64 view, 215/215 WOW64 view).

**Not verified**: a physical ARM64 PC (only an emulated guest); other ARM64X
shapes after sign-in; for the sign-in screen and new users (D97): Windows 10 (only Windows 11 x64 was tested); a place whose `Languages` is empty (D99); other existing users, which installers do not enable.

Notes for the tool (answers to the tool's development notes of 2026-11-22):

- **Defaulted entries** have the shape of any report entry: `kind` = `windowsDefault.<rule>` (rule names in
  `targets/windows.md` §1), `severity` from `onLoss` (default `accept`), `detail.value` = the chosen value. A
  `-strict-defaults` build equals `"onLoss": {"kinds": {"windowsDefault.*": "error"}}`.
- **Every default has a field** in `targets.windows` (`targets/windows.md` §1 lists rule → field). Standard rows
  (control characters, number-pad rows) are **not** added by the kbl build (D16, `coverage/windows.md` §10 item 6):
  a file says them, or gets `windows.frameKeyWithoutText`. The number-pad rule is SPEC §14.1 + `targets/windows.md` §5.
- **One default table** for both repos: `targets/windows-default-vk.tsv` (135 rows, your rows plus position names;
  D29). Generate `target/windows/vk` from it or check against it; do not keep rows of your own.

What a tool can implement now: reading/writing `.kbl.json` per the schema; the reference checks of SPEC §19 (a
subset is in `tools/check`); `.klc` ↔ `.kbl.json` per `coverage/windows.md` §7; CLDR ↔ `.kbl.json` per
`coverage/cldr-keyboard3.md`; the Windows build per `targets/windows.md` (a DLL build needs `registration.langId`, an installer does not, D284); `pin`.
Round 2: the installer per `targets/windows-install.md` (stable; VM-5 settled); DLL import per
`coverage/windows.md` §11 (stable; VM-7 settled, D64); ARM64X writer per `targets/windows.md` §2.1, which
is in the default build set since VM-6 passed (D44, D66); D65 settled by VM-8 (D67). Q11 (container) and Q12 (signing) closed by the owner (D76).

## Changelog

The changelog starts again at 0.4; the history of the withdrawn previews is in `DECISIONS.md` and the git history.

- 2026-11-29 (branch `spec-0.4`, commits `56b99e4`, `63b16f2`): 0.4, a reset (D281). `src/schema.ts` writes one
  version, 0.4, with exactly the shapes of 0.3; `schema/0.1/`–`schema/0.3/` and their test cases are removed, the
  examples and test cases are 0.4 files. A file of 0.1–0.3 becomes a 0.4 file by changing `kbl` and `$schema`; in a
  0.1 or 0.2 file, a touch key whose `layerId` names a layer of another set is now an error (it was a warning, D266),
  and the `cldr.touchDataDropped` entries of a CLDR export follow `onLoss` (they were always warnings, D267). The
  rule "a tool writes the lowest version" and the "each version holds the ones before" rules are gone (`SPEC.md`
  §1.1, `COMPATIBILITY.md`).
- 2026-11-29 (branch `spec-0.4`, commit `ab55f2d`): the object types of the format are named `$defs` entries of
  the schema (`Key`, `TouchLayerSet`, `TargetsWindows`, …), and the title no longer says "(draft)". The files the
  schema accepts do not change.
- 2026-11-29 (branch `spec-0.4`, commit `3b1b042`): documentation keys (`doc`, `examples`, `invalidExamples`,
  `spec`, `since`) in `src/schema.ts`, left out of the published schema; `npm test` validates every example. No
  change to the schema file.
- 2026-11-30 (branch `spec-0.4`, commit `023878e`): the one-line `description`s of every member outside `targets` say what the member
  is (the files the schema accepts do not change; the schema file changes in its descriptions only); `doc`, `spec`,
  `examples` and `invalidExamples` for every member outside `targets`; whole-file examples in `examples/reference/`.
- 2026-11-30 (branch `spec-0.4`, commit `f689127`, D282): the schema, SPEC, the target documents and the tool agree
  before the freeze; seven checks are tightened (Windows four-part versions ≤ 65535 per part, VK names without `VK_`,
  DeadKeyId keys of `targets.windows/macos/xkb.deadKeys`, `targets.chromeos.version` ≤ 65535 per part and not all 0,
  unique `targets.keyman.languages`, the 28 Android accents, the §19 target references of android, macos and xkb); the
  other fixes are text (`levelFive` takes `alt`, Keyman route kinds, the `.klc` `VERSION` line, `0C00` registration
  defaults, `conformsTo` bound, `(0.3)` markers).
- 2026-11-30 (branch `spec-0.4`): the VK name pattern is written with character classes (`[Vv]`, `[Kk]`; it accepts
  the same names); `targets/xkb.md` §3 says that the key type chosen when none fits gives every state without Caps
  Lock its output, as its note already said (D283); the docs link check ignores code spans as it ignores fenced code.
- 2026-11-30 (`main`, tag `v0.4.0`): 0.4 released; the hash of `schema/0.4/kbl.schema.json` is pinned in `frozen`
  (`tools/check/main.ts`), so the file can no longer change within 0.4.
- 2026-11-30 (branch `spec-0.4.1`, commits `d7b0007` and `2057a3f`, for `v0.4.1`; schema file unchanged): `registration.langId` is optional for an
  installer, `validate` and `pin`, which choose or leave the LANGID for install time; strings without a LANGID use the
  key `0000`; a `klid` without `langId` is `windows.registrationInvalid` (D284, `targets/windows-install.md` §6.1). Lists
  of known values with the documentation key `knownValues`, `schema/0.4/kbl.known-values.json` and
  `reference/known-values.md` (D285). The DLL importer may take the registration from the registry on Windows (D286).
- 2026-11-30 (branch `spec-0.4.1`, for `v0.4.1`; schema file unchanged): tests run by `yakbd validate` from 0.5.0 and
  the tool's diagnostics (`kbl.testFailed`, `kbl.testNotRun`, `kbl.tests`, `dll.sharedVK`) are not loss kinds
  (SPEC §15, §17.1); DLL import takes `metadata.id` from the LANGID's tag and gives unnamed positions that share a VK
  no bindings (`coverage/windows.md` §11 items 2 and 12); Windows test results VM-L1, L3, L5, L6, L7 (partly), L8,
  L11 and I1; the neutral `0000` string table is confirmed (D287).
- 2026-11-30 (`main`, for `v0.4.2`; schema file unchanged): an uninstall records removed KLIDs and Layout Ids until
  Windows restarts and a fresh install skips them; the installer tells the user to restart Windows when a second new
  layout of one sign-in is not offered (D288, `targets/windows-install.md` §4 step 7, §5, §9; Windows tests VM-L12,
  VM-L13, VM-L11 updated).
- 2026-12-01 (`main`, for `v0.4.3`; schema file unchanged): the record of KLIDs removed since start-up has a root of
  its own directly below a key Windows keeps (D289, `targets/windows-install.md` §5); Windows tests VM-L12 (signing
  out was enough in one reading; the layout installed after a removal types its own tables) and VM-L13 (typing after
  the restart, the record's place).
- 2026-12-01 (`main`, for `v0.4.4`; schema file unchanged): an installer build or `validate` (target `windows`) of a
  file without `registration.langId` warns that the DLL needs a LANGID and the installer supplies it (a tool
  diagnostic, yakbd `installer.supplies`; D290, SPEC §16.1, §17.1, `targets/windows.md` §9,
  `targets/windows-install.md` §2, §6.1).
- 2026-12-01 (`main`, for `v0.4.5`; schema file unchanged): key names of the Num Lock and Pause keys: `pKeyNamesExt`
  / `KEYNAME_EXT` 45 is the name of `NumLock` (`45`), `pKeyNames` / `KEYNAME` 45 the name of `Pause` (`E11D`), so an
  import has no position `E045`; a file naming both `45` and `E045` fails a Windows build with the tool diagnostic
  `kbl.keyNameShared` (D291, SPEC §6.1, §17.1, `coverage/windows.md` §2, §6, §7, §10, `targets/windows.md` §8).
- 2026-12-02 (`main`, for `v0.4.6`; schema file unchanged): states and columns named apart in `targets/windows.md` §4
  and §6 rules 2 and 3; a pinned table cuts a listed row at its width (`windows.pinOverridesModel`, §7) and a layer
  without a column in a pinned `modNumber` is not built (`windows.unreachableState`, §4, SPEC §17.3) (D295); the
  recipes summarise layer matching and Caps Lock fallback (SPEC §7.3, §9.3) and the pin, metadata and DLL-name steps
  of editing an imported layout; the checker's check 11 compares enumerated values named in the prose with the schema.
- 2026-12-02 (`main`, for `v0.4.6`; schema file unchanged): importers pin only what the default rules do not give
  (D296, `coverage/windows.md` §10 item 2, §11 item 0); a number-pad Shift output equal to the output without Shift
  is not `windows.numpadShiftUnreachable` (D297, `targets/windows.md` §5); `dll.resourceDropped` leaves out the
  version strings every build writes, `dll.registrationMissing` asks only for `langId` and `metadata.id`, and the
  tool diagnostic `dll.registration` (info) says where they came from (D298, SPEC §17.1, §17.3,
  `coverage/windows.md` §11 items 12-14).
- 2026-12-02 (`main`, for `v0.4.6`; schema file unchanged): a pinned `modNumber` gives states it does not list a new
  column after the pinned ones, and a listed row wider than its pinned table moves to a table of the rule after the
  listed ones, instead of being cut or not built (D299, `targets/windows.md` §4, §7, §10, SPEC §17.3, RECIPES).
- 2026-12-02 (`main`, for `v0.4.7`; schema file unchanged): a `dllName` that is the name of a layout DLL Windows ships
  is reported before an installer is built (error for an installer build and `validate`, warning for a DLL build),
  and one equal to the DLL or `.klc` file the layout was imported from is a warning; yakbd's tool diagnostic
  `installer.dllNameTaken` (D300, SPEC §17.1, `targets/windows.md` §2, RECIPES step 9).
- 2026-12-03 (`main`, for `v0.4.8`; text only, schema file unchanged): `installer.supplies` is described as a
  supported choice with a value only to fix the language (SPEC §17.1, `targets/windows.md` §9,
  `targets/windows-install.md`) (D301); `windows.altGrConflict` fires exactly when a key types differently for Ctrl+Alt than
  for AltGr, twins in one layer are the intended pattern (`targets/windows.md` §4, RECIPES); a form is optional and read by no
  Windows, macOS or XKB build (SPEC §6.2, `forms` reference, RECIPES); RECIPES find keys by what the base layer
  types; notes about yakbd before 0.7 moved to one section of COMPATIBILITY; a CLDR XML export without
  `hardware.formId` names the form the bound keys need, as the Keyman LDML build does (D302, SPEC §6.2, `forms` reference, RECIPES).
- 2026-12-03 (`main`, for `v0.4.9`; text only, schema file unchanged): the layout DLL names Windows ships are listed on
  the Known values page (`data/windows-dll-names.txt`, a copy of yakbd-cli's list; the RECIPES reading list and step 9,
  `targets/windows.md` §2); `targets/windows.md` §5 says what `multiVk` does and what AltGr and Shift+AltGr type on
  the number pad (VM-28, Q21); RECIPES and the `hardware` AltGr example say when an AltGr layer has `["ctrl", "alt"]`
  twins; the reference pages show each example of a field once.
- 2026-12-03 (`main`, for `v0.4.10`; text only, schema file unchanged): `targets/windows.md` §5 no longer says Shift+AltGr
  on `NumpadMultiply` types like any key (not measured, Q21 widened), names what VM-28 measured (Num Lock off) and
  marks the Num Lock keys' AltGr behaviour as derived, not measured.
- 2026-12-08 (`main`, for `v0.5.0`; new schema `schema/0.5/`, `schema/0.4/` byte for byte unchanged): format 0.5 =
  0.4 + `targets.windows.indicatorIcon` `{ico, placement}`, the layout's icon in the taskbar's input indicator (D303 to
  D307; SPEC §1.1, §16.1, §17.1, `targets/windows.md` §1, §2.2, `targets/windows-install.md` §2, §4, §7.2, §8, §9,
  `targets/windows-vm-tests.md` VM-N1 to VM-N6, COMPATIBILITY, RECIPES). A file with the member says `"kbl": "0.5"`;
  a 0.4 file becomes a 0.5 file by changing `kbl` and `$schema`. No new loss kind and no new default rule; the
  tool diagnostics `icon.invalid`, `icon.sizesMissing`, `icon.notSquare` and `icon.small`. The reference pages and
  `llm/` describe 0.5; `schema/<version>/kbl.known-values.json` is written for both versions.
- 2026-12-08 (`main`, for `v0.5.1`; text only, schema files unchanged): the name Windows shows is string 1000
  (`strings.layoutName`), `Layout Text` only a fallback; what the input indicator shows (`targets/windows.md` §2.3,
  VM-S1 to VM-S3). An upgrade over a DLL in use renames it aside and puts the new one in its place: the new name shows
  at once after `ctfmon.exe` restarts, new key tables type after sign-out, a restart only when the rename fails
  (`targets/windows.md` §2.3, `targets/windows-install.md` §7.2, §8, VM-S4, RECIPES "Rename a Windows layout").
- 2026-12-09 (`main`, for `v0.6.0`; new schema `schema/0.6/`, `schema/0.4/` and `schema/0.5/` byte for byte
  unchanged): format 0.6 = 0.5 + the loss kind `klc.importPinsDropped` (warning, D308): a `.klc` export of a DLL import
  is written; `useTableA: false` and the pinned table order leave `klc.notRepresentable` for it (SPEC §1.1, §17.3,
  COMPATIBILITY). The 0.6 schema differs from 0.5 only in the `onLoss` kind list. Tool behaviour, format unchanged:
  `-langid auto` and the registry candidates in the report (D309), the `installer.dllNameTaken` suggestion (D310).
  Text: tests state `locks` per keystroke (SPEC §14 table, `tests` reference); what leaving out the Ctrl+Alt twins
  means (`targets/windows.md` §4, RECIPES); `langId` from the language the person names, the same in RECIPES and the
  `langId` reference; the reading list is shorter: RECIPES "Windows in brief" in place of `targets/windows.md`
  §4-§8, Known values searched not read, and a reading note on `targets/windows.md` for its D/VM/reference notes.
- 2026-12-09 (`main`, for `v0.7.0`; new schema `schema/0.7/`, `schema/0.4/` to `schema/0.6/` byte for byte
  unchanged): format 0.7 = 0.6 + the loss kinds `windows.keyNameShared` (was yakbd's diagnostic `kbl.keyNameShared`),
  `windows.stringKeyDuplicate`, `androidime.nameInvalid` (error, D315) and the default rule
  `keymanDefault.touchFromHardware` (D312). For files of every version (D311): `general.longPressDefaultInvalid`,
  `general.multiTapSelf`, `general.bindingOnModifier`, `general.touchBaseMissing`, `general.rowHeightsMismatch`
  (D313), `androidime.noTouchLayout`, `ios.noTouchLayout`, `dll.architectureUnsupported` and `kmn.sourceMissing` are
  fatal; `dll.modifierDropped` is a warning (D314); accepted `*.noHardwareLayers` build an empty or standard-keys
  output (D312); every error-default kind of SPEC §17.3 says its way through the file and what accepting it writes
  (D316); SPEC §17.1/§17.2: a failure has an error entry, a check agrees with the build, an import writes the file,
  the policy applies to read-time kinds, `detail.inFile`. Docs say what the documentation files and recipes hold.
- 2026-12-09 (`main`, for `v0.7.0`, before its release): 0.7 also has the loss kind `cldr.controlKeyLeftOut`
  (accept, D317): a binding of one control character (Backspace, Tab, Enter, Escape) outside the hardware form is
  no longer `cldr.positionNotInForm` (error), so a plain layout converts to CLDR XML by default.
- 2026-12-09 (`main`, for `v0.7.0`, before its release; text only): `validate` for target `windows` reports
  `windows.langIdMissing` as a DLL build does (D318); a pinned `modNumber` leaves a state that would need a 16th
  column invalid (`windows.tooManyColumns`) instead of numbering it; accepted `macos.stateNameDuplicate` and
  `windows.stringKeyDuplicate` follow code-point order.
- 2026-12-09 (`main`, for `v0.7.0`, before its release; `schema/0.4/` to `schema/0.6/` unchanged): 0.7 gives
  `metadata.provenance.cldrConformsTo`, `targets.cldr.conformsTo`, a test keystroke's `longPress` and `tapCount` the
  maximum 999 and `targets.windows.dispatcher.tables[].type`/`subType` the maximum 4294967295 (D319); imports write
  the file where they refused one before, with the loss kinds `cldr.layerSetDropped`, `cldr.idShortened`,
  `cldr.valueDropped` and `kbdgen.entrySkipped` (warning, D320); `kbdgen.malformed` is YAML that is not valid.
- 2026-12-09 (`main`, for `v0.7.1`; text only, schema files unchanged): `windows.langIdMissing` is a warning by
  default (D321): `validate` for target `windows` reports the warning, as the installer builds such a file; a DLL
  build still takes it as an error unless an `onLoss` policy applies to it; `"error"` in `onLoss` makes `validate`
  strict again.
- 2026-12-13 (`main`, for `v0.8.0`, before its release; `schema/0.4/` to `schema/0.7/` unchanged): format 0.8 =
  0.7 + new `targets` members and their loss kinds (D322); `schema/0.8/` and its schema cases; the members follow.
- 2026-12-13 (`main`, for `v0.8.0`, before its release; `schema/0.4/` to `schema/0.7/` unchanged): 0.8 adds
  `targets.hostLayout` (the host table: per character the host key and modifiers, D323), `targets.qmk` (QMK
  `keymap.json`, VIA `.layout.json` and Vial `.vil` outputs, the `keymap.json` import; loss family `qmk`, rules
  `qmkDefault.*`, position table `targets/qmk-default-keycode.tsv`, D324, D326), `targets.kanata` (Kanata `.kbd`;
  family `kanata`, rules `kanataDefault.*`, position table `targets/kanata-default-keyname.tsv`, D325) and the
  provenance format `qmk`.
- 2026-12-13 (`main`, for `v0.8.0`, before its release): the conversion formats `dof` and `akl` (D327, D328):
  `targets.dof`, `targets.akl`, the kinds `dof.*`, `akl.*`, `dofDefault.*`, `aklDefault.*`, `targets/dof.md`,
  `targets/akl.md` and their position tables, `coverage/dof.md`, `coverage/akl.md`; `positions.<p>.finger`,
  `metadata.year`, `metadata.url`, provenance formats `dof` and `akl`; examples `dof-lyng` and `akl-lyng` (the
  imports of the made-up fixtures `testdata/formats/dof/lyng.dof` and `testdata/formats/akl/lyng.jsonc`).
- 2026-12-13 (`main`, for `v0.8.0`, before its release): Vial's `.vil` has no `macro` member and `qmk.matrixMissing`
  also covers a `matrix` place outside a given `targets.qmk.matrix` (D329, commits 0d1ce06 and 5525c32; Q22 (3) and
  (4) settled). Schema unchanged.
- 2026-12-13 (`main`, for `v0.8.0`, before its release): an imported thumb that types a space is the position
  `Space` with its pin (D330; examples `dof-lyng` and `akl-lyng` changed), rule `finger` for a cell without a table
  position and `metadata.id` in `general.metadataDropped` for `dof`/`akl` (D331), and a board fill of
  `targets.qmk.keys` adds and reports positions (D332), commit 792c930. Schema unchanged.
- 2026-12-13 (`main`, for `v0.8.0`, before its release): an unpinned `Space` is written to the first free thumb cell
  of a `.dof` ortho board or an akl.gg file (D333, the counterpart of D330). Schema unchanged.
- 2026-12-13 (`v0.8.0`): 0.8 released; `schema/0.8/` frozen (hash pinned in `tools/check`).
- 2026-12-13 (`main`, for `v0.12.0`, before its release): format 0.12, a reset (D334 to D338): `schema/0.4/` to
  `schema/0.8/` removed from the repository, `schema/0.12/` the only schema; outputs only when added (`target.notAdded`,
  fatal); `targets.via`, `targets.vial`, `targets.kbdgen` new; `hostLayout` at the top level; `positions.<p>.name` →
  `targets.windows.keys.<p>.name`; `metadata.year`/`url` → `targets.dof.year`/`link`; examples and schema cases
  moved to 0.12, each example adds only the outputs it needs.
- 2026-12-13 (`v0.12.0`): 0.12 released; `schema/0.12/` frozen (hash pinned in `tools/check`).
- 2026-12-13: the withdrawn versions 0.4 to 0.8 removed (D334): their schema paths are no longer published, and their tags
  and releases are deleted.
- 2026-12-14 (`v0.12.1`): 0.12 re-issued with reworded `description` texts in `schema/0.12/kbl.schema.json` and
  reworded `doc` texts in `reference/` (D339), commit e16ab50. Every other byte of the schema is the same, so
  validation is unchanged; the hash in `frozen` is re-pinned. `v0.12.0` is withdrawn: its release and tag are deleted.
- 2026-12-20 (`main`, for `v0.13.0`, before its release; `schema/0.12/` unchanged): format 0.13 = 0.12 + the output
  `targets.keyd` (D340); `schema/0.13/` and its schema cases; examples moved to 0.13. The member follows.
- 2026-12-20 (`main`, for `v0.13.0`, before its release): the member `targets.keyd` (SPEC §16.20: `ids`, `name`,
  `keys`, `capsLock`, `deadKeys`, `onLoss`), `metadata.provenance.format` `keyd`, the kinds `keyd.*` and
  `keydDefault.*` (SPEC §17.3), `targets/keyd.md`, `targets/keyd-default-keyname.tsv`, `coverage/keyd.md`, the
  examples `keyd-latin-deadkey` and `reference/targets-keyd`, and schema cases (D341 to D346).
- 2026-12-20 (`main`, for `v0.13.0`, before its release): `coverage/keyd.md` §3 split by ASCII and non-ASCII values
  for a key the AltGr or Shift+AltGr section leaves out, and the import of a Shift+AltGr key the composite leaves
  out binds the US Shift character of the key keyd sends (D347).
- 2026-12-20 (`v0.13.0`): 0.13 released; `schema/0.13/` frozen (hash pinned in `tools/check`).
