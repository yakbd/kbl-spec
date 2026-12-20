# Compatibility of `.kbl.json` 0.x

The format is released as **0.12** (tag `v0.12.1`). Its core defines a layout. Its outputs, the members of
`targets`, translate it into Windows, macOS, Linux XKB, Android, iOS, ChromeOS, Keyman, QMK, VIA, Vial, Kanata,
`.klc`, CLDR, `.dof`, akl.gg and kbdgen files (`SPEC.md` §16). It is complete enough to implement and to write
layouts in, and it is not frozen. **0.13** (on `main`, not released) is 0.12 with one more output, `targets.keyd`
(below). This page says what you can rely on before 1.0.

## 0.12 is a reset

0.12 replaces the versions 0.4 to 0.8, which are withdrawn, as 0.4 replaced the previews 0.1 to 0.3 (D281, D334):
a reader of 0.12 does not read them, and their schemas, tags and releases are removed once 0.12 is released. The
version numbers 0.9 to 0.11 are not used. 0.12 has the number of the tools that read it. What changed:

- **An output is built only when the file adds it** (D335). A file builds or writes only the outputs whose member
  is under `targets`; `{}` adds one with its default rules. Any other build is refused with the fatal kind
  `target.notAdded`. In 0.8 every target could be built from every file.
- **Each output has one member, and `targets` holds outputs only** (D336): `targets.via`, `targets.vial` and
  `targets.kbdgen` are new; the host table is the top-level `hostLayout`.
- **Data that only one output reads is in that output's member** (D337): the key names of Windows are in
  `targets.windows.keys.<p>.name`, the year and link of `.dof` in `targets.dof.year` and `targets.dof.link`.
- **An import adds the member of its source format and no other** (D338).

There is no conversion tool. You bring a file of an earlier version to 0.12 by hand (`RECIPES.md`, "Files from
before 0.12"): the two strings `"kbl": "0.12"` and the 0.12 `$schema`, a member for each output it builds, and the
moved members.

## 0.13: the keyd output

0.13 (D340) is 0.12 plus the output `targets.keyd` (`SPEC.md` §16.20), its loss kinds and default rules, and the
value `keyd` of `metadata.provenance.format`. `schema/0.12/` stays byte for byte as released.

- **Only a file that uses something new needs 0.13.** A file with `targets.keyd`, the format `keyd` or a `keyd` kind
  in an `onLoss` must say `"kbl": "0.13"` and the 0.13 `$schema`. Any other file may stay as it is. A 0.12 file
  becomes a 0.13 file by changing those two strings.
- What a tool reports for the outputs of 0.12 does not depend on the version.
- 0.13 makes the promises of 0.12 below for its own schema path, `schema/0.13/`, frozen at its release.

## What 0.12 promises

- **A valid 0.12 file stays valid and keeps its meaning** for as long as the format is 0.12. The texts may be
  clarified and corrected, but such a fix does not change what a correct file means.
- **The schema at `schema/0.12/` changes only to fix bugs and to add loss kinds.** A bug fix makes the schema agree
  with `SPEC.md` (see below), so it can reject a file that the specification already forbade. New loss kinds may be
  added to the list in `SPEC.md` §17.3; an existing kind keeps its meaning. The repository's checker pins the hash
  of the released schema file, so no other change slips in. `v0.12.1` reworded the schema's descriptions and
  changed no other byte of it, so validation is the same as in `v0.12.0` (D339).
- **Default rules are part of 0.12.** The default rules in `targets/*.md` and the position tables they name (Table A,
  `targets/windows-default-vk.tsv`, and the tables of the other targets) keep their names and results within 0.12,
  except to fix a bug (a rule that does not do what its text says), recorded in `DECISIONS.md` and the changelog.
  A file that writes its defaults out (pinning, `targets/windows.md` §10) does not depend on them at all.
- **The names of the outputs and formats are fixed**: the members `windows`, `klc`, `cldr`, `macos`, `xkb`,
  `android`, `androidime`, `ios`, `chromeos`, `keyman`, `qmk`, `via`, `vial`, `kanata`, `dof`, `akl`, `kbdgen`
  (`SPEC.md` §16) and the formats `kbl`, `cldr`, `klc`, `dll`, `keylayout`, `xkb`, `kcm`, `kbdgen`, `kmn`,
  `keymantouch`, `kps`, `qmk`, `via`, `vial`, `kanata`, `dof`, `akl` (`SPEC.md` §16.11). 0.13 adds the member and
  format `keyd`.
- The touch runtime file that the tool writes for the on-screen targets is not part of the format and makes no
  promise (D280). What a layout means on those targets is in their documents.

## What may change in 0.x

- **A new minor version** may add fields, outputs and loss kinds, and may, where there is no other way, change or
  remove something. Each minor version has its own `kbl` value and its own schema path
  (`schema/<version>/kbl.schema.json`). From 0.12 on, earlier schema paths stay published and unchanged, so a file
  keeps validating against the version it names.
- **`schema/latest/kbl.schema.json` moves.** The published site also serves
  `https://yakbd.github.io/kbl-spec/schema/latest/kbl.schema.json`, a byte-identical copy of the newest version's
  schema, made when the site is published (its `$id` is the versioned address). It moves to each new minor
  version, so a file's `$schema`, and anything that needs stability, names the versioned path (D106).
- A reader for one version rejects a file of a later one: files have no unknown properties (`SPEC.md` §1), and the
  `kbl` value differs. A tool that supports several versions says so.
- Additions are preferred to changes. When a minor version has to change something, the changelog says what, and
  how to update a file.
- A patch release (`v0.12.1`, …) is a recorded bug fix of 0.12, or a change that leaves every valid file valid with
  the same meaning and the schema file as it is (a relaxed tool requirement, documentation, data) or changes only its
  descriptions (`v0.12.1`, D339). It keeps `kbl` `"0.12"`. The lists of known values
  (`schema/0.12/kbl.known-values.json`) are data beside the schema, not part of it. The format's version changes only when the format changes.

## Tools

yakbd and the YAKBD Editor read 0.12 files from their version 0.12.0 on. From their version 0.13.0 on they read 0.13
files too. Earlier versions of them read only the
withdrawn versions. `yakbd version -check` says whether a newer release exists.

## How changes are announced

- Every change to the shape of the format (schema, `targets.*`, loss kinds, default rules) gets a line in the
  changelog at the end of [`STATUS.md`](STATUS.md), naming the commit.
- The reason for each change is a numbered entry in [`DECISIONS.md`](DECISIONS.md).
- Versions are marked by git tags (`v0.12.1`, then `v0.12.2`, …). From `v0.12.1` on, each tag has a GitHub
  release with its `kbl.schema.json` and `SHA256SUMS`, and tags and releases are never moved or deleted. `v0.12.0`
  was withdrawn with its tag and release when `v0.12.1` re-issued 0.12 with reworded descriptions (D339)
  ([`RELEASES.md`](RELEASES.md)).

## When 1.0 comes

1.0 is declared after **one implementation outside this project** reads or writes the format, or **six months
after the first public release**, whichever comes first. 1.0 then freezes the format under a stricter policy.

## Which text wins

[`SPEC.md`](SPEC.md) is the normative text (with the target documents it names). The JSON Schema checks the structure
of a file. When the two accept different files, **`SPEC.md` wins** and the schema is the bug: it is fixed, and the
fix is listed in the changelog. Some rules that relate parts of a file to each other are not in the schema at all
(`SPEC.md` §19).
