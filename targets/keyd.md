# Target `keyd`: default rules and pinning (normative)

How a `.kbl.json` file becomes a keyd configuration file (`.conf`) and the compose lines its characters need, when
`targets.keyd` (SPEC §16.20, new in 0.13) is silent (coverage and import: `coverage/keyd.md`). keyd is a Linux daemon
that reads the keyboard below the display server and sends other keys through a virtual keyboard of its own, so its
remapping works under X11, Wayland and the text console. Facts are cited by source:

- **[KEYD]**: keyd v2.6.0 (tag `v2.6.0`, commit `7c0aecb`, MIT), its manual (`docs/keyd.scdoc`) and source, read for
  behaviour only and recorded in `CLEAN-ROOM.md` ("keyd").
- **[KM]**: measured. keyd v2.6.0's own configuration and keyboard code (`make test-io`, no device) turns key
  presses into the key events keyd sends, and libxkbcommon with the US layout and keyd's compose file turns those
  events into text (§10).
- **unmeasured**: this specification's choice, with keyd's behaviour behind it read in its source and not yet run
  (§10).

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): a fixed table and one-line rules, no heuristics, knowingly
   wrong for some layouts. A layout that needs anything else says it in `targets.keyd`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `keydDefault.<rule>` (SPEC §17.1) with what it decided in `detail.value`;
   policy `accept` by default, `"keydDefault.*": "error"` makes a file fully explicit.
4. **One character route, keyd's own** (D343). keyd sends an ASCII character as the US key that types it (with Shift
   when the character needs it), and any other character as its own compose sequence **[KEYD]** **[KM]**. The written
   file therefore types the layout where the display server's layout is US and its input method reads keyd's compose
   sequences (the lines of §6.2). Characters U+0080 and above never type on the text console
   (`keyd.unicodeNeedsCompose`).
5. **Nothing types garbage.** Where keyd would send a key whose value the file does not give (a Unicode sequence with
   Shift held, a key of the US layout), the build writes an entry, `noop` when the file gives nothing (§3, §5).

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `ids` | the `[ids]` section: `*`, every keyboard | `ids` | 6 |
| `name` | the layout's name and section prefix: the slug of `metadata.id` with `_`, at most 15 characters | `name` | 6 |
| `keyName` | the keyd key name of a position: its name in `targets/keyd-default-keyname.tsv` | `keys.<p>.name` | 2 |
| `capsLock` | `layer` when an output has a character U+0080 or above or Caps Lock does more than swap the case of ASCII letters, else `host` | `capsLock` | 3 |
| `deadKeys` | every dead key a binding of the build types or an entry's result reaches, in code-point order of their ids | `deadKeys` | 5 |

**Slug** (rule `name`): lower case, every run of characters outside `a`–`z`, `0`–`9` replaced by one `_`, leading
and trailing `_` removed, cut to 15 characters (and a trailing `_` removed again); when nothing is left, or the result
is the name of one of keyd's own layers (`main`, `control`, `shift`, `meta`, `alt`, `altgr` **[KEYD]**), the name is
`layout`. `fo-t-k0-keyd` → `fo_t_k0_keyd`. 15 characters keep the longest section name,
`[<name>_caps+<name>_altgr+<name>_shift]`, within keyd's 64 **[KEYD]** (`MAX_LAYER_NAME_LEN`).

## 2. Position table

The default table from position names to keyd key names: `targets/keyd-default-keyname.tsv` (SPEC §16, "Position
tables"). It gives every position of the XKB table (`targets/xkb-default-keyname.tsv`) the key that keyd's key table
gives the same Linux evdev code **[KEYD]**, by keyd's name, except the eleven keys whose name is a punctuation
character, which go by their alternative name (`apostrophe` for `'`, `leftbrace` for `[`). So no line of a written
file begins with `[` or `#`, which keyd's parser reads as a section or a comment **[KEYD]** (`src/ini.c`). The column
`aliases` holds keyd's other name of the key: an importer reads it (`coverage/keyd.md` §2), a build never writes it.

- **`keyName`**: a position's key name is `keys.<p>.name`, otherwise the table's name. A position the build writes
  without either is left out (`keyd.keyNameMissing`). Two positions with one name report `keyd.keyNameDuplicate`,
  and the later position in the order of §6 is left out.
- keyd accepts its names and alternative names on the left of an entry **[KM]**. The shifted names of its table
  (`!`, `A`) and unknown names are warnings of `keyd check`, and keyd skips the line.

## 3. States and sections

**States.** The build serves the modifier states made of `shift` (either Shift key), `altR` (the right Alt key,
AltGr) and `caps` (Caps Lock on) (SPEC §7.3). A state's output for position P is `resolve(P, S)` (SPEC §9.3),
written O(P, S): a text, a dead key, or nothing (an explicit nothing is nothing). A layer whose modifier sets need any
other component (`ctrl`, `alt`, `altL`, a custom component) is left out (`keyd.layerNotBuilt`). keyd applies the
layout under Control, Alt and Super too: Control with the key that types `z` sends Control+`z`, so shortcuts follow
the layout's characters **[KM]** (informative). A character U+0080 and above pressed with Control or Alt held is
sent as its sequence with that modifier held, which a program may take as shortcuts **[KM]**.

**Written positions.** A position is written when the hardware layers bind it in a served state. Positions that
operate a modifier or lock need no entry (the fixed entries below handle Shift, AltGr and Caps Lock), and `numLock`
positions are left out (`keyd.numLockKeyNotBuilt`): keyd would send their character whatever Num Lock says, and
left out, the host's number pad stays. A position the file binds in no served state is not written, and keyd passes
its key through **[KEYD]**.

**Sections.** The file holds these sections, in this order, `<n>` being the name (rule `name`):

| section | state | written when | holds |
|---|---|---|---|
| `[<n>:layout]` | none | always | every written position: O(P, {}) |
| `[<n>_shift:S]` | `shift` | always | every written position: O(P, {shift}) |
| `[<n>_altgr:G]` | `altR` | a layer of the build uses `altR` | every written position: O(P, {altR}) |
| `[<n>_altgr+<n>_shift]` | `shift`, `altR` | with `[<n>_altgr:G]` | every written position: O(P, {shift, altR}) |
| dead-key sections (§5) | | | |
| `[<n>_caps]` | `caps` | `capsLock` `layer` | the positions with O(P, {caps}) ≠ O(P, {}) |
| `[<n>_caps+<n>_shift]` | `caps`, `shift` | `capsLock` `layer`, and an entry to write | the positions with O(P, {caps, shift}) ≠ O(P, {shift}) |
| `[<n>_caps+<n>_altgr]` | `caps`, `altR` | the same, with `[<n>_altgr:G]` | the positions with O(P, {caps, altR}) ≠ O(P, {altR}) |
| `[<n>_caps+<n>_altgr+<n>_shift]` | `caps`, `shift`, `altR` | the same | the positions with O(P, {caps, shift, altR}) ≠ O(P, {shift, altR}) |

An entry is `<key name> = <value>`, the value written as §4 says, and `noop` where the output is nothing. The
layout section begins with the fixed entries `shift = layer(<n>_shift)`, `altgr = layer(<n>_altgr)` (when that
section is written) and `capslock = toggle(<n>_caps)` (with `capsLock` `layer`); `shift` and `altgr` are keyd's names
for both Shift keys and for the right Alt key **[KEYD]** **[KM]**.

**Why every section holds every written position** (D342). keyd looks a key up in the composite section with the
most layers whose layers are all active and that holds the key, else in the active layer that holds the key and was
activated last, else it sends the key itself **[KEYD]** (`src/keyboard.c`). A section that leaves a key out therefore
types what a section below gives, with the section's modifier held. A Unicode sequence sent with Shift held types
garbage (`#A` for `ö`). A key the Shift+AltGr composite leaves out types the value of the layer pressed last with the
other modifier held: Alt+key (no text), garbage, or a sequence with Alt held **[KM]**. The caps sections hold no modifier. The Shift and AltGr
sections, pressed after Caps Lock was turned on, hold every position. So the caps sections need only the positions
that Caps Lock changes **[KM]**. Turning Caps Lock on while Shift or AltGr is held makes the caps section the one
activated last. A position it holds then types its caps value with that modifier held (read in `src/keyboard.c`,
**unmeasured** for values other than those the composites hold).

**Caps Lock** (rule `capsLock`):

- `layer`: keyd keeps Caps Lock (`capslock = toggle(<n>_caps)`), and the host never sees Lock. The file's Caps Lock
  outputs type from the caps sections **[KM]**.
- `host`: the file has no caps section, and Caps Lock reaches the host. The host's US layout swaps the case of the
  ASCII letters keyd sends. A character keyd sends as a sequence types nothing when its sequence has a letter (`ä`,
  `Ä`, `Ó`), and its lower case when the sequence has digits only (`ó`) **[KM]**.

The rule picks `layer` in two cases. One is an output of the layout (a binding of a served state or a dead-key
result) with a character U+0080 or above. The other is a written position P and a state S ∈ {{}, {shift}} where
O(P, S + caps) is not O(P, S) with the case of its ASCII letters swapped. Otherwise the rule picks `host`. When a file
pins `capsLock` `host` and one of those cases holds, the build reports `keyd.capsLockFromHost` (one entry listing the
positions).

## 4. Values

| output | value written | measured |
|---|---|---|
| nothing (no binding in the state, or an explicit nothing) | `noop` | **[KM]** |
| U+0020 | `space` | **[KM]** |
| one character U+0021–U+007E | the character itself; keyd sends the US key and adds Shift where the character needs it | every one of the 94 **[KM]** |
| U+0008, U+0009, U+000A, U+000D, U+001B, U+007F | `backspace`, `tab`, `enter`, `enter`, `esc`, `delete` | **[KEYD]** |
| one character of keyd's table (below) | the character, UTF-8: keyd sends `<Cancel>` and the three base-36 digits of its index | **[KM]** |
| a dead key | `oneshot(<n>_d<i>)` (§5) | **[KM]** |
| several characters | `macro(` the characters, each as its own token as above (`space` for U+0020), separated by one space `)`: `macro(« »)`, `macro(e n t e r)` | every printable ASCII token, `(` and `)` included **[KM]** |

- **keyd's table** **[KEYD]** (`scripts/generate_xcompose`, `src/unicode.c`, `data/unicode.txt`): the code points
  U+0080 and above that keyd v2.6.0's `data/unicode.txt` (UnicodeData 14.0) names on a line of their own, surrogates
  left out, in file order. A character's index is its place in that list, counted from 0. Index 0, U+0080, counts as
  not found. Ranges that UnicodeData writes as a first and a last line (CJK ideographs, Hangul syllables, private
  use) have only those two code points. keyd drops a character outside the table without a warning **[KM]**, so the
  build reports it as `keyd.characterNotTypable`. When the kind is accepted, the entry is `noop`, and in a macro the
  whole entry is `noop`. A control character other than those of the table above is reported the same way. A keyd
  version with another table sends other sequences, so the compose lines of §6.2 belong to v2.6.0.
- A value that is not a single character or key needs `macro()`. keyd refuses `ab` or `é1` written bare **[KM]**.
  Inside a macro each character goes out by itself. A macro of ASCII characters types right with Shift held, and
  one with characters U+0080 and above types garbage with Shift held, so the build never lets Shift be held for one
  (§3). A macro holds at most 256 keys and an entry at most 512 bytes **[KEYD]** (`keyd.outputTooLong`, accepted as
  `noop`).
- A binding `{"key": K}` (SPEC §9.2) is K's output: its text, or its dead key. A key with neither types nothing.
- **Markers** are left out of the output (`keyd.markerNotCompiled`). **Normalisation** (SPEC §5): keyd does not
  normalise, so the build does what a Windows build does (`targets/windows.md` §6): with `normalization`
  `enabled`, every output and dead-key result is NFC-normalised at build time, each changed output reports
  `general.outputNormalized`, and the build reports `general.normalizationNotApplied` once.

## 5. Dead keys

How the dead-key model of SPEC §10 and §14.2 becomes keyd's `oneshot` layers (SPEC §14.2, "One model, every
target"). A `oneshot` layer is active for the next key press only **[KEYD]**.

| model (SPEC §10, §14.2) | keyd |
|---|---|
| dead key D, built (rule `deadKeys`) | the section `[<n>_d<i>]`, *i* its place in `deadKeys` from 1 |
| a binding that is dead key D | `oneshot(<n>_d<i>)`; D not built: `noop` (`keyd.deadKeyNotBuilt`) |
| an entry with base B, result R | for every written position P and state S that types B (O(P, S) = B; B `{"deadKey": E}`: P types E): `P = R` in the section of D for S (below) |
| result `{"deadKey": F}` (chained) | `oneshot(<n>_d<j>)`, F's section; F not built: the entry is not written |
| entries in order, first match wins | the first entry per position and state is written |
| a base no written position types | not written (it cannot be pressed) |
| the backspace action (U+0008) as base | the position that types it |
| `noMatch`, `spacing` | not compiled: keyd's own behaviour below (`keyd.deadKeyFallback`) |

**Sections of D** (D344), after the four sections of the layout, in `deadKeys` order:

| section | state | written | holds |
|---|---|---|---|
| `[<n>_d<i>]` | none | always | the entries whose base a position types in state {} |
| `[<n>_d<i>+<n>_shift]` | `shift` | always | the entries whose base a position types in {shift}; then every other position of `[<n>_d<i>]`, with O(P, {shift}) |
| `[<n>_d<i>+<n>_altgr]` | `altR` | with `[<n>_altgr:G]`, when a position types an entry's base or D itself in a state with `altR` | the entries of {altR}; then every other position of `[<n>_d<i>]`, with O(P, {altR}) |
| `[<n>_d<i>+<n>_altgr+<n>_shift]` | `shift`, `altR` | with the one before | the entries of {shift, altR}; then every other position of `[<n>_d<i>]`, with O(P, {shift, altR}) |

The composites take precedence over every plain section **[KEYD]**, so Shift held before or after the dead key gives
the Shift entries. The "other positions" keep a key of the dead layer from typing its unshifted result with Shift
held, which is garbage without them **[KM]**. Dead sections come before the caps sections, so they take precedence
over them on a tie of equal-sized composites **[KEYD]**.

**What keyd types without an entry** (`keyd.deadKeyFallback`, warning, one entry per build with dead keys, the dead
keys and their `noMatch` in `detail`) **[KM]**:

- a key without an entry types its own output in the state, and the dead key ends. The spacing is not typed, so
  every dead key behaves as with `noMatch` `emitText`, whatever its `noMatch` says;
- Space without an entry types a space;
- D pressed again without an entry types nothing, and D stays pending;
- another dead key E without an entry makes E pending (the model types E's spacing and leaves nothing pending);
- after a chained result F, a key without an entry of F takes D's entry when D has one (both layers stay active
  until the next key);
- with `capsLock` `layer` and Caps Lock on, a pending dead key composes as though Caps Lock were off: its section and
  composites come before the caps sections (`keyd.deadKeyCapsLock`, warning, once per build with dead keys and caps
  sections).

## 6. The file

### 6.1 The `.conf` file

One text file, UTF-8, LF line ends, a blank line between sections:

```
# <metadata.name>
[ids]
<one line per item of ids>

[global]
default_layout = <n>

[<n>:layout]
shift = layer(<n>_shift)
altgr = layer(<n>_altgr)
capslock = toggle(<n>_caps)
<key name> = <value>
…
```

then the sections of §3 and §5 in the order given there. Within a section, entries follow the order of the position
table's rows, then the other positions in code-point order of their ids. The first line is a comment, which keyd
skips **[KEYD]**. The `[ids]` lines come from rule `ids` (default `*`). keyd matches a device id by its beginning, and
`-` leaves a device out of `*`. keyd checks no line of the section **[KEYD]** **[KM]**, so the schema does (SPEC
§16.20). The file holds no `[main]`, `[aliases]`, `include` or other `[global]` entries. Installing it (where it
goes, `keyd reload`) is up to the tool. The file decides only `ids` and the name.

### 6.2 Compose lines

The build also writes, as a second file, the lines of keyd v2.6.0's compose file for the characters U+0080 and above
that the `.conf` sends, one line per character, in ascending order of their index **[KEYD]** (`data/keyd.compose`):

```
<Cancel> <d1> <d2> <d3> : "<character>"
```

with *d1 d2 d3* the base-36 digits (`0`–`9`, `a`–`z`) of the character's index (§4). The display server's input
method must read these lines (an `~/.XCompose` that holds or includes them), and its layout must be US **[KEYD]**.
Only then do the sequences type (`keyd.unicodeNeedsCompose`, warning, one entry per build that sends such a
character). These lines type the same as keyd's whole compose file for the characters the layout sends **[KM]**.
keyd's data is not copied into this repository. A tool carries the table with keyd's licence notice and writes the
lines.

## 7. Limits

keyd refuses or cuts a configuration over its limits **[KEYD]** **[KM]**. The build counts and reports, and it never
writes a file over a limit (D345).

| limit | count | kind | in the file | accepted |
|---|---|---|---|---|
| 26 layers | every section of §3 and §5 counts one, the layout section included (keyd adds six of its own to its 32) | `keyd.tooManyLayers` (error) | fewer dead keys in `deadKeys`, or `capsLock` `host` | the dead keys from the first that does not fit on, in `deadKeys` order, are not built (`keyd.deadKeyNotBuilt`) |
| 256 macros | every entry whose value is a character U+0080 or above or a `macro()` counts one, repeats included | `keyd.tooManyMacros` (error) | fewer dead keys, `capsLock` `host`, or fewer such outputs | after the 256th, in the order of the file, such an entry is `noop` |
| 4096 lines, 65,536 bytes | the written file | `keyd.fileTooLarge` (fatal) | fewer dead keys, `capsLock` `host`, or shorter outputs | — |

A layout with the four layout sections and all four caps sections has 18 layers left: nine dead keys with their
Shift composite, or four with their AltGr composites too.

## 8. Carried, not compiled

Touch layer sets, flicks, long-press and multi-tap (`general.touchDropped`); `displays` (`general.displayDropped`);
`tests` (`general.testsDropped`); extensions and CLDR `special` (`general.extensionDropped`); metadata other than the
name (`general.metadataDropped`); transforms and reorders (`keyd.transformNotCompiled`); markers
(`keyd.markerNotCompiled`); `settings.capsLockOffBy` `shift` and `settings.bidiMarksOnShiftBackspace`
(`keyd.settingNotCompiled`). A file without hardware layers reports `keyd.noHardwareLayers`. When the kind is
accepted, the file holds `[ids]`, `[global]` and an empty layout section, and keyd passes every key through **[KM]**.

## 9. Pinning

`pin -target keyd` writes `ids`, `name`, `capsLock`, `deadKeys` and `keys.<p>.name` of every written position. A
pinned file builds the same `.conf` with any later table and reports no `keydDefault.*`.

## 10. Measured and unmeasured (informative)

Measured **[KM]** with keyd v2.6.0 (commit `7c0aecb`) and libxkbcommon (US evdev layout, keyd's compose file,
`en_US.UTF-8`), in containers. Every file below passes `keyd check`, except the files over the limits of §7, which
are meant to fail. What was measured:

- the section shape of §3, with both Shift keys and both press orders of Shift and AltGr;
- the 94 printable ASCII characters as values and as macro tokens, and macros in the Shift and AltGr sections;
- the Caps Lock layer and its Shift composite, the Caps Lock key pressed while Shift is held, an empty
  `[<n>_caps]` section (Caps Lock then changes nothing), and the host's Caps Lock on characters sent as sequences;
- dead keys with their Shift, AltGr and Shift+AltGr composites, Space, the dead key twice, a chained dead key, a
  pending dead key with the caps layer on, and the fallbacks of §5;
- Control and Alt under the layout;
- the limits of §7, an empty layout section (§8), and the compose lines of §6.2 against the whole compose file.

The example `examples/keyd-latin-deadkey.kbl.json` was written out by hand with these rules, and its file typed what
the example says.

Not measured:

- a running daemon on a real device (keyd's test harness runs its configuration and keyboard code, not the daemon);
- X11 and Wayland programs other than libxkbcommon's compose reading (keyd's manual says GTK4 crashed with keyd's
  whole compose file);
- Caps Lock turned on while Shift or AltGr is held, for a position the caps composites leave out (§3);
- a dead key typed with AltGr held, with AltGr still held for the next key (§5).
