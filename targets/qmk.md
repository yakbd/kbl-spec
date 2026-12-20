# Target `qmk`: default rules and pinning (normative)

How a `.kbl.json` file becomes the keymap of a programmable keyboard, when its member is silent: a QMK
`keymap.json` (`targets.qmk`, SPEC §16.13), a VIA `.layout.json` (`targets.via`, §16.17) or a Vial `.vil`
(`targets.vial`, §16.18) for one board (coverage `coverage/qmk.md`), and how a `keymap.json` is read back. Each
output is written only when the file adds its member (SPEC §16). The VIA and Vial outputs read the board and the
layers from `targets.qmk`. These outputs are data files; building and flashing the firmware are the user's. Facts
about QMK, VIA and Vial are cited as **[QMK]** (QMK's public documentation, docs.qmk.fm: `keymap.json`, `info.json`,
basic keycodes, modifier keycodes, layers; and its schema `data/schemas/keymap.jsonschema`), **[VIA]** (the VIA
application's public source, read for the shape of its saved file), **[VIAL]** (the Vial application's public source,
read for the shape of `.vil`) or **unmeasured** (this specification's choice; §10 lists what the verification checks).
All are recorded in `CLEAN-ROOM.md` ("QMK, VIA, Vial and Kanata"); no code or table of theirs is copied. No physical
board was used: the target is checked by firmware builds and host tests only.

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): a fixed table and one-line rules, no heuristics. They are
   knowingly wrong for many boards and layouts. A layout that needs anything else says it in its own `targets.qmk`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `qmkDefault.<rule>` (SPEC §17.1) with what it decided in `detail.value`;
   policy `accept` by default, `"qmkDefault.*": "error"` makes a file fully explicit.
4. **The keyboard sends keys, never characters** (D323). A character is typed by sending the host press that
   `hostLayout` gives for it (SPEC §16.12): the output types the file's layout only while the host has that
   layout selected. A character the host layout cannot type in one press is a loss (`qmk.characterNotTypable`).
5. **The board is the file's, not a rule's.** `keyboard`, `layout` and `keys` have no default in a build
   (`qmk.boardMissing`). A tool fills them from the board's `info.json` (rule `positions`, §3).

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `keymap` | the keymap name: `yakbd` | `keymap` | 6 |
| `keycode` | the base-layer keycode of a board key whose position the base layer does not bind: its position's keycode in `targets/qmk-default-keycode.tsv`; `KC_NO` for a board key without a position | `keys[].keycode`, a binding | 2 |
| `layers` | no layers above the base layer: every modifier key is the host's own key | `layers` | 4 |
| `layerCount` | the board holds 4 layers for VIA and Vial | `layerCount` | 6 |
| `matrix` | the matrix size: one more than the largest row and the largest column of `keys[].matrix` | `matrix` | 6 |
| `positions` | when a tool fills `keys` from an `info.json`: the position of each board key by row and place (§3) | `keys[].position` | 3 |
| `viaName` | the VIA file's name: `metadata.name`, cut to 250 characters | `targets.via.name` | 6 |
| `vialUid` | the Vial keyboard id: `0` | `targets.vial.uid` | 6 |
| `vialLayoutOptions` | the Vial layout options: `0` | `targets.vial.layoutOptions` | 6 |

## 2. Position table

The default table from position names to keycodes: `targets/qmk-default-keycode.tsv` (SPEC §16, "Position
tables"). Its columns: `position`; `keycode`, the QMK keycode of the key with that W3C code value (the short
spelling of QMK's basic keycodes, HID usage page 7) **[QMK]**; `long`, QMK's long spelling of the same keycode,
which the import also reads; `via`, the spelling VIA and Vial use where it differs (`KC_SLCK` for `KC_SCRL`, `KC_RO`
for `KC_INT1`) **[VIA]** **[VIAL]**; and `source`.

- **`keycode`**: the base layer holds for a board key whose position it does not bind the keycode of that position in
  the table, so that keys a layout leaves alone (Escape, Enter, the arrows, the modifiers) stay those keys. A position
  without a row holds `KC_NO` (`qmk.keycodeMissing`), and so does a board key without a position. A pinned
  `keys[].keycode` wins over both and over a binding.
- The host keys of `hostLayout` are named by the same names; a character whose host key has no row is not
  typable (`qmk.characterNotTypable`).
- `Backslash` is `KC_BSLS`: the key left of Enter on ISO boards sends `KC_BSLS` too, not `KC_NUHS`, knowingly
  (unmeasured on hosts that tell the two apart).

## 3. The board

A `keymap.json` holds one keycode per key of the board's layout macro, in the order of that macro's key list in the
board's `info.json` (`layouts.<LAYOUT_name>.layout`, each entry with `matrix`, `x`, `y`, `w`, `h`) **[QMK]**.
`targets.qmk.keys` is that list: entry *i* is the board's *i*-th key, `position` the position of the file it is,
`matrix` its `[row, column]`. A position may be the position of several board keys (two Space keys of a split board):
each of them types it. A position bound in a built layer that no entry names is left out
(`qmk.positionWithoutBoardKey`).

**Rule `positions`** (used only by a tool that fills `keys` from an `info.json`). The board's keys are put in rows by
their `y` rounded down to a whole number, each row ordered by `x`. The rows are matched from the bottom up to these
six rows of positions, bottom row first, and the *k*-th key of a board row gets the *k*-th position of its row:

1. `ControlLeft MetaLeft AltLeft Space AltRight MetaRight ContextMenu ControlRight`
2. `ShiftLeft KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight`
3. `CapsLock KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter`
4. `Tab KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash`
5. `Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace`
6. `Escape F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12`

A board key past the end of its row, and every key of a board row above the sixth, gets no position. The rule knows
nothing of split, ortholinear, ISO or 40 % boards and is wrong for most of them. Every key it assigns is listed in
`qmkDefault.positions`. The `matrix` of each key is copied from the `info.json`. A position the rule gives a key that
the file does not have is added to `positions` (with no scan code, so the file stays valid, SPEC §19), and each added
position is reported (yakbd: the info diagnostic `board.positionAdded`, one entry per position, D332). The rule never
removes a position.

## 4. Layers and modifiers

**Base layer (layer 0).** For each board key with position *P*: its pinned `keycode` if any; else, when *P* is a key
of a `layers` entry, `MO(n)` of the first such layer *n*; else the binding of *P* for the empty modifier state (SPEC
§9.3) as the host press of its character (§5); else rule `keycode`.

**Modifiers reach the host (rule `layers`).** Without `layers`, Shift, Control, Alt, AltGr, GUI and Caps Lock are the
host's own keys (their keycodes from the table): holding Shift on the board holds Shift on the host, which types
what its layout gives for Shift and the base layer's press. That is right where the file's Shift layer types what
the host's Shift does with the same keys, and wrong elsewhere. Every modifier set of the hardware layers that no
`layers` entry builds is reported once as `qmk.stateFromHost` (a warning).

**Built layers.** Entry *n* − 1 of `layers` is firmware layer *n* (1 to 15). While one of its `keys` is held
(`MO(n)` in the base layer), each board key with position *P* holds:

- `KC_TRNS` when *P* is one of the layer's keys;
- the host press of the character that *P*'s binding for the layer's `modifiers` types (SPEC §9.3), when it has one;
- `KC_NO` when *P* has no binding for those modifiers and the base layer binds it: the state types nothing there
  (SPEC §9.3);
- `KC_TRNS` otherwise (a position the hardware layers never bind, such as Enter or an arrow, and a board key without a
  position): the key falls through to its base-layer keycode.

A layer key sends nothing to the host: a Shift key that is a layer key sends no Shift, so Shift with the mouse or in
shortcuts no longer works on it. When keys of several layers are held, the highest-numbered layer types (QMK's layer
order) **[QMK]**. A state such as Shift with AltGr is typed only by a layer built for it, and a layer is reached by its
own keys only. A layer key that the base layer binds loses its binding (`qmk.layerKeyBound`).

## 5. Characters: the host press

A binding that types exactly one character *c* (a Text of one Unicode scalar value, `{"output"}` of one without
markers, `{"key"}` of a key whose output is one) is sent as `hostLayout.characters[c]`: the keycode of its
host key in the position table, wrapped in one modifier keycode per held modifier **[QMK]**, outermost first in the
order Control, Shift, Alt, GUI:

| host modifier | wrapper | with `altR` in the same press |
|---|---|---|
| `ctrl` | `LCTL(…)` | `RCTL(…)` |
| `shift` | `LSFT(…)` | `RSFT(…)` |
| `alt` | `LALT(…)` | — (excluded) |
| `altR` | `RALT(…)` | `RALT(…)` |
| `gui` | `LGUI(…)` | `RGUI(…)` |

A press with `altR` uses the right-hand wrapper for every modifier, as a QMK keycode holds modifiers of one side only
**[QMK]**: `"€": { "position": "KeyE", "modifiers": ["altR"] }` is `RALT(KC_E)`, Shift with AltGr on `KeyE`
`RSFT(RALT(KC_E))`. That the host types the same with a right-hand Shift, Control or GUI as with the left one is
unmeasured (§10).

An explicit nothing (`{"output": ""}`, SPEC §9.2) is `KC_NO`, without a loss. What is left out: a binding of a dead key (`qmk.deadKeyNotCompiled`); a binding of no character, of several, of
CodeUnits or with a marker (`qmk.outputNotOneCharacter`); a character without an entry or whose host key has no row
(`qmk.characterNotTypable`); every character binding when the file has no `hostLayout`
(`qmk.hostLayoutMissing`). A left-out binding holds `KC_NO` in the base layer and `KC_TRNS` in a built layer.

## 6. Outputs

**`keymap.json`** **[QMK]**: a JSON object with `keyboard`, `keymap` (rule `keymap`), `layout` and `layers`, one array
per built layer with one keycode per entry of `keys`, in the spelling of the table's `keycode` column and the
wrappers and layer keys of §4–§5. Nothing else is written. Whether a keycode with a wrapper, as written, is accepted by
`qmk compile` is checked by the verification (§10).

**VIA `.layout.json`** **[VIA]**: a JSON object with `name` (rule `viaName`), `vendorProductId` (the vendor id × 65536
\+ the product id, as a JSON number) and `layers`, one array per built layer of
`matrix.rows` × `matrix.cols` keycodes, row by row (the keycode of the board key at `[row, column]` at index
row × cols + column), in the spelling of the table's `via` column. In a pinned `keys[].keycode` each name that the
table's `keycode` or `long` column holds is written in its `via` spelling, the rest as it stands. Places no key uses
hold `KC_NO`.
`macros` is not written: VIA compares a present `macros` with the board's macro count and refuses a file whose count
differs. VIA loads the file only on the board with these ids and only when each layer has the board's number of places. It
needs `targets.via.vendorId` and `productId` (`qmk.viaIdMissing`) and a `matrix` on every key, inside `matrix` when that is given (`qmk.matrixMissing`). More built layers than
`layerCount` (rule `layerCount`: 4, QMK's `DYNAMIC_KEYMAP_LAYER_COUNT` default **[QMK]**) is `qmk.tooManyLayers`.
A file with fewer layers than the board changes only the board's first layers, and VIA fails on a file with more
layers than the board (from VIA's loader source). VIA loads a name it does not know as `KC_NO`, without a message.

**Vial `.vil`** **[VIAL]**: a JSON object with `version` `1`, `uid` (rule `vialUid`, written as a JSON number),
`layout` (per built layer, per row, per column the keycode, in the VIA spelling; places no key uses hold `KC_NO`),
`encoder_layout` (one empty array per built layer), `layout_options` (rule `vialLayoutOptions`), `tap_dance`,
`combo`, `key_override` and `alt_repeat_key` (empty arrays), `settings` (an empty object), `vial_protocol` `6` and
`via_protocol` `9`. Vial asks before it loads a file whose `uid` is not the board's. It
needs a `matrix` on every key, inside `matrix` when that is given (`qmk.matrixMissing`) and at most `layerCount` built layers (`qmk.tooManyLayers`).
`macro` is not written: Vial replaces the board's macros with the file's list, an empty list included (and asks for
the board to be unlocked first); without the member it keeps them. Measured with Vial's own loader on a simulated
board (§10): it reads neither `version` nor the two protocol values; the empty lists and `settings` leave the board's
tap dances, combos, key overrides, alternate repeat keys and settings as they are; `layout_options` is sent to the
board when it differs from the board's; places and layers the board lacks are skipped. Vial loads a name it does not
know as `KC_NO`, without a message: the table's `via` spellings, `KC_NO`, `KC_TRNS`, `MO(n)` and the wrappers of §5,
nested, are names it knows (QMK's current names `KC_SCRL`, `KC_NUM` and `KC_LNG1` are not); a pinned keycode is
written as it stands (with the respelling above).

## 7. Import of `keymap.json`

`convert` from `qmk` reads a `keymap.json` together with the board and the host table: `targets.qmk.keys` and
`hostLayout` of a `.kbl.json` given with it (a tool may fill them from the board's `info.json` by rule
`positions` and from the host's layout file). It writes a file of the newest version (0.13) that adds `targets.qmk`
and no other output (SPEC §16, D338):

- `metadata`: `id` `und`, `name` the `keyboard` and `keymap` of the input joined by a space, `provenance.format`
  `qmk`;
- `positions`: each position of `keys`, without scan codes;
- `targets.qmk`: `keyboard`, `layout` and `keymap` of the input, and `keys`; `hostLayout` as given;
- `hardware.layers`: one layer for the empty modifier state. For each board key with position *P* and layer-0
  keycode *k* (in either spelling of the table, wrappers of §5 in any order), in this order: when *k* is a host
  press of a character of `hostLayout` (the first character in code-point order when several share the
  press), *P* is bound to that character; when *k* is the keycode of rule `keycode` for *P*, `KC_NO` or `KC_TRNS`, no
  binding; otherwise no binding (`qmk.keycodeNotImported`). When several board keys have the position *P*, the first
  of them decides.

Layers 1 and up are left out (`qmk.layerNotImported`, one entry per layer). A `keymap.json` that is not an object with
`layers` of string arrays, or whose layers do not have one keycode per entry of `keys`, is `qmk.malformed` (fatal).
Without `keys` the import is `qmk.boardMissing`. VIA and Vial files are not read.

## 8. Pinning

`pin -target qmk` writes every value a rule decided into `targets.qmk`: `keymap`, `keys[].keycode` of every board key
that rule `keycode` decided (the table's `keycode` spelling), `layers` (`[]` when rule `layers` decided),
`layerCount` and `matrix`; and, when the file adds them, `targets.via.name`, `targets.vial.uid` and
`targets.vial.layoutOptions`. Rule `positions` is
used only when `keys` is filled, never by a build. A pinned file builds the same outputs with any later table and reports no
`qmkDefault.*`.

## 9. Carried, not compiled

Touch layer sets, flicks, long-press and multi-tap (`general.touchDropped`); `displays` (`general.displayDropped`);
`tests` (`general.testsDropped`); extensions and CLDR `special` (`general.extensionDropped`); metadata
(`general.metadataDropped`); transforms and reorders (`qmk.transformNotCompiled`); dead keys
(`qmk.deadKeyNotCompiled`); `settings` (the host's Caps Lock and Num Lock apply). Scan codes and position names are not
used. A file without hardware layers reports `qmk.noHardwareLayers`. When the kind is accepted, the base layer holds rule `keycode` for
every key.

## 10. Measured and unmeasured (informative)

Checked by firmware build and host tests only; no physical board was used. The
verification of `yakbd/yakbd-cli` is to compile written `keymap.json` files with `qmk compile` in QMK's container and
check the HID reports of the firmware's host tests against the presses of the host table; VIA and Vial files are checked
against their file formats, and a written `.vil` is loaded by Vial's own loader (`restore_layout` of vial-gui) on a
simulated board with macros, tap dances, combos, key overrides and alternate repeat keys, recording what it sends
(§6). Unmeasured until then: the wrapped keycodes in `keymap.json`, the right-hand modifiers of §5 on each host, VIA's
loading of the written files (read from its source only), and rule `positions` on real `info.json` files.
