# Coverage: QMK keymap.json, VIA and Vial files

What a QMK `keymap.json`, a VIA `.layout.json` and a Vial `.vil` hold, with their home in `.kbl.json` (target `qmk`,
`targets/qmk.md`). `keymap.json` is written and read; VIA and Vial files are written only. All three hold keycodes,
not characters: the characters come from the host table `targets.hostLayout` (SPEC §16.12).

## 1. Sources

QMK's documentation (`keymap.json`, `info.json`, basic and modifier keycodes, layers) and its schema
`data/schemas/keymap.jsonschema`; the VIA application's source for its saved file; the Vial application's source for
`.vil` (`CLEAN-ROOM.md`, "QMK, VIA, Vial and Kanata"). No code or table was copied.

## 2. keymap.json

| member | home in `.kbl.json` |
|---|---|
| `keyboard` | `targets.qmk.keyboard` |
| `keymap` | `targets.qmk.keymap` (rule `keymap`) |
| `layout` | `targets.qmk.layout` |
| `layers[0]` | the hardware layer for the empty modifier state, through `targets.qmk.keys` and `targets.hostLayout` (`targets/qmk.md` §4, §5, §7) |
| `layers[n]`, n ≥ 1 | written: `targets.qmk.layers[n-1]`; read: left out (`qmk.layerNotImported`) |
| a keycode of a layer | written: the host press of a binding, rule `keycode`, a pinned `targets.qmk.keys[].keycode`, `MO(n)`, `KC_TRNS`, `KC_NO`; read: a binding when it is a host press, else nothing (`qmk.keycodeNotImported`) |
| `author`, `notes`, `version`, `config`, `host_language`, `converter`, `encoders`, `macros`, `keycodes`, `dip_switches`, `modules` | not written; not read |

## 3. VIA .layout.json

| member | home in `.kbl.json` |
|---|---|
| `name` | `targets.qmk.via.name` (rule `viaName`) |
| `vendorProductId` | `targets.qmk.via.vendorId` × 65536 + `targets.qmk.via.productId` |
| `layers` | the built layers, one keycode per place of `targets.qmk.matrix`, row by row, placed by `targets.qmk.keys[].matrix` |
| `macros` | not written |
| `encoders` | not written |

## 4. Vial .vil

| member | home in `.kbl.json` |
|---|---|
| `version` | written `1` |
| `uid` | `targets.qmk.vial.uid` (rule `vialUid`) |
| `layout` | the built layers, per row and column of `targets.qmk.matrix`; places no key uses hold `KC_NO` |
| `layout_options` | `targets.qmk.vial.layoutOptions` (rule `vialLayoutOptions`) |
| `encoder_layout` | written as one empty array per built layer |
| `macro` | not written: Vial would replace the board's macros with it (`targets/qmk.md` §6) |
| `tap_dance`, `combo`, `key_override`, `alt_repeat_key` | written empty |
| `settings` | written as an empty object |
| `vial_protocol`, `via_protocol` | written `6` and `9` (`targets/qmk.md` §6) |

## 5. The board's info.json (read to fill `targets.qmk`)

| member | home in `.kbl.json` |
|---|---|
| `keyboard_name`, `manufacturer` | not used |
| `usb.vid`, `usb.pid` | `targets.qmk.via.vendorId`, `productId` |
| `layouts.<LAYOUT_name>` | `targets.qmk.layout` (the layout the user names) |
| `layouts.<…>.layout[]` `matrix` | `targets.qmk.keys[].matrix` |
| `layouts.<…>.layout[]` `x`, `y` | `targets.qmk.keys[].position` by rule `positions` (`targets/qmk.md` §3) |
| `layouts.<…>.layout[]` `w`, `h`, `label`, `hand`, `encoder`, `r`, `rx`, `ry` | not used |
| `layout_aliases`, `community_layouts`, `matrix_pins`, `diode_direction`, other members | not used |
