# Target `kanata`: default rules and pinning (normative)

How a `.kbl.json` file becomes a Kanata configuration file (`.kbd`), when `targets.kanata` (SPEC §16.14) is silent
(coverage `coverage/kanata.md`). Kanata runs on the host, reads the keys of the keyboard and sends other keys in their
place. Facts about Kanata are cited as **[KAN]** (Kanata's public configuration guide and the key names of its public
source, recorded in `CLEAN-ROOM.md`, "QMK, VIA, Vial and Kanata"; no code or table of it is copied) or **unmeasured**
(this specification's choice; §8).

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): a fixed table and one-line rules, no heuristics, knowingly
   wrong for many layouts. A layout that needs anything else says it in `targets.kanata`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `kanataDefault.<rule>` (SPEC §17.1) with what it decided in `detail.value`;
   policy `accept` by default, `"kanataDefault.*": "error"` makes a file fully explicit.
4. **Kanata sends keys, never characters** (D323). A character is typed by sending the host press that
   `targets.hostLayout` gives for it (SPEC §16.12), as in the QMK target (`targets/qmk.md` §5): the output types the
   file's layout only while the host has that layout selected.

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `keyName` | the Kanata key name of a position: its name in `targets/kanata-default-keyname.tsv` | `keys.<p>.name` | 2 |
| `layers` | no layers above the base layer: every modifier key is the host's own key | `layers` | 3 |

## 2. Position table

The default table from position names to Kanata key names: `targets/kanata-default-keyname.tsv` (SPEC §16, "Position
tables"). Its names are Kanata's short key names, the ones its guide uses in `defsrc` **[KAN]**; positions whose name
in Kanata depends on the host system (`PrintScreen`, `KanaMode`, `Lang1`, `Lang2`), `IntlYen` and `NumpadEqual` have no row.

- **`keyName`**: a position's key name is `keys.<p>.name`; otherwise the table's name; otherwise it has none, and a
  position the build remaps without one is left out (`kanata.keyNameMissing`). Two positions with one name report
  `kanata.keyNameDuplicate`.
- The host keys of `targets.hostLayout` are sent by the table's names; a character whose host key has no row is not
  typable (`kanata.characterNotTypable`).

## 3. Layers and modifiers

As in the QMK target (`targets/qmk.md` §4), with Kanata's actions:

- **Base layer** (`deflayer base`): for each key of `defsrc` with position *P*: `(layer-while-held layer<n>)` when *P*
  is a key of the first `layers` entry *n* that lists it; else the host press of the character that *P*'s binding for
  the empty modifier state types (§4); else *P*'s own key name. A left-out binding is `XX` (Kanata's no-op).
- **Modifiers reach the host** (rule `layers`): without `layers`, the modifier keys are not in `defsrc` (unless a
  hardware layer binds them), so Kanata
  leaves them to the host, which types what its layout gives for the held modifiers and the base layer's press. Every
  modifier set of the hardware layers that no `layers` entry builds is reported once as `kanata.stateFromHost` (a
  warning).
- **Built layers** (`deflayer layer<n>`, entry *n* − 1 of `layers`): while one of its keys is held, each key of
  `defsrc` with position *P* holds `_` (Kanata's transparent key) when *P* is one of the layer's keys, the host press of
  the character *P*'s binding for the layer's `modifiers` types when it has one, `XX` when it has none and the base
  layer binds *P* (the state types nothing there, SPEC §9.3), and `_` otherwise. A layer key sends
  nothing to the host; a layer key that the base layer binds loses its binding (`kanata.layerKeyBound`). When keys of
  several layers are held, the last one pressed decides (unmeasured).

## 4. Characters: the host press

A binding that types exactly one character *c* (as `targets/qmk.md` §5) is sent as the chord of
`targets.hostLayout.characters[c]` **[KAN]**: the prefixes `C-` (`ctrl`), `A-` (`alt`) or `RA-` (`altR`), `S-` (`shift`)
and `M-` (`gui`), in that order, then the Kanata name of the host key: `"€": { "position": "KeyE", "modifiers":
["altR"] }` is `RA-e`. What is left out, and how, is as in the QMK target with the Kanata kinds:
`kanata.deadKeyNotCompiled`, `kanata.outputNotOneCharacter`, `kanata.characterNotTypable`,
`kanata.hostLayoutMissing`; a left-out binding is `XX` in the base layer and `_` in a built layer. An explicit nothing
(`{"output": ""}`) is `XX`, without a loss.

## 5. The file

One text file, UTF-8, LF line ends **[KAN]**:

```
;; <metadata.name>, for the host layout <targets.hostLayout.name>
(defsrc <key names, separated by spaces>)
(deflayer base <one action per key of defsrc>)
(deflayer layer1 <…>)
```

`defsrc` holds, by their key names, every position that a hardware layer binds and every key of `layers`, in the
order of the position table's rows, then the other positions in code-point order of their ids (fixed, not a rule:
the order changes nothing Kanata does). The first line is a comment (`;;`); without `targets.hostLayout.name` it ends after the layout's name. Keys outside
`defsrc` are not touched by Kanata. No `defcfg` is written. The user starts Kanata with the file; installing Kanata and
its permissions on the host are the user's.

## 6. Pinning

`pin -target kanata` writes `keys.<p>.name` of every position of `defsrc` and `layers` (`[]` when rule `layers`
decided). A pinned file builds the same `.kbd` with any later table and reports no `kanataDefault.*`.

## 7. Carried, not compiled

Touch layer sets, flicks, long-press and multi-tap (`general.touchDropped`); `displays` (`general.displayDropped`);
`tests` (`general.testsDropped`); extensions and CLDR `special` (`general.extensionDropped`); metadata other than the
name (`general.metadataDropped`); transforms and reorders (`kanata.transformNotCompiled`); dead keys
(`kanata.deadKeyNotCompiled`); `settings`. A file without hardware layers reports `kanata.noHardwareLayers`; accepted,
`defsrc` lists every row of the position table and the base layer sends each key itself. There is no importer.

## 8. Measured and unmeasured (informative)

Unmeasured until the verification of `yakbd/yakbd-cli` runs written files through Kanata in a container and checks
the keys it sends against the presses of the host table: the table's names, the chords of §4, the order of `defsrc`,
and the layers of §3.
