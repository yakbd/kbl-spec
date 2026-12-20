| GTK `gtk/gtkimcontextsimple.c`, branches `gtk-3-24` and `main`, and Qt `qtbase` (dev) `src/plugins/platforminputcontexts/compose/qcomposeplatforminputcontext.cpp`, read 2026-12-20 | whether a compose sequence sent with Alt held types (GTK checks the modifiers first and passes the keys on, Qt does not; `coverage/keyd.md` §3, D347) | LGPL; facts only, nothing copied |
# Clean-room record

This file says where the content of this repository came from, so that anyone can check that it was written from
public sources and measurements only.

## The reference specification

Every fact about Windows keyboard-layout DLLs, Windows' keyboard behaviour, layout installation and the `.klc`
format comes from one clean reference specification: the **YAKBD reference specification, revision 10** (frozen
2026-11-21).

- It was written from public documents and from black-box measurements of Windows and of Microsoft Keyboard Layout
  Creator (MSKLC) 1.4 in disposable virtual machines. Every rule in it is tagged with its public source or with the
  test that repeats it.
- The authors of this repository worked from the frozen revision only, under its clean-room rules.
- The reference specification is not public. Citations such as "dll §4.2", "inst §10", "wb" or "klc" (key at the
  top of `targets/windows.md`) name its sections. They record where a fact came from; publishing the reference
  specification is a separate decision.
- Its owner relicensed it to MIT-0 for use in the yakbd repositories on 2026-11-22 (D20). Text taken from it is
  cited by section.

| item | value |
|---|---|
| revision | 10, commit `6637b8db2737f0c84f646dc603797708eb6aaceb` |
| tree hash of its `spec/` folder | `24fb0165bc1ef4c96c0b45c2859a933a9bd39e95` |
| sections read | `dll-format` (again later: §1.7, §10, §11), `klc-format` (with its table `vk-names.tsv`), `windows-behaviour` (again 2026-12-03: §3, §4, §5, §10, §22, for AltGr on the number pad and `multiVk`), `installation` (§0 to §8, §10, §11 including T12; later §2.4, §4.1 to §4.7, §5, §6, §7, §10 and, from its VM test folder, the README parts T3 and T8, `series-welcome.ps1` and the T8 results) |
| its MSKLC observations (what MSKLC's own tools were seen to do) | **read in part** (2026-11-22): the README and entries D16 to D24 of its DLL notes (to see whether a default scan-code table is kept there; it is not), plus one text search. Nothing from it is used as a rule here, and observation entries named in `installation` are not cited as facts. On 2026-12-03 one more text search (number-pad terms) showed three lines of its DLL notes; nothing from them is used |
| its notes on public sources | **not read**, except the lines one text search showed on 2026-12-03 (AltGr with the number pad: lines of `mechanics.md` and `official-definitions.md`); nothing from them is used |

The written instructions each author worked from are kept in the private prototype repository. Commit hashes in
this record name commits of that private history, which the public history does not contain.

## Other sources, all public

- Unicode CLDR, release tag `release-49`: `keyboards/dtd/ldmlKeyboard3.dtd`, `ldmlKeyboard3.xsd`,
  `ldmlKeyboardTest3.dtd`, `ldmlKeyboardTest3.xsd`, `keyboards/import/*`, `keyboards/3.0/*`, `keyboards/test/*`,
  `keyboards/abnf/*` and the LDML Part 7 text `docs/ldml/tr35-keyboards.md` at that tag
  (https://www.unicode.org/reports/tr35/tr35-keyboards.html). Described in our own words.
- Microsoft, "About Keyboard Input" (scan-code table only), cited by the reference specification itself.
- Microsoft, "Virtual-Key Codes" (which key each VK names), accepted as a source by the owner (D29); used for facts
  only in `targets/windows-default-vk.tsv`.
- W3C, "UI Events KeyboardEvent code Values" (names of physical positions).
- Go documentation of `encoding/json` (handling of lone surrogates).
- RFC 9562 (UUID version 5), named for rule `productCode`.
- zod (2026-11-25): the zod repository and documentation (https://github.com/colinhacks/zod, https://zod.dev;
  release v4.6.7), asked through the zod docs MCP server in `.mcp.json` (zod questions only); the zod agent skill
  https://github.com/anivar/zod-skill at commit `619b0fbd142f83eeee0c0a54efbd4352672aa51f` (MIT; in
  `.claude/skills/zod/`, see `NOTICE`); npm package metadata of the pinned dependencies. Nothing about Windows.
- The kalamine `.klc` template cited by `klc` §0 was fetched once (2026-11-22) to look for scan-code rows; it has
  none, the copy was deleted and nothing from it is used.
- README and AGENTS.md files (2026-11-26): written from this repository, following two public agent-instruction
  skills (Microsoft's `wiki-agents-md`, https://github.com/microsoft/skills, and mblode's `agents-md`,
  https://github.com/mblode/agent-skills). The README's validation command was tried with the npm package
  `ajv-cli` 5.0.0.
- README and AGENTS.md again (2026-11-28, documentation moved to the website): written from this repository and the
  website's page list, following the same two skills and the `init-deep` skill (hierarchical AGENTS.md files).
- 0.1 preview (2026-11-27): the macOS / XKB paper check (D105) read Apple's archived technical note TN2056
  "Installing and Using Keyboard Layouts" (https://developer.apple.com/library/archive/technotes/tn2056/_index.html)
  and libxkbcommon's keymap text format and Compose pages (https://xkbcommon.org/doc/current/).
  `COMPATIBILITY.md`, the contributing guide and decisions D100 to D104 were written from this repository and the
  owner's answers.

- Known values and LANGIDs at install time (2026-11-30, D284 to D286): Microsoft's [MS-LCID] revision 16.0, §2.2 "LCID
  Structure" (https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/63d3d639-7fd2-4afb-abbe-0d5b5551eef8,
  the Language ID table, extracted into `data/known-values/sources/ms-lcid.tsv`) and its revision list and
  Intellectual Property Rights Notice (https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/70feba9f-294e-491e-b6eb-56532684c37f);
  the IANA Language Subtag Registry (https://www.iana.org/assignments/language-subtag-registry, File-Date 2026-11-18;
  https://www.iana.org/assignments/language-subtags-tags-extensions/) and its licensing terms
  (https://www.iana.org/help/licensing-terms, CC0 1.0); Microsoft Learn pages of `GetKeyboardLayout`
  (https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-getkeyboardlayout: the low word is the input
  language; `idThread` 0 is the current thread), `FindResourceExW`
  (https://learn.microsoft.com/en-us/windows/win32/api/libloaderapi/nf-libloaderapi-findresourceexw: a neutral language
  means the calling thread's) and "User Interface Language Management"
  (https://learn.microsoft.com/en-us/windows/win32/intl/user-interface-language-management: the resource loader's
  fallback list); named for the installer's messages: `GetForegroundWindow`, `GetWindowThreadProcessId`,
  `LCIDToLocaleName`, `GetLocaleInfoEx` (`LOCALE_SLOCALIZEDDISPLAYNAME`). Reference specification revision 10: inst
  §3.1, §3.2, §3.3, §6; dll §1.6, §6.2; `targets/windows-vm-tests.md` VM-13, VM-19, VM-25 to VM-27. What Windows does
  with a string table that holds only LANG_NEUTRAL, and `GetKeyboardLayout` of another process's thread, are not in
  these sources: they are the Windows tests VM-L1 and VM-L3.
- Layout DLL names Windows ships (2026-12-03, `data/windows-dll-names.txt`): a copy of yakbd-cli's list
  `target/windows/build/windows-dll-names.txt`, the names of the files `kbd*.dll` in `C:\Windows\System32` of a
  Windows 11 25H2 x64 test virtual machine, listed by a directory listing on 2026-12-02 (yakbd-cli's `CLEAN-ROOM.md`,
  "Layout DLL names Windows ships"). Names only, a measurement; nothing else of those files was read.
- AltGr on the number pad (2026-12-03): a typing test of this project, VM-28 (`targets/windows-vm-tests.md`).
- Indicator icon, format 0.5 (2026-12-08, D303 to D307): the reference specification says nothing about it. Facts come
  from this project's guest measurements VM-N1 to VM-N6 (`targets/windows-vm-tests.md`: registry and file access
  traced with Sysinternals Process Monitor, screen captures, UI Automation; nothing disassembled) and from Microsoft
  Learn pages, which do not name the registry key: `ITfInputProcessorProfileMgr::RegisterProfile` and
  `ITfInputProcessorProfiles::AddLanguageProfile` (an icon file and a zero-based index for a text service's profile),
  `ITfLangBarItemButton::GetIcon` (the small-icon size), "Input Method Editor (IME) requirements" (input icon sizes 16
  to 48, ICO, 32-bit alpha), "App icon construction" and "About Icons" (sizes per scaling), `ExtractIconEx` (a negative
  index is a resource id), `UpdateResource` (used by the test), "Using Registry String Redirection" (no icon value
  under `Keyboard Layouts`). Searches of learn.microsoft.com and of the MicrosoftDocs and microsoft organisations on
  GitHub for the key found nothing. The `.ico` container and the icon group resource are as Microsoft's archived article
  "Icons" (https://learn.microsoft.com/en-us/previous-versions/ms997538(v=msdn.10), read 2026-12-08) describes them:
  `ICONDIR` (reserved 0, type 1, count), `ICONDIRENTRY` with each image's offset, and `RT_GROUP_ICON` as `GRPICONDIR`
  whose entries carry the `RT_ICON` id (`nID`) in place of the offset. That article knows only bitmap frames; PNG
  frames are Microsoft's icon guidance ("only the 256x256 pixel image should be compressed") and VM-N3. The converter's method (Lanczos a = 3 on premultiplied alpha) follows
  the owner's own public PNG-to-ICO script, used as the quality reference; no code was copied.
- Layout name and indicator text (2026-12-08, `targets/windows.md` §2.3): the reference specification gives the
  registry values (inst §3.2) but not which of them Windows shows. Facts come from this project's guest measurements
  VM-S1 to VM-S3 (`targets/windows-vm-tests.md`: registry and DLL string listings, Process Monitor traces, screen
  captures, UI Automation; the indicator's abbreviations found by listing the string table of the shell's resource
  file, strings only; nothing disassembled) and from Microsoft Learn "Input Method Editor (IME) requirements" (the
  input indicator shows the language abbreviation for an input method without its own icon).

## What was never read

No decompiled or disassembled code, no leaked source, no Windows SDK or WDK headers, no Wine or ReactOS source,
and no private material of the reference specification's authors. Where a Windows fact was needed and the
reference specification does not give it, it is listed in `OPEN-QUESTIONS.md` instead of being supplied from
memory.

The full working record, with the date and author of each reading, is kept in the private prototype repository.

## macOS and Linux (version 0.2)

The rule for these platforms is the owner's (D111) and differs from the Windows rule above, which is unchanged:

- **Any public source may be read** for macOS and Linux facts: documentation, specifications, public repositories
  and source code of any licence (GPL included), public mirrors of headers, and reference tools for their
  behaviour (for example Kiimo, libxkbcommon, xkeyboard-config, compositors, Apple's TN2056).
- **Nothing is copied.** No code and no long prose from any source; code and text here are written from
  understanding. Short names and values a format requires (element names, keysym names, key codes) are facts and
  may be used.
- **Every source read is recorded** below, in the subsection of its platform: URL (with a version, tag or commit
  where there is one), what it was read for, and its licence.
- **Fixtures** come only from openly licensed corpora (MIT or Unlicense `.keylayout` files, CLDR `keyboards/osx` up
  to release 43 under the Unicode licence, xkeyboard-config symbols under their MIT/X11 notices), each in its own
  folder under `testdata/third_party/` with its licence text and an entry in `NOTICE`. Layouts owned by the platform
  (Apple's own layouts, files installed by an operating system) are read on the platform only and never committed.
- Windows facts still come only from the reference specification and Microsoft's public documentation.

The groundwork for 0.2 (version mechanics, position-table pattern, dead-key statement, these rules; D108 to D111)
was written from this repository and the owner's decisions. The drift test of D109 follows the tool repository's
Table A test (`yakbd/yakbd-cli`, `target/windows/vk/tablea_test.go` and `scancodes.go`, MIT-0, read 2026-11-28 for how
the embedded copy is compared); no other source was read for it.

### macOS sources

| source | read for | licence |
|---|---|---|
| Apple, Technical Note TN2056 "Installable Keyboard Layouts" (2009-10-02), https://developer.apple.com/library/archive/technotes/tn2056/_index.html, read 2026-11-28 | every `.keylayout` element and attribute and the DTD (`coverage/macos.md`), modifier words and matching, key maps and `baseMapSet`, actions, states, terminators, the dead-key example, bundle shapes, install folders, group 126 and negative ids | Apple documentation; facts only |
| Chromium, `ui/events/keycodes/dom/dom_code_data.inc` (branch `main`, fetched 2026-11-28), https://chromium.googlesource.com/chromium/src/+/refs/heads/main/ui/events/keycodes/dom/dom_code_data.inc | the Mac key code of each W3C code value (`targets/macos-default-keycode.tsv`, column `keyCode`) | BSD-3-Clause; names and values only |
| Apple, Carbon `HIToolbox/Events.h` of the macOS 10.15 SDK, read through the public mirror https://github.com/phracker/MacOSX-SDKs (commit `041600eda65c6a668f66cb7d56b7d1da3e8bcc93`), 2026-11-28 | the `kVK_*` virtual-key constants and their values (column `constant`), the ISO-only and JIS-only key codes | Apple SDK header (the mirror states no licence); names and values only |
| Kiimo (https://github.com/Manoonchai/kiimo, commit `c51da722b9d95ed579b47939209c5c96d7888e60`), `generator/generateMacBundle.ts` and `output/Manoonchai/Manoonchai.bundle/Contents/Resources/Manoonchai.keylayout`, read 2026-11-28 | the `Info.plist` keys of a layout bundle (`KLInfo_<name>`, `TISInputSourceID`, `TISIntendedLanguage`, `TISIconIsTemplate`), `InfoPlist.strings` lines; the standard outputs of Return, Tab, Delete, Escape, the arrows, Home/End/Page keys, Help, Forward Delete, the function keys and the number pad in its base key map (column `output`); XML 1.1 | MIT; key names and output values only |
| SDL, `src/events/scancodes_darwin.h` (https://github.com/libsdl-org/SDL, commit `4c60f49b6b4bc7df1a97755ac63fba39641bfe96`), read 2026-11-28 | that macOS delivers key codes 10 and 50 swapped from ISO keyboards (rule `isoKeys`) | zlib; a fact only |
| Web search result snippets, not opened: Mozilla bugs 1263302 and 1755096, WebKit bug 244202, QEMU keycodemapdb, SFML pull request 2243, Blender issue T65532 (2026-11-28) | the same ISO swap, as a second source | facts only |
| `yakbd/yakbd-cli` `tools/macos-check/` (README, the two check bundles, MIT-0) and its runs 46102612485, 46102900903, 46103925085, 46104372309, 46104797718, 46105185134 | the measured install, enable and select order, no sign-out, unsigned bundles not blocked, XML 1.1 working (`targets/macos.md` §5) | MIT-0, this project |

No Apple layout was opened. The decisions D120 to D127 and the macOS pages (`targets/macos.md`, `coverage/macos.md`, the position table) were written from these sources in our own words.

### Linux (XKB) sources

| source | read for | licence |
|---|---|---|
| libxkbcommon (https://github.com/xkbcommon/libxkbcommon, commit `15b2b4e47a350712c0ebd120a100c95a7c17e04e`, 2026-11-11), read 2026-11-28: `doc/custom-configuration.md`, `doc/packaging-keyboard-layouts.md`, `doc/rules-format.md`, `doc/compatibility.md`, `doc/keymap-text-format-v1-v2.md`, `doc/keysym-encoding.md`, `NEWS.md`, `include/xkbcommon/xkbcommon-compose.h`, `include/xkbcommon/xkbcommon-keysyms.h`, `src/keysym-utf.c` (`xkb_utf32_to_keysym`), `src/compose/paths.c` | the user path and its order, the registry entry, the extension directories and `.post` rules (1.13), the rules grammar (`layout[any]`, `%S`), key types, consumed and preserved modifiers, the automatic type, keysym spellings and string literals (1.9), several keysyms per level, `Level9`+ (1.11), X11 limits, Compose lookup order and cancelled sequences, the dead keysym names, how a character becomes a keysym (`targets/xkb.md`, `coverage/xkb.md`) | MIT; facts only |
| xkeyboard-config (https://gitlab.freedesktop.org/xkeyboard-config/xkeyboard-config, commit `f4d3ed8bb830e4b695408fe1df5b3cb038b97926`, 2026-11-06), read 2026-11-28: `types/basic`, `types/extra`, `types/level5`, `types/caps`, `types/iso9995`, `types/numpad`, `types/complete`, `keycodes/evdev`, `keycodes/aliases`, `symbols/pc`, `symbols/level3`, `symbols/level5`, `symbols/keypad`, `COPYING` | the stock key types and their level maps (the table of `targets/xkb.md` §3, computed from the type definitions), key names and aliases (`targets/xkb-default-keyname.tsv`), the level-shift keys, the keypad navigation keysyms, the keys `symbols/pc` gives every keymap; the same `types/` files of the 2.49 release (tarball, compared 2026-11-28) are identical | MIT/X11-style notices (`COPYING`); names and values only |
| xorgproto `include/X11/keysymdef.h`, release 2026.1 (https://gitlab.freedesktop.org/xorg/proto/xorgproto, tag `xorgproto-2026.1`), read 2026-11-28 | keysym names, their `U+` comments and the deprecation rules (rule `characters`) | MIT/X11-style notice (The Open Group); names and values only |
| Chromium, `ui/events/keycodes/dom/dom_code_data.inc` (branch `main`, fetched 2026-11-28), https://chromium.googlesource.com/chromium/src/+/refs/heads/main/ui/events/keycodes/dom/dom_code_data.inc | the X keycode (XKB column) of each W3C code value (`targets/xkb-default-keyname.tsv`, column `keycode`) | BSD-3-Clause; names and values only |
| `yakbd/yakbd-cli` `tools/xkb-check/` (README "Results" and "Limits", the test layouts, `src/xkbtype.c`; MIT-0, commit `efb2a00`) | the measured facts cited **[LNX]** in `targets/xkb.md`: versions per distribution, the user path per stack, UTF-8 strings, Caps Lock per stock type, Compose order, GTK 4 and dead keys, several keysyms per level | MIT-0, this project |
| Our own tries **[LAB]** (2026-11-28): a container from `archlinux:latest` with libxkbcommon 1.13.2, xkeyboard-config 2.49, `xkbcomp` 1.5.0 and `setxkbmap` 1.3.5 from Arch Linux's packages, typing with the check's `xkbtype` | a key type from `~/.config/xkb/types/` added by `~/.config/xkb/rules/evdev.post` (`layout[any]`, with and without a variant, as first and second layout), a missing type (warning XKB-286), `xkbcomp` compiling the same types, a Compose `include` of a file under `%H`, an empty Compose result, a hyphen in a symbols file name | measurements; nothing published |

No layout of a distribution was copied. The decisions D135 to D142 and the Linux pages (`targets/xkb.md`,
`coverage/xkb.md`, the position table) were written from these sources in our own words.

### Linux (XKB) and macOS follow-ups (D143 to D145)

| source | read for | licence |
|---|---|---|
| libxkbcommon, the same commit `15b2b4e`, read 2026-11-28: `src/registry.c` (`parse_layout`, `parse_variant`) | that the registry merges `layout` elements of one name and adds their variants once each, so install blocks may each hold a whole `layout` element (`targets/xkb.md` §5, D144) | MIT; facts only |
| `yakbd/yakbd-cli` `tools/xkb-check/` README "Results" (MIT-0, this project) | Xvfb 21.1 refuses a keymap with a level of several keysyms (D143) | MIT-0, this project |
| This repository's position tables (`targets/*-default-*.tsv`) | which positions a target has no row for (D145) | MIT-0, this project |

### Linux (XKB) fixes after the verification run (D146 to D149)

| source | read for | licence |
|---|---|---|
| xkeyboard-config 2.42 and 2.49 as installed in the check's containers (Debian 13, Arch Linux): `symbols/pc`, `symbols/keypad`, and the keymap `xkbcli compile-keymap` gives a layout without keys | which keys the system defines and with how many levels and which type (`CTRL+ALT` on F1 to F12 and the number-pad operators, four levels on `<LSGT>`), D146 | MIT/X11 notices; names and values only |
| Measurements in those containers (libxkbcommon 1.7.0 and 1.13.2 `xkbcli`, Xvfb 21.1 with `setxkbmap` and `xkbcomp`) and `yakbd/yakbd-cli` `tools/xkb-check/` (MIT-0, this project) | `NoSymbol` levels filled from the system key, `VoidSymbol` kept, X11 refusals and what loads (D146); GTK 4 on X11 and Caps Lock (D148) | MIT-0, this project |

### macOS follow-ups (D128 to D130)

| source | read for | licence |
|---|---|---|
| Apple, TN2056 (as listed above), the `<when>` and `<terminators>` sections, read again 2026-11-28 | that a `<when>` needs `output` or `next`, that `next` defaults to the base state, that a terminator has only an output (D129) | Apple's archived documentation, read only |
| `.keylayout` files that use an empty `output=""`: Kiimo's generated `Manoonchai.keylayout` (commit as above, MIT), `Deutsch (Programmieren).keylayout` of https://github.com/bitboxer/de-coding.keylayout (MIT), `old/AndreiRomanian.keylayout` of https://github.com/ysoftwareab/xkb-for-macos (Unlicense), read 2026-11-28 | that layouts in use write an empty output on keys and in a terminator (D129) | MIT, MIT, Unlicense; read only, nothing copied |
| `yakbd/yakbd-cli` `tools/macos-check/` (README, the cases `sides`, `gen-pending`, `gen-maxout`, `gen-spacing`, `gen-lproj-*`, `twin-*`; MIT-0) and its runs 46117765009, 46119172899, 46126097229 | the measured facts of D128 to D130 and `targets/macos.md` §8 | MIT-0, this project |

## Android, iOS, ChromeOS, Keyman and kbdgen (version 0.3)

The rule for these platforms and formats is the owner's (2026-11-28; recorded with D150) and is the macOS and Linux
rule of D111 carried over. The Windows rule above is unchanged.

- **Any public source may be read** for Android, iOS, ChromeOS, Keyman and kbdgen facts: documentation,
  specifications, public repositories and source code of any licence (GPL included), for example the Android Open
  Source Project, Chromium, Keyman, Divvun's kbdgen and its keyboard apps, Apple's developer documentation.
- **Nothing is copied.** No code and no long prose from any source; code and text here are written from
  understanding. Short names and values a format requires (attribute names, `KEYCODE_*` names, DOM codes, Keyman
  key names) are facts and may be used.
- **Every source read is recorded** below, in the subsection of its platform or format: URL (with a version, tag or
  commit where there is one), what it was read for, and its licence. Each piece of work adds its own subsection or
  rows and never rewrites another's.
- **Fixtures** come only from material whose licence allows it (for example AOSP `.kcm` files under Apache-2.0,
  giellalt kbdgen bundles and Keyman's keyboards repository under MIT), each in its own folder under
  `testdata/third_party/` with its licence text and an entry in `NOTICE`. Platform-owned material without such a
  licence (Apple's keyboards, Google's proprietary keyboard data, store apps) is never committed.
- Windows facts still come only from the reference specification and Microsoft's public documentation.

The groundwork for 0.3 (version mechanics, target and format names, the position-table rule for touch-only targets,
these rules; D150, D151) was written from this repository and the owner's decisions; no other source was read for it.

### Android sources

| source | read for | licence |
|---|---|---|
| Android Developers, "Configure the app module", section "Set the application ID" (https://developer.android.com/build/configure-app-module), read 2026-11-28 (on-screen targets work) | the grammar of an application id (`targets/androidime.md` §1, rule `packageName`) | documentation; facts only |
| Android API reference `EditorInfo` and `InputMethodManager` (developer.android.com/reference/android/view/inputmethod/), read 2026-11-28 (on-screen targets work) | the `IME_ACTION_*` actions (`targets.androidime.returnKeyLabels`); `setAdditionalInputMethodSubtypes` deprecated since API 29; `shouldOfferSwitchingToNextInputMethod` (now on `InputMethodService`) | documentation; facts only |
| AOSP `frameworks/native` `libs/input/KeyCharacterMap.cpp`, `include/input/KeyCharacterMap.h`, `libs/input/InputEventLabels.cpp`, `include/android/keycodes.h` at the tag `android-15.0.0_r1` and at `main` 4f463a6b1de9 (android.googlesource.com), read 2026-11-28 (`.kcm` work) | the `.kcm` grammar and what the parser refuses, the behaviour lookup (last first, subset match, Control/Alt/Meta exact), overlays replacing whole keys, the key code names of Android 15 (`targets/android.md` §0, §2, §3; `coverage/kcm.md`) | Apache-2.0; facts only, no code copied |
| AOSP `frameworks/base` `core/java/android/view/KeyCharacterMap.java` and `core/java/android/text/method/QwertyKeyListener.java` at `android-15.0.0_r1` and `main` 1cdfff555f4a, read 2026-11-28 (`.kcm` work) | the combining accents, their spacing forms and the composition by NFC (`targets/android.md` §4, D168) | Apache-2.0; facts only |
| AOSP `frameworks/base` `data/keyboards/Generic.kl`, `Generic.kcm`, `Virtual.kcm` at `android-15.0.0_r1` and `main` 1cdfff555f4a, read 2026-11-28 (`.kcm` work) | scan code → key code of the generic key layout (column `generic` of `targets/android-default-keycode.tsv`), the generic map's fallbacks (`targets/android.md` §3) | Apache-2.0; facts only |
| AOSP `frameworks/base` `packages/InputDevices/res/raw/*.kcm` and `res/xml/keyboard_layouts.xml` at `main` 1cdfff555f4a, read 2026-11-28 (`.kcm` work) | which constructs layouts use; `map key 86 PLUS` in 36 of 50 (D167); `keyboardLocale` and `keyboardLayoutType` values | Apache-2.0; the `.kcm` files are fixtures of the tool repository (its `NOTICE`) |
| AOSP `frameworks/base` `core/res/res/values/attrs.xml`, `services/core/java/com/android/server/input/KeyboardLayoutManager.java`, `core/java/android/hardware/input/KeyboardLayout.java` at `main` 1cdfff555f4a, read 2026-11-28 (`.kcm` work) | the `keyboard-layout` attributes, `keyboardLayoutType` values, `keyboardLocale` split at `|` | Apache-2.0; facts only |
| Android Developers, "Android developer verification" (https://developer.android.com/developer-verification) and its guides, as read for the round plan (2026-11-28) | what developer verification means for a builder (`targets/android.md` §5) | documentation; facts only |

### iOS sources

| source | read for | licence |
|---|---|---|
| Apple, App Extension Programming Guide, "Custom Keyboard" and "Creating an App Extension" (developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/), read 2026-11-28 (on-screen targets work) | the next-keyboard requirement and `needsInputModeSwitchKey`; the `NSExtensionAttributes` keys of a keyboard extension (`targets/ios.md` §2, §4); that guide does not state the bundle-id prefix rule (left unmeasured) | documentation; facts only |

### ChromeOS sources

| source | read for | licence |
|---|---|---|
| Chrome for Developers, `chrome.input.ime` API reference (https://developer.chrome.com/docs/extensions/reference/api/input/ime), read 2026-11-28 (ChromeOS work) | the KeyboardEvent fields, `onKeyEvent` return values and `keyEventHandled`, `commitText`, `setComposition`, `clearComposition`, the focus and reset events (`targets/chromeos.md` §3–§5, `coverage/chromeos.md` §3) | documentation; facts only |
| Chrome for Developers, manifest pages `input_components`, `name`, `version`, `description` (https://developer.chrome.com/docs/extensions/reference/manifest/...), read 2026-11-28 | the input component members, one layout per input method, the length and version limits (`targets/chromeos.md` §1, §5, `coverage/chromeos.md` §2) | documentation; facts only |
| Chrome for Developers, "The extension service worker lifecycle" and `chrome.storage` reference, read 2026-11-28 | the 30-second idle stop, lost globals, `storage.session` and its permission (`targets/chromeos.md` §5, D183) | documentation; facts only |
| W3C, "UI Events KeyboardEvent code Values" (https://www.w3.org/TR/uievents-code/) | the code values of `targets/chromeos-default-code.tsv` (the positions of the XKB table, whose Chromium source is listed under "Linux (XKB) sources") | W3C document licence; names only |

### Keyman sources

| source | read for | licence |
|---|---|---|
| keymanapp/keyman `common/schemas/keyman-touch-layout/README.md` and `keyman-touch-layout.spec.json` at commit `1e0a9dd113dd4ee52f09dc583060324a63eb4467`, read 2026-11-28 (on-screen targets work) | every member of a touch layout and its meaning (`coverage/keymantouch.md`) | MIT; nothing copied |
| keymanapp/keyboards at commit `46980ce`, the `.keyman-touch-layout` files (counts of members, ids and special labels only) | which members and `K_` ids real layouts use (`coverage/keymantouch.md` §3) | MIT; nothing copied |
| keymanapp/keyman at tag `release@18.0.255` (`1678290c0b3d28ac7612447f171002f96c7eeb0e`), `developer/src/kmc-ldml/src/compiler/ldml-compiler-messages.ts` and `keys.ts`, `common/web/types/src/consts/virtual-key-constants.ts` (the scan-code table), read 2026-11-28 (Keyman target work) | which message codes the LDML compiler gives (KM0000D version, KM00009 scan codes, KM0000A custom forms), which scan codes a form may hold (`targets/keyman.md` §2, D192) | MIT; facts only |
| the same tag, `developer/src/kmc-package/src/compiler/package-compiler-messages.ts` and the package template of `developer/src/kmc-generate` (an LDML keyboard project), read 2026-11-28 | the package-name convention (KM0400E), the members of a `.kps` and the `source/` and `build/` layout of a project (`targets/keyman.md` §1, §5, D194) | MIT; facts only, the `.kps` written from understanding |
| measurements of `tools/keyman-check/` in `yakbd/yakbd-cli` (kmc 18.0.255, Keyman Core 18.0.255, ibus-keyman 18.0.235), 2026-11-28 | what `kmc` refuses in a CLDR file, what Keyman for Linux types (`targets/keyman.md` §3, §8) | this project's own |
| keymanapp/help.keyman.com at commit `30cb1e7d056b6b9214d1daa2d79b61ea3496bf71`, folder `developer/language` (guides and the reference page of every statement and system store), read 2026-11-28 (route `kmn` work) | the syntax and meaning of the keyboard language: rule order, stores, `any`/`index`/`context`, deadkeys, groups and `match`/`nomatch`, platform conditions, virtual keys and their US English characters (`coverage/kmn.md`, D250, D251) | MIT; nothing copied, facts in own words |
| keymanapp/keyboards at commit `46980ce`, the `.kmn` and `.kps` sources (948 and 955 files; statement counts, which constructs are used) | which parts of the language real keyboards use, the package layout of multi-keyboard packages (`coverage/kmn.md` §4) | MIT; nothing copied (fixtures in yakbd-cli keep their LICENSE.md) |
| measurements with kmc 18.0.255 and KeymanWeb 18.0.255 (`tools/keyman-check` touch venue), 2026-11-28 | what KeymanWeb does with keys without rules, `T_` keys on layers, deadkeys without a match, Backspace after a deadkey (D251, `targets/keyman.md` §9) | this project's own |
| the published package of sil_euro_latin from keyman.com (download link of the keyboard's page), its file list only (`unzip -l`), 2026-11-28 | that a `.kmp` holds compiled keyboards (`.kmx`, `.js`), fonts, images and `kmp.json`, no `.kmn` (D253) | MIT (the keyboard); nothing kept |

### kbdgen sources

| source | read for | licence |
|---|---|---|
| divvun/kbdgen at commit `7a93e952849295a8bd4e9b21f57e6d43028289cf` (3.0.0-beta.5): `src/bundle/project.rs`, `src/bundle/target/mod.rs`, `src/bundle/layout/*.rs`, `src/util/mod.rs`, `src/util/iso_key.rs`, `src/build/chromeos/keymap.rs`, the special-key handling of `src/build/android/generate_android.rs`; read 2026-11-28 (on-screen targets work) | the bundle model and the hardware row order (`coverage/kbdgen.md`) | MIT OR Apache-2.0; nothing copied |
| giellalt/keyboard-sme at commit `c2b103b`, `sme.kbdgen/` (project, targets, layouts) | the shapes of real bundles (`coverage/kbdgen.md` §2, §3) | MIT; nothing copied |
| divvun/giellakbd-ios at commit `d877da4`, `Keyboard/Models/KeyDefinition.swift` (key type names only) | which special keys an iOS template knows (`coverage/kbdgen.md` §3.2) | MIT OR Apache-2.0; nothing copied |

### Touch model sources

| source | read for | licence |
|---|---|---|
| Unicode, UTS #35 Part 7 Keyboards (https://www.unicode.org/reports/tr35/tr35-keyboards.html, current version), read 2026-11-28 | the meaning of `layers/@minDeviceWidth` (minimum width of the touch surface, greatest matching width chosen) and the attributes of `key`, which have no height, hint or orientation (D152, D154) | Unicode License v3; facts only |

The other touch decisions (D152, D153, D155, D156) were written from this repository, the round plan's survey of
the platforms (recorded by the work on each platform in its own subsection) and the owner's decisions; their
platform remarks say what the format decides, not how a platform behaves.

The touch runtime file and the two on-screen targets (`targets/touch-runtime.md`, `targets/androidime.md`,
`targets/ios.md`; D200 to D206) were written from this repository, the round plan's platform survey and the sources
in the Android, iOS, Keyman and kbdgen subsections above; Android and iOS facts not found in those sources are
marked **unmeasured** there. Since D280 the touch runtime file is the tool's (`docs/touch-runtime.md` of
`yakbd/yakbd-cli`); its user-facing rules are in `targets/androidime.md`.

## QMK, VIA, Vial and Kanata (version 0.8)

The rule of D111 and D150 carried over to programmable keyboards and Kanata (owner, 2026-12-13): their public
documentation and public source may be read to learn the data formats and behaviour; **nothing is copied**. QMK is
GPL-2.0, VIA GPL-3.0, Vial GPL-2.0, Kanata LGPL-3.0: no code, no table and no long prose of theirs is in this
repository. Keycode names, key names, member names of their files and the numbers a file format requires are
interface names and facts. QMK's language tables (`keymap_extras`) were not read or used. The position tables
`targets/qmk-default-keycode.tsv` and `targets/kanata-default-keyname.tsv` were written by hand, one row per W3C code
value, from the names those sources document.

| source | read for | licence |
|---|---|---|
| QMK documentation, "info.json Reference" (https://docs.qmk.fm/reference_info_json), read 2026-12-13 | `layouts`, the layout entries (`matrix`, `x`, `y`, `w`, `h`, `label`), `layout_aliases`, `usb.vid`/`pid`, `keyboard_name` (`targets/qmk.md` §3, `coverage/qmk.md` §5) | GPL-2.0 documentation; facts only |
| QMK documentation, "Adding Default Keymaps" (https://docs.qmk.fm/configurator_default_keymaps), read 2026-12-13 | the members of `keymap.json` (`keyboard`, `keymap`, `layout`, `layers`), `KC_TRNS` and `MO(n)` in layers, layers by number (`targets/qmk.md` §6) | GPL-2.0 documentation; facts only |
| QMK `data/schemas/keymap.jsonschema` and `definitions.jsonschema` (github.com/qmk/qmk_firmware, `master`), read 2026-12-13 | the members a `keymap.json` may hold, the 250-character identifiers, the pattern of layout macro names (`targets.qmk.layout`, `coverage/qmk.md` §2) | GPL-2.0; facts only, no schema text copied |
| QMK documentation, "Basic Keycodes" and "Full list of keycodes" (https://docs.qmk.fm/keycodes_basic, https://docs.qmk.fm/keycodes), read 2026-12-13 | the keycode names and aliases and their HID usages, `KC_NO`, `KC_TRNS` (`targets/qmk-default-keycode.tsv`) | GPL-2.0 documentation; names only |
| QMK documentation, "Modifier Keys" (https://docs.qmk.fm/feature_advanced_keycodes) and "Layers" (https://docs.qmk.fm/feature_layers), read 2026-12-13 | the wrappers `LCTL`…`RGUI` and their nesting; `MO`, `LT`, `LM`, layers 0–15 for `LT`/`LM`, the layer order and `KC_TRNS` (`targets/qmk.md` §4, §5) | GPL-2.0 documentation; facts only |
| QMK `quantum/dynamic_keymap.h` (qmk_firmware, `master`), read 2026-12-13 | the default of `DYNAMIC_KEYMAP_LAYER_COUNT`, 4 (rule `layerCount`) | GPL-2.0; one number |
| VIA application (github.com/the-via/app, `main`): `src/components/panes/configure-panes/save-load.tsx`, `src/utils/hid-keyboards.ts`, `src/store/keymapSlice.ts`, `src/utils/key.ts`, `src/utils/advanced-keys.ts`, `src/utils/key-to-byte/v12.ts` and `v13.ts` (names only), read 2026-12-13 | the saved file (`name`, `vendorProductId` = vendor id × 65536 + product id, `macros`, `layers` of row × cols + col, `encoders`), what loading checks, how nested modifier names are read, VIA's keycode spellings (`targets/qmk.md` §6, the `via` column) | GPL-3.0; facts and names only, no code copied |
| Vial application (github.com/vial-kb/vial-gui, `main`): `src/main/python/protocol/keyboard_comm.py` (`save_layout`, `restore_layout`, `set_layout_options`), `src/main/python/editor/keymap_editor.py` (`restore_layout`), `src/main/python/main_window.py` (the `.vil` dialogs), `src/main/python/keycodes/keycodes.py` (names only), read 2026-12-13 | the members of `.vil`, `uid` as an unsigned 64-bit number, `-1` for empty matrix places, the uid question on load, layout options (`targets/qmk.md` §6, `coverage/qmk.md` §4) | GPL-2.0; facts and names only, no code copied |
| Vial application (github.com/vial-kb/vial-gui, `aef8222`), more: `protocol/macro.py` (`restore_macros`), `protocol/tap_dance.py`, `combo.py`, `key_override.py`, `alt_repeat_key.py` (their restore), `any_keycode.py` (the names and functions a keycode text may use), `test/test_keyboard.py` (the simulated device); VIA application (github.com/the-via/app, `c176f89`): `src/utils/keyboard-api.ts` (`fastWriteRawMatrix`), `src/utils/key-to-byte/v10.ts`, `v11.ts`, `deprecated-keycodes.ts` (names only), read 2026-12-13. Vial's `restore_layout` was run, unchanged, on written `.vil` files against a simulated board in a local container (nothing of it kept in a repository) | what loading a `.vil` changes on the board (macros replaced by the file's list, empty included; the other lists and `settings` kept; `layout_options` sent), that a name Vial or VIA does not know loads as `KC_NO`, what VIA does with fewer or more layers (`targets/qmk.md` §6, §10; Q22) | GPL-2.0 / GPL-3.0; facts and names only, no code copied |
| Kanata configuration guide (https://jtroo.github.io/config.html), read 2026-12-13 | `defsrc`, `deflayer`, `_` and `XX`, `layer-while-held`, the output chord prefixes `C-` `RC-` `A-` `RA-` `AG-` `S-` `RS-` `M-` `RM-`, `;;` comments, keys outside `defsrc` (`targets/kanata.md`) | LGPL-3.0 documentation; facts only |
| Kanata `parser/src/keys/mod.rs` (github.com/jtroo/kanata, `main`), `str_to_oscode` and the default mappings, read 2026-12-13 | which key names Kanata accepts and which depend on the host system (`targets/kanata-default-keyname.tsv`) | LGPL-3.0; names only, no code copied |
| Checking written files against the tools, read 2026-12-13: qmk_firmware 0.34.8 (`lib/python/qmk/cli/via2json.py`, `tests/test_common/*`, `tests/basic/*`, `builddefs/build_test.mk`, `builddefs/testlist.mk`, `tmk_core/protocol/report.h`, and the `qmk info -f json` output of `dz60` and `crkbd`); the file list of the-via/qmk_userspace_via `3e440ab` and of vial-qmk `dd43959` `lib/python/qmk/cli`; vial-gui `aef8222` `keycodes/keycodes.py`, `keycodes_v6.py` (`Keycode.__init__`, `deserialize`) and `any_keycode.py` (`prepare_names`); the-via/app `c176f89` `src/utils/hid-keyboards.ts` (`getVendorProductId`), `src/utils/key.ts` (`getCodeForByte`, `getByteForCode`); kanata v1.12.0 `docs/config.adoc` ("Test your config"), `simulated_input/README.md`, `src/sim.rs`, `src/oskbd/simulated.rs` | how a `keymap.json` is compiled and run in QMK's host tests (the reports a key sends), which boards have a VIA keymap, that Vial's primary names are the long legacy names and unknown names load as 0, how VIA turns names into codes, how Kanata's simulator takes key events and prints what it sends. The test harness is local and in no repository; nothing of these sources is in this repository | GPL-2.0 / GPL-3.0 / LGPL-3.0; facts and names only, no code copied |

## keyd (version 0.13)

The rule of D111 for Linux (owner, 2026-12-20): keyd's public documentation and MIT source may be read to learn its
file format and behaviour; **nothing is copied**. No code, no table and no long prose of keyd is in this repository.
Key names, section and action names, limits and the shape of a compose line are interface names and facts. The
position table `targets/keyd-default-keyname.tsv` joins the XKB table of this repository to keyd's key names by
evdev code (names and codes only). keyd's Unicode table and compose file (`data/unicode.txt`, `data/keyd.compose`,
derived from UnicodeData 14.0) are described by their rule, never copied: a tool that writes compose lines carries
the table with keyd's MIT notice. keyd's 102 layout snippets (`layouts/*`) carry no licence line of their own. They came in with keyd's
`scripts/dump-xkb-config` (commit `bc50501`), which prints the running X layout in keyd's format, so they appear to be
dumps of xkeyboard-config layouts; the commit does not say so, and the terms of that data were not checked. They were read and run in a local work folder as a test corpus only; none is in this repository,
and no fixture or example is made from one (D346).

| source | read for | licence |
|---|---|---|
| keyd v2.6.0 (github.com/rvaiya/keyd, tag `v2.6.0`, commit `7c0aecb8bfd34dc8642bf4eefd2e59c89e61cec3`, 2025-12-19; files also read at `f564288`, identical at the tag except where noted), read 2026-12-20: `README.md`, `LICENSE`, `docs/keyd.scdoc` (ids, layers, layouts, composite layers, Unicode support, macros, actions, `keyd check`), `docs/CHANGELOG.md` (layout entries) | the configuration format, `[ids]`, `[global]` `default_layout`, layer types, `oneshot`, `toggle`, `macro`, the compose-file requirement and the GTK4 note (`targets/keyd.md`, `coverage/keyd.md`) | MIT; facts only |
| the same, source: `src/ini.c`, `src/ini.h` (sections, entries, comments, limits), `src/config.c` (key lookup, layer names and types, composite layers, `[ids]` parsing, includes, descriptors, macro expressions), `src/config.h` (limits), `src/keys.c`, `src/keys.h` (the key table and its names, modifiers), `src/keyboard.c` (`lookup_descriptor`: composite precedence and activation order), `src/keyboard.h`, `src/macro.c`, `src/macro.h`, `src/unicode.c`, `src/unicode.h` (the table index and the base-36 sequence), `src/check.c`, `src/keyd.c`, `src/daemon.c`, `src/device.c`, `src/vkbd/uinput.c` | how a configuration is parsed and checked, what a value sends, how layers are looked up, the limits of `targets/keyd.md` §7 | MIT; facts only, no code copied |
| the same: `scripts/generate_xcompose`, `scripts/dump-xkb-config`, `data/unicode.txt` (head), `data/keyd.compose` (lines looked up), `.gitattributes`, `t/test-io.c`, `t/test.conf` (head), `t/composite.t`, `Makefile` (`test-io`), the file list of `t/`, the git log of `layouts/` | the typable set and the compose-line shape (§4, §6.2), how the snippets were made, how keyd's own harness runs a configuration | MIT; facts only |
| keyd's `layouts/*` (102 files), scanned by script, `layouts/de` read in full, eleven run through keyd's harness in a local container | the section shapes, actions, key names and value kinds of keyd's layouts (`coverage/keyd.md` §1) | MIT repository, no per-file licence; the data appears to be xkeyboard-config's (not checked); nothing copied |
| libxkbcommon: the public headers `xkbcommon.h` and `xkbcommon-compose.h` (API only) | the text a US layout with a compose file types for keyd's key events (the measurements of `targets/keyd.md` §10) | MIT; facts only |

The measurements ran keyd v2.6.0's `make test-io` and a libxkbcommon helper in local containers; the harness and its
results are in no repository.

## dof and akl.gg layout files (version 0.8)

Two layout-file formats of the alternative-keyboard-layout community, read and written by conversion only (no build,
no network): `.dof` (D327) and the layout `.jsonc` of akl.gg. Their shapes were learnt from the public sources below;
nothing was copied, the position tables and the finger column are this repository's own (from W3C code values and
touch-typing convention), and the fixtures are layouts made up for this repository.

### dof sources

| source | read for | licence |
|---|---|---|
| O-X-E-Y/libdof at commit `4868cf550eacc71031bd6e1a860bfa9f3efc3027` (2026-05-14): `README.md`, `crates/libdof-wasm/README.md`, `example_dofs/*.dof` (five files) | the members of a `.dof`, the key syntax of a layer row, named boards, anchors, named fingerings, combos, magic keys (`coverage/dof.md`) | Apache-2.0; nothing copied |
| the same commit, `src/lib.rs`, `src/keyboard.rs`, `src/dofinitions.rs`, `src/magic.rs`, `src/combos.rs` (read, not copied) | what the README leaves open: `languages` (name → weight, default English 100), `menu`/`mnu`/`mn`, `standard` = `traditional`, the default anchors (`ansi`/`iso` `[1, 1]`, others `[0, 0]`), the rows of the preset boards, the implied `shift` layer, layer shapes, combo key syntax | Apache-2.0; nothing copied |
| the npm package `libdof` 0.25.0 (libdof's WebAssembly build), run locally outside this repository | that the fixture `testdata/formats/dof/lyng.dof` is a `.dof` libdof reads (layers, implied `shift`, fingering shape) | Apache-2.0; nothing copied |

Differences between the README and the source, recorded in `coverage/dof.md` §5: the README names fingerings
`traditional`, `standard` and `angle`; the source reads `standard` as `traditional` and keeps any other name as a
custom name. The README says the implied `shift` layer follows US QWERTY; the source's table gives `*` for `7` and
nothing for `8` (and `>` for `<`). This format follows the README (D327).

### akl.gg sources

| source | read for | licence |
|---|---|---|
| https://akl.gg/ (the page and its script `assets/index.CR5IHc5l.js`), read 2026-12-13 | the layout `.jsonc` akl.gg downloads ("Download the mana2 layout file") and imports ("From a .jsonc", "Import from mana2"): the members it reads (`layout.fingers`, `layout.thumbs`, `fingermap`, `magic.rules`, `combos`, `layers`), its token syntax (`skip`, `space`, `␣`, grouped tokens), the six-row split shape, comment and trailing-comma handling, and what it refuses or drops (`coverage/akl.md`) | no licence found on the site; nothing copied |
| https://data.akl.gg/ (the catalogue the site loads: `lines/<line>/current.json`, `b/<base>/layouts.json`, `rules.json`, `mana2/defs.json`, `swap/meta.json`), read 2026-12-13 | the catalogue's key model (character, row, column, finger) and magic rules (`after`, `output`, defaults `none` and `repeat_previous`) | no licence found for the layout data in the site's script, on akldb.org or in the data; the CC-BY-4.0 notices on akl.gg are those of its text corpora (Leipzig Corpora Collection); nothing copied, no layout of the catalogue is in this repository |
| the site's own conversion engine (`swap/engine.wasm` and `swap/engine-glue.js` of the same build, hash as in `swap/meta.json`), run locally once on four catalogue layouts (its output, not files downloaded through the site's page) | the `.jsonc` it writes: `board` (`alphaTopRow`, `isRowStaggered`, `mirrorLeftRowStagger`, `rowOrColumnStagger`, `splitAngle`), `fingermap`, `layers` (`null`), `layout`, `magic`; kept outside this repository | as above; nothing copied |
| https://akldb.org/ (the page and its script), read 2026-12-13 | a licence for the layout data (none found) | — |
