# Coverage: Kanata configuration files

What a Kanata configuration file (`.kbd`) holds, with its home in `.kbl.json` (target `kanata`, `targets/kanata.md`).
The build direction only: **there is no importer**. A Kanata file holds keys, not characters: the characters come
from the host table `targets.hostLayout` (SPEC §16.12).

## 1. Sources

Kanata's configuration guide and the key names of its parser (`CLEAN-ROOM.md`, "QMK, VIA, Vial and Kanata"). No code
or table was copied.

## 2. The file

| element | home in `.kbl.json` |
|---|---|
| a `;;` comment | the first line: `metadata.name` and `targets.hostLayout.name` |
| `defsrc` | the bound positions and the layer keys (`targets/kanata.md` §5), by their key names (`targets.kanata.keys`, rule `keyName`) |
| `deflayer base` | the hardware layer for the empty modifier state, as host presses (`targets/kanata.md` §3, §4) |
| `deflayer layer<n>` | `targets.kanata.layers[n-1]` |
| `layer-while-held` | the keys of `targets.kanata.layers` |
| a chord `C-`, `A-`, `RA-`, `S-`, `M-` | the modifiers of a host press |
| `_`, `XX` | a key that falls through; a binding left out |
| `defcfg`, `defalias`, `deflayermap`, `deflocalkeys-*`, `tap-hold`, `one-shot`, `macro`, `unicode`, `multi` and other actions | not written |
