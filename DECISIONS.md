# Design decisions

Numbered; an entry is never renumbered. A later entry that changes an earlier one says so. "Owner" marks a decision
the owner made; the others are the spec author's, open to review.

**D1. JSON, one file, `.kbl.json`.** JSON is read by every language's standard library (the tool is Go, standard
library only) and validated by JSON Schema. Reason: the format must be implementable by anyone with only this repo.

**D2. Self-contained files.** A file never refers to CLDR import data or other files; importers inline what they
import and record the paths in `metadata.provenance.cldrImports`. Reason: brief; a consumer needs only the file.

**D3. Closed objects, one extension slot.** Unknown properties are errors everywhere except `extensions` and
`cldrSpecial`. Reason: typos must not silently change meaning, and validation of the examples must prove something.

**D4. Order only in arrays.** Object property order carries no meaning (Go maps, most JSON libraries lose it);
everything ordered (layers, variables, dead-key entries, transforms, tests, rows) is an array.

**D5. Text excludes lone surrogates; CodeUnits for the rest.** Go's `encoding/json` replaces an invalid surrogate by
U+FFFD (Go documentation of `Unmarshal`), and Windows can emit lone surrogates and `F000`–`F002` (wb §6, §8).
Text is therefore Unicode text only, and `{"utf16": [...]}` carries any unit sequence.

**D6. CLDR patterns verbatim.** Transform and reorder patterns and variable values keep CLDR's syntax unchanged.
Reason: lossless round trip, and the semantics stay CLDR's; re-encoding a regex dialect is error-prone. Outputs and
displays, which are plain text, are decoded into JSON strings instead (MarkedText for markers and variables).

**D7. Superset by construction.** Every CLDR element has a named home (`coverage/cldr-keyboard3.md`), every Windows
table feature has one (`coverage/windows.md`). Where CLDR and Windows model the same thing differently, the general
part follows CLDR and `targets.windows` holds the Windows shape.

**D8. Positions are not keys.** `positions` are physical keys (scan code, name); `keys` is CLDR's bag of outputs and
gestures. CLDR rows place keys on positions; Windows tables are per scan code. Keeping both apart lets one file hold
both models exactly.

**D9. Implied keys are a rule of the spec.** `0`–`9`, `A`–`Z`, `a`–`z`, `space`, `gap` are implied as in CLDR, by
this specification itself, so files stay short and self-contained without importing `keys-Latn-implied.xml`.

**D10. Hardware layers bind positions directly.** `hardware.layers[].bindings` maps PositionId → Binding, with a
Text shorthand. Reason: Windows layouts and hand-written files are per key position; CLDR rows are converted
through the form (row *i*, column *j* → position).

**D11. Caps Lock fallback, off for CLDR imports.** `settings.capsLockFallback` (default `true`) lets Caps Lock layers
list only the keys Caps Lock changes, which is how Windows behaves (attribute 0) and keeps `.klc`-derived files
short. CLDR's rule (no layer matches → no output) is the value `false`, which CLDR importers write.

**D12. Dead keys first-class, CLDR markers kept too.** Dead keys are the common case on every platform and the only
one Windows compiles; markers plus transforms remain available for everything else. `noMatch` makes the no-match
behaviour explicit per dead key; default `emitBoth` (Windows' behaviour, wb §6.2); a CLDR marker that matches nothing
vanishes, so CLDR imports get `emitText`.

**D13. Dead key after dead key.** Without an entry, the second dead key is treated as its spacing text under
`noMatch` and does not become pending (Windows' rule, wb §6.2). Another behaviour can be had with an entry whose
base is `{"deadKey": …}`.

**D14. Number-pad keys.** A `numLock` position's bindings apply with Num Lock on and Shift up; otherwise it is a
navigation key. This is what Windows does (wb §3.2) and what users expect elsewhere; it avoids a `numLock` modifier
component that CLDR does not have.

**D15. Loss kinds are a closed list with default policies.** Tools and files talk about the same ids;
`accept` never hides an entry. Fatal kinds cannot be accepted. Reason: brief ("every conversion reports exactly what
was dropped"; files decide error/warning/accepted).

**D16 (owner, 2026-11-22). Default rules are extremely simple, overridable, reported.** The spec states default
rules **and** `targets.windows` may override any of them; `pin` writes the defaults into the file (mainly as a
starting point for editing). The rules are a fixed table plus a few one-line rules, with no heuristics and no
per-language or per-script cases; they are knowingly wrong for many layouts, which keeps maintenance in the files
and out of the spec. Every build lists each choice that came from a default as an entry `windowsDefault.<rule>`;
policy can make "used a default" an error (`"windowsDefault.*": "error"`). Applied in `targets/windows.md` §0–§10
and SPEC §16.1, §17.1. (Owner's question number: Q5.)

**D17. The default VK table has two kinds of entries only (superseded in part by D29: the [PUB] rows were added).** Table A of `targets/windows.md` holds (a) the standard
uses the reference specification measured (wb §3.1, §3.2) and (b) keys whose windows-sys VK name names the key
(`KeyA` → `A`, `Escape` → `ESCAPE`). Punctuation and national keys have no default (Q1). Reason: clean room: the
reference specification does not keep the measured US table (dll §4.5), and nothing is filled in from memory.

**D18 (owner, 2026-11-22). One installer per platform with every build.** By default one installer per platform
contains every build (x64, WOW64, x86, ARM64X, any later Windows architecture) and installs the right files on the
machine it runs on; an option may make a single-build installer; never a folder of per-architecture installers.
Hence `targets.windows.builds` (list of builds, default all) instead of one file per architecture, and the
registration data lives once in `targets.windows.registration`. Installer generation itself is next round.

**D19 (owner, 2026-11-22). Licence MIT-0.** Both yakbd repositories are MIT-0 (MIT No Attribution, "Copyright 2026
The YAKBD contributors"), not CC0 as first briefed. Third-party material keeps its licence (`NOTICE`).

**D20 (owner, 2026-11-22). Reference specification relicensed; final repository name.** The owner relicensed the
reference specification to MIT-0 for the yakbd repositories, so its text may be copied where useful (still cited by
section). The content moves later to the public `yakbd/kbl-spec`; the schema `$id` is therefore
`https://yakbd.github.io/kbl-spec/schema/0.1/kbl.schema.json`, and normative text avoids the prototype's name.

**D21. Windows builds compile `deadKeys` only.** Markers and transforms are never pattern-matched into Windows dead
keys by the build (D16: no smart rules); the CLDR importer may convert the simple marker pattern into `deadKeys`
(`coverage/cldr-keyboard3.md` §3.6), and the author sees the result in the file.

**D22. Columns from layers, ascending state.** `modNumber` defaults to one column per distinct Windows state of the
hardware layers, in ascending state value, plus one for `other`. Reason: one-line rule; MSKLC's customary
`SHIFTSTATE` order (0, 1, 2, 6, 7) is ascending as well.

**D23. Pins win, with a warning.** A pinned value is used even when it contradicts the general data, and the build
reports `windows.pinOverridesModel`. Reason: the file's explicit choice is the point of `targets.windows`; the report
keeps the contradiction visible.

**D24. Position names from W3C UI Events.** Recommended position ids are the W3C `code` values (a public,
platform-neutral naming of physical keys); scan codes are stated per position in the file. Appendix A is informative
and never consulted by a build (Table A of the Windows target is the only built-in table).

**D25. Tests extend CLDR's test format.** `tests` holds CLDR's keyboard test files, plus keystrokes by position and
modifiers so that every file (also Windows-derived ones without CLDR key ids) can carry test vectors.

**D26. Custom locks fall back** (closes Q3). `customModifiers.<k>.fallback` (default `true`) gives custom locks the
same fallback as `settings.capsLockFallback`; Caps Lock falls back first, then custom locks in name order (SPEC
§9.3). Reason: Windows' Kana lock (`KANALOK`) changes only some rows, and without fallback every other key would type
nothing.

**D27. One Windows row per VK.** Positions that share a VK (Enter and number-pad Enter) share one character row; the
lowest scan code wins and differences are reported (`windows.sharedVkRowConflict`). Reason: the DLL tables are per
VK (dll §4.2); a silent difference would break the rule that every difference is reported.

**D28. Fixed `.klc` import conventions** (`coverage/windows.md` §10): ids of layers, dead keys and positions, how
Caps Lock attributes become Caps Lock layers. Reason: two tools importing the same `.klc` must write the same file,
so that diffs between files mean something.

**D29 (coordinator for the owner, 2026-11-22; closes Q1, Q10; changes D17).** Microsoft's public documentation pages
("Virtual-Key Codes" and the scan-code table of "About Keyboard Input") are acceptable sources, cited by URL as [PUB],
facts only (key, scan code, VK), no copied prose. Table A takes the US standard keyboard's rows from them, so every
standard key has a default VK. There is one table, `targets/windows-default-vk.tsv`; the spec is its source and the
tool generates from or checks against it. Keys no public page assigns a VK to (Japanese and Brazilian extra keys,
`NumpadComma`, `NumpadEqual`) stay without default.

**D30 (closes Q2).** `targets.windows.registration.langId` stays required; a tool may suggest a value from the public
[MS-LCID] document when it pins.

**D31 (closes Q4, Q6, Q7, Q8, Q9).** Accepted as recommended: `arm64x` stays in the default builds and is reported
as unsupported until tested; rule `tables` stays width/scan-code ordered; one key name per position; the product code
is next round's installer work; local paths are neutralised when the content moves to the public repository.

**D32 (owner, 2026-11-22). No Python; checker in Go.** The repository holds no Python. The checker is a Go program
(`tools/check`, Go 1.26, `go run ./tools/check`) doing what the earlier script did: schema compilation and validation
of every example (JSON Schema draft 2020-12), descriptions, loss-kind and default-rule consistency, schema property
names in SPEC.md, layer overlaps, references, virtual-key names and the default-VK table. Its only dependency beyond
the standard library is `github.com/santhosh-tekuri/jsonschema/v6` (Apache-2.0, dev-only, in `NOTICE`). CI uses
`actions/setup-go` and runs only on push to `main` with a paths filter.

**D33. Number-pad rows of a `.klc` file are characters, not a remapping** (tool note 7). A `LAYOUT` row whose scan
code is a number-pad key and whose VK is the one Num Lock turns it into (wb §3.2) gives the key's characters; the
position keeps its Table A VK and `numLock: true` (`coverage/windows.md` §10 item 7). Reason: read literally, the
row would remap the key and lose its navigation function; this one-line import rule keeps both.

**D34. No standard rows are added** (tool note 8). Neither the `.klc` importer nor the Windows build adds
control-character, Tab, Space or number-pad rows that a file does not give (D16); the build warns with
`windows.frameKeyWithoutText`. A file that wants them says them. One path for all: `.klc` → `.kbl.json` → DLL.

**D35. A default row yields to the file's VK** (tool note 9). Rule `vk` adds a Table A row only when neither its
scan code nor its VK is used by a position of the file (`targets/windows.md` §5). Reason: the file's VK is
explicit; keeping the default as well would give `windows.vkDuplicate` for an ordinary remap.

**D36 (coordinator, 2026-11-22; refines D34).** D34 stays for `.kbl.json`: the build adds nothing and warns. A `.klc`
file, however, is written for MSKLC, which adds control-character, Tab and number-pad rows to every layout (OBS D16),
so those rows are part of what a `.klc` file means. The `.klc` importer therefore writes them into the `.kbl.json`
explicitly (reported once as `klc.impliedRows`), and the `.klc` exporter leaves them out again when they equal what
MSKLC would add (`coverage/windows.md` §10 item 6).

**D37 (corrects D35; tool note 13).** A Table A row yields only to an **explicit remap**: a file position whose VK is
not its own Table A VK and equals the row's VK. Reason: read literally, D35 dropped the navigation block (E047–E053)
from every `.klc` conversion, because the implied number-pad rows (D36) give `Numpad7` its own Table A VK `HOME`.

**D38 (tool note 1).** `windows.vkDuplicate` is not reported for VKs that Table A itself gives to two positions
(Enter/NumpadEnter, the number-pad keys and their navigation twins, SysRq/PrintScreen) as long as both positions keep
their Table A VK. Reason: otherwise every file with a number pad fails; the pairs are Windows' standard shape.

**D39 (coordinator; tool note 2).** The default of rule `builds` is "every build the tool can make": a defaulted
build the tool cannot make yet (ARM64X in 0.1) is skipped and listed once in `windowsDefault.builds`; a build the
file **lists** explicitly and the tool cannot make is `windows.architectureUnsupported` (error). Supersedes the part
of D31 that kept `arm64x` in the default as an error. Example (d) no longer lists `arm64x`.

**D40 (tool note 3).** Caps Lock giving nothing where the non-Caps column gives something is
`windows.capsUnmatched` (warning, one entry per build) in **every** column, not only base/Shift; `capsNotExpressible`
is reserved for real differences. Reason: CLDR imports have Caps Lock layers up to Shift only, so every AltGr key
would otherwise be an error although Windows simply types the AltGr character.

**D41 (tool notes 4, 14).** `.klc` import pins `localeFlags.altGr: true` when the file has `ATTRIBUTES ALTGR` or a
`SHIFTSTATE` value 6 or 7; then states 6/7 get both `["altR"]` and `["ctrl", "alt"]` sets and Alt-only states use
`altL`. Basis: the reference rule for the new tool, dll §4.8 **[YAKBD]** ("sets KLLF_ALTGR only when a column for
Ctrl+Alt exists or the source asks for it"). (MSKLC's own behaviour, OBS D25/D26, is broader — also for states 8 and
12 — and is not copied.)

**D42 (tool note 7).** The checks of SPEC §19 items 2 to 6 have loss kinds: `general.modifierSetInvalid` (fatal),
`general.duplicateScanCode` (fatal), `general.duplicateVariableId` (fatal), `general.longPressDefaultInvalid`,
`general.multiTapSelf`, `general.bindingOnModifier`, `general.touchBaseMissing` (error),
`general.codeUnitsAreText` (warning). Mixing `ctrl` with `ctrlL` is `general.modifierSetInvalid`, not
`general.layerOverlap`.

**D43 (yakbd VM run 1, 2026-11-22).** VM-1 to VM-3 are settled **[VM]**: the 32-bit descriptor address needs its
HIGHLOW relocation (writer rule W-1, `targets/windows.md` §12); linker version and stack/heap sizes are free. The
LRM/RLM observation of the run matches wb §11 and SPEC §14.1; no change.

**D44 (round 2, ARM64X).** A tool may count `arm64x` among the builds it can make (rule `builds`, D39) only after
its ARM64X writer has passed the test of dll §11 item 9 against the table of inst §2.4: a file it wrote, installed
with the `wow64` build, loads and types in native ARM64, emulated x64 and x86 processes, after sign-in and with
`ctfmon.exe` running; the result is recorded **[VM]** in `targets/windows-vm-tests.md`. Until then `arm64x` stays
skipped (D39) and listing it is `windows.architectureUnsupported`. Reason: dll §1.7 says how to write an ARM64X file
is not established and inst §2.4 forbids installing one outside a test VM before it passes; a gate stated in the
spec lets the default change without touching any file.

**D45.** The build list stays `x86`, `x64`, `wow64`, `arm64x` (`targets/windows.md` §2.1). A plain ARM64 file is not
a build of the format: x64 processes that load it themselves fail with 193 (inst §2.4 **[VM]**); a tool may write
one only as a test control. ARM32 and IA64 have no build (inst §2.4: no `SysArm32` on build 26300). ARM64X is asked
for or left out per file through `builds` alone, with no separate switch: listing it makes a tool that cannot make it
fail, listing the others leaves it out. Reason: one field, already there.

**D46 (round 2, installer).** An installer refuses, changing nothing, on a machine for which it lacks a build of
`targets/windows-install.md` §3: ARM64 without `arm64x` (or without `wow64`), x64 without `x64` or `wow64`, x86
without `x86`, any other machine. Reason: inst §2.4 forbids any non-AA64 file in an ARM64 `System32` (an x64 file
failed with 193 and crashed processes and `ctfmon.exe`), inst §10 says never to fall back to another architecture,
and a `wow64`-only install serves x86 processes alone (126 elsewhere) with untested sign-in behaviour. A visible
refusal is fixed by a newer installer; a half-working layout is not. The build reports the refused machines
(`windows.installerMachinesMissing`).

**D47.** KLID and Layout Id are **not default rules**: absent, the installer allocates them on the machine (KLID: the
first `aNNN<langId>` created atomically, skipping referenced KLIDs, inst §3.1, §10; Layout Id: the highest free id
from `00FF` down to `00C0`, inst §10), so nothing is reported or pinned for them and a pinned file still reports no
`windowsDefault.*`. Given in the file they are demands: used exactly, or the install is refused if another product
holds them. Range: the sequence of inst §10, which inst §3.3 also recommends (count down from `00FF`); ids above
`00FF`, which inst §3.3 calls safer, would be invisible to tools that scan only `00C0`–`00FF`. Reason: values that
depend on the machine cannot be known when the file is built.

**D48.** Rule `productCode`: UUID version 5 (RFC 9562) of the namespace `52711d5d-5dcb-4d0b-b8bb-9852abd899ea` and the
lower-case `dllName`. Reason: deterministic from the file, so a rebuild upgrades in place (inst §7, §10; closes the
rest of Q8) without a pin, and keyed on the name that already identifies the layout on disk (inst §2.3). Renaming the
DLL makes a new product unless the old code is pinned; `pin` writes it.

**D49.** Rule `enableForUser`: `true`, the installing user only, never other users, the welcome screen, new users, or
the default input method. The call runs as that user in that user's session and its result is verified (inst §4.3
**[VM]**: the return value proves nothing, and an elevation with another account writes the wrong hive). A failed
enabling leaves the machine part installed and is reported as such. Reason: a person who runs a layout installer
wants the layout in their list (MSKLC's packages do the same, inst §7 M5d); inst §4.7 calls the welcome screen and
new-user copies risky, so 0.1 has no field for them.

**D50.** Rule `uninstallEntry`: name `metadata.name`, version = the resolved `versionInfo.productVersion`, publisher
`metadata.organization` (absent when absent). The entry is per machine (inst §7 M4) and keyed by the product code
(inst §10); its registry value names belong to the container, not the format. Custom languages (`langId` `0C00`)
are enabled through the language tag and its transient LANGID (inst §6 requirement 2; inst §6 item 4 **[VM]**: the
`0C00` LANGID enables nothing), untested by yakbd (VM-5). Container and signing were owner questions (Q11, Q12; closed by D76); the
format stays container-neutral.

**D51.** New loss kinds `windows.registrationInvalid` (error: a `klid` not of `langId`, a `layoutId` outside
`0001`–`0FFF`, a per-user or unspecified LANGID, inst §3.3, §6) and `windows.installerMachinesMissing` (warning).

**D52.** Uninstall follows inst §10 `UNINSTALL` and its refusal policy unchanged (remove from every profile, refuse
while it is a profile's default or only layout, delayed deletion of files in use), plus removing a language tag only
when the installer added it. Reason: the reference's sequence is complete; restating it would be a second source.

**D53 (round 2, DLL import).** Fixed import conventions for DLLs (`coverage/windows.md` §11), like D28 for `.klc`:
everything Windows-specific is pinned (VKs, flags, columns, attributes, tables, strings, version), the general data
is what the tables mean (layers per column, Caps Lock layers as for `.klc`, dead keys per dead character), and the
goal is the same tables after a rebuild, not the same bytes. Registration data is not in a DLL
(`dll.registrationMissing`). Reason: TD's round trip and comparable imports.

**D54.** `targets.windows.useTableA` (default `true`): `false` turns Table A off for the file, so its VKs are exactly
its pins and no default row is added. Reason: without it, rule `vk` would add the Table A rows of scan codes a DLL does
not map (and give a named position the VK the DLL denies it), so an imported DLL could never rebuild to the same
tables. The DLL importer writes it.

**D55.** Loss kinds of the DLL importer get their own prefix `dll.` (`dll.*` policy): `malformed` (fatal),
`architectureUnsupported` (error), `containerIgnored`, `keyboardTypeNotTrusted` (accept), `resourceDropped`,
`unreachableColumn`, `duplicateRow`, `ligatureMismatch`, `unknownFlags`, `registrationMissing` (warning). Reason: like
`klc.*`, they describe a source format, not a target.

**D56 (TI note 4).** A single-build installer is made per **machine kind**, never per file: x86 = `x86`; x64 = `x64` +
`wow64`; ARM64 = `arm64x` + `wow64`. Reason: inst §2.1 requires the WOW64 copy on every 64-bit Windows, so an x64 or
ARM64 installer without it would only refuse (D46).

**D57 (TI notes 6–10; changes D52).** A fixed `layoutId` is refused only when a KLID of the same LANGID uses it (inst
§3.3 **[VM]** T7: only then do the HKLs collide); allocation still avoids every used id (inst §10). The KLID high
word runs from `A000` to `AFFE` (inst §10). Uninstall touches the current user and the other loaded user hives only,
and refuses only while the layout is a profile's **only** layout: where Windows keeps a profile's default input
method is not in the reference, and `.DEFAULT`, the Default profile and offline profiles never get the layout from a
0.1 installer, while stale references there are ignored at sign-in (inst §4.7 **[VM]**). Reason: the owner's
simplicity rule; each dropped step either has no clean fact behind it or guards a state 0.1 never creates.

**D58 (TD note 4).** The DLL importer puts `CompanyName` into `metadata.attribution`, never into
`metadata.organization` or `versionInfo.companyName`; `LegalCopyright` is kept. Reason: a rebuilt file is made by
yakbd, and naming the original vendor as its company is a false statement of origin (dll §1.6); the attribution
keeps the fact where it is true, and the copyright notice is a statement about the data.

**D59 (TD notes 2, 3, 7).** Under `useTableA: false` every VK is explicit, so `windows.vkDuplicate` is not reported
(rows are still one per VK, `windows.sharedVkRowConflict`); an `FF` scan-code entry with flags is a position with
`vk: "_none_"`. A pinned `tables` is built as listed (each entry one table, order, widths and empty rows kept),
because Windows' own files group rows in ways the width rule does not reproduce (dll §8).

**D60 (TD notes 1, 5, 8, 9).** Five more `dll.*` kinds, all warnings: `unreachableData`, `unusualShape` (folding
TD's `deadRowShape`, `modifierUnnamed` and the SGCAPS-at-end case), `capsCellUnexpressed` (open test VM-7),
`nlsUnreadable`, `dispatcherNotRead` (dispatcher exports are code; changes `coverage/windows.md` §11 item 15). Second
or empty key names and rows wider than 15 go under `unreachableData` rather than kinds of their own. ARM64 and
ARM64X files are imported from their native view; bit 40 is the component `bit40`.

**D61 (review of round 2; amends D48, D57, D60).** (1) Rule `productCode` hashes `metadata.id`, a space and
`dllName` (lower case), not `dllName` alone: two layouts whose default DLL names collide after the 8-character cut
must get different codes, so that the second installer refuses the taken file name (inst §2.3) instead of upgrading
over the first; test vectors in `targets/windows-install.md` §2. (2) D57's uninstall scope rests on inst §4.7 **[VM]**
(stale references to a deleted layout are ignored at sign-in, and Windows removed them from `.DEFAULT`), not on the
claim that other profiles never get the layout: a signed-out user may have added it in Settings (inst §1). The "every
profile" requirement of inst §7 is knowingly dropped for 0.1; such a profile keeps an ignored stale entry. (3) A
`VK_TO_BIT` entry with several bits is `dll.modifierDropped` (error), not `dll.unusualShape`, because dropping it
changes typing; an entry with no bit is `dll.unreachableData`. (4) Imported dispatcher DLLs fill nothing: their list
sits behind code with no public prototype (dll §6.3), so `targets.windows.dispatcher` is hand-written only.

**D62 (TI notes 14, 15).** An installer whose target file is scheduled for deletion at the next restart (left by an
uninstall of a file in use) refuses and asks for a restart, instead of cancelling the pending deletion. An installer
that runs under an account other than the session user's and cannot reach that user's process does not enable (an
enabling failure, `targets/windows-install.md` §7). Reason: both are the simplest safe behaviour; editing the
pending-rename list or enabling from the wrong account would change state the reference does not describe or
write the wrong hive (inst §4.3 **[VM]**).

**D63 (yakbd VM run 2, 2026-11-22).** VM-4 is settled **[VM]**: a `WCH_DEAD` in the Caps Lock row of an SGCAPS key
takes its dead character from the row after the Caps Lock row, so a dead key only in the Caps Lock row is
expressible with an FF row after the Caps Lock row (writer rule W-2; `windows.sgcapsDeadKey` now only for the other
combinations). The right-Shift case of `KLLF_LRM_RLM` (U+200F; U+200E with both Shift keys) matches wb §11. VM-5:
the custom-language route enables the layout, so the "registered, not enabled" interim of D57/TI item 11 ends;
an uninstall residue is open. VM-6: all ARM64X candidates pass in native ARM64 and x64 and the WOW64 file in x86;
the after-sign-in and `ctfmon.exe` part is still to run, so `arm64x` stays out of the default build set (D44).
VM-7 is not settled (no result line returned).

**D64 (VM-7, yakbd VM run 2).** `{"output": ""}` is an **explicit nothing** (SPEC §9.2): resolution stops at it, so
no Caps Lock or lock fallback applies, and the key emits nothing. In the Windows build it is `WCH_NONE` and counts as
a real Caps Lock output (an SGCAPS key with `WCH_NONE` in its Caps Lock row), while a missing binding keeps D40.
Reason: VM-7 **[VM]** showed that a `WCH_NONE` Caps Lock cell of an SGCAPS key types nothing, with no fallback to the
main row; without a way to say "nothing with Caps Lock" while `capsLockFallback` is on, an imported DLL could not
rebuild to the same behaviour. It reuses a form the schema already accepts instead of adding one. VM-5 is settled
(the custom-language route enables and uninstalls; `CachedLanguageName` is Windows' own). VM-6 stays open (after
sign-in, only 1 of 7 layouts was in the native ARM64 session).

**D65 (TD's KBDINUK3 note; provisional by D66, settled by D67).** `targets/windows.md` §6 rule 1 stays at columns 0 and 1: the reference says the SGCAPS
row is used only for states without Ctrl and Alt (wb §5), and its emulator reproduced every Windows layout with that
rule, `KBDINUK3` included. The import therefore reads the FF row of the shared shape as the dead characters of every
column whose main-row cell is `WCH_DEAD` (AltGr columns included, dll §4.2), not as Caps Lock forms of the AltGr
columns. VM-8 tests Caps Lock + AltGr on both shapes; if Windows does read the Caps Lock row there, rule 1 is extended
then. Reason: a rule change must rest on a [VM] result or the reference, not on counts that a second explanation
(dead characters in AltGr columns) also fits.

**D66 (VM-6, yakbd VM run 2).** The ARM64X gate of D44 is passed for yakbd's shipped shape `arm64x-x64` (tool
`docs/arm64x.md` §5): installed with its `wow64` file and enabled, it was in the session after sign-in with
`ctfmon.exe` running and typed through `ToUnicodeEx` and real input in native ARM64, x64 and x86 processes
(`targets/windows-vm-tests.md` VM-6). So yakbd can make `arm64x`, and by D39 it is in yakbd's default build set; a
file that lists it no longer fails, and default installers serve ARM64 machines. Another writer or shape passes the
gate again. **D65 is provisional**: with the tool's other reading (Caps Lock cells above column 1 of an SGCAPS key
carried, tool b5f5fac) `KBDINUK3` passes, while the D65 reading has not run; VM-8 decides, and §6 rule 1 and
`coverage/windows.md` §11 item 5 follow its result.

**D67 (VM-8, yakbd VM run 2).** D65 is settled **[VM]**: Caps Lock with AltGr (with or without Shift) types the main
row's cells of an SGCAPS key, never its Caps Lock row's, in the two-row and in the shared-FF shape; in the shared
shape an AltGr dead key keeps its dead character from the FF row with and without Caps Lock, and FF-row cells beyond
column 1 that are no dead characters are never typed. `targets/windows.md` §6 rule 1 stays at columns 0 and 1, and
the DLL importer reads the shared FF row as D65 says (`KBDINUK3` round-trips with that reading). `CAPLOKALTGR`
behaved as wb §5 says. This matches wb §5; the tool's other reading (Caps Lock cells above column 1) is dropped.

**D68 (TI3 note 1, round 3).** The installer's shape check (`targets/windows-install.md` §3) covers every file the
machine gets, before anything is written, and the tool runs it on every file when it makes an installer. (a) For
`arm64x` the accepted shape is one that passed the gate of D44 for the writer of the file; the format names no
shape, and yakbd accepts only `arm64x-x64` (D66), so an `arm64x-ec` file is refused: VM-6 covered that shape for
loading only, not after sign-in. (b) A failing file is a damaged installer, a failed run with nothing changed
(§0 item 5), not a §3 refusal and not an enabling failure; exit codes stay the container's (§0 item 1), so yakbd's
exit code 1 fits. At build time it is a tool error, not a loss kind: a file the writer produced wrongly is a defect
no `onLoss` policy may accept. Reason: inst §10 step 1 and §2.4 ask for the check, and D44 already ties ARM64X to
the shapes that passed.

**D69 (TI3 note 2, round 3).** A repair that has to take a new Layout Id (the recorded one now used by another KLID
of the same LANGID, D57) re-enables the layout for the user who runs it, when that user's hive named the KLID, by
calling `InstallLayoutOrTip("<LLLL>:<KLID>", 0)` again for each of that user's `User Profile` values, from that
user's own process (§7). Other users, loaded or offline (c, as D57), are not changed and are told to sign out and
in again. Reason: the KLID stays, so `Preload`, `Substitutes` and `User Profile` stay right (inst §4.1, §4.2); only
the CTF state holds the HKL (inst §4.5 [I]), Windows rebuilds it from `User Profile` at sign-in (inst §4.1 [S]),
`InstallLayoutOrTipUserReg` cannot reach it (inst §4.3 [VM]), and the reference names no persistent way to set it
other than `InstallLayoutOrTip` (inst §4.5). This narrows inst §10's "every profile that had it" knowingly, as
D57/D61(2) did for uninstall. Open:
(a) whether the call loads the new HKL for a layout already in the list is VM-9 (yakbd VM run 3,
scenario `repair-new-layout-id-reenables`); until then a missing new HKL is reported as
"sign out and sign in again", not an enabling failure, and if VM-9 fails, removing and adding the layout is next;
(b) whether another user's sign-in picks up the new HKL is not measured, and no yakbd run tests it yet.
**Settled by VM run 3 (VM-9 [VM])**: one plain add left the session on the old HKL, so the sequence is remove
(`ILOT_UNINSTALL`) and add again; with it the new HKL was in a new process and typed, and after a cold boot and
sign-in too. The user's only layout is not removed: it is added only and the user signs out. (b) stays unmeasured.
Re-enabling does not depend on rule `enableForUser`; a run-time switch that turns enabling off turns it off too.

**D70 (owner, 2026-11-25). The schema's source and the checker are TypeScript with zod; replaces D32's Go checker.**
`src/schema.ts` (zod 4.6.7) is the source of `schema/0.1/kbl.schema.json`, which stays the published artifact with
the same `$id` and is generated (`z.toJSONSchema`, draft 2020-12) and committed; CI fails when it is stale.
`tools/check` is the D32 checker ported to TypeScript; it also parses every example with zod and runs the schema
cases of `testdata/schema/`. Node 22 LTS, npm, exact pins and a lockfile; the Go code and `go.mod` are gone, and
there is still no Python. JSON Schema keywords zod does not generate (`uniqueItems`, `not`, `required` under
`anyOf`/`oneOf`/`not`) are written with `.meta()` and mirrored by a `.refine()`, so the zod and the JSON Schema
accept the same files; SPEC §19 stays outside both. The generated schema accepts the same files as the hand-written
one did (gate in the commits that added it); the generator drops the safe-integer bounds ±(2⁵³−1) that `z.int()`
adds, so only zod itself rejects integers JavaScript cannot hold exactly. Reason: owner request; one typed source instead of hand-written JSON, and the tool keeps reading plain
JSON Schema (its validator accepts the generated file).

**D71 (TN note 1, round 4). Normalisation follows Unicode 18.0.0.** `settings.normalization` means NFC / NFD as UAX #15
defines them for Unicode 18.0.0, the Unicode version of CLDR release 49 (its release note: "Updated for Unicode 18"),
which this spec follows; implementations use the 18.0.0 UCD and pass its `NormalizationTest.txt`. A code point
unassigned in 18.0.0 is left as it is. Reason: one fixed version makes a build reproducible; normalisation is stable
across versions for assigned characters (UAX #15 stability policy), so moving with a later CLDR release changes only
characters that are new there. The version moves with the CLDR release the spec follows, by a new decision.

**D72 (TN note 2, round 4). What a build normalises.** With `normalization` `enabled` (the default), a target that
does not normalise while typing (Windows) NFC-normalises at build time, each output as a whole: key outputs after
resolution (Text and MarkedText bindings, `{"key"}` outputs, variable values; for Windows after markers are dropped),
dead-key results and `spacing` texts, and dead-key bases, so that a base still matches the normalised output of the
key that types it (CLDR's NFD matching compares canonically equivalent strings, which NFC on both sides also does).
Not normalised: CodeUnits values (exact units by definition, SPEC §2.2), the Windows data of `targets.windows`
(`extraRows` cells, dead characters: already target data), names, displays and tests. Transforms are not compiled
for Windows (`windows.transformNotCompiled`); a target that compiles them applies CLDR's rules. Converters
(`.kbl.json` ↔ `.klc` ↔ CLDR) never normalise; the `.klc` export writes the outputs the Windows build makes, which
are normalised when the file says `enabled`. Reason: this is what CLDR's NFC output means for a target that types
fixed strings, and every output of the file is treated alike.

**D73 (TN note 3, round 4). Loss kinds of normalisation.** New kind `general.outputNormalized` (accept): an output was
changed by NFC, one entry per output with its path, before and after. A length change has no kind of its own: NFC can
make an output longer (U+0344 → U+0308 U+0301) or shorter (`a` U+0301 → U+00E1), and the normalised output then goes
through the target's usual rules, whose kinds report any limit it hits (for Windows `windows.ligatureTooLong`,
`windows.ligatureTruncatedTyped`, `windows.deadKeyResultUnencodable`, ...). `general.normalizationNotApplied`
stays and Windows keeps reporting it once per build with `enabled`: build-time NFC covers each output, not text that
several keystrokes make together (a key output followed by a combining mark from another key), which CLDR would
normalise. TN proposed the name `general.normalized`; `outputNormalized` says what changed, like the other
`general.*Dropped` names. Reason: the author sees each rewritten output, and the run-time difference stays
visible.

**D74 (TN note 4, round 4). Importers never rewrite an output.** The `.klc` and DLL importers write
`settings.normalization: "disabled"` exactly when some imported output (key cell or ligature, dead-key result or
spacing character, dead-key base) is a Text that NFC (D71) would change, and leave the default otherwise
(`coverage/windows.md` §10 item 8, §11 item 18). The CLDR reader keeps CLDR's attribute as it is. Reason: Windows
types exact code points, so the imported file must too; DLL → `.kbl.json` → DLL and the MSKLC comparison stay
exact, and an NFC-clean file stays free of the setting ("always `disabled`" was
the alternative, simpler to state but it would stop later edits from being normalised).

**D75 (TN note 5, round 4). Example (b) says `normalization: "disabled"`.** `examples/latin-altgr-deadkeys.kbl.json`
demonstrates the Windows multi-unit recipe (`a` + U+0301 as an output and as a dead-key base, `ä` + U+0301 as a
result), which exists only for exact code points: with NFC the base becomes one unit with a two-unit result
(`windows.deadKeyResultUnencodable`). The example now disables normalisation and says why. Reason: TN's option (a);
the others make the build inconsistent (base not matching the key output) or drop what the example is for.

**D76 (owner, 2026-11-25 and 2026-11-26; closes Q11, Q12). Installers are unsigned `.exe` programs that behave like
`msiexec`.** Unsigned, as MSKLC's installers are (Q12; an unsigned installer is blocked where Smart App Control is on,
inst §11 T12, and that is accepted). `.exe` only: MSI is abandoned for yakbd and for the installers it makes (Q11;
the owner's answer of 2026-11-25, "both `.exe` and `.msi`, MSI deferred", was replaced on 2026-11-26). The `.exe`
takes `msiexec`'s command line, exit codes, logging, upgrade and repair behaviour, as the tool's
`docs/installer-cli.md` states. The format stays container-neutral (`targets/windows-install.md` §0 item 1): no field
names a container or a signature. Reason: owner decisions; MSKLC's users get the same unsigned double-click
installer, and administrators get the command line they already script.

**D77 (TM notes 1–3, round 4). `.klc` import of named keys.** (1) A position made only by a `KEYNAME` /
`KEYNAME_EXT` entry gets the implied rows of D36 like a position made by a row (`coverage/windows.md` §10 item 6; the
tool already does so). (2) A position without a row of its own whose VK has a row gets that row's bindings (§10 item
1): Windows types the row on every scan code with that VK, the DLL import binds it so, and a `.klc` import and a DLL
import of its build then agree without a comparison rule. (3) `metadata.name` stays as §10 item 5 and §11 item 12
say (`KBD`'s description for `.klc`, string 1000 for a DLL); when the two differ, the imports differ there, which is
metadata only (no typing change). Reason: the file says what the keys type on Windows; the name rule is not worth a
special case.

**D78 (TM note 4, round 4). The `.klc` exporter always writes states 0, 1 and 2.** klc §3 requires at least two
`SHIFTSTATE` entries and state 2, so a file without a Ctrl layer gets state 2 with `-1` cells. MSKLC fills empty cells
of declared states with its implied rows (OBS D16 via D36: Ctrl+Backspace U+007F, Ctrl+Enter `\n`, Escape, Break), so
the exported `.klc` then types more than the source; the exporter reports that as `klc.impliedRows` (accept), the
same kind the importer uses, with the gained cells in `detail`. Reason: a `.klc` that the reader (and MSKLC) refuses
is no export; the gain is MSKLC's own convention and visible in the report.

**D79 (TM note 4, round 4). A lone surrogate half as a one-unit output is `klc.notRepresentable`.** A `.klc` allows
surrogate halves only inside `LIGATURE` lines (klc §4.6), and a ligature has 2 to 5 units (klc §4.4), so a CodeUnits
output of one lone half (`windows-features` has `d800`) cannot be written; the exporter leaves the cell `-1` and
reports `klc.notRepresentable` (error by default). Halves inside a 2–5 unit output are written as a ligature. Reason:
the DLL can hold such a cell, the `.klc` cannot; nothing is silently changed.

**D80 (TX contract, round 4; amends `targets/windows-install.md` §8). No downgrade.** An installer whose version is
older than the installed version of the same product (first three fields compared) refuses with nothing changed
(exit code 1638); uninstall first. The same or a newer version upgrades in place, as before. Reason: the owner's
"msiexec's upgrade behaviour" (D76) and the tool's `docs/installer-cli.md` §6; §8 said "any version" before.

**D81 (TM note 6, VM-12). `@` in an SGCAP continuation line is a character, as MSKLC builds it.** MSKLC stores the
character of a continuation cell `hhhh@` and makes no dead key of it (yakbd VM run 4, VM-12, cases
`sgcaps-dead-cont`, `-cont2`). A `.klc` file means what MSKLC builds (the reasoning of D36), so the reader takes
such a cell as Text. The Caps Lock-only dead key of writer rule W-2 (D63) therefore has no `.klc` form: the exporter
writes the character and reports `klc.notRepresentable`. W-2 itself is unchanged; it is a DLL rule, reached from
`.kbl.json` and DLL import. This replaces the round 2 triage line that accepted such dead keys from continuation
lines. Reason: an exported or imported `.klc` must build the same in MSKLC and in yakbd.

**D82 (TM note 5, VM-12). `.klc` conventions measured against MSKLC.** (1) A `-1` continuation cell under a
character is the explicit nothing (D64; MSKLC writes `WCH_NONE`). (2) An implied row (D36) for a VK no position
produces becomes `targets.windows.extraRows`, reported as `klc.impliedRows`; the exporter leaves an extra row out
when it is exactly an implied row. (3) The exporter writes a supplementary character as `%%` with a `LIGATURE` line
holding the column index, and a cell for every `SHIFTSTATE` entry. (4) The DLL importer writes a state that uses a
modifier bit no `VK_TO_BIT` entry owns as invalid, `dll.unreachableColumn`. All in `coverage/windows.md` §7, §10,
§11. What MSKLC's compiler puts into cells a row leaves out was measured only as far as VM-12 (Ctrl + Space gave a
space); that is for the reference specification's observations, not this repository.

**D83 (TM note 7, VM-12; open). MSKLC's scan-code tables are not format data.** MSKLC's `pusVSCtoVK` and E0 tables
differ from yakbd's in every comparable DLL, with no typing difference. The format does not carry MSKLC's table:
a `.klc` import gives the positions the file names, and the build fills the rest from Table A (D29, Microsoft's
public pages). A difference on a scan code the `.klc` does not name is therefore expected and recorded, not fixed;
one on a scan code the file names would be a defect. The next TM bundle prints the differing scan codes; they will
be compared with Table A and this entry settled. **Settled by D85** (VM-15).

**D84 (VM-13, VM-14).** D69 (b) is settled **[VM]**: a second user signed in during a repair that takes a new Layout
Id picks up the new HKL at that user's next sign-in, and the only-layout repair works as D69 says. The double-click
path (consent and over-the-shoulder elevation, enabling only for the user who runs the installer) and the deferred
deletion behave as `targets/windows-install.md` §7 and §9 say on Windows 11 and Windows 10. A pending deletion is
registered with the `System32` path, never `Sysnative` (Windows 11 stores a `Sysnative` path as `SysWOW64`,
VM-13 run 1); that is a tool rule, recorded in `targets/windows-install.md` §9. The command-line contract of D76
passes (VM-14). Open: uninstall through Settings (the test's automation failed, not the installer).

**D85 (settles D83; VM-15).** Table A stays as D29 made it: the keys Microsoft's public pages assign a VK to. The 18
scan codes MSKLC's tables have in addition (59, 5A–5F, 62, 63, 6F, 71, 73 and three more of the main table; E021,
E06B, E06D) are left out. A file that needs them names the position and pins its `vk`; a `.klc` that names them
gets them from its rows. Consequence, recorded: on a keyboard with such a key (legacy terminal keys, the Brazilian
key 73, launch keys), a layout built by yakbd from a `.klc` that does not name the key sends no VK where MSKLC's
build does. Reason: the only source for these defaults would be MSKLC's or Windows' own tables, which this
repository does not copy (D29, clean room), and no corpus layout names them; typing on standard keyboards is the
same (VM-15).

**D86 (VM-15; replaces the explicit-remap exception of D35 and D37).** Rule `vk` adds every Table A row whose scan code
no position of the file uses, whatever VKs the file's positions have; such a row and a file position with the same
VK share the VK's row and do not report `windows.vkDuplicate`. The added rows stay listed in `windowsDefault.vk`;
`vk: "_none_"` on the position removes one. Reason: VM-15 `e0-used` (E035 remapped to OEM_2): the exception
dropped scan code 35, so Slash typed nothing for a real user, while Windows and MSKLC keep it; one rule without
exceptions is also simpler (D37's navigation-block fix becomes unnecessary).


**D87 (round 5, item 3; changes D49 and D57).** New field `targets.windows.install.enableForSignInAndNewUsers`, rule
`enableForSignInAndNewUsers`, **default `false`** (inst §4.7: risky, opt-in); a tool MAY override it at run time (yakbd:
`SIGNIN=0|1`). With it the installer writes, for its own KLID only, the entries T8 measured for Windows' own copy into
`HKU\.DEFAULT`, `S-1-5-19`, `S-1-5-20` and the Default profile: `Preload`/`Substitutes` by `InstallLayoutOrTipUserReg`,
the `User Profile` value beside them, the `User Profile System Backup` value in the three system hives
(`targets/windows-install.md` §7.1). The route is direct writes, not the measured copy, and this departs from the
round brief's "prefer the measured route". Reasons: the copy carries every input method of the account that runs it
(only `UserID="Current"`), so uninstall could not undo it and it would overwrite an administrator's choice; after
over-the-shoulder elevation it copies the administrator's list; and with enabling off it carries nothing. Each piece
of the direct route is measured on its own (inst §4.3 **[VM]**, T8's shape). The whole is not, and VM-18 tests it;
if VM-18 fails, the fallback is the copy. Not applied on ARM64 (klc2arm64's unbootable report, inst §2.4) and for
`0C00` layouts (per-user transient LANGID, inst §6); a file asking for it with `0C00` fails to build
(`windows.registrationInvalid`). Where the layout's language is not in a place, only `Preload`/`Substitutes` are written
there and no language is added (the tag comes only from Windows' own mapping; VM-19 measures it). The option runs in
the elevated part, before the user's enabling. Uninstall always cleans the four places first, whether or not the install applied the
option. Windows' own "Copy settings" can put the layout there after a plain install, and T8 shows that Windows
removes stale entries from `.DEFAULT` only. This changes D57's "never touched". Offline user profiles stay untouched
(stale references are ignored, inst §4.7 **[VM]**). Upgrade and repair keep the recorded state unless the override
says otherwise. D49's "never the welcome screen or new users" now reads "only by this opt-in".

**D88 (TC note 1; extends coverage §3.6 rule 2).** A CLDR marker dead key whose transforms are `\m{m}($[v])` → `$1` +
literal, or → a mapped set `$[1:w]`, is imported as a `deadKeys` entry per member of `v`, in set order, a later
duplicate left out (`coverage/cldr-keyboard3.md` §3.6). Reason: CLDR's `fr` writes every dead key that way, and
without the expansion the Windows build loses them all; the expansion is exact (a set variable is a finite list),
it puts the complexity into the file, not into a build rule, and the build's NFC step and dead-key loss kinds
already cover the results. The CLDR writer writes the entries back as literal transforms.

**D89 (TC note 2).** A file without hardware layers fails the Windows build with the new kind `windows.noHardwareLayers`
(error). Reason: the DLL would hold only Table A's rows, which looks like a layout and types nothing of the
file's. `onLoss` can accept it for a test that wants the empty DLL.

**D90 (TC note 3; confirms D34).** The five `windows.frameKeyWithoutText` warnings of every CLDR keyboard stay. Neither
the CLDR importer nor the build adds Enter, Backspace, Tab or Escape characters (CLDR does not hold them; D34: a file
that wants them says them). Reason: the warning is true, because many applications need those characters (SPEC §17.3), and
a default that adds characters is the kind of rule D16 and the owner's Q5 keep out. The conformance run accepts
the kind.

**D91 (TC note 4; confirms D85).** IntlRo and IntlYen keep no Table A row; a CLDR `abnt2` or `jis` keyboard builds for
Windows only after its file pins `targets.windows.keys.IntlRo.vk` (and `IntlYen`). The conformance run accepts
`windows.vkMissing` for them. Reason: D85; the only sources for those VKs are tables this repository does not copy.

**D92 (TC notes 5, 6).** How a test file runs on a hardware target is the spec's rule (`coverage/cldr-keyboard3.md`
§3.7, SPEC §15): a key-id keystroke presses the first binding position, taking the first layer in `hardware.layers`
order, then its first modifier set, then the first position in `positions` order. `startContext` is
existing text, `emit` is inserted text, `check` compares in NFC when normalisation is enabled, and a test needing
something the target cannot express is skipped and listed with the loss kind. Reason: the tool's interim choices,
made deterministic. TC note 7 (CLDR `ja-Latn` row 1 one key short) is CLDR's data read as coverage §2.1 says: no rule.

**D93 (TC notes 8–10, records).** (1) `.klc` export: a Ctrl+Alt column without `localeFlags.altGr` is
`klc.notRepresentable`, because MSKLC gives every Ctrl+Alt column `KLLF_ALTGR` (D41), so the `.klc` would mean another
layout. (2) `.klc` import: a `CAPLOK` key with a `-1` Shift cell gives the explicit nothing in its Caps Lock layer
(wb §5; D64), the same for `CAPLOKALTGR` (`coverage/windows.md` §10 item 3). (3) `general.touchDropped` is also
reported for `longPressKeyIds` / `multiTapKeyIds` on a file without touch layers, as SPEC §17.3 already defines it.

**D94 (TW notes 1–7; refines D87).** (1) A Default-profile unload that fails is reported and is not a failure. A later
run that finds the load name still loaded uses that hive and unloads it at the end. (2) The Default profile is
`NTUSER.DAT` in the folder `GetDefaultUserProfileDirectoryW` names, and it must exist before `RegLoadKey`, which would
create it. (3) A failed §7.1 step takes back exactly what the run wrote; uninstall removes every entry naming the KLID.
(4) Uninstall deletes `User Profile System Backup` keys that it leaves empty. (5) With several `User Profile` subkeys of
one LANGID, the first in enumeration order is used. (6) The only-layout refusal in §9 step 1 applies to `.DEFAULT`
only. `S-1-5-19`, `S-1-5-20` and the Default profile may have no keyboard list before the install, and the refusal
would then block every uninstall. VM-18's baseline readback shows whether they do. Reason: TW's readings are the
simple ones and lose nothing that the reference measured (`targets/windows-install.md` §7.1, §9).

**D95 (TC notes 11, 12; refines D88 and D92).** (1) Coverage §3.6 rule 3 ignores a transform `\m{.}(.)` → `$1`
(or `\m{.}` → nothing) in a later group. It says what `noMatch` `emitText` says, so it stays in the file and the
markers before it convert. The losses that follow in `fr` (`windows.deadKeyResultUnencodable` for results with no
one-unit NFC form, `windows.deadCharacterInvalid` where a marker's `display` is not one unit) are true and stay
errors. A file that wants them gone pins `deadKeys.<id>.character` or drops the entries, and the conformance run
accepts them. (2) D92's "first position" is in PositionId order (code-unit order), not document order. JSON object
order is not something a reader must keep.

**D96 (TF notes 1, 2).** (1) In a `.klc` cell, `char` excludes the surrogates D800–DFFF, like `hhhh` (klc §4.6). A lone
surrogate outside `LIGATURE` makes the file malformed (`coverage/windows.md` §7). Reason: the writer could never write
it back, and klc §4.6 already refuses the hex form. (2) The schema's VK-name pattern grows from 24 to 32 characters,
so that every name of `targets/windows-vk-names.tsv` is valid (the longest, `GAMEPAD_RIGHT_THUMBSTICK_BUTTON`, has 31).
SPEC §16.1 already allowed every name of that table, so the 24-character limit was a schema bug (Q13 interim rule).
`0xNN` stays valid for every VK, so files that already use it are unchanged.

**D97 (VM-18 to VM-23; changes D87).** (1) The `User Profile System Backup` value is required in `.DEFAULT`: at the restart Windows
rebuilt `.DEFAULT` and removed every entry of ours without one, including a layout that had its `User Profile` value
(VM-23 **[VM]**). The layout that had it stayed, and the sign-in screen listed it. (2) For a language a place does not
have, the step-1-only rule of D87 is withdrawn. Its layout was loaded for a new account, but Windows removed it from
`.DEFAULT` at the restart (VM-19). The installer writes the whole shape Windows' copy writes (tag in `Languages`,
subkeys, `Preload` `0000<LLLL>`) or nothing. The tag comes only from a user hive where Windows filed that LANGID. No
such hive makes the option fail (Q14), and uninstall removes a tag the installer added. (3) The `User Profile` DWORD is
1 + the highest in its subkey, not the `Preload` index (VM-19: `fo` = 1 with `Preload` 2). (4) Order: the elevated
process enables for the user first when it is the user's account (inst §4.3 **[VM]** T3), then writes the §7.1
places. (5) The lock-screen entry "Faeroese keyboard" for the `0438` layout is Windows' name for the `Preload` KLID
`00000438`, which is also Windows' own Faroese KLID (inst §3.1, §4.2). Nothing shows which file the sign-in session
loaded, so no rule rests on it. D87's direct route stands for languages the places already have: install, restart,
new account, repair, override and uninstall all passed (Windows 11 x64).

**D98 (VM-25, VM-26; closes Q14 and Q15; extends D97).** (1) Q14: when no loaded user hive has the layout's language
and the installer runs as LocalSystem, it calls `InstallLayoutOrTip("<LLLL>:<KLID>", 0)` itself. As LocalSystem that
call files the language in `.DEFAULT` under Windows' own tag (VM-26: `fo`). The installer reads the tag back and
writes the D97 shape in all four places, the `System Backup` values included, because the call alone wrote none and its
entries were gone after a restart. No tag is derived: `LCIDToLocaleName(0x0438)` is `fo-FO`, Windows filed `fo`, and
for `0407` Windows filed `de-DE` (inst §6 item 4), so no simple rule fits both. Other installs without a user who has
the language still fail the option (D97). Not measured: the combined LocalSystem route (VM-27). (2) Q15: no option
for "add the language without changing the display language". Enabling already adds the input language and never
the display language (§6). VM-25 saw the display language unchanged through install, restart and a new account.
After the uninstall the user's hive gained `PreferredUILanguages=en-US`, the display language it already had, with
no change in effect. The installer's log shows no such write: Windows wrote it, most likely when removing the layout
took `fo` out of the user's list (the readbacks have no snapshot between the restart, the new account and the
uninstall, so which step it was is not shown). Checkers compare the effective display language, not the value's
presence. (3) VM-23: with `System Backup` values, entries written into `.DEFAULT` alone survive the restart, and the
lock screen lists the layout, so `S-1-5-19`/`S-1-5-20` are not needed for the sign-in screen. §7.1 keeps writing
them because Windows' copy does, and uninstall cleans them anyway.

**D99 (VM-27; TW note 8).** D98's LocalSystem route is settled **[VM]** (VM-27, 7 of 7). TW note 8: the installer only
ever appends a tag to the end of a `Languages` value and never writes `PreferredUILanguages`. A place with an empty or
missing `Languages` would get the tag as its only entry. No baseline had one (all four places held `en-US` in every
run), so no rule is added for it.

**D100 (owner, 2026-11-27). Public repository name and schema `$id` unchanged.** When the specification goes public
it moves to the repository `yakbd/kbl-spec`, and the schema `$id` stays
`https://yakbd.github.io/kbl-spec/schema/0.1/kbl.schema.json`, served by that repository's GitHub Pages site. The tool
moves to `yakbd/yakbd-cli` (the binary stays `yakbd`; that name is the owner's, where the review had proposed
`yakbd/yakbd`). Reason for the spec name and `$id` (the review): every example's `$schema` line already
uses that address, and once outside files copy it, it can never change; keeping the name means nothing has to be
rewritten and no published link breaks.

**D101 (owner, 2026-11-27; closes Q13). 0.x compatibility policy; SPEC.md wins over the schema.** No 1.0 freeze yet.
The release is "0.1 preview", under the policy in `COMPATIBILITY.md`: within 0.1 a valid file stays valid and keeps
its meaning, default rules and the default VK table included (fixes that bring the schema in line with SPEC or a
rule in line with its text excepted, and the loss-kind list may grow); a new minor
version (0.2, …) gets its own `kbl` value and its own schema path `schema/0.N/`, while earlier paths stay
published unchanged; every change to the format's shape is announced in the `STATUS.md` changelog. 1.0 comes after
one implementation outside this project, or six months after the first public release, whichever is first. When
`SPEC.md` and the schema accept different files, `SPEC.md` wins and the schema is the bug (Q13, as its interim
answer already said). Reason (the review): a freeze before anyone outside has implemented or used the format would
lock in guesses, while outside readers still need a written promise; the changelog discipline already does most of
the work.

**D102 (owner, 2026-11-27). No layout catalogue: CLDR is the registry.** This project keeps no catalogue or
registry of layouts. YAKBD builds CLDR keyboards for Windows and contributes fixes upstream to CLDR; a `.kbl.json`
layout that is not in CLDR can live in its author's own repository. Reason (the review): CLDR is building the
shared home for keyboard layouts (its keyboard working group's repository on LDML Part 7); a second registry would
compete with it and need moderating for good, which one owner cannot carry.

**D103 (owner, 2026-11-27). Other operating systems later, by demand (superseded in part by D107: other operating systems are planned, not chosen by demand).** Windows stays the only build target of 0.1.
macOS and Linux (XKB) targets are chosen after the public release from what users ask for; D105 checks on paper
that they would fit 0.x. Reason (the review): free tools already serve macOS and Linux authors (Ukelele, kalamine,
Keyman), while for Windows a free tool that builds native layout DLLs for current Windows does not exist; depth
where the project is unique comes before breadth.

**D104 (owner, 2026-11-27; changes D76 for the tool's own installer only; superseded by D112). The tool's setup program is signed; layout
installers stay unsigned.** `yakbd-setup.exe`, which installs the `yakbd` tool, will be signed through a free
open-source signing programme (SignPath Foundation), built on GitHub-hosted runners, each release approved by hand,
and published as an immutable release with build attestations. The installers that `yakbd` builds for layouts stay
unsigned, as D76 says, and the format still has no signing field (a certificate is not layout data). Reason: the
owner chose the review's option C over its recommendation (keep D76 for everything and add guidance, a plain zip
and checksums). The review gave for C: Smart App Control blocks an unsigned installer in the Downloads folder (inst
§11 T12), signed tools get through it and build SmartScreen reputation; against it, a signing process, an identity
check and a dependency on a third party. Layout installers are built by their authors and stay unsigned either way.

**D105 (paper check, 2026-11-27). `targets.macos` and `targets.xkb` would fit 0.x without a breaking change.** No
schema change now. Read for it: Apple's archived technical note TN2056 ("Installing and Using Keyboard Layouts",
the `.keylayout` XML format) and libxkbcommon's keymap text format and Compose documentation (public pages).
What fits the 0.1 model as it is:
(1) Layers, modifier sets and bindings: a `.keylayout` `keyMapSelect` (one key map per set of `modifier keys="…"`)
and an XKB key type (modifier combinations → shift levels) are both "modifier set → table", as `hardware.layers`
is. Shift, Control, Caps Lock map to `shift`, `ctrl`, `caps`; Option to `alt`; the AltGr layer (`altR`) to XKB's
LevelThree.
(2) Dead keys: `.keylayout` actions with states are a dead-key machine; a chained dead key (§10) is a state whose
`next` is another state, and a `<terminators>` output is `noMatch: emitBoth` with the dead key's `spacing`. XKB
keymaps only carry `dead_*` keysyms; the composition table belongs in a Compose file (a separate, locale-dependent
format), which a build would write from `deadKeys`.
(3) Outputs longer than one character: `.keylayout` `output` is a UTF-16 string; xkbcommon allows several keysyms
or a string per level (an extension X11 tools do not support, so an XKB build reports a loss there).
(4) Key codes: neither target uses PC scan codes as such (`.keylayout` uses decimal virtual key codes; XKB names
keys `<AE01>` and gives each a keycode, evdev's plus 8). They would sit per position in the target section, as
`targets.windows.keys.<p>.vk` does (`targets.macos.keys.<p>.keyCode`, `targets.xkb.keys.<p>.name`), with a fixed
default table from position names like Table A (D16, D29).
(5) Command (macOS) and LevelFive, Super, Hyper (XKB): no built-in component, but `customModifiers` (`held`, with
its positions) can declare them; the target section would name which component is which, as
`targets.windows.modifiers.kanaLockComponent` does.
What would need new fields, all of them additive (new optional members or enum values, no existing field changed,
no valid 0.1 file made invalid): the two target objects themselves in `targets` (a closed object, D3); their
target-only data (`.keylayout` `group`, `id`, `maxout` and the hardware-type `layouts` → key map sets, which `forms`
do not select; XKB type names, `preserve`, a keysym per dead key); new loss-kind families (`macos.*`, `xkb.*`, and
importer kinds) in §17.3 and in the closed `onLoss` kind list; `metadata.provenance.format` values for the new
importers (until then `other`). Known losses, not model gaps: `.keylayout` range actions (`through` /
`multiplier`, e.g. hex input) have no counterpart and an importer would expand or report them; one `.kbl.json` file
is one layout, so an XKB keymap with several groups imports as several files; a layer for the right Shift key only
(`rightShift`) needs a custom component, since `shift` does not distinguish sides (§7.1). Because a 0.1 reader
rejects unknown properties (D3), these fields come with a minor version (0.2 or later, own schema path, D101).

**D106 (owner, 2026-11-27). The repository's site serves only the schema, plus a moving `latest`.** GitHub Pages
for this repository publishes only `schema/`, through `.github/workflows/pages.yml`; the other files are no longer
rendered as web pages (the documentation is read in the repository and on https://yakbd.github.io/). The workflow
also writes `schema/latest/kbl.schema.json`, a byte-identical copy of the newest `schema/<version>/` folder's
schema (by version order), at deploy time rather than as a second committed copy. Its `$id` stays the versioned
URL, because it is that schema (D100). `latest` moves to each new minor version: files and tools that need
stability name the versioned path (`COMPATIBILITY.md`). Reason: the `$id` must keep resolving byte for byte while
the README and specification stop appearing as unstyled pages next to the website, and a convenience address for
"the current schema" must not drift from the file it copies.

**D107 (owner, 2026-11-27; supersedes the "by demand" part of D103). YAKBD is for every keyboard-layout format;
operating systems' official formats first, third-party formats later.** `.kbl.json` is the one open format, and the
tool converts it to and from the layout formats of operating systems and keyboard tools and builds native,
installable layouts. The order: Windows first (today: `.klc`, CLDR XML, DLL import, native DLL builds and
installers); next the official formats of other operating systems (macOS `.keylayout`, Linux XKB, and others such
as ChromeOS or Android where they have one); later third-party formats such as Keyman. MSKLC migration stays a main
use case, as one way in, not as the project's definition. This replaces D103's "chosen after the public release
from what users ask for": other operating systems are planned, not waiting for demand. D103's other facts stand:
Windows is the only build target of 0.1. D105's paper check stands unchanged and is the starting point for the
macOS and XKB sections; as D105 says, they come with a minor version (0.2 or later, own schema path, D101).
Reason (the owner): YAKBD's aim is that a custom or minority-language layout can be made, shared and kept up to date
by anyone, on every platform, without depending on a single vendor's tool.

**D108 (2026-11-28; carries out D101 and D107 for the macOS and XKB targets). Version 0.2: own `kbl`, own schema,
holds 0.1.** The macOS and Linux XKB targets come together in one minor version, 0.2: `kbl` `"0.2"`, schema
`schema/0.2/kbl.schema.json`, `$id` `https://yakbd.github.io/kbl-spec/schema/0.2/kbl.schema.json`. Each schema
accepts only its own `kbl` value and a file is checked against the version it names (SPEC §1.1). 0.2 only adds
(`targets.macos`, `targets.xkb`, the loss-kind families `macos`, `macosDefault`, `xkb`, `xkbDefault`, the provenance
formats `keylayout` and `xkb`), so a valid 0.1 file with its `kbl` changed is a valid 0.2 file with the same meaning;
the checker tests this on every 0.1 example and valid 0.1 case. A reader rejects a `kbl` it does not implement (as
D3 rejects unknown members: never guess), so a 0.1 reader rejects 0.2 files, and a 0.2 reader MUST read 0.1 files.
A tool writes the lowest version that holds what it writes, so files that use nothing new stay readable by 0.1
tools. Both schemas come from the one source `src/schema.ts`: the parts that differ (the onLoss kind list, the
provenance formats, `targets`, `kbl`, `$id`) are built per version, the rest is shared, and the checker pins the
SHA-256 of the generated 0.1 file (changed only for what `COMPATIBILITY.md` allows within 0.1), so a shared edit that reaches 0.1 fails `npm test` instead of silently
republishing 0.1 (D100, D106). 0.2 is a draft until it is tagged. Reason: one minor version per set of new targets is
what D101 and D105 planned; the superset rule spares tools a second code path for 0.1, and a frozen copy of the 0.1
source was rejected because two copies of 1,200 lines would drift; the hash makes the freeze mechanical.

**D109 (2026-11-28; generalises D16 and D29). One position table per target, one target pattern.** Table A
(position name → Windows virtual key, `targets/windows-default-vk.tsv`) becomes the first of one fixed default table
per target whose native format has its own key codes: `targets/macos-default-keycode.tsv` (`.keylayout` key code),
`targets/xkb-default-keyname.tsv` (XKB key name), later ones by the same pattern. Each table is a tab-separated file
with comment lines citing its sources, a header `position`, the target's code, further columns, `source`; positions
and codes unique, every row sourced. The target's document `targets/<target>.md` names its table in a "Position
table" section. Drift: this repository's checker checks every table's shape; a tool embeds an unchanged copy and a
test compares it byte for byte with the file at the release tag the tool names (as the Windows tool already does for
Table A). Table A keeps its name and columns. Every build target also has a `## 1. Rule index` in its document
(rules reported as `<target>Default.<rule>`, checked against the schema) and a coverage page `coverage/<target>.md`
(SPEC §16). Reason: the format names physical keys only by position (D8), so each target needs exactly one mapping to
its own codes, and the Windows mechanism (fixed table, one copy, a byte test) has already kept tool and specification
in step.

**D110 (2026-11-28; extends D12). One dead-key model feeds every target.** `deadKeys` (SPEC §10) and the dead-key
machine of §14.2 are the only dead-key model. Each target builds its own form from it (Windows dead-key tables,
`.keylayout` actions and states, XKB `dead_*` keysyms with Compose sequences) and documents the mapping in a
dead-key section of its `targets/<target>.md`, with a loss kind for each part of the model its form cannot express. No
target adds a second model; its section holds only what its form needs beyond the model (as `targets.windows.deadKeys`
holds the dead character). Reason: a layout typed the same way on every platform needs one
source of truth; D105 found that both new forms are views of the same machine (chained states, `noMatch`, spacing).

**D111 (owner, 2026-11-28). Clean room for macOS and Linux: any public source, no copied code.** For macOS and
Linux facts, any public source may be read: documentation, specifications, public repositories and source code of
any licence (GPL included), public mirrors of headers, and reference tools for their behaviour. Code and long prose
are never copied; text and code are written from understanding. Every source read is recorded in `CLEAN-ROOM.md`,
in the subsection of its platform (URL, what for, licence). Fixtures come only from openly licensed corpora; layouts
owned by the platform are read on the platform and never committed. The Windows rules are unchanged (the reference
specification and Microsoft's public documentation only).

**D112 (owner, 2026-11-28; supersedes D104). Releases are not code-signed.** The free open-source signing programme
D104 relied on found that the project does not qualify, and no other free signing is available, so signing is dropped
until further notice, as for most software on GitHub. No file of a release is signed: not the tool's or the editor's
installers, not the programs they install, not the macOS and Linux downloads. D76 applies to the tool's own
installer again, as it always did to the layout installers; the format still has no signing field. Releases are
checked with their `SHA256SUMS` file and build provenance attestations. The text of D104 is kept as it was.

**D120 (2026-11-28; carries out D105 and D109 for macOS). The macOS target: fields and default rules.**
`targets.macos` (SPEC §16.4) holds what a `.keylayout` and its bundle need beyond the general data: the names and
ids of the bundle (`layoutName`, `bundleName`, `bundleId`, `inputSourceId`, `language`, `localizedNames`,
`bundleVersion`, `icon`), the `keyboard` attributes D105 named (`group`, `id`, `maxout`), the hardware ranges, a key
code per position (`keys.<p>.keyCode`, D105's name), the choices for states no layer serves (`standardKeys`,
`commandMap`, `controlMap`), which custom component is Command (`modifiers.command`, as D105 proposed) and a
state name per dead key. Seventeen default rules (`targets/macos.md` §1), each one line, reported as
`macosDefault.<rule>`; 21 loss kinds `macos.*` (SPEC §17.3). The icon is held in the file as base64 because a file
is self-contained (SPEC §1, D2). Reason: the Windows pattern (D16) has worked; the file carries the complexity, the
rules stay knowingly simple.

**D121 (2026-11-28). The macOS position table and the ISO keys.** `targets/macos-default-keycode.tsv` takes its 119
key codes from the Mac column of Chromium's table of W3C code values, each checked against the `kVK_*` constant of
the same value in Apple's `Events.h`, and the standard outputs of Return, Tab, the arrows, the number pad and the
function keys from an MIT-licensed generated layout (Kiimo); sources per row. macOS delivers codes 10 and 50 swapped
from ISO keyboards (SDL's table, Mozilla bug 1263302), so rule `isoKeys` swaps the two codes of `Backquote` and
`IntlBackslash` when the file binds `IntlBackslash`, and leaves the table's (ANSI) codes otherwise. Rejected: one key
map set per hardware type (ANSI, ISO, JIS), which would make every build carry three sets for one key pair; a file
that needs exact codes on both kinds of keyboard pins them. Not measurable on the runners (they type by key code).

**D122 (2026-11-28). One key map per distinct state; Caps Lock per key is not a loss.** The build enumerates the
32 combinations of `anyShift`, `anyOption`, `anyControl`, `command`, `caps`, resolves every key in each (SPEC §9.3)
and lets equal tables share a key map, each state written as an explicit `<modifier>`. A Caps Lock state has its
own key map filled key by key, so the planned loss "Caps Lock can only select a whole table" never happens: Caps Lock
on one key and not another, `capsLockFallback` and explicit nothings are all exact. Sides (`ctrlL`, `altR`, …) are
built with the "any" words and reported (`macos.sideModifierWidened`) because whether right-hand states reach a
layout is not measured; Option is `alt`, so a Windows AltGr layer (`altR`) becomes the Option layer.

**D123 (2026-11-28). Command and Control states no layer serves.** Without rules, a layout drawn without Control or
Command layers would type nothing with those keys held, which breaks shortcuts and control characters. Rule
`commandMap` (default `withoutCommand`: the same state without Command) and rule `controlMap` (default
`controlCharacters`: the state without Control, letters turned into U+0001–U+001A, as Windows does) fill exactly the
states no layer serves; a layer that serves a state always wins. Rule `standardKeys` gives unbound standard keys
their table outputs (as Table A rows do on Windows, D86).

**D124 (2026-11-28; carries out D110 for macOS). Dead keys become one `.keylayout` state machine.** Each dead key is a
state; an entry is a `when` in the action of every key whose output is its base; a chained result is `next`; the
terminator is the spacing under `emitBoth` and `emitSpacing`. Where macOS would act differently from SPEC §14.2 (a
second dead key while one is pending starts the second one; `emitSpacing` and `emitNothing` would still type the
key), the build writes explicit `when`s that give the model's result (`macos.deadKeyNoMatchExpanded`). Files are
written as XML 1.1, because the C0 controls of standard keys are character references that XML 1.0 forbids.

**D125 (2026-11-28). Bundle names and ids by rule.** Bundle id `org.yakbd.keyboardlayout.` + slug of `metadata.id`,
input-source id = bundle id + slug of the layout name (a source id that extends the bundle id, as the measured
check bundles and Kiimo do), `group` 126 and a negative `id` from an FNV-1a hash of the input-source id (TN2056:
Unicode layouts are group 126 with negative ids; the hash keeps it the same on every build). An author who owns a
domain pins `bundleId`.

**D126 (owner, 2026-11-28; measured). macOS release form and installation.** The release form is a zip with the
bundle and a README (owner); an installer package may follow. Measured on GitHub's macOS 15 and 26 runners
(`targets/macos.md` §5): no sign-out is needed for a scripted install (register, then the `AppleEnabledInputSources`
entry, then select from a new process), and an unsigned bundle is not blocked. The by-hand path through System
Settings is not measured yet; the README tells the user to sign out and in if the layout does not appear.

**D127 (2026-11-28). `.keylayout` import keeps one key map set.** One `.kbl.json` file is one hardware layer set,
so the importer takes the first `<layout>`'s modifier map and key map set and reports the others
(`macos.keyMapSetDropped`); it evaluates modifier maps over all combinations, folds right-hand states into the left
(`macos.sideModifierDropped`), writes Command and Control layers only where rules `commandMap` and `controlMap`
would not give the same tables, and writes `capsLockFallback: false` so that Caps Lock layers mean exactly their key
maps (`coverage/macos.md`). Range actions have no home and are dropped (`macos.rangeActionDropped`), as D105 said.

**D128 (2026-11-28; measured; changes D120's rule `maxout`). `maxout` counts each output on its own.** Rule
`maxout` gives the longest single output (a terminator, a key or a `when` output), no longer the longest terminator
plus the longest output. Measured on macOS 15 and 26 (`targets/macos.md` §5, §8 item 7): with `maxout` 2 a
terminator of one unit and a key output of two units are both typed in one key press, so macOS applies `maxout` to
each output. `macos.outputBeyondMaxout` is reported when one output is longer than a pinned `maxout`.

**D129 (2026-11-28; measured; changes D124 for `emitNothing`). An empty output is `output=""`.** A `when` that
emits nothing is written `<when state="D" output=""/>`. Written as `<when state="D" next="none"/>`, the layout was
rejected as a whole (never listed, no reason logged); a `when` whose only `next` names a state that no `when` or
terminator defines was rejected too, and `output=""` was listed and typed nothing (`targets/macos.md` §4, §8 item 2).
TN2056 allows either form; macOS does not.

**D130 (2026-11-28; measured). Facts measured on the runners.** Right Shift and Right Option reach a layout as the
left-hand state, so the "any" words are right and D122's widening (`macos.sideModifierWidened`) stays; this was
measured with posted events carrying the right-hand device bit, not with real hardware. A localised name is read
from a hyphenated `.lproj` folder (`en-US.lproj`) and from a UTF-8 `InfoPlist.strings`. A key with no output while a
dead key is pending makes macOS emit the terminator and return to the base state, where the model (SPEC §14.2) keeps
the dead key pending; the build does not yet compile around this (`targets/macos.md` §4, §8 item 1).

**D131 (2026-11-28; carries out D130). A key without output that ends a pending dead key is reported.** The build
still writes nothing for a key code that types nothing in a key map, so on macOS such a key ends a pending dead key
(the terminator is typed) where the model keeps it pending. The build reports `macos.deadKeyEndedByEmptyKey`, a
warning, once per build when a dead key is reached and a key code of the position table that is not a modifier, or
a pinned code, has no output in some key map; the dead keys are in `detail`. The simple rule reports almost every
layout with dead keys, which is the honest default; a file can accept it or make it an error. Compiling such keys
as `<when state="D" next="D"/>` (which might keep D pending) waits for a measurement (`targets/macos.md` §8 item 8).

**D135 (2026-11-28; carries out D105 and D109 for Linux). The XKB target: fields and default rules.** `targets.xkb`
(SPEC §16.5) holds what a symbols file, its registry entry and its Compose file need beyond the general data: the
names (`symbolsName`, `variant`, `description`, `shortDescription`, `languages`), how characters are written
(`characters`), a key name and a key type per position (`keys.<p>.keyName`, `keys.<p>.type`, D105's names), whether
yakbd key types may be written (`customTypes`), which components shift levels 3 and 5 (`modifiers`), a keysym per
dead key and the Compose choices. Ten default rules (`targets/xkb.md` §1), reported as `xkbDefault.<rule>`; 35 loss
kinds `xkb.*` (SPEC §17.3). The default symbols name is `yakbd-` + slug of `metadata.id`, so that a user file never
hides a file of xkeyboard-config (before libxkbcommon 1.9 that breaks the system layout). Reason: the pattern of D16
and D120; the rules stay simple and the file carries the rest.

**D136 (2026-11-28). The XKB position table.** `targets/xkb-default-keyname.tsv` joins the XKB column of Chromium's
table of W3C code values (the X keycode, evdev + 8) with the key names xkeyboard-config's evdev keycodes give those
codes: every Table A position except `SysRq` and `Break`, which XKB has only as levels of `<PRSC>` and `<PAUS>` (the
checker wants unique codes), plus the positions of Appendix A that Table A lacks and `Lang1`, `Lang2`, so that ISO,
ABNT2 and JIS layouts build. It also lists each key's aliases (for importers) and the navigation keysym of the
number-pad keys (for `numLock` positions).

**D137 (2026-11-28). Key types: exact where the stock types reach, yakbd types only on request.** The build resolves
every key in every combination of Shift, Caps Lock and the two level shifts (SPEC §9.3) and takes the first stock
type that gives each combination its output, without ever relying on the upper-casing that libxkbcommon and Qt apply
when a type leaves Lock unconsumed (GTK 4 on X11 does not, measured). For Caps Lock on letters this is exact except
where the file wants Caps Lock to leave a level-3 letter alone: no stock type does that (FOUR_LEVEL_SEMIALPHABETIC
preserves Lock and gives Þ, measured). Such keys get the closest stock type and `xkb.capsLockNotExpressible` by
default. With `customTypes` the build writes a yakbd type named by its level map (`YAKBD_12213434`, every modifier
consumed, so one name always means one type), installed through a types file and a `rules/evdev.post` rule set.
Rejected: yakbd types by default, as macOS makes Caps Lock exact by default (D122), because the `.post` rules need
libxkbcommon 1.13 and Debian 13 ships 1.7.0 (measured), where the key silently gets its automatic type, and because
the user's `rules/evdev.post` is a file all layouts share.

**D138 (2026-11-28). One function from character to keysym.** Characters are written as keysym names and `U`
keysyms by default, because libxkbcommon before 1.9 (Debian 13: 1.7.0) and `xkbcomp` reject UTF-8 strings
(measured); `characters: "utf8"` writes strings and reports `xkb.utf8Characters`. The keysym of a character is the
one libxkbcommon itself gives it (the named keysym of xorgproto's `keysymdef.h` where one exists, else `U` +
hex), in the symbols file and the Compose file alike: Compose matches keysyms by value, and a `U0153` key would not
meet the system's `oe` sequences.

**D139 (2026-11-28; carries out D110 for Linux). Dead keys become `dead_*` keysyms and the file's Compose
sequences, nothing more.** Each dead key a key types gets a `dead_*` keysym (`dead_` + its id, else by its spacing,
else a spare one); each entry becomes a sequence, a chained result a longer sequence, a cycle is cut
(`xkb.deadKeyChainCut`). `noMatch` is not compiled (`xkb.deadKeyNoMatchNotCompiled`): a Compose file is per user,
not per layout, so sequences that force `noMatch` onto every other key would change the user's other layouts, and
what a program types for an unmatched sequence is its input method's choice. The file begins with `include "%L"`
so the user's other layouts keep the system's sequences (`xkb.systemComposeSequences` says what that adds). GTK 4
under sway, KWin and mutter without an input method drops dead keys (measured): `xkb.deadKeyStacks` on every build
with dead keys.

**D140 (2026-11-28). Linux installation: the user path, merged with care.** The release form is an archive with the
files of `targets/xkb.md` §5 and an install script for `~/.config/xkb/` (no root; every Wayland stack measured reads
it). The registry `rules/evdev.xml`, the `rules/evdev.post` rules and the Compose files are shared by all of a
user's layouts, so the script adds and removes marked blocks and never rewrites the user's lines; when the user has
no Compose file it installs `~/.XCompose`, which GTK and libxkbcommon both read (measured), otherwise it appends the
sequences to each Compose file that wins for some toolkit (measured order: GTK `~/.config/gtk-4.0/Compose` first,
libxkbcommon and Qt `~/.config/XCompose` before `~/.XCompose`). X11 sessions load the layout with
`setxkbmap -I … | xkbcomp -I …` (measured). The package directory `/usr/share/xkeyboard-config.d/` (libxkbcommon
1.13) is described for later `.deb` and `.rpm` packages.

**D141 (2026-11-28). Control and Alt layers are left out; Num Lock keys use `KEYPAD`.** XKB levels serve text;
programs read Control and Alt shortcuts from the levels themselves. So modifier sets with Control, or with an Alt
key that is not the level-3 shift, are not compiled (`xkb.controlAltLayerDropped`), and a `held` custom component
must be the level-3 or level-5 shift (`xkb.modifierUnmapped`). `numLock` positions are written with the `KEYPAD`
type and the table's navigation keysym (`xkb.numLockKeyReduced`).

**D142 (2026-11-28). XKB import conventions.** One section per `.kbl.json` file; includes inlined from the files the
importer is given; levels read per state through the key's type (or libxkbcommon's automatic type), upper-casing
where the type leaves Lock unconsumed; Caps Lock layers only where they differ (`capsLockFallback: true`); level
shifts on other keys than `<RALT>` become custom components; dead keys named after their keysym, longer Compose
sequences become chained dead keys, `noMatch` `emitNothing`; `normalization: "disabled"`; the importer pins the
rule-decided values (`coverage/xkb.md` §6).

**D143 (2026-11-28; measured). Levels of several characters: an X11 section.** An X11 server
refuses the whole keymap when one level has several keysyms (Xvfb 21.1, `XkbSetMap` fails); the text said such a
level just became empty. Making the loss an error would fail every layout with a ligature key, although Wayland,
libxkbcommon and Qt type it. So a build with such levels writes the symbols file as before and adds a second section,
`<variant>-x11`, the same with those levels `NoSymbol`; the X11 instructions load that section. `xkb.multiCharacterOutput`
stays a warning and says so. Whether X11 loads the section is a harness case (`targets/xkb.md` §8 item 11).

**D144 (2026-11-28; changes D140). Install blocks per layout and variant; the symbols file in blocks.** The variants of
one layout share the symbols file and the registry `layout` of that name, so blocks named by the layout alone let one
variant's install or uninstall remove another's. Every marked block is named N for the default section and `N(V)` for
a variant (names cannot hold `(`), and the symbols file itself is assembled from blocks: each build adds its
section(s) to `~/.config/xkb/symbols/N` between markers, and uninstall removes the file only when no block is left.
Registry blocks are self-contained `layout` elements; libxkbcommon's registry merges elements of one name.

**D145 (2026-11-28). Positions a target has no key for are left out with a warning.** Every `.kbl.json` converted from a
`.klc` file binds `Break` (the Control+Break row MSKLC adds to every layout, D36), which neither the macOS nor the XKB
table has; `keyCodeMissing` / `keyNameMissing` made every such layout fail. The rule stays mechanical: a bound position
without a code that has a row in another target's position table (SPEC §16) is a key the target does not have, reported
as `macos.positionWithoutKey` / `xkb.positionWithoutKey` (warning) and left out; a position no table names still needs a
pin (`keyCodeMissing` / `keyNameMissing`, error).

**D146 (2026-11-28; measured; changes D143). Nothing is `VoidSymbol`; `CTRL+ALT` for the keys that carry it.**
libxkbcommon merges a layout's key with the key of the same name that `symbols/pc` and the rules' other files define,
and fills every `NoSymbol` level from it: a Numpad1 bound in the base layer only typed `KP_1` with Shift, and
`<LSGT>` has four levels there. A level that types nothing is therefore `VoidSymbol` and every level of the key's
type is written. F1 to F12 and the number-pad operators have the type `CTRL+ALT` there (five levels, the fifth for
Control+Alt: switching the virtual terminal, grabs); on the operators that level carries actions, so a key written
with a type of fewer levels makes an X11 server refuse the whole keymap (every converted `.klc` file binds them).
Rule `keyType` tries `CTRL+ALT` first for those sixteen keys and writes its fifth level `NoSymbol`, which keeps the
system's action. The X11 section of D143 empties levels as `VoidSymbol` too: a key whose levels were all `NoSymbol`
kept its five-level type and the server refused the section.

**D147 (2026-11-28; measured). Unicode keysyms are written `U` + hex.** xorgproto keeps naming Unicode keysym values
(0x01000000 + code point): `leftsingleanglequotemark` for U+2039 is new in 2026.1, and libxkbcommon 1.7.0 and 1.13.1
read it as `NoSymbol`. The value is the same either way, so rule `characters` writes such a keysym as `U2039`, which
every version reads; step 3 takes only named keysyms below 0x01000000.

**D148 (2026-11-28; measured). Compose for GTK; Caps Lock in GTK on X11.** GTK 4 reads `~/.config/gtk-4.0/Compose`, else
`~/.XCompose`, and never `~/.config/XCompose`: with only that file present, a layout's appended sequences reached
libxkbcommon and Qt but not GTK. The install script's GTK target is therefore `~/.config/gtk-4.0/Compose` when it
exists, else `~/.XCompose`, created with `include "%L"` when missing. Separately, GTK 4 on X11 types the upper case
of a letter that Caps Lock should leave lower case with every key type tried, stock and yakbd; no type avoids it, so
the build reports it (`xkb.capsLockStacks`) instead of changing the rules.

**D149 (2026-11-28; measured). A variant of a system layout is reported.** A user symbols file N that holds only a
variant hides the system's N: libxkbcommon 1.7.0 and 1.13.1 then give the variant for N alone (1.13.2 the system
layout). No file in the user path can include the system's N (the name resolves to the user file), so the build
reports `xkb.systemLayoutShadowed` for a variant whose symbols name does not begin with `yakbd-`. The build also
accepts a real U+FFFD (keysym `UFFFD`); only code units that are not well-formed UTF-16 are `xkb.outputUnencodable`.

**D150 (2026-11-28; carries out D101, D107 and D108 for Android, iOS, ChromeOS and Keyman). Version 0.3: own `kbl`,
own schema, holds 0.2; the names of five targets and four formats.** Android (physical and on-screen), iOS, ChromeOS,
Keyman and the touch geometry they share come together in one minor version, 0.3: `kbl` `"0.3"`, schema
`schema/0.3/kbl.schema.json`, `$id` `https://yakbd.github.io/kbl-spec/schema/0.3/kbl.schema.json`, the same rules as
D108 (each schema accepts only its own `kbl`, a reader rejects a version it does not implement and reads every older
one as the newer file it becomes, a writer writes the lowest version that holds the file). 0.2 is now frozen like
0.1: the checker pins the SHA-256 of both generated files, and every example and valid case of a version is checked
again as each later version. The names are a public contract from now on: targets `android` (a `.kcm` key character
map for physical keyboards, in an APK without code), `androidime` (an on-screen input-method APK), `ios` (an app with
one keyboard extension), `chromeos` (a `chrome.input.ime` extension), `keyman` (a `.kmp` package); conversion
formats `kcm`, `kbdgen`, `kmn`, `keymantouch` (SPEC §16.11), which are also their `metadata.provenance.format`
values. Each target is a closed object of its own in `targets` that starts with only `onLoss`; loss-kind families
`android`, `androidime`, `ios`, `chromeos`, `keyman` with their `<target>Default` kinds, and `kbdgen`, `kmn`,
`keymantouch` for the formats (the `.kcm` importer reports under `android`, as the `.keylayout` importer does under
`macos`); every wildcard is accepted from the start so that a file can set a policy before the kinds exist. One
`.kbl.json` file is one layout: a target builds exactly one installable keyboard from it, and an importer of a
bundle or package that holds several layouts writes one file and one report per layout. Reason: two Android targets,
not one, because the two builds have different inputs (hardware layers by key code, touch layers by KeyId), different
default rules and different loss kinds, and both APKs of one layout install side by side; `androidime` reads as
"Android input method" and does not collide with Android's own term for physical layouts. Format names follow the
file suffix (`kcm`, `kmn`) or the tool's own name (`kbdgen`); `keymantouch` names the `.keyman-touch-layout` file, a
format of its own next to `.kmn`.

**D151 (2026-11-28; extends D109). Touch-only targets have no position table.** An on-screen keyboard names keys by
KeyId in the rows of `touch`; positions name physical keys only (D8). So `androidime` and `ios` have no position
table and no position-keyed `keys` member, and no coverage page of their own (the build writes an app, not a file of
a native format; the compiled form the runtimes read is documented with those targets). The Android input method's
physical-key mode reuses the `android` table and the pins `targets.android.keys`, so both Android builds of one file
map positions to key codes the same way. A target page or coverage page may be named after its native format where
that has a name of its own (`coverage/kcm.md` for `android`). Reason: one mapping per kind of key code (D109);
a second Android table would be a second source of truth for the same `KEYCODE_*` names.

**D152 (2026-11-28). The touch core of 0.3: what two platforms share, nothing more.** Added, all optional and all
0.3-only: on a key `hint`; on a touch layer `rowHeights` and `returnLayerId`; on a touch set `orientation`,
`deviceClass` and `systemRow`; the `function` value `nextKeyboard` (D153). The test for a member was that at least
two of the touch platforms and formats of this version carry the concept (Android's own keyboard and Divvun's
keyboards, the iOS keyboard extension, Keyman touch layouts, kbdgen bundles): row heights (Android rows, iOS keys,
Keyman rows implicitly equal), orientation (Android resource qualifiers, iOS), device classes (kbdgen, Keyman),
corner hints (Android, Keyman, kbdgen), one-shot layers (Keyman's next layer, Android's one-shot shift), the
runtime's bottom row (iOS, kbdgen templates). Left to the targets: return-key labels per input field, popup
column counts, fonts, themes, sounds, number-row hints. Not added: a per-key height (one platform; a key never
spans rows), a shift-state field (D155), `symbols` and `spacer` functions (a layer switch key is a key with
`layerId`; a spacer is a `gap`), an `emoji` function (no shared behaviour: one platform's emoji keyboard is the
system's, another's is the app's own). Every addition is exportable: CLDR keyboard 3.0 has no attribute for any of
them (its `key` element has only id, flickId, gap, output, longPressKeyIds, longPressDefaultKeyId, multiTapKeyIds,
stretch, layerId and width; LDML Part 7), so the CLDR writer carries them in its `<special>` element and reports `cldr.touchDataDropped`, and 0.3 stays
a superset of CLDR. Defaults are the plain ones (rows equal, no return, both orientations, no system row, no hint),
which are what a 0.2 file means, so no default is reported except the derived device class (D154). Reason: the
format holds what a build needs across platforms; one platform's detail belongs in its own target section.

**D153 (2026-11-28). One new key function: `nextKeyboard`.** The key that switches to the system's next keyboard
or input method (the globe key) has no output and no layer, and every touch platform needs to know it: iOS requires
it when the system asks for one, Android and Keyman have the same action. It is the only new `function` value.
Reason: D152's test; the other candidate kinds are already expressible or not shared.

**D154 (2026-11-28). `minDeviceWidth` keeps CLDR's meaning; orientation selects; the device class is a label.**
CLDR defines `minDeviceWidth` as the minimum width of the touch surface in millimetres and chooses the set with the
greatest width that is met (LDML Part 7). That stays the rule for every version, so an imported CLDR file means what
it meant. 0.3 adds `orientation` as a second filter: a set naming an orientation is only a candidate in that
orientation, and of two sets with the same width the one naming the current orientation wins. So a file that wants
a phone in landscape to keep its phone layout says so with orientations rather than with widths. Sets are distinct
per width and orientation. `deviceClass` (`phone`, `tablet`) never changes the selection; a writer of a format
that sorts layouts by device class derives a missing class (`tablet` from 90 mm, about a 7-inch tablet's narrow
side) and reports `general.deviceClassDerived`. Reason: no change to an existing meaning (0.3 is a superset of CLDR
and holds 0.2); the label exists only for formats that need it, and the derivation is deliberately crude and
reported. A first draft of this entry, pushed briefly, made the width the screen's shorter side; that would have
changed the meaning of CLDR files and was withdrawn before any tool used it.

**D155 (2026-11-28). Shift and caps lock on touch keyboards: one-shot layers and multi-tap, no shift state.** A
layer with `returnLayerId` is left after one key that has no `layerId` of its own; that is one-shot shift. Caps
lock is a double tap of the shift key, written with the existing `multiTapKeyIds`: the second tap presses a
`capsLock` key that switches to a caps layer which does not return. For that, SPEC §14.4 says that a multi-tap
sequence continues on the same place after the first tap switched layers (a 0.3 rule; for 0.1 and 0.2 files the
sequence is CLDR's, on one key). Reason: no new state machine; the file says exactly which layer each tap reaches, and a layout that wants no
caps lock, or a different one, writes that.

**D156 (2026-11-28). The system bottom row is the target's when the file says so.** `systemRow: true` on a touch set
means its rows leave out the bottom row (next keyboard, layer switch, space, enter) and the target adds its
platform's own; the default `false` means the rows are the whole layout, as in CLDR and in every 0.2 file. What the
added row holds, and what a target does when the file has no next-keyboard key that the platform requires, is the
target's (its document, reported as its default). Reason: kbdgen bundles and iOS templates leave that row to the app,
CLDR files include it; the flag lets both import without inventing keys.

**D200 (2026-11-28). The on-screen targets compile to a touch runtime file; the compiler resolves, the runtime
runs.** `compile -target androidime|ios` writes one JSON file (`targets/touch-runtime.md`, schema
`schema/touch-runtime/1/touch-runtime.schema.json`) and embeds it in an app built around a prebuilt YAKBD runtime;
the runtimes never read `.kbl.json`. The file has its own integer version `touchRuntime` (1), independent of `kbl`;
any change of shape or meaning is a new version, a runtime declares the versions it reads in a manifest
(`assets/yakbd/runtime.json` in an APK, `yakbd-runtime.json` in a source folder), and the compiler refuses a runtime
that does not list the version it writes. Version 1 stays a draft until 0.3 is tagged. Reason: one resolver (the Go
tool) instead of three (Go, Kotlin, Swift) that would drift; the file is an internal contract, never carried by
users, so it needs no compatibility promise beyond "the pinned runtime reads it". The other choice, runtimes reading
`.kbl.json` directly, would put a full resolver for defaults, implied keys, variables and SPEC §9.3 into each
runtime.

**D201 (2026-11-28). Geometry, labels and ids are resolved at build time.** The runtime file gives each placed key
its left edge and width as fractions of the keyboard width and each row its top and height as fractions of the
keyboard height, computed with SPEC §9.4's widest-row and stretch rule after the system row is added; a final label
per key (displays, dead-key display, output, layer id); and a placement id (KeyId, `KeyId#n` for repeats in one
layer) that the iOS runtime uses as accessibility identifier and the Android runtime in its key-rectangle report.
Keys the compiler makes have ids beginning with `@`. The one geometry step left to a runtime is hiding a
next-keyboard key the platform does not want (its width goes to the row's space key). The set is chosen at run
time (the screen is known only then), by SPEC §14.4 with the width in millimetres reckoned as dp or points × 25.4 /
160 on both platforms (iOS reports no physical size; iPads count about a fifth narrower). Reason: Kotlin and Swift
place keys alike and test harnesses know where every key is.

**D202 (2026-11-28). Transforms become literal suffix rules; markers are noncharacters; no normalisation at run
time.** The compiler expands each CLDR transform whose pattern uses only literals, variables, finite classes, one
capture group around a class, `$1` and `$[1:set]` into at most 1024 literal rules; quantifiers, alternation,
negated classes, anchors and `reorders` are left out (`<target>.transformNotCompiled`). Markers are written as the
noncharacters U+FDD0–U+FDEF (at most 32, `<target>.tooManyMarkers`) and live only in the runtime's own context,
seeded from the text before the insertion point and reset when the text or selection changes without it. Outputs are
NFC-normalised at build time, as on Windows (D73). Reason: a runtime then needs suffix comparison only, no pattern
engine; the common CLDR uses (dead-key-like transforms over a vowel set, markers as pending accents) still compile;
what does not is reported.

**D203 (2026-11-28). Android's physical-key mode is a table per modifier state.** For the five modifiers Android key
events tell apart for this purpose (Shift, Caps Lock, Control, left Alt, right Alt) the compiler resolves SPEC §9.3
for all 32 states and writes, per state that has keys, key code name → input; the runtime looks up the exact state
and passes everything else to the application. In a state with Control or left Alt the `["other"]` layer does not
apply, so shortcuts reach applications. Key codes come from the `android` target's table and pins (D151). Custom
modifiers are not compiled (`androidime.modifierUnmapped`). Reason: no resolution logic in the runtime; the table is
small.

**D204 (2026-11-28). Names and ids of the on-screen builds come from the layout file, with simple defaults.**
`targets.androidime`: `packageName` (default `org.yakbd.keyboard.<slug with _>.ime`; Android package segments allow
no hyphen), `appName`, `language`, `versionCode`, `versionName`; `targets.ios`: `appName`, `bundleId` (default
`org.yakbd.keyboard.<slug>`), `extensionBundleId` (default `<bundleId>.extension`; it must begin with `bundleId.`,
`ios.extensionBundleIdNotPrefixed`), `language`, `bundleVersion`. The Apple team id and the Android signing key are
the builder's and are options of the build, never fields of the file. Reason: one layout file gives one keyboard per
platform (D150); names that identify an app belong to the layout's publisher, who registers them (developer
verification, App IDs); the defaults are for one's own builds and are reported.

**D205 (2026-11-28). Presentation fields are few and shared: Return-key labels, popup columns, the system row.**
`returnKeyLabels` (per field action of the platform: Android's editor actions, iOS's return key types; default
English words and ⏎), `popupColumns` (default 8) and `systemRow` (the keys of the bottom row added to a set with
`systemRow`: `layerSwitch`, `nextKeyboard`, `space`, `enter` or a key of the file; default those four). There are no
theme, font, sound or haptic fields: the runtimes follow the system's appearance. Reason: these are the per-target
choices both platforms need to build a usable keyboard (cut to what a build
cannot do without); everything else is the runtime's.

**D206 (2026-11-28). A file without touch sets gets a crude one (`touchFromHardware`); iOS inserts a next-keyboard
key.** Both on-screen targets derive one set (system row, base and one-shot shift layers, four rows of positions
from the digit row to the bottom letter row, Shift and Backspace in the last row) from the hardware layers without
modifiers and with Shift; other hardware layers are reported (`<target>.layerNotDerived`); a file with no layers at
all cannot be built (`<target>.noTouchLayout`). On iOS a layer without a next-keyboard key and without the system
row gets one at the start of its last row (rule `nextKeyboardKey`), since iOS asks for one; Android has no such rule.
iOS builds touch sets only (`ios.hardwareDropped` when the file has both). Reason: the owner's rule of knowingly
simple, reported defaults; every hardware-only layout still gives a working keyboard on both platforms.

**D207 (2026-11-28). kbdgen bundles: one pinned commit, one layout per file, iOS sections first.** `coverage/kbdgen.md`
follows kbdgen 3.0.0-beta.5 at `7a93e95` (its Rust model is the only definition of the format). A bundle imports as
one `.kbl.json` per layout file; bundle data with a home (names, ids, versions) is copied into each, data without
one (signing and store credentials, speller dependencies, resources) is reported in each as
`kbdgen.bundleDataDropped` and never copied. The hardware layers come from the `windows` section, else `macOS`, else
`chromeOS` (differences reported); the touch sets from the `iOS` sections when there are any (they carry widths and
more layers), else from `android`; every imported set has `systemRow: true`, since kbdgen's templates add the bottom
row; the device blocks get widths in the millimetres of `targets/touch-runtime.md` §2.1 (`tablet-600` 95,
`iPad-9in` 100, `iPad-12in` 150). Reason: the owner's one-layout rule; kbdgen keeps several copies of the same
layout per platform, a `.kbl.json` holds one of each, so the importer picks one by a fixed order and reports the
rest.

**D208 (2026-11-28). Keyman touch layouts are imported with their rules.** A `.keyman-touch-layout` gives the touch
sets, keys, gestures and labels; what a `K_` or `T_` key types comes from the keyboard's `.kmn` rules
(`coverage/kmn.md`), so `convert -from kmn` reads both. Alone, a touch layout gives `U_` outputs and the US base and
Shift characters of `K_` keys, which is what Keyman types when no rule matches, and reports the rest
(`keymantouch.noOutput`). `phone` and `tablet` become sets labelled with that device class, the tablet one with
`minDeviceWidth` 90 (SPEC §9.4's threshold); `defaultHint` becomes explicit hints; Keyman's built-in Shift double
tap becomes the caps-lock multi-tap of D155. Reason: the touch layout is a view of a keyboard whose behaviour lives in
the rules; importing it alone is still useful for layouts that use `U_` ids, and the report says exactly which keys
lost their output.

**D209 (2026-11-28). A transform's `from` is kept as written in the touch runtime file.** With normalisation
enabled the compiler puts outputs, dead-key values and `to` in NFC, but never a `from` (`targets/touch-runtime.md`
§5). Reason: the runtime matches `from` against its own context, which holds what the key presses emitted, and
is not normalised at run time (D202); a normalised `from` such as "á" for "a\u{301}" would never match the presses
a and U+0301. ChromeOS keeps `from` as written for the same reason (D182).

**D180 (2026-11-28). ChromeOS: a fixed runtime and the layout as data, deciding by position.** A ChromeOS build is one
Manifest V3 input-method extension for one layout (D150): a runtime service worker that is the same for every layout
of a tool version, and the layout compiled into data beside it (`targets/chromeos.md` §5). The runtime finds the
position from the event's `code` and never reads its `key`, which comes from the system layout under the input method
(the one exception is Num Lock on `numLock` positions, which no flag carries). `engineId` is the input component's id,
not Chrome's extension id, which Chrome derives itself. Reason: generated code per layout would make every layout a
program to review; data in a fixed runtime keeps the runtime checkable once, and `code` is the one value that does not
depend on the system layout.

**D181 (2026-11-28). ChromeOS: the runtime owns the layout's keys; shortcuts go to the system layout.** A position with
a binding in some compiled layer is handled when it types, and also where it resolves to nothing without Control and
Alt, so the system layout never types its own character there; a press with Control or Alt that resolves to nothing
(a Control layer of control characters included) is passed through, so the system's shortcuts work, with the letters of the system layout (`systemLayout`, default `us`), which the build reports
where they differ from the layout (`chromeos.shortcutsFollowSystemLayout`). Control and Alt layers of the file are
compiled, since `commitText` types in every state. Reason: the only alternative for shortcuts, sending synthetic key
events, is meant for virtual keyboards and untested; the US letters are what a ChromeOS user gets from most input
methods, and the file can pin another system layout.

**D182 (2026-11-28). ChromeOS: dead keys and transforms as composition, the context is the composition.** A pending
dead key and the part of the text that a transform may still change are shown as composition and committed when no
compiled rule can change them any more; the transform context is that composition, never text read from the field.
Transforms are expanded into literal rules exactly as for the on-screen runtimes (`targets/touch-runtime.md` §5,
D202), without markers and with each `from` as written, never normalised, since the context is not. Reason: committed text is never taken back, so the runtime needs neither
`deleteSurroundingText` nor the field's surrounding text, whose reliability differs between apps; for one group of
literal rules the result is exactly CLDR's, and the window is the shortest that keeps it so.

**D183 (2026-11-28). ChromeOS: the runtime's state survives a restart of its service worker.** A Manifest V3 service
worker stops after 30 seconds without events and loses its globals, and `onKeyEvent` carries no context id, so the
runtime keeps the focused field's context id, the pending dead key, the composition and the custom locks in
`chrome.storage.session` and answers each key event with `keyEventHandled` after reading them. Reason: without it a
user who pauses for half a minute types nothing until the field loses and regains focus.

**D184 (2026-11-28). ChromeOS: no importer.** A ChromeOS input method is its own program; there is no data to read back
into a `.kbl.json` (`coverage/chromeos.md`). Reason: the format converts native data, not code.

**D190 (2026-11-28). Keyman: the keyboard source is the CLDR writer's output, compiled by Keyman's own compiler.** A
Keyman build writes a CLDR keyboard 3.0 file and a package source, and `kmc` (Keyman's MIT compiler, an outside tool
that a YAKBD tool runs when it finds it and never bundles) compiles them into one `.kmp` with this one keyboard
(D150; `targets/keyman.md`). The file is what SPEC §16.3 writes for a Keyman copy of the layout, so the CLDR losses
are this build's, reported with their `cldr.*` kinds and decided by `targets.keyman.onLoss`. Reason: the CLDR writer
already holds everything CLDR can say; a second writer would say it twice and drift. Keyman reads CLDR keyboards
natively, and its own tests of them pass on our output.

**D191 (2026-11-28). Keyman: what the copy changes, and what the package holds.** The Keyman copy has no `<special>`
element, no `draft` and no `attribution`, a three-part version, a form that holds the bound positions, and no touch
data; the package source carries the name, version, copyright, authors, description and languages. Each change is
reported (`general.extensionDropped`, `general.metadataDropped`, `keymanDefault.*`, `keyman.*`). Reason: `kmc` 18
refuses each of those parts of a CLDR file (measured on every layout of the Keyman check); dropping them and saying
so keeps the layout buildable without a Keyman-only variant of the CLDR writer.

**D192 (2026-11-28). Keyman: positions outside the form are left to the system.** `kmc` maps only the scan codes of
the alphanumeric block, the space bar and three ISO/JIS/ABNT2 keys to Keyman keys and refuses any other in a form, so
Backspace, Tab, Enter, the number pad and the function keys cannot be part of the keyboard. Their bindings are left
out and Keyman passes those keys to the system. Positions whose bindings all type one control character (what every
`.klc` import gives Backspace, Tab, Enter and Escape) are reported once, `keyman.controlKeyLeftOut` (accept); every
other one is `keyman.positionUnreachable` (warning). The rule `form` picks the smallest implied CLDR form holding the
ISO, JIS and ABNT2 keys a layout binds. Reason: the error the CLDR conversion gives for these positions would stop
every `.klc` import, though the system does what most of those bindings say; the report still names each position
whose binding differs.

**D193 (2026-11-28). Keyman: route A reaches desktop Keyman only, and says so on every build.** `kmc` 18 compiles a
CLDR keyboard into a `.kmx` and `.kvk` and writes no KeymanWeb keyboard, which Keyman for Android, iOS and the web
load. Every build reports `keyman.desktopOnly` (accept); a file with touch data also gets `keyman.touchNotCompiled`
(warning). Touch comes from the second source kind, Keyman's keyboard language with a touch layout (format `kmn`),
which `kmc` compiles to KeymanWeb. Reason: a package that installs on a phone app but has no keyboard there would
fail silently; an `accept` entry makes the fact visible without stopping desktop builds.

**D194 (2026-11-28). Keyman: ids from the layout, prefixed; the tested `kmc` version is pinned.** The keyboard id is
`yakbd_` plus a slug of `metadata.id`, the package id the same; both are lower case letters, digits and `_`, not
starting with a digit, which `kmc` asks of package names and which are file names. `kmcVersion` (default the measured
18.0.255) names the compiler a layout was tested with; another version builds with a warning
(`keyman.kmcVersionUntested`), and a `kmc` failure is fatal (`keyman.compilerRejected`). Reason: as for macOS and
ChromeOS, a prefix keeps a built keyboard clear of the ids of Keyman's own repository; `kmc` changes what it accepts
between versions, so a build must say when it ran with an untested one.

**D165 (2026-11-28). Android physical keyboards: one code-free APK with one `.kcm`, names from the layout file.**
`targets.android` holds `packageName`, `label`, `layoutName`, `keyboardLocale`, `keyboardLayoutType`, `versionCode`,
`versionName`, `keys` (key code and scan code per position) and `deadKeys` (the accent per dead key), each with a
one-line default (`targets/android.md` §1) except `keyboardLayoutType`. The package default is
`org.yakbd.keyboard.<slug>.kcm`, the slug and version rules those of `androidime`, so both APKs of one layout install
side by side. The APK has `android:hasCode="false"` and a receiver whose class does not exist. Reason: the system only
reads the receiver's meta-data (measured: such an APK installs and its layout is listed; without the attribute it is
refused); the same slug and version rules as the input method keep one layout's two Android builds alike.

**D166 (2026-11-28). The `.kcm` build is checked against Android's own lookup over 64 states.** The build states are
Shift, Caps Lock and both sides of Control and Alt (64 combinations); each key block is written so that a Go copy of
the platform's lookup (last behaviour first, subset match, Control/Alt/Meta exact) gives SPEC §9.3's character in
every state, and the build checks it. As in `androidime`, the `["other"]` layer does not apply with Control or left
Alt held. A block replaces the generic map's whole key, so the build adds back the generic fallbacks of `SPACE` and
of the number pad. Reason: a `.kcm` property list is not a table of states; writing behaviours against the lookup
makes Caps Lock, sides and explicit nothing exact without rules of their own.

**D167 (2026-11-28). The Android position table: key code, scan code, generic key code, class.** One row per
position: the `KEYCODE_` name, the Linux scan code (Chromium's table), the key code Android 15's `Generic.kl` gives
that scan code, and `character` or `system`. A `map key` line is written exactly where a position's key code is not
the generic one of its scan code. `IntlBackslash` (scan code 86, generic `BACKSLASH` like `Backslash`) gets `PLUS`, as
36 of AOSP's 50 layouts map it, because the table's codes must be unique; F13–F24 and `BrowserStop` have no row.
System keys are never written. The same table serves `androidime`'s physical-key mode (D151). Reason: one source
for both Android targets; remaps (Dvorak keeping shortcuts on letters, Caps Lock as Escape) are pins, not rules.

**D168 (2026-11-28). Dead keys follow the platform source, not the five accents of the documentation.** AOSP's
documentation names five combining accents; `KeyCharacterMap.java` at Android 15 makes a dead key of 28 combining
characters, composing by NFC (plus its own stroke pairs). The build and the importer use the source's table; rule
`deadKeyAccent` picks a dead key's accent by its `spacing`, else by the most entries composed; entries composed
differently are reported per dead key. The emulator cases include an accent beyond the five. Reason: the source
decides what the device does; the documentation is older than it.

**D169 (2026-11-28). `.kcm` import reads behaviour, not syntax.** The importer asks the lookup for each key's
character in each state (both-sided states left out), groups states into layers, sets `capsLockFallback` to `false`,
turns combining accents into dead keys with every composition Android makes, and keeps `map key` lines as pins.
Labels, numbers, HID usage maps and fallbacks other than the build's own are reported, not kept. Reason: the property
lines of a `.kcm` overlap; only the lookup says what a key types, and a build of the import must type the same.

**D170 (2026-11-28). The `.kcm` target's tested floor is Android 15 (API 35).** The APK declares minimum 34 (it
installs and is listed there), but on API 34 no chosen layout was ever applied in measurement, while on 35 and 36 it
typed through its `.kcm`. Pinned key code names must be names Android 15 knows. Reason: what was measured; API 34
stays documented as not working until a measurement says otherwise.

**D250 (2026-11-28). `.kmn`: the format holds what maps exactly onto layers, dead keys and transforms.** Rules without
context become bindings, rules after one deadkey become dead-key entries, rules with a context of text, `any()` sets
and markers become transforms on the key's own output, context-only groups chained by `match > use()` become
transform groups; option stores are read at their initial value. Every other construct is a loss reported per rule
(`kmn.ruleNotExpressible` and the other `kmn.*` kinds, `coverage/kmn.md`). Reason: the owner's simple-defaults rule;
the format does not grow a second rule language, and a file that needs more stays a Keyman source.

**D251 (2026-11-28). Writing `.kmn`: every behaviour is stated, none left to Keyman's defaults.** Keyman types a key's
US English character when no rule matches, passes over a pending deadkey on a key without a matching rule, and gives a
`T_` touch key the modifiers of its layer (measured in KeymanWeb 18.0.255). The writer therefore writes `nul` where the
layout types nothing (states without Control and Alt), the dead key's `noMatch` for every key, one rule per touch key
and layer, `platform()` conditions where hardware and touch use the same `K_` key, and touch keys as `T_` keys. On
import the same defaults are read back as bindings (`kmn.passThroughKeys`). Reason: the model's meaning is exact only
when the source says it; the cost is a longer source.

**D252 (2026-11-28). Keyman route `kmn`: chosen by default when the file has touch sets.** `targets.keyman.route`
(`ldml` | `kmn`), rule `route`: `kmn` with touch layer sets, else `ldml`; the command line's `-route` overrides both.
Route `kmn` writes the `.kmn` and touch layout of D251, `kmc` compiles `.kmx` and KeymanWeb `.js`, the package keeps
one keyboard. Reason: only route `kmn` reaches Keyman for Android, iOS and the web; a hardware-only file keeps the
CLDR route, which the LDML compiler and Keyman Core check against CLDR's own tests.

**D253 (2026-11-28). Keyman packages: sources are imported, compiled packages are not.** A `.kps` with several
keyboards imports as one `.kbl.json` and one report per keyboard (D150), each keyboard's `.kmn` found by its id next
to the `.kps` or in folders the command names, its languages from the package. A `.kmp` holds compiled keyboards
(`.kmx`, `.js`) and no source, so it is not an input format. Reason: the importer reads the language, not Keyman's
binary formats.
**D195 (2026-11-28). Keyman: every control-character binding is left to the system** (extends D192). A binding that
types one control character is left out on every position, not only outside the form, and listed in
`keyman.controlKeyLeftOut`. Reason: measured, Keyman for Linux 18 cannot install a package whose `.kvk` holds a
control character (every `.klc` import has them in its Control layer); and a Control shortcut should reach the
application, not type U+0003.

**D265 (2026-11-28). The ids of keys the touch compiler makes.** System-row keys are `@layerSwitch.<layer>` (one key
per layer it switches to), `@nextKeyboard`, `@space` and `@enter`; rule `nextKeyboardKey` adds `@nextKeyboard`; rule
`touchFromHardware` makes `hw.<layer>.<position>`, `hw.shift` (to `shift`), `hw.unshift` (back to `base`) and
`hw.backspace`, written so by pinning and compiled with `@` in front (`targets/touch-runtime.md` §3.1,
`targets/androidime.md` §2.2, §6). This replaces the single `@layerSwitch` and `@shift` of the first draft. Reason: a
key has one `layerId`, so a switch that goes one way on letter layers and the other way on symbol layers, and a
Shift key that goes to `shift` and back, are two keys each; the ids are those the Android and iOS runtimes were
measured with, and a pinned file keeps the same names without the `@`.

**D266 (2026-11-28). A touch key's `layerId` resolves within the set that places it; system-row keys must exist.**
SPEC §19 item 1 now says that a key placed in the rows of a touch set must name in `layerId` a layer of that set
(a key placed in several sets: of each), and adds `targets.androidime.systemRow[].keyId` and
`targets.ios.systemRow[].keyId` (implied keys count) to the references; the checker tests both on
`testdata/refs/`. Reason: a layout shows one set at a time, so a switch to a layer of another set cannot happen;
the compilers already refused such files (`targets/touch-runtime.md` §8), and a validator should say so before a
build. It states what "resolves" already meant for touch sets, as CLDR's layers of one form do, so it applies to
files of every version; keys reached only by long press, multi-tap or flicks are not "placed" (the compilers check
rows only). Released versions do not tighten (`COMPATIBILITY.md`; Q20, answered): the rule is an error for 0.3
files only; in a 0.1 or 0.2 file the same condition is reported with severity warning, so validators keep accepting
what they accepted. The `systemRow` references exist only in 0.3.

**D267 (2026-11-28). Every key `function` is reported on CLDR export.** Writing CLDR, each key with a `function` of
any value (not only `nextKeyboard`) is one `cldr.touchDataDropped` entry, and a key with none of `output`,
`deadKey`, `gap`, `layerId` is written as a gap of its width (CLDR requires one of them) in the same entry; the
function travels in `<special>` with `carryInSpecial`. Reason: CLDR has no attribute for any function, so each one
is equally lost; one kind with one rule is the simplest honest report (`cldr.windowsOnlyDropped` was used for
function-only keys, which are not Windows data). It applies to files of every version, but released versions do not tighten (Q20, answered): for a 0.1 or 0.2 file
the entries are always warnings, whatever its `onLoss` (a wildcard `cldr.*` there does not raise them), so an
export that succeeded before still succeeds; for 0.3 files the kind's policy applies as usual.

**D268 (2026-11-28). The iOS runtime's layout file lies inside `Keyboard/`.** A runtime source folder's manifest
`layoutPath` must lie inside its `Keyboard/` folder, whose sources the keyboard extension compiles; a build refuses
any other (`targets/ios.md` §4, `targets/touch-runtime.md` §7). Reason: only files of the extension's folder become
its resources, so a layout elsewhere would build an extension without its layout. The generated project's other
names (`Yakbd.xcodeproj`, targets, scheme, plists) are the tool's conventions, recorded as informative.

**D269 (2026-11-28). Importer conventions settled by the round's importers.** Keyman touch layouts: a key's `layer`
naming a modifier layer is read (the key's rules are those of that layer's modifiers, as KeymanWeb's `T_` keys
carry them, measured), so `keymantouch.modifierOverrideDropped` is reported only for a `layer` without modifiers;
`keymantouch.noOutput` and `keymantouch.modifierOverrideDropped` are one entry per platform and layer
(`coverage/keymantouch.md` §3, §4). kbdgen bundles: report paths are YAML paths without a leading `/` (that is
kept for `.kbl.json` paths); the YAML read includes folded scalars and multi-line plain scalars; a duplicate key
is `kbdgen.malformed`; `metadata.description` is the chosen locale's description only (`coverage/kbdgen.md` §2, §4).
Reason: each is what the importers do after reading the whole public corpus (948 Keyman sources, 78 giellalt
bundles), and the simplest rule that keeps the reports honest.

**D270 (2026-11-29). The Keyman form is pinned by defining it.** The rule `form` of `targets/keyman.md` §1 is
overridden by `hardware.formId`, which SPEC §6.2 lets name only a form of `forms`; so a pinned file holds the chosen
implied form in `forms` (the rows of Appendix A), its positions in `positions` with their scan codes, and names it
in `hardware.formId`. The CLDR writer writes no `form` element for such a copy of an implied form, so the pinned
file builds the same keyboard source (and the same Windows, macOS, XKB, Android and ChromeOS builds: no target
reads a form it does not use). A form the file already defines keeps its rows; only `hardware.formId` is
written. Reason: the pin must leave no default behind, and the alternatives were weaker: letting `formId` name an undefined implied form would break self-containment for every target, and leaving
the rule a default would make `"keymanDefault.*": "error"` refuse every pinned file without its own form.

**D275 (2026-11-29). A `.kmn` without a language keeps its keyboard id.** A Keyman source whose `&ETHNOLOGUECODE`
is empty and that no package source names gets `metadata.id` `und-x-` followed by its keyboard id (the file name
without `.kmn`, lower case, letters and digits only, each private-use subtag cut to 8 characters; `basic_kbdfr`
gives `und-x-basic-kbdfr`), else the same of `&NAME`, and `und` only when neither has a letter or digit. It is still
reported as `kmn.languageUnknown`, now naming the id. Reason: every id a target derives from `metadata.id` (Android
package names, Keyman and XKB ids) was the same `und` for every such keyboard, so two of them could not be installed
side by side; `und-x-` keeps the language unknown, as the `.keylayout` and XKB importers already do.

**D276 (2026-11-29). kbdgen imports carry Appendix A scan codes.** The kbdgen importer writes, for every position
it binds, the scan code of Appendix A into `positions` (`coverage/kbdgen.md` §3.1), as the `.kmn` importer does.
Reason: kbdgen names keys only by ISO position; without scan codes no import built for Windows
(`windows.scanCodeMissing`), and the positions are the Appendix A names, so the codes are certain.

**D277 (2026-11-29; changes D150, D165, D200, D204). The Android and iOS targets write a keyboard, not an app.** The
owner decided on 2026-11-29 that YAKBD makes keyboards for other developers to put into their own apps, with no apps,
libraries or extra repositories of its own: `android`, `androidime` and `ios` write a folder of sources and
resources (the `.kcm` with its resources and an empty receiver class; the Kotlin input method; the Swift keyboard
extension with its `Info.plist`) and a README naming what the developer pastes into their own project, and the tool
carries the keyboard sources itself. Since 0.3 is not released, the app fields are removed, not deprecated:
`targets.android` `versionCode`, `versionName`; `targets.androidime` `appName`, `versionCode`, `versionName`;
`targets.ios` `appName`, `bundleId`, `extensionBundleId`, `bundleVersion`; with them the default rules of those
names and `ios.extensionBundleIdNotPrefixed`. A 0.3 file with one of them fails schema validation like any unknown
member. `packageName` is now the Java or Kotlin package of the written sources (no segment a keyword; the default
appends `_` to one), the iOS keyboard's name is `metadata.name`, and the app's id, name, version and signing are the
developer's. Reason: the owner's decision; and a field nothing reads would only mislead an author.

**D278 (2026-11-29; changes the kbdgen rows of D207). kbdgen app data has no home.** A kbdgen bundle's
`targets/android.yaml` `version` and `build` and `targets/ios.yaml` `packageId`, `bundleName` and `version` are
reported as `kbdgen.bundleDataDropped`; `targets/android.yaml` `packageId` stays `targets.androidime.packageName`
when it is a package the sources can use. An export writes `targets/android.yaml` from `packageName` with version
`1.0.0` and build 1, and no `targets/ios.yaml`. Reason: the fields they mapped to are gone (D277).

**D279 (2026-11-29; changes D200). No runtime manifest.** The runtime manifest (`assets/yakbd/runtime.json`,
`yakbd-runtime.json`) and its schema `schema/touch-runtime/runtime-manifest.schema.json` are removed, before any
release published them; the touch runtime file and the keyboard sources come from the same tool version. Reason: a
manifest paired a prebuilt runtime with the compiler; with the sources inside the tool (D277) there is nothing to
pair.

**D280 (2026-11-29; changes D200, D201). The touch runtime file is the tool's, not the specification's.** The
owner: the format is one file, `.kbl.json`, including the touch targets. The touch runtime file is build output, an
internal contract between the compiler of `yakbd/yakbd-cli` and the Android and iOS keyboard sources it writes in
the same build (D277, D279); no user writes or reads it. So the specification no longer defines or publishes it:
`targets/touch-runtime.md`, `schema/touch-runtime/`, `src/touch-runtime.ts`, its cases and checker step are removed
from `main`, and the tool keeps its text and schema (`docs/touch-runtime.md` there; the schema without a `$id`,
since nothing serves it). The tag `v0.3.0-preview` keeps its copy; the URL
`https://yakbd.github.io/kbl-spec/schema/touch-runtime/1/touch-runtime.schema.json` is no longer served. What a
layout author relies on stays here: the set choice by width, compiled key ids, key caps, the next-keyboard key and
gestures (`targets/androidime.md` §2.4), physical keys (§3) and the literal transform expansion (§4.1, D202).
Nothing a `.kbl.json` file says or means changes. Reason: one format file; a second schema in the specification
made an internal build detail look like something users must know, and froze it with the format.

**D281 (owner, 2026-11-29; changes D101, D106, D108, D150, D266, D267, D280; closes Q16, supersedes the answer to
Q20). Version 0.4 is a reset; the previews 0.1–0.3 are withdrawn.** 0.4 has exactly the shapes of 0.3 (members,
targets, loss kinds, default rules, position tables); only `kbl` (`"0.4"`), the schema's `$id`
(`https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json`), its title and the documentation change. The
schemas, test cases, tags and releases of 0.1, 0.2 and 0.3 are removed, and a reader of 0.4 does not read them; their
schema URLs are no longer served (D106 otherwise unchanged: `schema/latest/` follows the newest version). With them
go the version mechanics of D108 and D150: "each version holds the ones before", the reader that reads older
versions, and the rule that a tool writes the lowest version that holds the file (Q16). There is no conversion
command: a 0.1, 0.2 or 0.3 file becomes a 0.4 file by changing `"kbl"` to `"0.4"` and `"$schema"` to the 0.4 `$id`,
and means what it meant before. The two exceptions are the rules that the answer to Q20 relaxed for 0.1 and 0.2 files and that
now hold as they did for 0.3: the D266 rule is an error (it was a warning), and the `cldr.touchDataDropped` entries
of D267 follow the file's `onLoss` (they were always warnings). `src/schema.ts`
keeps `versions`, `schemas`, `schemaPath` and `schemaId` keyed by version, so that 0.5 is added beside 0.4. From
`v0.4.0` on the specification's tags and releases are never moved or deleted (`RELEASES.md`); the tags
`v0.1.0-preview` to `v0.3.0-preview` are deleted with their releases once 0.4 is released (the copy D280 mentions
goes with them). A patch version (0.4.1) is a recorded bug fix and keeps `kbl` `"0.4"`; the format's version moves only
when the format changes, independently of the tool's and the editor's (owner). Reason: the previews have no
confirmed users, and carrying three frozen versions, their warnings and their writing rules costs every tool and
every document; a reset now, while it is free, leaves one version to implement, document and test.

**D282 (2026-11-30; changes D281). Before 0.4 is frozen, the schema, SPEC, the target documents and the tool agree;
seven checks are tightened.** Where they disagreed, SPEC won; where SPEC contradicted itself, the simpler rule won.
The tightenings (each rejects a file the schema or tool accepted before):
- a part of a Windows four-part version (`versionInfo.fileVersion`, `versionInfo.productVersion`) is at most 65535;
- a VK name (`targets.windows`) is written without the `VK_` prefix, as SPEC §16.1 says (`OEM_1`, not `VK_OEM_1`);
- the keys of `targets.windows.deadKeys`, `targets.macos.deadKeys` and `targets.xkb.deadKeys` are DeadKeyIds (1–64
  characters, no blank, no comma);
- `targets.chromeos.version`: each part at most 65535 and not every part 0;
- `targets.keyman.languages` names each tag once;
- `targets.android.deadKeys.<id>.accent` is one of the 28 accents of `targets/android.md` §4 (it was any character of
  U+0300–U+0335 or U+0340–U+0343);
- the target references of SPEC §19 item 1 (`general.unresolvedReference`): the keys of `targets.android.keys` and
  `targets.android.deadKeys` (new in item 1), and, which `yakbd validate` did not check before, the keys of
  `targets.macos.keys`/`deadKeys` and `targets.xkb.keys`/`deadKeys`, `targets.macos.modifiers.command` and
  `targets.xkb.modifiers.levelThree`/`levelFive`;

The other disagreements were fixed in the text, and no valid file changes its meaning:
`targets.xkb.modifiers.levelFive`
takes `altR`, `alt` or a `held` custom component, as `levelThree` does (SPEC §16.5 said `altR` or `held`, §19
item 1 said all three; the simpler rule is one list for both, and tools already accepted `alt`);
`keyman.desktopOnly` and `keyman.noHardwareLayers` are reported on route `ldml` only (SPEC §17.3 said every
build, against §16.10 and `targets/keyman.md` §9); the `.klc` writer writes `targets.klc.versionLine` unchanged as
the `VERSION` line and `1.0` without it, so a read `.klc` file round-trips (SPEC §16.2 keeps the line for that; the
tool rewrote every other text to `1.0` under a kind SPEC does not define, which is gone); `registration.localeName`
and `customLanguageName` have defaults only for `langId` `0C00` (`targets/windows.md` §9; `targets/windows-install.md`
§2 now says so); `targets.cldr.conformsTo` has no upper bound (SPEC §16.3; `coverage/cldr-keyboard3.md` named 49 as
one);
`cldr.positionNotInForm` is an error by default (SPEC §17.3; the tool already reported it so); SPEC §16.9 and
`targets/chromeos.md` state the §19 rule for `targets.chromeos.keys`; the `onLoss` example of SPEC §16.1 has its
`kinds` member. Left as carried fields, because no source in this repository gives them a meaning: the `nls` members,
the dispatcher's `type` and `subType`, `GRPSELTAP` and the iOS return key types. Reason: 0.4 is the compatibility
reset, and after `v0.4.0` each of these would wait for 0.5; so D281's "exactly the shapes of 0.3" now holds except for
these seven checks, and a 0.3 file that relied on one of them needs that value corrected too (`COMPATIBILITY.md`).

**D283 (2026-11-30). When no stock XKB key type fits, the type chosen gives every state without Caps Lock its
output.** `targets/xkb.md` §3 (`keyType`, `customTypes` `false`): of the types of the table that give every state
without Caps Lock its output (`FOUR_LEVEL` and `EIGHT_LEVEL` always do), the one that gives the most states their
output is chosen, the earlier on a tie, with `xkb.capsLockNotExpressible`. The rule said "the most states, the earlier
on a tie" alone, and its note said the states that differ all have Caps Lock on; with LevelFive and no level-3 layer,
`FOUR_LEVEL_PLUS_LOCK` and `EIGHT_LEVEL` tied, and the earlier one put the level-5 output on its Lock level, against
the note. This is a bug fix of the rule before 0.4 is released: the output changes only in that tie, where the old
rule lost an output that a file states. Reason: the note was the intent, and a fallback that drops a non-Caps-Lock
output is a wrong build, not a loss the file can expect.

**D284 (owner, 2026-11-30; changes D30; Q2). `registration.langId` is optional for an
installer: without it, the installer uses the user's current keyboard language.** A file without
`targets.windows.registration.langId` builds an installer, validates and pins for target `windows`; only the build of
a bare DLL still fails with `windows.langIdMissing` (`targets/windows.md` §9). Rules:
- **Strings**: without a LANGID, `strings.layoutName` and `languageName` get the key `0000` (LANG_NEUTRAL), for an
  installer, `validate`, `pin`, and a DLL built with `windows.langIdMissing` accepted (that DLL had no strings 1000 and
  1100 before, and yakbd wrote string 1200 under `0409`; string 1200 now goes under `0000` too. This is the one output
  that changes for a file that built before). The key `0000` stands until the
  Windows test VM-L1 shows that Windows finds a `0000`-only table in Settings, the input switcher and the lock screen;
  if it does not, the key becomes `0409` (same text with `0409`), with no installer change. (Settled by VM-L1,
  D287: the key stays `0000`.)
- **Report**: the existing `windowsDefault.registration` entry lists `langId` with `detail.langId` `"atInstall"`. No new
  loss kind (0.4's kinds are frozen with its schema). A fully explicit file (`windowsDefault.*` `error`) fails without
  `langId`, as it should. Pinning writes no `langId`, and after pinning that entry stays.
- **Checks**: a `klid` without `langId` is `windows.registrationInvalid` (its low word is the LANGID); a `layoutId`, pinned
  strings, `install.enableForSignInAndNewUsers` and the custom-language values are allowed without it.
- **The installer's choice** (`targets/windows-install.md` §6.1): a command-line LANGID, else the file's, else the
  session user's current input language read once in the first, unelevated process (the foreground window's thread);
  a transient LANGID becomes the `0C00` route with the user's tag; `0000`, `1000`, `1400` or an unknown transient value
  are refused; the elevated copy gets the first process's choice; a run as LocalSystem or another account without a
  LANGID is refused ("a deployment must name the language"). Upgrade, repair and a second user keep the recorded
  LANGID. The installer **states** the language in its question and tells the user to switch keyboards first for
  another one; it offers no dropdown (owner: simple; the command line covers administrators). Windows' own names are
  shown (`LCIDToLocaleName`, `GetLocaleInfoEx`), so the installer carries no table.
Reason (owner): finding a LANGID by web search is cumbersome, and the person who installs a layout usually types in
the language it is for; leaving `langId` empty becomes a feature. A bare DLL has no installer to choose, so it keeps
the requirement. This relaxes a tool requirement within 0.4 (`COMPATIBILITY.md`): the schema file is unchanged, every
file valid before stays valid with the same meaning, and every file that built an installer before builds the same one.

**D285 (2026-11-30). Lists of known values.** Labels for the values of some fields, for editors and messages, kept
as data in `data/known-values/` (`tools/known-values.ts` gives their shape `KnownValuesFile` and their build;
`tools/gen-known-values.ts` writes them from committed sources):
- `windowsLangId` (250 values): our extract of the Language ID table of [MS-LCID] revision 16.0 (2024-04-23) §2.2
  (`data/known-values/sources/ms-lcid.tsv`, all 482 rows), filtered by stated rules: kept are rows whose tag has a
  region (`fo-FO`, `sr-Latn-RS`, `ca-ES-valencia`); dropped are rows without a tag or a region (neutral languages
  such as `fo`, `0x7Cxx`), rows marked reserved or "Neither defined nor reserved" (this drops `580A` `es-419`),
  pseudo-locales `qps-*`, `1000`, `1400` and the transient `2000`–`4C00`, which a
  build rejects. `0C00` is kept with the label "Custom language (no LCID; needs localeName)". `040A` (`es-ES_tradnl`)
  is `es-ES` with ", traditional sort". `0467` has two tags in the table (`ff-NG, ff-Latn-NG`); the first is kept and
  the second is a note of the source. `0C6b` is written `0C6B`. Labels are English, made from the tag with the IANA
  Language Subtag Registry (CC0): the first Description of the language, then script, region and variants in
  parentheses (`Faroese (Faroe Islands)`, `Serbian (Latin, Serbia)`), each without a trailing qualifier in parentheses
  (`Modern Greek (1453-)` → `Modern Greek`, `Swahili (macrolanguage)` → `Swahili`).
- `windowsVk` (247): the names of `targets/windows-vk-names.tsv`, labelled with their hex values.
- `windowsKeyboardType` (4): `0`, `4`, `7`, `8` of `dwType` (`targets/windows.md` §3, dll §6.2).
A field names its list with the documentation key `knownValues` (src/AGENTS.md), which the published schema leaves
out, so the 0.4 schema is unchanged: `registration.langId` and the names of `strings.layoutName`/`languageName`
(`LangIdText`) name `windowsLangId`, the six VK fields `windowsVk`, `keyboardType.type` `windowsKeyboardType`. A list
never decides validity: a field with `enum` or `const` is closed and the list adds labels; any other field is open and
a valid value outside the list is still valid. `npm test` checks that each list is fresh, that every id resolves, and
that every value is accepted by zod and the JSON Schema at every node that names it. Published as
`schema/<version>/kbl.known-values.json` (the fields by schema pointer and every list; not hash-pinned, it is not the
schema), in `reference/known-values.md`, the LLM files and the bundle (`fields[].knownValues`, `knownValues`). Tools use
the lists for labels and hints only, never to choose a value (D16, D30): an editor offers them in an editable list
with the label of the current value. Deferred: BCP 47 tags of `metadata.id`, the language fields of the other targets,
and the key names of the other targets' position pins; each can be added as a list without code changes. Reason
(owner): typing `0438` should show "Faroese", and picking a language should not need a web search.

**D286 (coordinator, 2026-11-30). The DLL importer may take the registration from the registry of the machine it runs
on.** `coverage/windows.md` §11 item 14: a tool running on Windows may read `Keyboard Layouts` (inst §3.2) read-only
and take `langId`, `layoutText` and the custom-language values from the KLIDs whose `Layout File` names the input
file, only when all of them have the same low word (one file may serve several languages; then nothing is taken and
the candidates are listed), from the KLID with high word `0000` if there is one, else the lowest. It never takes
`klid` or `layoutId`. A LANGID given to the importer wins. What was taken and from where is said in the existing
`dll.registrationMissing` entry (no new kind, 0.4's kinds are frozen). Reason: a layout recovered from an installed
DLL should keep the language Windows filed it under; with D284 a missing `langId` is harmless, so the safe rule may
take nothing when in doubt. (Measured in VM-I1, D287: the same-low-word condition matters for 7 of Windows' files.)

**D287 (2026-11-30; changes D285 for one use; settles D284's open key). Tests run by `validate` are tool diagnostics;
two DLL-import conventions follow the tool; the neutral string table is confirmed.**
- **Tests and diagnostics** (SPEC §15, §17.1). yakbd 0.5.0's `validate` runs a file's `tests` on the format's model and
  reports `kbl.testFailed` (error), `kbl.testNotRun` and `kbl.tests` (info). These, like `kbl.schema` and the DLL
  importer's `dll.sharedVK` (info), are **diagnostics** of the tool, not loss kinds: they are not in §17.3, `onLoss`
  does not apply to them, and the closed kind list of the 0.4 schema's `onLoss` (frozen) does not name them. A
  diagnostic of severity `error` fails the operation. Reason: a loss kind says what a target cannot express and a
  file may accept it; a failing test or a schema error is a fact about the file that no policy should turn into a
  pass. Adding them to the frozen kind list would also change the 0.4 schema.
- **DLL import, `metadata.id`** (`coverage/windows.md` §11 item 12): without a usable string 1200, the tag of the
  LANGID the importer was given or found in the registry (D286), from the `windowsLangId` list (`0406` → `da-DK`),
  before `und`. This changes D285's "tools never use the lists to choose a value" for this one case: the LANGID is
  the file's own (given or registered), and its tag is the language Windows files it under, which beats `und`
  (undetermined) as the id that names every built file; the person is still told to check it.
- **DLL import, unnamed positions sharing a VK** (§11 item 2): a position without a name whose VK a named position
  also has gets no bindings (`kbdda.dll`: scan code `7C` gives `TAB`). The Windows tables rebuild the same (the cells
  belong to the VK's row), and the other targets, which have no key for an unnamed scan code, build instead of failing.
- **Neutral strings** (D284): Windows test VM-L1 passed with a `0000`-only string table (`Layout Display Name`
  resolved by `SHLoadIndirectString` to the layout's name, the input switcher showed it); the key stays `0000` and the
  `0409` fallback is dropped. Settings and the lock screen were not looked at in that run.

**D288 (2026-11-30). Removed since start-up; restart advice for a second new layout in one sign-in.**
- **Removed since start-up** (`targets/windows-install.md` §5, §9 step 3). An uninstall records each KLID it deletes,
  with its Layout Id, until Windows restarts; a fresh install skips them, and refuses a pinned one. Reason: Windows
  keeps a removed layout's tables in the session until sign-out (inst §5), and a new layout with the same KLID and
  Layout Id typed them (VM-L11); its HKL had already left `GetKeyboardLayoutList`, so a list check cannot see it
  (yakbd 0.5.0's check skipped nothing). Until a restart rather than until sign-out: the record is per machine, a
  restart ends every session, and a record kept too long costs only one KLID and one Layout Id. yakbd keeps the
  record in volatile registry keys, which Windows drops at the restart (VM-L13).
- **A second new layout in one sign-in** (§4 step 7). Measured (VM-L12): the first layout installed in a sign-in
  works at once; a second one, while the first is installed or after it was uninstalled, is listed everywhere but
  shown with the language's name only and skipped by Windows key + Space until a restart, and an installer cannot
  detect it (loading and activating it on its own thread succeeds). So the end message always says what to do when the
  layout is not offered (restart Windows), and the uninstall message says to restart before installing again. The
  records of the first bullet do not cure it: they replace "types the removed layout" by "not offered until the
  restart". Open: the exact boundary, sign-out without restart, an in-session remedy.

**D289 (2026-12-01). The removed-since-start-up record gets a root of its own; signing out was enough once.**
- **Where the record lives** (`targets/windows-install.md` §5). A volatile key can only have volatile subkeys, and
  Windows creates a missing parent with the same option. yakbd 0.5.1 kept the record of D288 in
  `HKLM\SOFTWARE\YAKBD\Removed`; on a machine without `HKLM\SOFTWARE\YAKBD` that key became volatile too, and the
  editor's policy key `HKLM\SOFTWARE\YAKBD\YAKBD Editor` could not be created until a restart (VM-L13). The record
  now has its own root directly below a key Windows keeps, holding nothing else (yakbd 0.5.2:
  `HKLM\SOFTWARE\YAKBD-Removed`), so it never owns anything else and nothing of it is left after the restart.
  Considered: creating a lasting `HKLM\SOFTWARE\YAKBD` first; it would leave an empty key that no uninstall owns.
  yakbd 0.5.2 also reads the 0.5.1 place, so removing a layout written by 0.5.1 and installing one written later in
  the same boot still gets new ids.
- **Sign-out** (VM-L12). One reading: a second new layout of a sign-in was named, offered and typed its own tables
  after signing out and in, without a restart. The messages keep "restart Windows": a restart is measured several
  times, signing out once. Open: confirm the sign-out with more readings, then let the messages say "sign out and in
  again, or restart".

**D290 (owner, 2026-12-01; adds to D284 and D287). A member that a DLL needs and an installer supplies is a warning of
the installer build.** Owner: "properties that are required by the DLL but can be supplied by the installer should
probably produce a warning communicating just that."
- **Members** (`targets/windows.md` §9). One list, decided per member of `targets.windows`: needed by a bare DLL
  build, and supplied by the installer on the machine. Only `registration.langId` is both (the DLL's strings and
  version resource are filed under it; the installer takes the user's keyboard language, `targets/windows-install.md`
  §6.1). Not in it: `registration.klid` and `layoutId` (the installer allocates them, but they are registry data, not
  part of the DLL); `localeName`, `customLanguageName`, `layoutText` and `productCode` (rules fill them for every
  build); `keyboardType` `type` and `subType` (compiled into the DLL as `dwType` and `dwSubType`, so no installer can
  supply them, and a DLL build does not need them either: rule `keyboardType`).
- **What is reported**: an installer build and `validate` for target `windows` of a file without such a member report
  a **warning** at the member that says the DLL needs it, what the installer will use at install time, that a bare DLL
  (`compile`) needs it set, and how to set it (yakbd: the known LANGIDs of `metadata.id`'s language, or `-langid`).
  `pin` does not report it (a pin records choices and does not judge them). The DLL build keeps
  `windows.langIdMissing` (error), and the `windowsDefault.registration` entry with `detail.langId` `"atInstall"`
  stays as D284 says, so a file with `windowsDefault.*` `error` still fails without `langId`.
- **A diagnostic, not a loss kind** (SPEC §17.1, as D287): yakbd's kind is `installer.supplies`. The 0.4 schema's
  `onLoss` kind list is closed and frozen, and nothing is lost: the installer does exactly what the file asks.
  `onLoss`, `-accept` and `-strict-defaults` do not lower or raise it. Reason: a warning never fails a build, so there
  is nothing to accept; the way to remove it is to set the member (or pass `-langid`), which is also what makes the
  file build as a bare DLL. A file that wants the warning to fail its build already has `windowsDefault.*` `error`.
  CI that counts warnings (yakbd's `build-layouts.yml` lists them in its summary) is not failed by it.
- Compatibility: no schema change; every file valid before is valid with the same meaning and builds the same files;
  only the report gains one entry, so this is a patch version (`COMPATIBILITY.md`).

**D291 (owner question, 2026-12-01; a bug fix of the Windows mapping). The Num Lock key's name is `pKeyNamesExt` 45,
the Pause key's `pKeyNames` 45.** Owner: "Can you explain why there is a numLock `45` and also a scE045 `E045`?"
An import of a Windows layout DLL gave `NumLock` (scan code `45`) the name `PAUSE` and an extra position `scE045`
the name `NUM LOCK`, because `coverage/windows.md` §2 said that the position's `scanCode` decides the table.
- **Windows** (reference `windows-behaviour` §15, §3.1): `GetKeyNameText` takes the name from `pKeyNamesExt` when the
  key is reported with the extended bit, else from `pKeyNames`, by the reported scan code. The Num Lock key has scan
  code 45 with `KBDEXT` in the scan-code table (`NUMLOCK|EXT|MULTIVK`), so it is reported as extended 45; Microsoft
  also lists Num Lock among the extended keys (the `WM_SYSCHAR` documentation). The Pause key sends `E1 1D 45`; its 45 belongs
  to the Pause sequence and is reported as 45 without the extended bit. Hence `pKeyNamesExt` 45 = "Num Lock" and
  `pKeyNames` 45 = "Pause" in Windows' own tables. No key sends E0 45.
- **Mapping** (`coverage/windows.md` §2, §6, §7, §10 item 1; `targets/windows.md` §8 Names; SPEC §6.1 `name`): a
  name goes to the entry of the scan code Windows reports for the key, which is the position's own `scanCode` except
  `45` → `pKeyNamesExt`/`KEYNAME_EXT` 45 and `E11D` → `pKeyNames`/`KEYNAME` 45. Importers put each entry on the
  position it names, so an import has no position `E045`; a writer puts the names back at the same entries, so a DLL
  or `.klc` round trip keeps its key-name tables. The other pairs were already right: `37` (number-pad `*`) and
  `E037` (Print Screen), `46` (Scroll Lock) and `E046` (Break, Ctrl+Pause), `54` (SysRq, Alt+Print Screen) each
  have a position of their own scan code.
- **Files written before** (yakbd 0.6.0 and earlier) have Pause's name on `NumLock` and Num Lock's on `scE045`. Under
  this mapping both would fill `pKeyNamesExt` 45, so a Windows build of such a file fails with a tool diagnostic
  (SPEC §17.1; yakbd `kbl.keyNameShared`, error, at the `E045` position) that says how to fix it: Num Lock's name
  on `NumLock`, Pause's on `Pause` (`E11D`), remove `scE045`. Not a loss kind: the 0.4 schema's kind list is closed,
  and accepting it would build a DLL with a wrong name. A file with only one of the two named builds as before.
- Compatibility: a bug fix of 0.4 (`COMPATIBILITY.md`): the schema file is unchanged; the format's `name` was always
  the key's name as a user interface shows it, which the old mapping contradicted for these two keys. Only files that
  name both `45` and `E045` stop building, and a name on `Pause` (`E11D`), which no table received before, is now
  written to `pKeyNames` 45.

**D295 (2026-12-02; text, no change of meaning). States and columns are named apart; a pinned table cuts a wider
row; a layer without a column is not built.** Language models that edited an imported Windows layout read
`targets/windows.md` §6 rule 2 ("if column 6 exists") as a column index, while `out(s)` takes a state, and with
the pinned `modNumber` of a Windows DLL the AltGr state 6 is column 2. They also could not find what a pinned table
does with a row that needs more columns than its width.
- **States and columns** (`targets/windows.md` §4): a state is an index of `ModNumber`, a column the value there;
  §6 rules 2 and 3 now say "state". The meaning is unchanged: the rules always took states.
- **A pinned table** (§7, `tables[].width`): built at its stated width; a listed row's cells at and past that width
  are cut and not built, and the build reports `windows.pinOverridesModel` naming the row and the width it needs.
  This is what "built as listed" (D59) and `windows.pinOverridesModel` ("the pin wins", SPEC §17.3) already gave; it
  is now said.
- **A pinned `modNumber`** (§4, SPEC §17.3): a layer whose state is past its end or `null` in it has no column and is
  not built; that is `windows.unreachableState`, whose description now names the case.
- Reason: a reader extending a pinned file needs these three facts to see what the build drops. Compatibility: no
  schema or rule change; a patch version.
**D296 (2026-12-02; changes D53 and D28 in one point). An import pins only what the default rules do not give.**
Found by importing a Windows layout DLL and adding a Shift+AltGr layer: the import had pinned `modifiers.modNumber`,
`tables` and every key's `attributes`, many of them exactly what the rules compute, and each new column or Caps Lock
form was then cut by those pins (`windows.pinOverridesModel`) until the person deleted them by hand.
- **Rule** (`coverage/windows.md` §11 item 0, §10 item 2): the DLL and `.klc` importers state every Windows value as
  before, then leave out each pin of a default rule of `targets/windows.md` §1 (`localeFlags.*`, `kbdVersion`,
  `keyboardType`, `modifiers.bits`, `modifiers.modNumber`, `scanCodeTableSize`, `tables`, `keys.<p>.vk`,
  `.scanCodeFlags`, `.attributes`) whose value the rule gives for the imported file anyway. A pin is left out only when
  the file without it builds the same DLL (tables, strings, version fields) and reports no loss the fully pinned file
  does not; a group of pins (one member, or that member of every key) that does not pass stays. D53's goal, the same
  tables after a rebuild, is unchanged; only the file is shorter.
- **What stays for Windows' own files**: their `modNumber` (the AltGr column before the Ctrl columns) and `tables`
  (order 3, 4, 5, 2, 1, dll §8), because the rules number columns by state and order tables by width, and the order
  is observable: `VkKeyScanEx` searches tables, rows and columns in order (wb §14). Every `vk` stays as long as
  `useTableA` is `false` (D54: no rule gives a VK then). Adding a layer whose state such a pinned `modNumber` has no
  column for still reports `windows.capsNotExpressible` or `windows.pinOverridesModel`, which name the pins to change
  or delete. Files of yakbd's own writer and most `.klc` files import with none of these pins.
- Compatibility: no schema change; files are read and built as before; only what an importer writes changes, and
  `pin` writes the left-out values back. A patch version.

**D297 (2026-12-02). A number-pad Shift output equal to the output without Shift is not
`windows.numpadShiftUnreachable`.** A fresh import of a stock Windows layout warned that `NumpadDecimal` has
outputs with Shift: the DLL's own table repeats the base character in the Shift column. Windows turns Shift+number
pad into the navigation key (wb §3.2) whatever that cell holds, so a Shift output equal to the output of the same
state without Shift asks for nothing the key does not already type; only a different one is reported, once per key
(`targets/windows.md` §5). The importer keeps writing the Shift binding (the tables rebuild the same, and other
targets type it). Reason: a warning about what the source itself does is noise that teaches people to ignore
warnings. Compatibility: one fewer report entry; no other change. A patch version.

**D298 (2026-12-02; changes D55 and D286 in what is reported). Import diagnostics ask only for what the person has
to supply.**
- **`dll.resourceDropped`** no longer lists `ProductName`, `InternalName` and `OriginalFilename`: every build writes
  its own (the DLL's file name and yakbd's product name), as it does for `CompanyName` (D58), so nothing of the
  layout is lost. The kind stays `warning` for what is really dropped (comments, trademarks, other resources).
- **`dll.registrationMissing`** (still `warning`) is reported only when the import has no `registration.langId` (not
  given, not found in the registry) or `metadata.id` stays `und`; its message says what to set and that an installer
  otherwise takes the user's keyboard language. `klid`, `layoutId`, `layoutText`, `productCode` and the
  custom-language values are no longer listed: the installer and the rules give them to every layout, so there is
  nothing to act on. Nor is `dllName` (rule `dllName` names the file and the build reports it).
- **`dll.registration`** (a tool diagnostic of severity info, SPEC §17.1) says, when nothing is missing, where
  `langId` came from (`-langid` or the registry key, with `detail.registry`) and which `metadata.id` it gave.
- Reason: on a Windows import (LANGID and Layout Text from the registry) the old warning listed only values nobody
  sets by hand; a warning must ask for something. Compatibility: report entries only. A patch version.

**D299 (coordinator for the owner, 2026-12-02; changes D59 and D295 for pinned `modNumber` and `tables`). Pinned
`modNumber` and `tables` take new layers instead of cutting them.**
- **`modNumber`** (`targets/windows.md` §4): a pinned entry is kept as written. A state of the layers that the pin
  does not list (past its end, or `null`) gets a new column after the highest pinned column, in ascending state
  order; Alt-only states stay invalid (`windows.altOnlyLayer`). The build reports the added columns as
  `windowsDefault.modNumber`.
- **`tables`** (§7): a listed table keeps its rows, order and width. A listed row that now needs more columns than
  its table leaves it and is placed like an unlisted row, in a table of the rule after the listed tables, so
  Windows still searches the listed order first (wb §14); reported as `windowsDefault.tables`.
- `attributes` follow the cells as the rule computes them; a pinned `attributes` still wins
  (`windows.pinOverridesModel`). `windows.capsNotExpressible` and `windows.pinOverridesModel` therefore fire only
  for pins that contradict the layers, not for a layer or column the pin did not foresee.
- Reason: an import keeps Windows' own column and table order (D296), and adding a Shift+AltGr layer, Caps Lock
  AltGr layers or wider rows to it had to delete or hand-extend both pins. Compatibility: a file that built
  without `windows.capsNotExpressible` or `windows.pinOverridesModel` for these pins builds the same DLL, byte for
  byte; a file that reported them now builds the cells it cut. No schema change; a patch version.

**D300 (2026-12-02). A DLL name the installer cannot use is reported before the installer is built.** Found by
importing one of Windows' own layout DLLs: the file keeps its `dllName` (`kbdda`, `coverage/windows.md` §11 item
13), `validate` for Windows said nothing, and the installer built from it refused on the machine, because a file of
that name exists in the system folder and is not its own (`targets/windows-install.md` §4 step 2).
- **What a tool reports** (`targets/windows.md` §2, SPEC §17.1): when the resolved `dllName` (the file's, or rule
  `dllName`'s) is the name of a layout DLL that ships with Windows, an installer build and `validate` for target
  `windows` (which judges a file as an installer build does, D284) fail with an error; a bare DLL build warns, since
  such a DLL can still be wanted, for example to compare it with Windows' own file. A `dllName` in the file equal to
  the name of the Windows DLL or `.klc` file the layout was imported from (`metadata.provenance.source` without its
  extension) is a warning: where that layout is installed, its file has the name. Sources of other formats are named
  after a language, not a DLL, and are not compared. The message says to pick a new name of 1 to 8 characters and
  suggests one that is free (rule `dllName` on `metadata.id`, else on `metadata.name`).
- **Which names**: the reference specification says that Windows keeps its layout files in the system folder and that
  an installer never overwrites a file it does not own, but lists no names. yakbd uses the names of the files
  `kbd*.dll` in the system folder of a Windows 11 test machine (measured, recorded in the tool's `CLEAN-ROOM.md`). A
  name not in a tool's list may still be taken on another edition of Windows or by another program; the installer
  still refuses then.
- **A diagnostic, not a loss kind** (as D287, D290): yakbd's kind is `installer.dllNameTaken`. Nothing of the layout is
  lost, the 0.4 schema's kind list is closed, and accepting the error would only build an installer that cannot
  install. The way to remove it is to change `dllName`.
- Compatibility: no schema change; every valid file stays valid with the same meaning. A file whose `dllName` is a
  Windows name now fails `validate -target windows` and the installer build, which built an installer that could not
  install before. A patch version.

**D301 (2026-12-03; adds to D290). The warning for a missing `langId` says that leaving it out is a supported
choice.** Language models that followed the recipes to build an installer without `registration.langId`, as the
person asked, read the warning's suggested LANGID as something to fix and were tempted to set the value the person had
declined. The warning stays a warning at the same member (D290: the owner wants to be told what the installer
supplies), but its text now says first that the file is fine when the layout should install for whatever keyboard
language is active, and what the installer then does, and offers a value only as the way to fix the layout to one
language or to build a bare DLL (`targets/windows.md` §9, `targets/windows-install.md`, SPEC §17.1).
- Compatibility: wording only; no schema change, no file changes meaning. A patch version.

**D302 (2026-12-03). An output that names a form and has none to name picks the one the bound keys need.** A CLDR
XML export of a file with no `hardware.formId` and not exactly one form named `us`, so an ISO layout's
`IntlBackslash` had no place in it (`cldr.positionNotInForm`) although the same file built a Keyman LDML package on
`iso`. A form changes no Windows, macOS or Linux build (SPEC §6.2), and asking authors to add one only for this
export is boilerplate. Both outputs now use one rule: the smallest implied form holding the ISO, JIS and ABNT2 keys the
layout binds (`iso` when `IntlBackslash` is bound, `targets/keyman.md` §1 `form`). A file that names a form, or carries
exactly one, keeps it (SPEC §6.2, `forms` reference, RECIPES step 4).
- Compatibility: no schema change; files that exported before export the same, an ISO layout without a form now
  exports instead of failing. A patch version; yakbd before 0.7.2 keeps the old rule (COMPATIBILITY).

**D303 (owner, 2026-12-08; adds to D281). Format 0.5 is 0.4 with `targets.windows.indicatorIcon`.** The owner asked
for a taskbar icon for Windows layouts and chose a new minor version for it over `extensions` (which no build reads)
and over a change to 0.4 (frozen, `COMPATIBILITY.md`). 0.5 has its own `kbl` value (`"0.5"`), schema path
(`schema/0.5/kbl.schema.json`) and `$id`; `src/schema.ts` makes it by extending the three 0.4 objects on the path to the
new member (`Targets`, `TargetsWindows`, the file) and keeps their `$defs` names, so `schema/0.4/` stays byte for byte
as released and the two schemas differ only on that path and in `kbl`, `$id` and `title`. The rule between them
(SPEC §1.1): a file that uses a 0.5 member says `"0.5"`, a file that uses none may stay `"0.4"`, a 0.4 file becomes a
0.5 file by changing `kbl` and `$schema`, readers of 0.5 should read 0.4 too, and a writer keeps the version it was
given unless it adds a 0.5 member (a weaker form of the "lowest version" rule D281 dropped: no tool has to compute
versions, and files nobody gives an icon keep working with tools that read only 0.4). The documentation pages and LLM
files describe 0.5, marking the new member `Since: 0.5`; `schema/<version>/kbl.known-values.json` is written for each
version. The owner put 0.5 on `main` directly (not a branch), so `schema/latest/` moves to 0.5 when it is pushed.
- Compatibility: every 0.4 file stays valid with the same meaning; 0.5 adds one optional member.

**D304 (owner, 2026-12-08). `targets.windows.indicatorIcon` holds the icon as the bytes of a `.ico` file.** The
input indicator shows a layout's language abbreviation, which does not tell two layouts of one language apart; the
measurements of `targets/windows-vm-tests.md` VM-N1 to VM-N6 found that Windows 11 draws an icon instead when the
user's registry names one (`targets/windows-install.md` §7.2). The member is an object with `ico` (base64, RFC 4648
§4, as `targets.macos.icon.icns`, so that the file stays self-contained, SPEC §1) and `placement` (D305). The bytes
are a `.ico`, not a PNG: Windows refuses a PNG as the registered file (VM-N3), an `.ico` can carry a frame per
scaling, and an author who has drawn the frames by hand keeps them exactly. Problems of the icon are tool
diagnostics (`icon.invalid` error; `icon.sizesMissing`, `icon.notSquare`, `icon.small` warnings; SPEC §17.1), not loss
kinds: nothing of the layout is lost, and the kind list of the `onLoss` schema stays as in 0.4. The registration is
not documented by Microsoft, so the documents call the icon best effort: a Windows that stops reading the key shows
text, as without the member, and a failed write does not fail the install.
- Compatibility: new in 0.5; a 0.4 file with the member is invalid (unknown member).

**D305 (owner, 2026-12-08). `placement`: in the layout DLL by default, or a file of its own.** The owner asked for
the icon in the layout DLL by default and other sensible configurations where they help. `"dll"` puts the icon
groups into every build of the DLL and registers the DLL with index 0 (VM-N5: it shows and the layout still loads and
types; -1 is refused); nothing else is installed and the icon travels with the DLL. `"file"` installs a `.ico` of its
own: Windows opens the registered file at every switch, so a new icon written over it shows at once (VM-N4), while a
DLL in use is replaced only at a restart. Other places were left out: an `.exe` or a separate resource DLL adds a file
for no gain over `"file"`, and a path outside the installer's control would not survive uninstall. The default is a
plain value of the field, not a default rule (`targets/windows.md` §1): it chooses nothing a pin would have to write,
and a new rule would have needed a 0.5 copy of the `onLoss` kind list.
- Compatibility: new in 0.5.

**D306 (2026-12-08). The frame set is 16, 20, 24, 28, 32, 40, 48, 56, 64 and 80 pixels, without 256.** Windows draws
the icon at the small-icon size (16 to 40 px from 100 to 250 % scaling) from a frame of about twice that size, and
with this set it took exactly 32, 48, 48, 56, 64 and 80, predictable at every scaling; with the standard sizes up to
256 it took the 256 frame from 175 % on and shrank it six to nine times (VM-N2). Microsoft's guidance for input
method icons lists 16, 20, 24, 32, 40 and 48 with 32-bit alpha; the set keeps those and adds the sizes Windows takes
above 150 %. A file may hold any frames; a missing size is a warning (`icon.sizesMissing`), never an error.
- Compatibility: new in 0.5.

**D307 (owner, 2026-12-08). yakbd's converter reads only `.png` and `.ico`.** The owner asked that the editor and
the tool accept only those two and turn a PNG into a `.ico`, with an existing PNG-to-ICO converter as the reference
for quality. `yakbd icon` resamples a PNG with a Lanczos filter (a = 3) on premultiplied alpha, the method of that
reference, into the frame set of D306, each frame a 32-bit PNG image; a non-square image is centred on a transparent
square and a small one enlarged, each with a warning; a `.ico` is checked and kept byte for byte (`targets/windows.md`
§2.2). The converter is the tool's, informative here; the format holds only the `.ico` bytes.
- Compatibility: none (tool behaviour).

**D308 (owner, 2026-12-09; changes D54 and the `klc.notRepresentable` row of SPEC §17.3; adds to D281, D303). A `.klc`
export of a DLL import is written, with the warning `klc.importPinsDropped`; format 0.6 names the kind.** A layout
imported from a DLL pins `useTableA: false` and the order of the character tables (D54, D299); a `.klc` file holds
neither, and until now the export refused such a file with the error `klc.notRepresentable`, so an imported layout
could not be opened in MSKLC at all. The owner decided that the export must not refuse: losing those two pins is a
loss of data with a warning by default, and a way to handle it. Both cases leave `klc.notRepresentable` for a kind of
their own, `klc.importPinsDropped` (default `warning`): MSKLC adds its default keys where `useTableA: false` left them
out, and orders the tables itself; the keys of the source type as before. `klc.notRepresentable` stays an error for
the cases that would mean a different layout (D79 lone surrogate, D81 Caps Lock dead key, D93 Ctrl+Alt without
`altGr`, and the rest of its row). A file sets the new kind's policy in `onLoss` or `targets.klc.onLoss`; yakbd's
`convert` also takes `-accept KINDS` for one run.
- **Why a new minor version.** The kind list of `onLoss` is part of the schema, and the 0.4 and 0.5 schemas are frozen.
  `COMPATIBILITY.md` allows a loss kind to be added within a version, and the checker's `frozen` note allows the pin to
  move for one, so adding the kind to 0.4 and 0.5 was the alternative; it was not taken because it changes the bytes
  of two released schemas (a 0.4 schema change also waits for the owner, D303 chose a new minor version over it), and
  the owner's version rule makes a new feature a minor version. 0.6 is 0.5 with that one kind (SPEC §1.1);
  `src/schema.ts` extends each object on the path to `onLoss` and keeps their `$defs` names, so the 0.6 schema differs
  from the 0.5 one only in the kind list and in `kbl`, `$schema`, `$id` and `title`.
- Compatibility: every 0.4 and 0.5 file stays valid with the same meaning. What a tool reports does not depend on the
  version: a 0.4 or 0.5 file that a `.klc` export used to refuse is now written with the warning; such a file sets
  the policy with `klc.*` or `default` (or `-accept`), and a file that set `klc.notRepresentable` to `accept` to get
  through no longer needs to. Only naming the kind in `onLoss` needs `"kbl": "0.6"`.

**D309 (owner, 2026-12-09; adds to D286). `-langid auto`, and the candidates as data.** A DLL that the registry names
under several LANGIDs (`kbdus.dll`: seven KLIDs) gets no `langId` from the lookup, and `dll.registrationMissing` lists
the candidates. The owner kept that default (a warning, no guess) and asked for an opt-in that takes the first registration whose text is the plain layout name, and for the candidate
list in the report as data. The choice lives in the file: `targets.windows.registration.langId` (and `layoutText`) is
what any of these ways writes, and an author may set it there directly. yakbd's `convert -langid auto` takes, among the candidates, the lowest KLID whose
`Layout Text` is a plain layout name, without the " - " of the "<language> - <layout>" texts by which Windows names a
layout under another language (measured on Windows 11: `kbdus.dll` is "US" under `00000409`, "Chinese (Traditional) - US
Keyboard" under `00000404` and four more like it, and "Bulgarian (Latin)" under `00010402`, so it takes `0409`; the DLL
holds no string 1000, and its `FileDescription` "United States Keyboard Layout" matches no text), with its `layoutText`, and says which one in `dll.registration`; with no
such candidate, or no registry, nothing is taken and the warning says why. The candidates (KLID, LANGID, Layout Text)
are in the report's `detail.registry.candidates` (since D286), with `detail.registry.auto` when `-langid auto` chose. Tool behaviour:
the format is unchanged.

**D310 (2026-12-09; changes the suggestion of D300).** The name `installer.dllNameTaken` suggests comes first from
`kbd` and the `-t-k0-` name of `metadata.id` (`en-US-t-k0-usfo` gives `kbdusfo`), then, for a file imported from a
DLL or `.klc` file, from that file's name with a digit (`kbdus1`), and only then from `metadata.id` and
`metadata.name`. An import keeps the id of the layout it came from, so a name from that id (`enus` for a changed US
layout) named the old layout, not the new one. Tool behaviour.

**D311 (owner, 2026-12-09). Format 0.7: a valid file is never a dead end.** The owner's principle: with enough
configuration in the `.kbl.json` file, every build, export and conversion goes through, and every refusal says how
in the file and in the report. A survey of every refusal path found accepted kinds that still gave no output, kinds
that `onLoss` never reached, and messages without a way through. D312-D316 fix the format's side. 0.7 is 0.6 with the
three kinds of D315 and the default rule of D312, which an `onLoss` names only in a 0.7 file; `src/schema.ts` extends
the objects on the path to `onLoss` as 0.6 did, and the 0.7 schema also words the description of `extensions` by what
it holds (the 0.4-0.6 schemas are frozen). The rest applies to files of every version, like D308: the kinds and
default policies of §17.3 are one table, and each changed default turns a refusal into a refusal or into a build,
never a build into a refusal (`COMPATIBILITY.md`).

**D312 (2026-12-09, D311). No layers: build what the platform has, or say why not.** An accepted
`*.noHardwareLayers` builds the meaningful empty output: macOS the standard keys only (rule `standardKeys`), XKB a
symbols section with only its name and its registry entry, Android an overlay key character map with no keys (the
system's map types every key, as the Windows DLL of D89 holds only Table A's rows), ChromeOS an input method with no
key handlers (its `systemLayout` types), and Keyman route `ldml` takes route `kmn` instead, which types US English on
a hardware keyboard (`kmn.passThroughKeys`). The on-screen targets derive a touch layout from the hardware layers
(rule `touchFromHardware`); when no row is left, the layers hold the system row and the Backspace key.
`androidime.noTouchLayout` and `ios.noTouchLayout` mean a file with neither touch nor hardware layers and are fatal.
Writing a `.keyman-touch-layout` for a file without touch sets uses the same rule (`keymanDefault.touchFromHardware`,
`targets/keyman.md`), as the on-screen targets do. Two rules for tools (SPEC §17.1): an operation that fails reports
at least one entry of severity `error` (before, an accepted kind could end a build with no output and a report of
accepted entries only), and a check for a target (`validate -target`) reports what that target's build reports and
fails exactly when it fails.

**D313 (2026-12-09, D311). Five self-contradictions are fatal.** `general.longPressDefaultInvalid`,
`general.multiTapSelf`, `general.bindingOnModifier`, `general.touchBaseMissing` and `general.rowHeightsMismatch` had
the default `error`, so `onLoss` could seemingly lower them, but a tool refuses such a file while it reads it, before
any policy applies, and no target defines what a build of the contradiction would be. Each has a one-line fix in the
file, which §17.3 now states. Alternative not taken: resolve them under `onLoss` first, which would need a defined
output for every target.

**D314 (2026-12-09, D311). An import always writes the file.** An import's result is a file the person edits, and
every build of it checks it again, so an import writes the `.kbl.json` whenever the input holds a layout, with every
loss in the report: import kinds default to `warning` or lower (`dll.modifierDropped` was `error`), and a tool's
per-run acceptance applies to them too. `dll.architectureUnsupported` and `kmn.sourceMissing` are fatal: there is no
layout to write. The written file passes §19; where the input would break a rule there, the importer leaves the part
out or renames it, with a loss of its format's family. The policy of §17.2 also applies to the kinds found while a
file is read (§19), which tools had left at their defaults.

**D315 (2026-12-09, D311). Loss kinds for what a valid file can hit.** Three refusals of valid files were tool
diagnostics, which `onLoss` cannot move: two named positions filling one Windows key-name entry (yakbd's
`kbl.keyNameShared`, D291), two keys of a `targets.windows.strings` member naming one LANGID in different case, and a
pinned `targets.androidime.packageName` with a Java or Kotlin keyword segment. They become the loss kinds
`windows.keyNameShared`, `windows.stringKeyDuplicate` and `androidime.nameInvalid` (error), each with a defined
accepted output (the name of position `45`; the first key in file order; the default rule's package name).
More than 15 Windows columns needs no new kind: `windows.tooManyColumns` accepted now gives `SHFT_INVALID` to the states
past the 15th column, so no later check of the tables refuses the build. `macos.malformed` and `xkb.malformed` stay:
tools report them for unreadable input, as for `dll.malformed` (the text of `xkb.malformed` no longer names a
registry file, which no importer reads).

**D316 (2026-12-09, D311). The way through, in the text and in the report.** Every kind of §17.3 whose default is
`error` says, in its row, how the file gets through ("In the file:") and what a build writes when it is accepted
("Accepted:"). An accepted kind never writes broken output: either correct output, or the part concerned is left out
(`macos.keyCodeDuplicate` and the Android key-code and scan-code duplicates leave the second position out,
`macos.stateNameDuplicate` renames the later state by rule `stateName`, `xkb.tooManyLevels` takes the best stock
type, `android.nameInvalid` the default name, an accepted `windows.deadCharacterInvalid` makes the dead key type its
spacing text, and an accepted `windows.registrationInvalid` leaves a `klid` that does not fit `langId` to the installer). A tool's message for
such an entry names the member and `onLoss`, and yakbd's report file holds the same text in `detail.inFile`, an
addition that keeps the report's format number.

**D317 (2026-12-09, D311). Control keys outside the form are left to the system in CLDR XML.** A plain layout binds
Backspace, Tab, Enter and Escape to their control characters, and no CLDR form has a place for those positions, so
writing CLDR XML reported `cldr.positionNotInForm` (error) for nearly every layout: a valid file needed an `onLoss`
to convert at all. Such a binding (one control character, U+0000–U+001F or U+007F, on a position outside the form's
rows) is now the loss kind `cldr.controlKeyLeftOut` (accept, one entry listing the positions), as
`keyman.controlKeyLeftOut` already does for Keyman: a CLDR keyboard leaves those keys to the system. The binding is
carried in the `special` element with `carryInSpecial`, as before, or left out. Other bindings outside the form stay
`cldr.positionNotInForm`. The kind is part of 0.7 (before its release). Measured with the CLDR writer of yakbd: with
`carryInSpecial` an accepted `cldr.customModifierDropped` brings the layers back on reading the XML, without it they
are left out, as §17.3 says; on Keyman route `ldml` the kinds of the CLDR writer resolve under `targets.keyman`.

**D318 (2026-12-09, D311, D312; changes D284 and D290 for `validate`). A Windows check agrees with the DLL build;
pinned columns past the 15th.** `validate` for target `windows` judged a file as an installer build (D284): a file
without `registration.langId` was valid, with the warning of D290, while `yakbd compile` refused it with
`windows.langIdMissing`. A check must fail exactly when the build would (D312), so `validate` for target `windows`
now reports `windows.langIdMissing` as a DLL build does; its message says that an installer chooses the LANGID at
install time. Accepted in `onLoss`, the file is valid, and the rest is judged as an installer, as before. The
installer build is unchanged (no `langId` needed, the warning of D290). Second: a pinned `modNumber` gives a state it
does not list a new column (D299) only while a column is left; a state that would get a column past the 15th stays
`SHFT_INVALID` and is `windows.tooManyColumns`. So the file `pin` writes after an accepted `windows.tooManyColumns`
(D315) rebuilds with that kind again and without a `windowsDefault.modNumber` entry. The accepted orders of
`windows.stringKeyDuplicate` (D315) and `macos.stateNameDuplicate` (D316) are code-point orders of keys and dead-key
ids; "file order" in their earlier text was wrong (Go maps keep no file order).

**D319 (2026-12-09, D311). Six integers get a maximum in 0.7.** `metadata.provenance.cldrConformsTo`,
`targets.cldr.conformsTo`, a test keystroke's `longPress` and `tapCount`, and `type` and `subType` of
`targets.windows.dispatcher.tables` had only a minimum, so a schema-valid file could hold a number no program holds
(`99999999999999999999`), and a reader failed on it after the schema had passed. In 0.7 they have a maximum: 999 for
the two CLDR versions (CLDR is at 49), `longPress` (an index into a long-press list) and `tapCount`, and 4294967295
for the two dispatcher numbers (`dwType` and `dwSubType` are unsigned 32-bit, as `keyboardType` already says), so the
schema refuses such a value with a message that names the member. The earlier schemas are frozen and keep no maximum:
a 0.4, 0.5 or 0.6 file with a larger value stays valid against its own schema and becomes a 0.7 file only with the
value within the maximum. The 0.7 schema differs from the 0.6 one in these six maxima and their descriptions (part of
0.7, before its release).

**D320 (2026-12-09, D311 decision 3). Imports write what the format holds where they refused the whole file.** Three
import refusals remained where the input still holds a usable layout: a CLDR file with a second hardware
`<layers>` element, a CLDR value this format refuses (such as an id longer than the 64 characters of §2.5), and
kbdgen YAML outside the subset the importer reads. Each now gives the file, with the rest reported as a
warning: `cldr.layerSetDropped` (the first hardware `<layers>` is kept, the others are left out; a `.kbl.json` file
has one hardware layer set, §9.1), `cldr.idShortened` (the id becomes its first 55 characters, `-` and the first 8
hex digits of the SHA-256 of its UTF-8 bytes in every id attribute of the keyboard file, so the layout means what it
meant; `-` keeps it an XML name token),
`cldr.valueDropped` (any other value the schema refuses is left out, the deepest first, until the layout is valid)
and `kbdgen.entrySkipped` (the mapping entry or sequence item holding YAML outside the subset is left out with the
lines indented under it). They stay hard only where nothing usable remains: a CLDR file whose remaining parts refer
to a part left out (`cldr.xml.invalid`), and YAML that is not valid (tab indentation, an indentation that fits no
node, a duplicate key, several documents: `kbdgen.malformed`). The four kinds are part of 0.7 (before its release).

**D321 (owner, 2026-12-09; changes D318 for `validate`, adds to D284 and D290). `windows.langIdMissing` is a warning
by default; a DLL build still refuses.** Owner: "Warning by default". `validate` for target `windows` judges a file as
an installer build (D284), and an installer builds without `registration.langId`: it chooses the LANGID at install
time. Under D318 `validate` failed such a file although the installer, the usual Windows output, builds it. Now the
default policy of `windows.langIdMissing` (SPEC §17.3) is `warning`: `validate` reports the warning, whose message
says that a bare DLL build needs `langId` and that an installer chooses the language at install time, so `validate`
agrees with the installer (D312). A bare DLL has no LANGID to file its strings under and no installer to choose one,
so a DLL build (`yakbd compile -target windows`) takes the kind as `error` when no `onLoss` policy applies to it
(step 5 of SPEC §17.2); its message names `targets.windows.registration.langId`. Every policy the file names still
wins, in the order of §17.2: `"windows.langIdMissing": "error"` (or `windows.*`, or a `default` of `error`) makes
`validate` fail as the DLL build does, which is D318's behaviour; `"accept"` or `"warning"` lets a DLL build write
its strings under `0000`, as before. A text change of 0.7 (`v0.7.1`): the schema is byte for byte that of 0.7.0, no
file that built is refused, and the DLL build is unchanged for every file.

**D322 (owner, 2026-12-13). Format 0.8: new members of `targets`.** The next targets (programmable keyboards and
the keyboard-analysis files) add members to `targets` and loss kinds of their own, which no 0.7 file may hold: a new
minor version. 0.8 is 0.7 plus those members and kinds; `schema/0.4/` to `schema/0.7/` stay byte for byte as
released, and a 0.7 file becomes a 0.8 file by changing `kbl` and `$schema`. In `src/schema.ts` 0.8 extends
every object on a path to `onLoss` as 0.6 and 0.7 did (`lossKinds08`, `OnLoss08`, `Targets08`), so their `$defs`
names stay. The members and kinds follow in their own decisions.

**D323 (owner, 2026-12-13: route A). The host table `targets.hostLayout`.** A programmable keyboard (QMK, VIA,
Vial) and Kanata send keys, not characters; the character a key types is decided by the keyboard layout the host
has selected. Route A: the file holds, per character, the host key and modifiers that type it under one named host
layout (`targets.hostLayout`, SPEC §16.12), and a build sends that press. The table is in the file (SPEC §1,
self-contained; no YAKBD catalogue of host layouts); a tool fills it from a layout file of the host the user gives
(`.klc`, layout DLL, `.keylayout`, XKB). Host keys are named by W3C code values, the format's names for physical keys,
so each target turns them into its own spelling through its position table; they are keys of the host, not positions
of the file, and need no `positions` entry. One press per character: dead-key sequences and multi-key presses are
left out, and a character without an entry is a loss of the target (`qmk.characterNotTypable`,
`kanata.characterNotTypable`, error; accepted: the binding is left out). One table serves both targets (the owner asked
for the Kanata target to reuse it). Route B, QMK's Unicode keycodes, is not part of 0.8.

**D324 (owner, 2026-12-13). The target `qmk`: `keymap.json`, VIA and Vial from one member.** The three files are one
firmware keymap for one board, differing only in how the board is named (layout macro and key order; USB ids and
switch matrix) and in spelling; one target with one loss family, `qmk.*`, and one rule index serves all three,
with the formats `qmk`, `via` and `vial` of SPEC §16.11. The board (`keyboard`, `layout`, `keys`) has no default in a
build (`qmk.boardMissing`, fatal: nothing says which board key is which position); a tool fills it from `info.json`
with rule `positions`, a fixed six-row assignment by key rows that is knowingly wrong for most non-ANSI boards and is
reported key by key. Rules for the rest are one line each: base-layer keys the layout leaves alone keep their own
keycode (rule `keycode`), modifiers reach the host unless `layers` builds a layer for a modifier state (rule
`layers`: none), and every modifier state not built is reported (`qmk.stateFromHost`, warning). A press with AltGr
uses right-hand wrappers for every modifier, as a QMK keycode holds modifiers of one side only. VIA's
`vendorProductId`, matrix order and VIA/Vial spellings, Vial's 64-bit `uid` (held as a decimal string) and its other
members follow their applications' files (`targets/qmk.md` §6). VIA and Vial are written only; both are checked
against their file formats, as no simulator exists (owner, 2026-12-13).

**D325 (owner, 2026-12-13). The target `kanata`.** Kanata remaps keys on the host with the same host table: `defsrc`
holds the positions the layout remaps (in a fixed order, not a rule: the order changes nothing), the base layer sends host presses as chords (`RA-e`), and
`layers` builds layers as in `qmk`. Its own target and family (`kanata.*`) because its file, key names and options are
its own; its rules and kinds mirror those of `qmk` where the behaviour is the same. There is no importer: a Kanata file
is a program of actions, not a table of characters.

**D326 (2026-12-13). Import of `keymap.json`.** `convert` from `qmk` reads a `keymap.json` with the board and the host
table of a `.kbl.json` given with it, and writes a 0.8 file with one hardware layer for the empty modifier state: a
base-layer keycode that is a host press becomes a binding of that character, the keycode of rule `keycode` and
`KC_NO`/`KC_TRNS` no binding, anything else no binding (`qmk.keycodeNotImported`); other layers are left out
(`qmk.layerNotImported`), as nothing in a keymap says which modifier state a layer serves. `metadata.provenance.format`
gains the value `qmk` (0.8).
**D327 (owner, 2026-12-13). `.dof` and the akl.gg layout `.jsonc` are conversion formats with targets of
their own.** Two layout files of the alternative-layout community are read and written: `.dof` (libdof's JSON:
layers of characters on a board, fingering, magic keys) and the layout `.jsonc` that akl.gg downloads and imports
(rows of characters, thumbs, a finger map, magic rules). Files only: no tool talks to akl.gg or akldb.org. Both
follow the pattern of a target (D16, D109): `targets.dof` and `targets.akl` hold what has no other home (the dof
board, anchor, named fingering and languages; the akl board) and a pin of each position's cell; `targets/dof.md` and
`targets/akl.md` hold the default rules (`board`, `cells`, `finger`, and for dof `layerNames`), reported as
`dofDefault.<rule>` and `aklDefault.<rule>`; position tables map cells to positions (dof: one per board, `ansi`,
`iso`, and the ortho one for `ortho`, `colstag` and every other board; akl: one for the rows of `layout.fingers`;
thumbs are `ThumbLeft<n>`/`ThumbRight<n>`, ids of their own), and an import reads cells through the same tables, so
a file written from an import gives the same cells. The loss kinds `dof.*` and `akl.*` are warnings (imports, D314;
exports, as kbdgen's), except the fatal `malformed`. A `.dof` file without a `shift` layer gets the one libdof's
README describes (US QWERTY pairs, letters upper-cased); libdof's code differs for `7`, `8` and `<`, and the README
wins because it is the format's description. An akl.gg file has no layer but its base; its import writes the same
implied `shift` layer, so the layout types capitals on every target (a choice of this format: akl.gg analyses lower
case only), and its export leaves out a `shift` layer equal to it without a report. Magic and repeat keys need no new member: a magic key is a key that
outputs a marker, and its rules are transforms of one group (`coverage/dof.md` §4), so a CLDR or Keyman build types
them too; akl.gg's magic rules are plain transforms (its magic key types a character that the rule replaces).
Combos (keys pressed together) have no home in the format and are reported (`dof.comboDropped`, `akl.comboDropped`).
The position tables and finger columns are this repository's own; the fixtures (`testdata/formats/`) are made-up
layouts, since no licence was found for akl.gg's layout data.

**D328 (2026-12-13). Three members outside `targets` in 0.8: `positions.<p>.finger`, `metadata.year`,
`metadata.url`, and the provenance formats `dof` and `akl`.** The finger of a key is part of both formats and of
neither alone, so it lives on the position (ten values, `LP` to `RP`, the digits `0` to `9` of both formats), where
either conversion reads and writes it and an editor can show it; it changes no build. The year and the link of a
`.dof` are facts about the layout, so they are metadata like `version` and `description`, and outputs without a
field for them report `general.metadataDropped`. These widen D322 ("new members of `targets`"): 0.8 is 0.7 plus
those members, these three and the two formats, and a 0.7 file still becomes a 0.8 file by changing `kbl` and
`$schema`.

**D329 (2026-12-13). Vial's `.vil` has no `macro` member; `qmk.matrixMissing` also for a place outside
`targets.qmk.matrix`.** Vial's own loader, run on a simulated board with macros, replaced the board's macros with
the file's list when `macro` was an empty list, and kept them when the member was absent; the other empty lists left
the board's entries alone and the protocol values were not read (Q22). So the `.vil` leaves `macro` out, as the VIA
file leaves `macros` out (D324). A key whose `matrix` place lies outside a given `targets.qmk.matrix` has no place in
a VIA or Vial file just as a key without `matrix` has none, so it is the same fatal kind with the same way through
the file (the board's size, or the key's place). Changes D324 and `targets/qmk.md` §6 before 0.8 is released.

**D330 (2026-12-13). A thumb that types a space imports as the position `Space`.** Many alternative layouts put
space on a thumb key, and the thumb positions of `.dof` and akl.gg (`ThumbLeft<n>`, `ThumbRight<n>`) have no key on
Windows, macOS or XKB, so every such import lost space until the file was given pins. Rule `cells` of
`targets/dof.md` and `targets/akl.md` now reads, on import, the first thumb cell whose base key types a space (dof:
`ThumbLeft1` to `ThumbLeft3`, then `ThumbRight1` to `ThumbRight3`, the `main` layer; akl.gg: `leftThumb` then
`rightThumb`, left to right) as the position `Space` (scan code 39), and pins it in `targets.dof.keys.Space` or
`targets.akl.keys.Space`, so writing the file back gives the same cell. One fixed rule, reported as
`dofDefault.cells` or `aklDefault.cells`; a second space thumb keeps its thumb id. Schema unchanged; the examples
`dof-lyng` and `akl-lyng` change with it (before 0.8 is released).

**D331 (2026-12-13). Finger of a cell without a table position; `metadata.id` is reported dropped.** Rule `finger`
of `targets/dof.md` and `targets/akl.md` gave no finger for a cell that the position table does not list (a pinned
position, `DofR<r>C<c>`, `Akl<Row><n>`), which a fingering written cell by cell or a `fingermap` must still fill: such
a cell takes `LI` when its column is less than half the length of its written row (rounded up), `RI` otherwise, a
one-line rule that is right for a split keyboard's halves and knowingly wrong elsewhere. Neither format has an id,
so a conversion to `dof` or `akl` lists `metadata.id` in `general.metadataDropped`, as `coverage/dof.md` already
said. Schema unchanged.

**D332 (2026-12-13). Filling `targets.qmk.keys` from a board may add positions.** Rule `positions` of
`targets/qmk.md` §3 gives board keys positions the file may not have (a 60 % board's F-row keys on a file without
them). A tool that fills `keys` from an `info.json` adds each such position to `positions` (no scan code), so the
file stays valid (SPEC §19 item 1), and reports each added position; it never removes one. Schema unchanged.

**D333 (2026-12-13). `Space` is written to a thumb, the counterpart of D330.** With D330 alone, a layout imported
from a `.dof` file with a space thumb lost its space when written as an akl.gg file (and the reverse): the pin D330
writes belongs to one format, and `Space` has no cell in the akl.gg table or the ortho table. Rule `cells` of both
formats now writes a `Space` without a pin or table cell to the first thumb cell, in D330's order, that no other
written position has: in a `.dof` file whose board uses the ortho table, the cells of `ThumbLeft1` to `ThumbLeft3`,
then `ThumbRight1` to `ThumbRight3`; in an akl.gg file, `leftThumb` from column 0. D330 reads that cell back as
`Space`, so `dof` -> `.kbl.json` -> `akl` and the reverse keep the space with no pins. Reported in
`dofDefault.cells` / `aklDefault.cells`; a pin or a table cell (`ansi`, `iso`) still wins. Changes D330 before 0.8
is released; schema and examples unchanged.

**D334 (2026-12-13). 0.12 is a reset; 0.4 to 0.8 are withdrawn.** D335 changes what every existing file means: a
0.8 file builds for every target, a 0.12 file only for the outputs it adds. A file cannot mean both, so 0.12 is not
a minor version on top of 0.8 but a reset, as 0.4 was (D281): a reader of 0.12 does not read 0.4 to 0.8, there is no
conversion tool, and the schemas, tags and releases of 0.4 to 0.8 are removed once 0.12 is released (a file is
brought over by hand, `RECIPES.md`). The number 0.12 is that of the tools that read it, so the format, the tool and
the editor share one number; 0.9 to 0.11 are not used as format versions. `src/schema.ts` writes one version,
`schema/0.12/` is the only schema path, and the promises of `COMPATIBILITY.md` start again from 0.12; those about
1.0 are unchanged.

**D335 (2026-12-13). An output is built only when the file adds it.** The core (§4 to §15) defines a layout; each
member of `targets` is an output, a translation of that core into one format, with what it loses reported (§17).
A file says which translations it is for by adding their members; `{}` adds one with its default rules. A build, a
conversion that writes a format, a check for one target and a pin for an output whose member is absent are refused
with the new fatal kind `target.notAdded` (family `target`), whose message names the member to add (`detail.member`);
no `onLoss` lowers it, as the way through is in the file. A build or check that names no target uses the file's only
added build target; with none it is `target.notAdded`, with several the target must be named. Before, every target
could be built from every file, and a person could not tell from a file which builds its author meant or checked.

**D336 (2026-12-13). One member per output; `targets` holds outputs only.** The members of `targets` are `windows`,
`klc`, `cldr`, `macos`, `xkb`, `android`, `androidime`, `ios`, `chromeos`, `keyman`, `qmk`, `via`, `vial`, `kanata`,
`dof`, `akl` and `kbdgen`, one per output (D335 needs a member to add):
- `targets.qmk.via` and `targets.qmk.vial` become `targets.via` and `targets.vial`; their members are unchanged, the
  VIA ids optional in the schema (a VIA output without both is `qmk.viaIdMissing`, fatal, as before). The board and
  the layers stay in `targets.qmk`, which the VIA and Vial outputs read: they are one board's data, and writing them
  three times would let them differ. VIA and Vial report the families `qmk` and `qmkDefault`, so no kind changes.
- `targets.kbdgen` is new: `android.packageId`, `macos.packageId`, `macos.bundleName`, `macos.version`, `onLoss`,
  the bundle data that `coverage/kbdgen.md` §5 left without a home in the file. It has no default rules.
- `targets.hostLayout` becomes the top-level `hostLayout` (`$defs` `HostLayout`): it is no output but data that the
  `qmk`, `via`, `vial` and `kanata` outputs read, and a member of `targets` would be one.
Each output's section (SPEC §16) names the other sections it reads when present.

**D337 (2026-12-13). Data that only one output reads is in that output's member.** Checked for every member of the
core (§4 to §15):
- Moved: `positions.<p>.name` to `targets.windows.keys.<p>.name` (only the Windows key-name tables and `.klc`
  `KEYNAME` read it, D291); `metadata.year` and `metadata.url` to `targets.dof.year` and `targets.dof.link` (only
  `.dof` reads them, D328).
- Kept, each read by more than one output: `positions.<p>.scanCode` (Windows, `.klc`, CLDR forms, Keyman LDML);
  `positions.<p>.finger` (`.dof` and akl.gg); `metadata.localizedNames` (`.klc`, macOS, kbdgen); `metadata.copyright`
  (Windows, Keyman, `.kmn`, kbdgen); `metadata.organization` (Windows, kbdgen); `settings.deviceClass` (kbdgen,
  Keyman); `forms` and `hardware.formId` (CLDR, Keyman LDML, the editor's drawing); the core's text rules (CodeUnits,
  `capsLockOffBy`, `bidiMarks`, §14), which define what the layout types and so every output; `metadata.description`
  and `metadata.provenance`, which describe the file; `cldrSpecial` and `extensions` (§18), which are not outputs.
- Kept in an output that others read: the board of `targets.qmk` (D336).

**D338 (2026-12-13). An import adds the member of its source format.** A conversion that writes `.kbl.json` adds
the member of the format it read and no other (SPEC §16, the last column of its table): `dll` adds `windows`; `klc`
adds `windows` and `klc`; `cldr`, `keylayout`, `xkb`, `kcm`, `kbdgen`, `qmk`, `dof` and `akl` add `cldr`, `macos`,
`xkb`, `android`, `kbdgen`, `qmk`, `dof` and `akl`; `kmn`, `keymantouch` and `kps` add `keyman`. The imported file
then builds or writes the format it came from, and any other output is added by the person (D335). What the source
holds for that format goes into that member, the rest into the core or into the report.

**D339 (2026-12-14). 0.12 is re-issued in `v0.12.1` with reworded descriptions; `v0.12.0` is withdrawn.** The
owner asked for plainer field descriptions in the schema. They are part of the released file, so 0.12 is re-issued
as the patch release `v0.12.1`: only the `description` strings of `schema/0.12/kbl.schema.json` are reworded, and
every other byte of the file is the same, so validation is unchanged and a valid 0.12 file stays valid with the same
meaning. `kbl` stays `"0.12"` and the `$id` and schema path stay the same. The `doc` texts of `src/schema.ts`, from
which most of `reference/` is generated, are reworded the same way; normative text keeps its meaning. `frozen` in
`tools/check` pins the new hash. The `v0.12.0` release and tag are deleted, because their schema file is no longer
the one its `$id` serves. From `v0.12.1` on, the specification's tags and releases are never moved or deleted.

**D340 (owner, 2026-12-20). Format 0.13: 0.12 with the output `targets.keyd`.** The owner asked for keyd, a Linux
daemon that remaps keys below the display server and works under X11, Wayland and the text console, as a target
beside XKB. Its member and loss kinds are new, so no 0.12 file may hold them: a new minor version, made as 0.8 was
(D322). `schema/0.12/` stays byte for byte as released (its `frozen` pin stays); a 0.12 file becomes a 0.13 file by
changing `kbl` and `$schema`. `src/schema.ts` extends copies of the objects on each path to a new member or to an
`onLoss` (whose kind list grows), with `since: "0.13"` on the new members, so their `$defs` names stay. A tool of 0.13
reads 0.12 and 0.13. It writes new files and imports as 0.13. It writes a 0.12 file it changes back as 0.12, unless
the change adds something new in 0.13; then it writes 0.13 and says so. The examples move to 0.13; the 0.12 schema
cases stay, and 0.13 gets its own. The member, its rules and kinds follow in D341 to D346.

**D341 (owner, 2026-12-20). The target `keyd`: one route, five rules, and the format `keyd`.** keyd sends keys
through a virtual keyboard and types a character in one of two ways: an ASCII character as the US key that types it,
any other as its own compose sequence (`<Cancel>` and three base-36 digits), which types where the display server's
layout is US and its input method reads keyd's compose file (measured with keyd v2.6.0's test harness). That is the
one character route of 0.13; there is no host-layout mode, as the QMK and Kanata targets have, so keyd needs no
`hostLayout`. `targets.keyd` (SPEC §16.20) holds what only the keyd output reads, each member with one fixed rule:
`ids` (the `[ids]` lines, default `*`; keyd checks none of them, so the schema does), `name` (the layout section and
section prefix, default the slug of `metadata.id` with `_`, at most 15 characters so the longest composite section
stays within keyd's 64, never one of keyd's own layer names), `keys.<p>.name` (the position table
`targets/keyd-default-keyname.tsv`, keyd's names joined to the XKB table by evdev code, the punctuation keys by their
alternative names so no line begins with `[` or `#`), `capsLock` (below) and `deadKeys` (D344). Every default is
reported as `keydDefault.<rule>`. `metadata.provenance.format` gains `keyd` (an import of a `.conf` or a snippet),
as D326 and D328 added theirs. The host's Caps Lock capitalises the ASCII letters keyd sends and breaks its sequences
for other characters (measured: a sequence with a letter types nothing, one of digits types the lower case). So
`capsLock` `layer`, a keyd layer toggled by Caps Lock that holds the file's Caps Lock outputs, is the default
whenever an output has a character U+0080 or above or Caps Lock does more than swap the case of ASCII letters.
Otherwise `host` leaves Caps Lock to the host. A pinned `host` that the file contradicts reports
`keyd.capsLockFromHost`.

**D342 (2026-12-20). The `.conf` shape, and why every modifier section holds every position.** The file has the
shape of keyd's shipped layouts: `[<n>:layout]`, `[<n>_shift:S]`, `[<n>_altgr:G]` and `[<n>_altgr+<n>_shift]`, with
the fixed entries `shift = layer(…)`, `altgr = layer(…)` and, for the Caps Lock layer, `capslock = toggle(<n>_caps)`,
then the dead-key sections, then the caps sections (`targets/keyd.md` §3). keyd looks a key up in the composite
with the most layers that holds it, else in the layer activated last that holds it, and sends the value with the
modifiers of the active layers held (keyd's `src/keyboard.c`). A key a section leaves out therefore types the value
of a section below with Shift or AltGr held: garbage for a Unicode sequence with Shift (`#A` for `ö`), Alt+key for a
Shift+AltGr key (measured; 7 to 23 of 49 Shift+AltGr cells of keyd's own snippets type no text). So the layout,
Shift, AltGr and Shift+AltGr sections hold every written position, `noop` where the file gives nothing. The caps
sections hold no modifier, so they hold only the positions whose output Caps Lock changes (falling through to the
section without Caps Lock is exact, measured). The section order is part of the rule, because keyd breaks a tie of
equal composites by the order of the file.

**D343 (2026-12-20). Characters: keyd v2.6.0's table, and the compose lines the layout needs.** The characters keyd
can send are the code points U+0081 and above that its `data/unicode.txt` (UnicodeData 14.0) names on a line of
their own; U+0080 has index 0, which keyd reads as not found, and a range written as first and last line has only
those two. A character outside drops silently in keyd (measured: `keyd check` passes, nothing is sent), so the build
reports it (`keyd.characterNotTypable`, error; accepted: `noop`). Several characters are a `macro()` with one token
per character, which types every printable ASCII character, `(` and `)` included (measured). The build writes, as a
second file, only the lines of keyd's compose file for the characters the `.conf` sends (measured to type the same
as the whole file, which keyd's manual reports GTK4 to crash on). The table and those lines are keyd's data (MIT):
this repository states the rule and copies no line of it; a tool carries the table with keyd's licence notice. A
keyd version with another table sends other sequences, so the lines belong to the version they were made for. The
requirements (US display layout, compose lines read, nothing on the text console) are reported once per build
(`keyd.unicodeNeedsCompose`).

**D344 (2026-12-20). Dead keys as `oneshot` layers.** A dead key D is a plain section `[<n>_d<i>]` reached by
`oneshot()`, numbered in the order of `targets.keyd.deadKeys` (default: every dead key a binding types or a result
chains to, in code-point order of the ids, so the section names never depend on ids that keyd may not accept). An
entry is written on every position that types its base in that state: the base state in D's section, Shift in the
composite `[<n>_d<i>+<n>_shift]`, AltGr and Shift+AltGr in two more composites when a base or D itself is typed with
AltGr. Each composite also holds the other positions of D's section with their output in its state, so Shift held
before the dead key types no garbage (measured without it: `@P` for `Á`). keyd's behaviour without an entry is not
SPEC §14.2's `noMatch`: the key types alone (the spacing is lost, as `emitText`), the dead key again stays pending,
another dead key becomes pending, and after a chained result the outer layer still answers (measured). The build
reports it once (`keyd.deadKeyFallback`, warning) instead of writing a `macro()` per key, which would spend keyd's
256 macros. With the Caps Lock layer on, a pending dead key composes as though Caps Lock were off (measured), since
composites for every dead key and caps state would leave room for two or three dead keys; reported as
`keyd.deadKeyCapsLock`.

**D345 (2026-12-20). keyd's limits are kinds with a way through in the file.** keyd gives a configuration 26 layers
of its own (32 less the six it adds), 256 macros (each value with a character U+0080 or above and each `macro()`,
repeats included), macros of 256 keys and 512 bytes, 32 sections, 4096 lines and 64 KiB; over a limit `keyd check`
fails, or keyd stops on an assertion (measured). The build never writes such a file. `keyd.tooManyLayers`
and `keyd.tooManyMacros` are errors whose way through is fewer dead keys in `deadKeys` or `capsLock` `host`, and
whose accepted form leaves the last dead keys unbuilt or the last macros `noop`; `keyd.outputTooLong` makes one
entry `noop`; `keyd.fileTooLarge` is fatal, because no part can be left out by a fixed rule. 32 sections cannot be passed: 26
layers (the layout section is one of them), `[ids]` and `[global]` make 28.

**D346 (2026-12-20). Import of keyd files.** `convert -from keyd` reads a configuration or one of keyd's layout
snippets (no `[ids]`): the layout section, its Shift, AltGr and Shift+AltGr sections, a Caps Lock section reached by
`toggle()` and the dead keys reached by `oneshot()` become the core, what keyd types where a section leaves a key out
included (the US characters of the layout section, the US Shift pairs, `coverage/keyd.md` §3); everything else
(other layers, overloads, chords, keys with modifiers, aliases, includes, other globals) is reported by kind and kept
nowhere, and the import always writes the file (D314). It adds `targets.keyd` only (D338), with `ids`, `name`,
`capsLock` and `deadKeys` as read, so the file writes the same sections back. keyd's snippets carry no licence line of their own and
appear to be dumps of X layouts (their history suggests so but does not say so), so none is copied into this repository or used as a fixture
(`CLEAN-ROOM.md`).

**D347 (2026-12-20). Import: a Shift+AltGr key the composite leaves out, and AltGr keys keyd sends with Alt.**
Corrects the Shift+AltGr rule of D346 (`coverage/keyd.md` §3). When the AltGr section holds a key with an ASCII
value *c*, and neither the Shift section nor the composite holds it, keyd sends *c* with Shift still held in both
press orders (measured on keyd's `es` snippet: AltGr `[ = [` with Shift types `{`). The import therefore binds the
US Shift character of the key keyd sends for *c*, or *c* itself when *c* already needs Shift, in `altgrShift`; it
bound *c* before, and the written file then typed `[` where keyd's file typed `{`. A key the AltGr section leaves
out is sent with right Alt held: Alt+key for an ASCII base value, the compose sequence with Alt held for a value
U+0080 and above (measured). libxkbcommon and Qt type that character; GTK 3 and 4 pass the keys on as Alt shortcuts
(read in their source, not run). No value types the same in every program, so the import keeps the key unbound and
the build keeps writing `noop` there (D342).
