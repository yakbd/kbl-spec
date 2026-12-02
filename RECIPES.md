# Recipes for language models

Short, checked procedures for a language model or a coding agent that writes or changes a `.kbl.json` file for a
person. They say what to read, what to ask the person, and how to check the result. The rules themselves are in the
[specification](SPEC.md) and the [reference](reference/index.md); where a recipe and those differ, they win.

## Start here: the pages to read before you edit a layout

These pages hold what most edits need. Read them before you touch a file; the large one-file documentation is for
agents that can search a file instead of reading it whole. A small edit can skip the pages whose "skip" applies.

1. This page.
2. [Compatibility](COMPATIBILITY.md): which version a file is, and how a file from before 0.4 becomes a 0.4 file.
   Skip when the file says `"kbl": "0.4"`.
3. [`metadata`](reference/metadata.md): `id`, `name`, authors, `attribution`, `copyright`.
4. [`hardware`](reference/hardware.md): layers, modifier sets, Caps Lock layers and bindings.
5. [`deadKeys`](reference/dead-keys.md): dead keys, `spacing`, `noMatch`. Skip when you add or change no dead key.
6. [`positions` and `forms`](reference/positions-forms.md): the physical keys and their names. Skip when you add
   no physical key and the file's own `positions` tell you which key is which.
7. [Windows builds](targets/windows.md), §4 (states and columns), §6 (what one key can type), §7 (tables) and §8
   (what a dead key can compose), when the layout is built for Windows.
8. The [Windows guide](https://yakbd.github.io/guide/windows.md) and the list of
   [Windows LANGIDs](reference/known-values.md#windowslangid-windows-langids), when you have to choose
   `targets.windows.registration.langId`. Skip when the file keeps its `langId` or the person wants none.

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
4. **Make the change** with the reference pages above and [layers in brief](#layers-in-brief) below. Letters on a
   new layer need their capitals on Shift and, for Caps Lock, layers of their own ([`hardware`](reference/hardware.md)
   has an example with AltGr letters, Shift and Caps Lock). Dead keys are in [`deadKeys`](reference/dead-keys.md),
   several characters on one key in [`keys`](reference/keys.md).
5. **Pinned Windows values.** A file written by `yakbd pin` states the Windows build in full, and a file imported
   from a Windows DLL (`metadata.provenance.format` `"windowsDll"`) pins what the DLL holds:
   `targets.windows.modifiers.modNumber` (the column of each modifier state), `targets.windows.keys.<position>.attributes`
   (Caps Lock behaviour), `targets.windows.tables`, `targets.windows.versionInfo`. A pin does not follow your change,
   and the build uses it as written ([Windows builds](targets/windows.md) §4, §6, §7, §10):
   - a layer whose state has no column in a pinned `modNumber` (Shift+AltGr is state 7) is not built at all;
   - a row of a pinned table is cut at the table's width: cells in higher columns are not built
     (`windows.pinOverridesModel`, a warning naming the row and the width it needs);
   - pinned `attributes` win over your Caps Lock layers (`windows.pinOverridesModel`).

   So when you add or change layers, delete the pins `modNumber`, `tables` and the `attributes` of the keys you
   changed, and the default rules work them out from the layers; or extend each pin by hand. Imports by yakbd 0.7.0
   and later leave out every pin the default rules reproduce; what remains is a real difference, typically the
   column and table order of Windows' own DLLs (`modNumber`, `tables`), which the rules would renumber. Delete those
   two before you add a layer, or extend them: `windows.capsNotExpressible` and `windows.pinOverridesModel` name a
   pin in the way, but do not count on a message for a layer with no column. Imports by older versions pin all of the above:
   delete `modNumber`, `tables` and every `attributes` unless you know why one must stay. Then run `yakbd pin -target windows` on a copy and compare it with the file: it writes what
   the build does, so its `modNumber`, `attributes` and `tables` show any key that changed besides yours.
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
   example "© 2026 Ana Silva, based on the Danish layout by …". Give the layout its own `metadata.name` too. A
   pinned `versionInfo` from an import carries the vendor's version and description: delete it, and the build
   writes it from `metadata`. Ask the person when unsure.
9. **The Windows DLL name.** A file imported from a Windows DLL keeps that DLL's name in
   `targets.windows.dllName` (`kbdda` for Danish). Give a changed layout a new name (a letter, then up to 7 letters,
   digits or underscores) that no Windows layout uses: an installer never overwrites a file of that name that is not
   its own, so it refuses (and installs nothing) when the name is that of a DLL Windows ships in its system folder,
   such as the layouts `kbdda` or `kbdus`. Make the name your own (`kbdusdev`, not `kbdus`). A new `metadata.id`
   or `dllName` makes a new installer product, installed beside the old one.
10. **Check the result** (below) for every target the person builds for, and tell the person what each target types
    differently. A dead key that composes several characters from one key is the common case: Windows cannot
    compile it ([Windows builds](targets/windows.md) §8, `windows.deadKeyResultUnencodable`, an error unless
    `onLoss` says otherwise) and types the dead key's character and then the key instead; macOS and Linux type the
    whole result. The [`deadKeys`](reference/dead-keys.md) page has an example with fractions.

## Layers in brief

A summary of [SPEC §7.3](SPEC.md#73-matching) and [§9.3](SPEC.md#93-resolution); they are the rule.

- **A modifier set matches exactly.** A layer serves the states its modifier sets list; a set matches when every
  component it names is active and every other component is not, Caps Lock included. `["altR"]` serves AltGr
  alone: Shift+AltGr needs `["shift", "altR"]`, AltGr with Caps Lock on `["caps", "altR"]`, both
  `["caps", "shift", "altR"]`, each in some layer. `ctrl` and `alt` accept either side; `altR`, `ctrlL` and the
  like one side only. A layer may list several sets; when the file's AltGr layer also lists `["ctrl", "alt"]`, give
  your new AltGr layers the matching sets (`["shift", "ctrl", "alt"]`, …) too. No two layers may match one state
  (`general.layerOverlap`).
- **Caps Lock falls back.** A key's output is the binding of the layer that matches the state. If that layer does
  not list the key (or no layer matches) and Caps Lock is on, the state without Caps Lock is tried, as long as
  `settings.capsLockFallback` is `true` (the default). So a Caps Lock layer lists only the keys Caps Lock changes;
  `{"output": ""}` makes one key type nothing instead.
- **Letters on AltGr** with capitals: the capitals go in a `["shift", "altR"]` layer; for Caps Lock to give them, a
  `["caps", "altR"]` layer with the capitals and a `["caps", "shift", "altR"]` layer with the small letters, each
  listing only those letters. On Windows this becomes `CAPLOKALTGR` ([Windows builds](targets/windows.md) §6
  rule 2); a file with pins needs step 5 first.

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
