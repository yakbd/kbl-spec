# Editing recipes

Short, checked procedures for writing or changing a `.kbl.json` file for a person. They say what to read, what to ask the person, and how to check the result. The rules themselves are in the
[specification](SPEC.md) and the [reference](reference/index.md). Where a recipe and those differ, they win.

## Start here: the pages to read before you edit a layout

These pages hold what most edits need. Read them before you touch a file. The large one-file documentation holds
all of them in one file. A small edit can skip the pages whose "skip" applies.
The build rules of a target ([Windows builds](targets/windows.md) and the others) are not on this list: this page
summarises what an edit needs from them ([layers in brief](#layers-in-brief), [Windows in brief](#windows-in-brief)).
Open them at the section a build's diagnostic names.

1. This page.
2. [Compatibility](COMPATIBILITY.md): which version a file is, and what 0.12 and 0.13 promise. Skip when the file
   says `"kbl": "0.13"` or `"kbl": "0.12"`.
3. [`metadata`](reference/metadata.md): `id`, `name`, authors, `attribution`, `copyright`. Skip when steps 6 and 8
   of the next recipe answer what you change.
4. [`hardware`](reference/hardware.md): layers, modifier sets, Caps Lock layers and bindings.
5. [`deadKeys`](reference/dead-keys.md): dead keys, `spacing`, `noMatch`. Skip when you add or change no dead key.
6. [`positions` and `forms`](reference/positions-forms.md): the physical keys and their names. Skip when you add
   no physical key and the file's own `positions` tell you which key is which.
7. The [Windows guide](https://yakbd.github.io/guide/windows.md), when the layout is built for Windows and you
   choose `targets.windows.registration.langId` or its name. Look values up in
   [Known values](reference/known-values.md) by searching it (the language's name or tag in
   [Windows LANGIDs](reference/known-values.md#windowslangid-windows-langids), a new `dllName` in
   [the layout DLL names Windows ships](reference/known-values.md#layout-dll-names-windows-ships)); it is a long list,
   not a page to read.

Read further pages when the task needs them: [`keys`](reference/keys.md) for keys that type several characters or
have touch gestures, [`tests`](reference/tests.md), the build rules of the other targets (`/spec/macos`, `/spec/xkb`,
…), and [`onLoss` and loss kinds](reference/on-loss.md) when a build reports a loss you must explain.

## Edit an existing layout

1. **Look at `kbl`.** A file whose `kbl` is neither `"0.13"` nor `"0.12"` is a file of a withdrawn version, and
   tools for 0.12 and 0.13 do not read it ([Compatibility](COMPATIBILITY.md)); see
   [Files from before 0.12](#files-from-before-012). A 0.12 file stays a 0.12 file unless you add something new in
   0.13 (`targets.keyd`): then change `kbl` to `"0.13"` and `$schema` to the 0.13 address.
2. **Ask which targets the person builds for** (Windows, macOS, Linux, Android, …) if the request does not say.
   A file builds only the outputs its `targets` adds ([SPEC §16](SPEC.md#16-targets)): add a missing one as `{}`
   (`"targets": {"macos": {}}`). Without it, a build is refused with `target.notAdded`. Run
   `yakbd validate -target <target>` on the unchanged file for each of them, so that you know which errors the file had
   before your change. A file imported from a Windows DLL adds `targets.windows` only, and can fail on macOS or Linux
   once you add those.
3. **Do not move what the layout already types without asking.** If the request needs a key that already types
   something (on many layouts AltGr+2 types `@`), tell the person what would be lost and offer another place
   (another modifier, Shift+AltGr) before you change it. Keep every other key as it was.
4. **Make the change** with the reference pages above and [layers in brief](#layers-in-brief) below. Find a key by
   what the file's base layer types, not by its position name: the names are the US engravings (W3C `code`
   values), so on other layouts they often say something else. A German layout's base layer, for example, has

       "Quote": "ä",        the key US keyboards engrave ' and "
       "Backslash": "#",    the key left of Enter on ISO keyboards

   A request for a physical keyboard ("for ISO keyboards") needs no field: a layout that binds `IntlBackslash` (the
   extra key left of Z) already serves ISO keyboards. `hardware.formId` and `forms` are optional and change no
   Windows, macOS or Linux build, only the editor's drawing and the CLDR and Keyman LDML outputs, which
   without a form pick it from the keys bound (`iso` when `IntlBackslash` is bound;
   [`forms`](reference/positions-forms.md)). A file that names a form carries its rows in full.

   Letters on a new layer need their capitals on Shift and, for Caps Lock, layers of their own
   ([`hardware`](reference/hardware.md) has an example with AltGr letters, Shift and Caps Lock). Dead keys are in [`deadKeys`](reference/dead-keys.md),
   several characters on one key in [`keys`](reference/keys.md).
5. **Pinned Windows values.** A file written by `yakbd pin` states the Windows build in full, and a file imported
   from a Windows DLL (`metadata.provenance.format` `"windowsDll"`) pins what the DLL holds:
   `targets.windows.modifiers.modNumber` (the column of each modifier state), `targets.windows.keys.<position>.attributes`
   (Caps Lock behaviour), `targets.windows.tables`, `targets.windows.versionInfo`. What the build does with them
   when you add layers ([Windows builds](targets/windows.md) §4, §6, §7, §10):
   - a layer whose state a pinned `modNumber` does not list (Shift+AltGr is state 7) gets a new column after the
     pinned ones; leave `modNumber` as it is;
   - a row that needs more columns than its pinned table moves to a table after the pinned ones; leave `tables` as
     it is;
   - pinned `attributes` win over your Caps Lock layers (`windows.pinOverridesModel`): delete the `attributes` of
     the keys whose Caps Lock layers you change.

   Imports by yakbd 0.7.0 and later leave out every pin the default rules reproduce (no `attributes` unless the DLL
   differs from the rule). What remains is a real difference, typically the column and table order of Windows' own
   DLLs (`modNumber`, `tables`), which stays. Imports by older versions pin every `attributes`: delete them, and
   any other pin the build flags (`windows.pinOverridesModel`, `windows.capsNotExpressible`). Then run
   `yakbd pin -target windows` on a copy and compare it with the file: it writes what the build does, so its `modNumber`, `attributes` and `tables` show any key that changed besides yours.
6. **`metadata.id`** is a real BCP 47 tag: the layout's language, `-t-k0-` and a name of at most 8 letters or digits
   (`fo-t-k0-extended`). Importers write `und` (undetermined) when the source names no language; replace it, because
   the id becomes the language and the names of the built files of every output
   ([`metadata.id`](reference/metadata.md#metadataid)). Ask the person which language the layout is for when you
   cannot tell.
7. **`targets.windows.registration.langId`** (Windows only) is never invented. Take it from the
   [list of Windows LANGIDs](reference/known-values.md#windowslangid-windows-langids) for the language the person
   names for the layout ("US English" → `0409`, `0438` Faroese, `0406` Danish), never from the letters the layout
   types. An imported file may already have it. A DLL import that the registry names under several languages has
   none and lists them in its warning: set the one the person means. If the person names no language, ask, or
   leave `langId` out and say so: an
   installer (`yakbd installer`) then installs the layout for the keyboard language the user has switched to when
   installing. Only a bare DLL (`yakbd compile -target windows`) needs it.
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
   such as the layouts `kbdda` or `kbdus`, and so the name the import kept. Make the name your own (`kbdusdev`, not `kbdus`).
   yakbd 0.7.1 and later report such a name at `validate -target windows` (`installer.dllNameTaken`, with a free name to use).
   The names Windows ships are listed on [Known values](reference/known-values.md#layout-dll-names-windows-ships). A new `metadata.id`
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
  like one side only. A layer may list several sets. When the file's AltGr layer also lists `["ctrl", "alt"]` (an
  import of a Windows layout with AltGr does), give your new AltGr layers the matching sets in the same layer
  (`["shift", "altR"]` with `["shift", "ctrl", "alt"]`, …); a file whose AltGr layer lists `["altR"]` alone, like the
  [`hardware` example](reference/hardware.md#examples), needs no twins. Leaving twins out changes no Windows build
  (Windows types AltGr for Ctrl+Alt whatever the file says); the file's model and its tests then type nothing for
  Ctrl+Alt ([Windows builds](targets/windows.md) §4).
  Windows types AltGr for Ctrl+Alt, so these twins in one layer are the intended pattern and never conflict;
  `windows.altGrConflict` fires exactly when some key types differently for `["ctrl", "alt"]` than for `["altR"]`,
  that is, when they sit in different layers that differ ([Windows builds](targets/windows.md) §4). No two layers may match one state
  (`general.layerOverlap`).
- **Caps Lock falls back.** A key's output is the binding of the layer that matches the state. If that layer does
  not list the key (or no layer matches) and Caps Lock is on, the state without Caps Lock is tried, as long as
  `settings.capsLockFallback` is `true` (the default). So a Caps Lock layer lists only the keys Caps Lock changes.
  `{"output": ""}` makes one key type nothing instead.
- **Letters on AltGr** with capitals: the capitals go in a `["shift", "altR"]` layer; for Caps Lock to give them, a
  `["caps", "altR"]` layer with the capitals and a `["caps", "shift", "altR"]` layer with the small letters, each
  listing only those letters. On Windows this becomes `CAPLOKALTGR` ([Windows builds](targets/windows.md) §6
  rule 2); a file with pins needs step 5 first.

## Windows in brief

A summary of [Windows builds](targets/windows.md) §4, §6, §7 and §8 for an author; those sections are the rule, and
their notes in parentheses (decisions `Dnnn`, measurements `VM-…`, sections of the reference specification) say
where a rule comes from.

- **States and columns** (§4): each modifier state the layers use gets a column. With AltGr (`altR` in a layer)
  Ctrl+Alt is the same state as AltGr. A file with a pinned `modNumber` keeps its columns; a new state gets a new
  column after them.
- **What one key types** (§6): one UTF-16 unit, a dead key, or 2 to 16 units (a ligature; up to 125 are stored, Windows
  types 16). Caps Lock can swap the base and Shift outputs (`CAPLOK`), the AltGr and Shift+AltGr outputs
  (`CAPLOKALTGR`), or give its own pair for base and Shift (`SGCAPS`); any other Caps Lock difference is
  `windows.capsNotExpressible`. Ctrl+letter types U+0001 to U+001A where the file leaves it empty.
- **Tables** (§7): rows are grouped by width. A pinned `tables` keeps its order, and a row that needs more columns
  moves to a table after the pinned ones (`windowsDefault.tables`); leave the pin as it is.
- **Dead keys** (§8): each entry maps one unit to one unit (or to another dead key). A result of several units from
  a one-unit base cannot be compiled (`windows.deadKeyResultUnencodable`): Windows types the dead key's character
  and the key. A key with no entry types both (`noMatch` `emitBoth`, what Windows does).

## Files from before 0.12

The versions 0.4 to 0.8 and the previews before them are withdrawn. 0.12 does not read them, and there is no
conversion tool ([Compatibility](COMPATIBILITY.md)). To bring such a file to 0.13 by hand:

- `"kbl": "0.13"` and `"$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json"`;
- add under `targets` a member for each output the person builds or writes (`{}` when it has no settings);
- move `targets.hostLayout` to the top-level `hostLayout`, `targets.qmk.via` and `targets.qmk.vial` to `targets.via`
  and `targets.vial`, each `positions.<p>.name` to `targets.windows.keys.<p>.name`, and `metadata.year` and
  `metadata.url` to `targets.dof.year` and `targets.dof.link`.

Then run `yakbd validate` and fix what it reports.

## Rename a Windows layout

Windows shows a layout's name in the input switcher (Windows key + Space), the taskbar flyout and Settings. That name
is string 1000 of the layout DLL: `targets.windows.strings.layoutName`, by default `metadata.name`
([Windows builds](targets/windows.md) §2.3).

1. **Change `metadata.name`.** If the file pins `targets.windows.strings.layoutName` (a file imported from a DLL or
   written by `yakbd pin` does), change it there too, or remove it so that it follows `metadata.name`.
2. **Do not use `targets.windows.registration.layoutText` for this.** It is the registry's `Layout Text`, which
   Windows shows only when the name in the DLL cannot be found. Leave it out, or keep it equal to the name. When it
   differs, `yakbd validate -target windows` and `yakbd installer` (0.8.1 and later) warn `installer.layoutTextNotShown`.
3. **Tell the person** that installing the new version over the old one shows the new name at once, also while the
   layout is in use; changed keys type only after signing out and in again. Only if the installer says a restart is
   needed (it could not replace the file) does the old name stay until then: choose Restart, not Shut down.

## Give a Windows layout a taskbar icon

The input indicator in the Windows taskbar shows the language's abbreviation (`ENG`) for a layout. The second line
that stock layouts get there (`ENG` over `US`) comes from a fixed Windows table and cannot be set for a layout of
your own, and `metadata.indicator` is not used. An icon can replace the abbreviation (`targets.windows.indicatorIcon`;
[Windows builds](targets/windows.md) §2.2, §2.3).

1. **Ask the person for the image**: a square `.png` of at least 80 pixels, or a `.ico`. Do not draw one yourself
   unless asked. Windows shows it as a small square (16 pixels at 100 % scaling, up to 40) on light and dark
   taskbars without recolouring it, so dark letters on a light plate read well on both.
2. **Run `yakbd icon <image> -into <layout.kbl.json>`.** It converts a PNG into the frames Windows uses (a `.ico` is
   kept as it is) and writes `targets.windows.indicatorIcon`. Never write the base64 text by hand. Report its warnings (`icon.notSquare`,
   `icon.small`, `icon.sizesMissing`) to the person.
3. Leave `placement` out (`"dll"`: the icon goes into the layout DLL) unless the person wants to replace the icon
   later without restarting Windows: then `-placement file`.
4. **Tell the person** that the icon appears after they install the layout and sign out and in again, and that
   Windows does not document this feature, so a later Windows version may show the abbreviation again.

## Check your work

- `yakbd validate <file>` checks the **format only**: the schema, and the rules a schema cannot express
  ([SPEC §19](SPEC.md#19-validation-rules-beyond-the-schema)) and runs the file's `tests` (below).
  A file can pass it and still fail every build.
- `yakbd validate -target <target> <file>` checks that the file **builds** for that target, without writing
  anything: its errors are those `yakbd compile` or `yakbd installer` would stop on, and it lists every loss and
  every default it used. Run it once per target the person cares about.
- Add **`tests`** to the file for what you changed ([`tests`](reference/tests.md)): keystrokes and the text they
  must type. `yakbd validate` runs them (with or without `-target`): a failing check is the error
  `kbl.testFailed` naming the test and what the layout types instead, a test it cannot model is `kbl.testNotRun`
  (info, not a pass), and `kbl.tests` gives the counts. They run on the format's model, not on a target build, so a
  passing test says what the file means; the target's losses say what that target types differently.
- Report what you checked, every error and warning you left, and what you could not check. Do not call a file
  tested or "working on Windows" because it validates.

## Write a new layout

Start from the [example files](reference/examples.md) closest to what the person wants (`minimal-qwerty` is the
smallest complete layout), then follow steps 3 to 10 of "Edit an existing layout".
