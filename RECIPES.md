# Recipes for language models

Short, checked procedures for a language model or a coding agent that writes or changes a `.kbl.json` file for a
person. They say what to read, what to ask the person, and how to check the result. The rules themselves are in the
[specification](SPEC.md) and the [reference](reference/index.md); where a recipe and those differ, they win.

## Start here: the pages to read before you edit a layout

These pages hold what most edits need. Read them before you touch a file; the large one-file documentation is for
agents that can search a file instead of reading it whole.

1. This page.
2. [Compatibility](COMPATIBILITY.md): which version a file is, and how a file from before 0.4 becomes a 0.4 file.
3. [`metadata`](reference/metadata.md): `id`, `name`, authors, `attribution`, `copyright`.
4. [`hardware`](reference/hardware.md): layers, modifier sets, Caps Lock layers and bindings.
5. [`deadKeys`](reference/dead-keys.md): dead keys, `spacing`, `noMatch`.
6. [`positions` and `forms`](reference/positions-forms.md): the physical keys and their names.
7. [Windows builds](targets/windows.md), §6 (what one key can type) and §8 (what a dead key can compose), when the
   layout is built for Windows.
8. The [Windows guide](https://yakbd.github.io/guide/windows.md) and the list of
   [Windows LANGIDs](reference/known-values.md#windowslangid-windows-langids), when you have to choose
   `targets.windows.registration.langId`.

Read further pages when the task needs them: [`keys`](reference/keys.md) for keys that type several characters or
have touch gestures, [`tests`](reference/tests.md), the build rules of the other targets (`/spec/macos`, `/spec/xkb`,
…), and [`onLoss` and loss kinds](reference/on-loss.md) when a build reports a loss you must explain.

## Edit an existing layout

1. **Look at `kbl`.** A file whose `kbl` is `"0.1"`, `"0.2"` or `"0.3"` is upgraded first (next recipe); tools for
   0.4 do not read it.
2. **Ask which targets the person builds for** (Windows, macOS, Linux, Android, …) if the request does not say.
   Run `yakbd validate -target <target>` on the unchanged file for each of them, so that you know which errors the
   file had before your change. A file imported from a Windows DLL can already fail on macOS or Linux.
3. **Do not move what the layout already types without asking.** If the request needs a key that already types
   something (on many layouts AltGr+2 types `@`), tell the person what would be lost and offer another place
   (another modifier, Shift+AltGr) before you change it. Keep every other key as it was.
4. **Make the change** with the reference pages above. Letters on a new layer need their capitals on Shift and, for
   Caps Lock, layers of their own ([`hardware`](reference/hardware.md) has an example with AltGr letters, Shift and
   Caps Lock). Dead keys are in [`deadKeys`](reference/dead-keys.md), several characters on one key in
   [`keys`](reference/keys.md).
5. **Pinned files.** A file written by `yakbd pin`, or imported from a Windows DLL (`metadata.provenance.format`
   `"dll"`), states the Windows build in full: `targets.windows.modifiers.modNumber` (one column per modifier state),
   `targets.windows.keys.<position>.attributes` (Caps Lock behaviour), `targets.windows.tables`. These pins do not
   follow your change. When you add a layer or a Caps Lock layer, extend `modNumber` with a column for the new state,
   update `attributes` and `tables`, or delete those pins so that the default rules of
   [Windows builds](targets/windows.md) work them out again. A pin that contradicts the layers wins, with only a
   `windows.pinOverridesModel` warning.
6. **`metadata.id`** is a real BCP 47 tag: the layout's language, `-t-k0-` and a name of at most 8 letters or digits
   (`fo-t-k0-extended`). Importers write `und` (undetermined) when the source names no language; replace it, because
   the id becomes the language and the names of the built files on every target
   ([`metadata.id`](reference/metadata.md#metadataid)). Ask the person which language the layout is for when you
   cannot tell.
7. **`targets.windows.registration.langId`** (Windows only) is never invented. Take it from the
   [list of Windows LANGIDs](reference/known-values.md#windowslangid-windows-langids) for the language the person
   names (`0438` Faroese, `0406` Danish). If you do not know the language, ask, or leave `langId` out and say so: an
   installer (`yakbd installer`) then installs the layout for the keyboard language the user has switched to when
   installing; only a bare DLL (`yakbd compile -target windows`) needs it. In yakbd 0.4.x every Windows build, and
   `validate -target windows`, still needs it; from 0.5.0 only the bare DLL does.
8. **A derived layout names its new author.** Put the person in `metadata.authors`, keep the maker of the original
   in `metadata.attribution`, and do not keep another vendor's copyright line as if the new layout were theirs:
   `metadata.copyright` (and a pinned `targets.windows.versionInfo.legalCopyright`) names the new author, for
   example "© 2026 Ana Silva, based on the Danish layout by …". Ask the person when unsure.
9. **The Windows DLL name.** A file imported from a Windows DLL keeps that DLL's name in
   `targets.windows.dllName` (`kbdda` for Danish). Give a changed layout a new name (a letter, then up to 7 letters, digits or
   underscores): an installer never overwrites a file of that name that is not its own, so it refuses a layout
   named like a Windows DLL.
10. **Check the result** (below) for every target the person builds for, and tell the person what each target types
    differently. A dead key that composes several characters from one key is the common case: Windows cannot
    compile it ([Windows builds](targets/windows.md) §8, `windows.deadKeyResultUnencodable`, an error unless
    `onLoss` says otherwise) and types the dead key's character and then the key instead; macOS and Linux type the
    whole result. The [`deadKeys`](reference/dead-keys.md) page has an example with fractions.

## Upgrade a file from 0.1, 0.2 or 0.3

0.4 replaced the withdrawn previews and has their shapes, so the upgrade is two strings:

- `"kbl": "0.4"`;
- `"$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json"`.

Then run `yakbd validate`. It reports the few values that 0.4 checks more strictly than the previews did (for
example a VK name written with a `VK_` prefix, or a part of a Windows version above 65535); the list is in
[Compatibility](COMPATIBILITY.md) (D282). Fix those values and nothing else. There is no conversion tool. Files from the
YAKBD Editor and yakbd before 0.4 often say `"kbl": "0.1"`.

## Check your work

- `yakbd validate <file>` checks the **format only**: the schema, and the rules a schema cannot express
  ([SPEC §19](SPEC.md#19-validation-rules-beyond-the-schema)); from 0.5.0 it also runs the file's `tests` (below).
  A file can pass it and still fail every build.
- `yakbd validate -target <target> <file>` checks that the file **builds** for that target, without writing
  anything: its errors are those `yakbd compile` or `yakbd installer` would stop on, and it lists every loss and
  every default it used. Run it once per target the person cares about.
- Add **`tests`** to the file for what you changed ([`tests`](reference/tests.md)): keystrokes and the text they
  must type. From 0.5.0, `yakbd validate` runs them (with or without `-target`): a failing check is the error
  `kbl.testFailed` naming the test and what the layout types instead, a test it cannot model is `kbl.testNotRun`
  (info, not a pass), and `kbl.tests` gives the counts. They run on the format's model, not on a target build, so a
  passing test says what the file means; the target's losses say what that target types differently. yakbd 0.4 and
  earlier only carry tests, so with those tell the person that the tests have not run.
- Report what you checked, every error and warning you left, and what you could not check. Do not call a file
  tested or "working on Windows" because it validates.

## Write a new layout

Start from the [example files](reference/examples.md) closest to what the person wants (`minimal-qwerty` is the
smallest complete layout), then follow steps 3 to 10 of "Edit an existing layout".
