# Compatibility of `.kbl.json` 0.x

The format is released as **0.4** (tag `v0.4.0`): Windows, macOS, Linux XKB, Android, iOS, ChromeOS and Keyman
targets and touch geometry. **0.5** (tag `v0.5.0`) is 0.4 with one more member, **0.6** (tag `v0.6.0`) is 0.5 with one more loss kind, **0.7** (tag `v0.7.0`) is 0.6 with eight more loss kinds, one more default rule and six integer maxima, and **0.8** (tag `v0.8.0`) is 0.7 with new `targets` members and their loss kinds: QMK, VIA, Vial, Kanata, `.dof` and akl.gg, plus fingers, a year and a URL (below). It is complete enough to implement and to write layouts in, and it is not frozen. This
page says what you can rely on before 1.0.

## 0.4 is a reset

0.4 replaces the previews 0.1, 0.2 and 0.3, which are withdrawn: their schemas, tags and releases are gone, and a
reader of 0.4 does not read them (D281). Nothing else changed: **0.4 has the shapes of 0.3** (members,
targets, loss kinds, default rules, position tables), apart from seven checks that now follow `SPEC.md` (D282). So:

- **A 0.1, 0.2 or 0.3 file becomes a 0.4 file by changing `"kbl"` to `"0.4"` and `"$schema"` to
  `https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json`,** unless it relied on one of these lax checks,
  which 0.4 tightens to what `SPEC.md` says (D282):
  - a part of a Windows four-part version (`versionInfo.fileVersion`, `versionInfo.productVersion`) is at most 65535;
  - a VK name (`targets.windows`) is written without the `VK_` prefix, as SPEC §16.1 says (`OEM_1`, not `VK_OEM_1`);
  - the keys of `targets.windows.deadKeys`, `targets.macos.deadKeys` and `targets.xkb.deadKeys` are DeadKeyIds (1–64
    characters, no blank, no comma);
  - `targets.chromeos.version`: each part at most 65535 and not every part 0;
  - `targets.keyman.languages` names each tag once;
  - `targets.android.deadKeys.<id>.accent` is one of the 28 accents of `targets/android.md` §4 (it was any character
    of U+0300–U+0335 or U+0340–U+0343);
  - the target references of `SPEC.md` §19 item 1 resolve (`general.unresolvedReference`): the keys of
    `targets.android.keys` and `targets.android.deadKeys` (new in item 1), and, which `yakbd validate` did not check
    before, the keys of `targets.macos.keys`/`deadKeys` and `targets.xkb.keys`/`deadKeys`,
    `targets.macos.modifiers.command` and `targets.xkb.modifiers.levelThree`/`levelFive`.

  It then means what it meant before. There is no conversion tool; apart from such a value, these two strings are the
  whole change.
- Two exceptions, both rules that were relaxed for 0.1 and 0.2 files and now hold as they did for 0.3 files:
  - a touch key whose `layerId` names a layer of another set (`SPEC.md` §19 item 1, D266) was a warning in a 0.1
    or 0.2 file; in 0.4 it is an error;
  - the `cldr.touchDataDropped` entries of a CLDR export (D267) were always warnings for a 0.1 or 0.2 file,
    whatever its `onLoss`; in 0.4 its `onLoss` applies, so a policy that makes `cldr.*` an error fails such an
    export.

## 0.5 adds one member

0.5 (D303) is 0.4 plus `targets.windows.indicatorIcon`: the layout's icon in the Windows taskbar's input indicator
(D304, `targets/windows.md` §2.2, `targets/windows-install.md` §7.2). Nothing else changed: the members, targets, loss
kinds, default rules and position tables of 0.4 are those of 0.5, with the same meaning, and `schema/0.4/` is byte for
byte as it was.

- **A 0.4 file becomes a 0.5 file by changing `"kbl"` to `"0.5"` and `"$schema"` to
  `https://yakbd.github.io/kbl-spec/schema/0.5/kbl.schema.json`.** These two strings are the whole change, and the file
  means what it meant. yakbd's `yakbd icon <image> -into <file>` makes this change itself when it adds the icon.
- **A file that uses no 0.5 member may stay a 0.4 file**: it is not out of date, and tools that read only 0.4 keep
  reading it. A file with `indicatorIcon` must say `"0.5"`; in a `"0.4"` file the member is unknown and the file
  is invalid (yakbd's schema error then suggests `kbl` `"0.5"`).
- **Tools read both.** yakbd reads, validates and builds 0.4 and 0.5 files (from yakbd 0.8.0) and writes the version
  of the file it was given. A tool that reads only 0.4 rejects a 0.5 file, as every reader rejects a version it does
  not implement (SPEC §1.1).
- 0.5 makes the promises of 0.4 below for its own schema path, `schema/0.5/`, frozen at its release.

## 0.6 adds one loss kind

0.6 (D308) is 0.5 plus the loss kind `klc.importPinsDropped` (SPEC §17.3): a `.klc` export of a layout imported from a
DLL is written with a warning instead of being refused. Nothing else changed, and `schema/0.4/` and `schema/0.5/` are
byte for byte as they were; the 0.6 schema differs from the 0.5 one only in the kind list of `onLoss`.

- **What a tool reports does not depend on the version.** yakbd 0.9.0 reports `klc.importPinsDropped` for 0.4, 0.5
  and 0.6 files alike; a 0.4 or 0.5 file sets its policy with `klc.*` or `default` in `onLoss`, or `convert -accept`.
- **Only naming the kind needs 0.6.** A file whose `onLoss` names `klc.importPinsDropped` must say `"kbl": "0.6"` and
  the 0.6 `$schema`; any other file may stay 0.5 or 0.4. A 0.5 file becomes a 0.6 file by changing those two strings.
- **Tools read all three.** yakbd reads, validates and builds 0.4, 0.5 and 0.6 files (from yakbd 0.9.0) and writes the
  version of the file it was given.
- 0.6 makes the promises of 0.4 below for its own schema path, `schema/0.6/`, frozen at its release.

## 0.7: every refusal has a way through the file

0.7 (D311) is 0.6 plus the loss kinds `windows.keyNameShared`, `windows.stringKeyDuplicate`,
`androidime.nameInvalid` (D315), `cldr.controlKeyLeftOut` (D317), `cldr.layerSetDropped`, `cldr.idShortened`,
`cldr.valueDropped` and `kbdgen.entrySkipped` (D320), the default rule `keymanDefault.touchFromHardware` (D312) and a
maximum for six integers (D319). `schema/0.4/` to `schema/0.6/` are byte for byte as they were; the 0.7 schema
differs from the 0.6 one only in the kind list of `onLoss`, those six maxima (and their descriptions) and the
description of `extensions`.

- **What a tool reports does not depend on the version.** The kinds and default policies of `SPEC.md` §17.3 hold
  for files of every version. Where 0.7 changes a default, a file that was refused stays refused or now builds;
  no file that built is refused:
  - `general.longPressDefaultInvalid`, `general.multiTapSelf`, `general.bindingOnModifier`,
    `general.touchBaseMissing` and `general.rowHeightsMismatch` are fatal (D313); a tool refused such files before
    it read `onLoss`, so lowering them never worked;
  - `androidime.noTouchLayout`, `ios.noTouchLayout` (a file with neither touch nor hardware layers),
    `dll.architectureUnsupported` and `kmn.sourceMissing` are fatal: lowering them never gave an output;
  - `dll.modifierDropped` is a warning (D314): the import now writes the file;
  - an accepted `*.noHardwareLayers` now builds (D312), and accepted kinds that gave broken output now give correct
    output (D316);
  - a binding of one control character outside the hardware form is `cldr.controlKeyLeftOut` (accept, D317), no
    longer `cldr.positionNotInForm` (error).
  - an import writes the file where it refused one before: a second hardware `<layers>` of a CLDR file, an id longer
    than 64 characters, a value the schema refuses, and kbdgen YAML outside the subset are left out (or the id
    shortened) and reported as warnings (D320);
  - from 0.7.1 (text only, D321) `windows.langIdMissing` is a warning by default: `validate` for target `windows`
    passes a file without `registration.langId`, as the installer builds it; a DLL build refuses it as before.
- **The six maxima (D319).** A 0.4, 0.5 or 0.6 file with a larger value in one of the six integers is valid against
  its own schema and means what it meant (yakbd reports `kbl.decode` for a value beyond what a program holds); it
  becomes a 0.7 file only with the value within the maximum, which no CLDR version, test or KBDTABLE_DESC entry exceeds.
- **Only naming a new kind needs 0.7.** A file whose `onLoss` names one of the nine must say `"kbl": "0.7"`
  and the 0.7 `$schema`; any other file may stay as it is, and an earlier file reaches the new kinds through
  `windows.*`, `androidime.*`, `cldr.*`, `kbdgen.*`, `keymanDefault.*` or `default`. A 0.6 file within the six
  maxima becomes a 0.7 file by changing those two strings.
- 0.7 makes the promises of 0.4 below for its own schema path, `schema/0.7/`, frozen at its release.

## 0.8: more targets

0.8 (D322) is 0.7 plus new members of `targets` and the loss kinds and default rules of those targets:
`targets.hostLayout`, `targets.qmk` and `targets.kanata` (D323 to D325), the families `qmk`, `qmkDefault`, `kanata`
and `kanataDefault`, and the `metadata.provenance.format` value `qmk` (D326): three members, 27 loss kinds (17 `qmk.*`, 10 `kanata.*`)
and 11 default rules (9 `qmkDefault.*`, 2 `kanataDefault.*`); `targets.dof` and `targets.akl` (D327): two members,
23 loss kinds (11 `dof.*`, 12 `akl.*`) and 7 default rules (4 `dofDefault.*`, 3 `aklDefault.*`); `positions.<p>.finger`,
`metadata.year`, `metadata.url` and the provenance formats `dof` and `akl` (D328).
`schema/0.4/` to `schema/0.7/` are byte for byte as they were.

- **Only using a new member or naming a new kind needs 0.8.** Such a file must say `"kbl": "0.8"` and the 0.8
  `$schema`; any other file may stay as it is. A 0.7 file becomes a 0.8 file by changing those two strings.
- What a tool reports for the targets of 0.7 does not depend on the version.
- 0.8 makes the promises of 0.4 below for its own schema path, `schema/0.8/`, frozen at its release.

## What 0.4 promises

- **A valid 0.4 file stays valid and keeps its meaning** for as long as the format is 0.4. The texts may be
  clarified and corrected, but such a fix does not change what a correct file means.
- **The schema at `schema/0.4/` changes only to fix bugs and to add loss kinds.** A bug fix makes the schema agree
  with `SPEC.md` (see below), so it can reject a file that the specification already forbade. New loss kinds may be
  added to the list in `SPEC.md` §17.3; an existing kind keeps its meaning. The repository's checker pins the hash
  of the released schema file, so no other change slips in.
- **Default rules are part of 0.4.** The default rules in `targets/*.md` and the position tables they name (Table A,
  `targets/windows-default-vk.tsv`, and the tables of the other targets) keep their names and results within 0.4,
  except to fix a bug (a rule that does not do what its text says), recorded in `DECISIONS.md` and the changelog.
  A file that writes its defaults out (pinning, `targets/windows.md` §10) does not depend on them at all.
- **The names of the targets and formats are fixed**: `windows`, `klc`, `cldr`, `macos`, `xkb`, `android`,
  `androidime`, `ios`, `chromeos`, `keyman`; `kbl`, `cldr`, `klc`, `dll`, `keylayout`, `xkb`, `kcm`, `kbdgen`,
  `kmn`, `keymantouch` (`SPEC.md` §16, §16.11).
- The touch runtime file that the tool writes for the on-screen targets is not part of the format and makes no
  promise (D280); what a layout means on those targets is in their documents.

## What may change in 0.x

- **A new minor version (0.5, 0.6, …)** may add fields, targets and loss kinds, and may, where there is no other way,
  change or remove something. Each minor version has its own `kbl` value (`"0.5"`) and its own schema path
  (`schema/0.5/kbl.schema.json`). From 0.4 on, earlier schema paths stay published and unchanged, so a file keeps
  validating against the version it names.
- **`schema/latest/kbl.schema.json` moves.** The published site also serves
  `https://yakbd.github.io/kbl-spec/schema/latest/kbl.schema.json`, a byte-identical copy of the newest version's
  schema, made when the site is published (its `$id` is the versioned address). It moves to each new minor
  version, so a file's `$schema`, and anything that needs stability, names the versioned path (D106).
- A reader for one version rejects a file of a later one: files have no unknown properties (`SPEC.md` §1), and the
  `kbl` value differs. A tool that supports several versions says so.
- Additions are preferred to changes. When a minor version has to change something, the changelog says what, and
  how to update a file.
- A patch release (`v0.4.1`, …) is a recorded bug fix of 0.4, or a change that leaves the schema file as it is and
  every valid file valid with the same meaning (a relaxed tool requirement, documentation, data), and keeps `kbl` `"0.4"`.
  0.4.1 is of the second kind (D284, D285): `schema/0.4/kbl.schema.json` is byte for byte unchanged; an installer can
  be built without `registration.langId`; a tool that still requires `langId` for installers builds every file it
  built before. One output changes: a DLL built with `windows.langIdMissing` accepted now gets strings 1000, 1100 and
  1200 under the language `0000` (before: no 1000 and 1100, and 1200 under `0409` in yakbd). The lists of known values (`schema/0.4/kbl.known-values.json`) are data beside
  the schema, not part of it. The format's version changes
  only when the format changes; the tool and the editor have version numbers of their own.

## Older yakbd versions

The tool and the editor have versions of their own, and these pages describe yakbd 0.7 and later. With an older
yakbd: up to 0.4.x every Windows build and `validate -target windows` need `targets.windows.registration.langId`
(from 0.5.0 only a bare DLL does); before 0.5.0 `yakbd validate` carries a file's `tests` without running them; before
0.7.0 a DLL import pins every key's `attributes` and other values the default rules give (the recipes say which to
delete); before 0.7.2 a CLDR XML export without `hardware.formId` names form `us` even when `IntlBackslash` is
bound (give such a file an `iso` form); before 0.8.0 yakbd reads only 0.4 files, so a 0.5 file needs 0.8.0; before 0.9.0 it reads no 0.6 file and refuses a `.klc` export of a DLL import (`klc.notRepresentable`); before 0.10.0 it reads no 0.7 file, and a refusal of a 0.4 to 0.6 file may have no way through the file (the kinds of 0.7 and the defaults D312-D320 hold from 0.10.0); before 0.11.0 it reads no 0.8 file. `yakbd version -check` says whether a newer release exists.

## How changes are announced

- Every change to the shape of the format (schema, `targets.*`, loss kinds, default rules) gets a line in the
  changelog at the end of [`STATUS.md`](STATUS.md), naming the commit.
- The reason for each change is a numbered entry in [`DECISIONS.md`](DECISIONS.md).
- Versions are marked by git tags (`v0.4.0`, then `v0.4.1`, `v0.5.0`, …). From `v0.4.0` on, each tag has a GitHub
  release with its `kbl.schema.json` and `SHA256SUMS`, and tags and releases are never moved or deleted
  ([`RELEASES.md`](RELEASES.md)).

## When 1.0 comes

1.0 is declared after **one implementation outside this project** reads or writes the format, or **six months
after the first public release**, whichever comes first. 1.0 then freezes the format under a stricter policy.

## Which text wins

[`SPEC.md`](SPEC.md) is the normative text (with the target documents it names). The JSON Schema checks the structure
of a file. When the two accept different files, **`SPEC.md` wins** and the schema is the bug: it is fixed, and the
fix is listed in the changelog. Some rules that relate parts of a file to each other are not in the schema at all
(`SPEC.md` §19).
