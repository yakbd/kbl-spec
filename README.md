# kbl-spec

**The `.kbl.json` keyboard-layout format.** One open JSON file describes a keyboard layout and every choice its
builds need; the [YAKBD](https://yakbd.github.io/) tools turn it into installable layouts and convert it to and from
other keyboard formats. The format is a superset of Unicode CLDR Keyboard 3.0.

Version **0.8** (0.7 with QMK, VIA, Vial, Kanata, `.dof` and akl.gg: five members of `targets`, 50 loss kinds, 18 default rules, and a finger per position, `metadata.year` and `metadata.url`; 0.7 is 0.6 with eight more loss kinds, one more default rule and six integer maxima; 0.6 is 0.5 with one more loss kind; 0.5 is 0.4 with a taskbar icon for Windows layouts) builds for:

- Windows (layout DLL with its installer and taskbar icon, `.klc`)
- macOS (`.keylayout` bundle)
- Linux (XKB and Compose, Wayland and X11)
- Android (physical keyboards; on-screen keyboard)
- iOS (on-screen keyboard)
- ChromeOS (input-method extension)
- Keyman (`.kmp` package; `.kmn` and touch layouts)
- Programmable keyboards (QMK `keymap.json`, VIA, Vial) and Kanata, through a host-layout table
- `.dof` and akl.gg layout files (read and written)

It also holds touch layers (rows, key sizes, long-press, multi-tap, flicks) and reads `.kcm`, `.kmn`, Keyman touch
layouts and kbdgen bundles. A 0.4 to 0.7 file stays valid as it is and becomes a 0.8 file by changing `"kbl"` and `"$schema"`; so does a file of
the withdrawn previews 0.1–0.3 become a 0.4 file ([compatibility](COMPATIBILITY.md)).

## Documentation

The documentation is on the website:

- [The format: why, an example, validating a file](https://yakbd.github.io/spec/)
- [Specification](https://yakbd.github.io/spec/format) · [reference of every member, with examples](https://yakbd.github.io/spec/reference/)
- Target builds: [Windows](https://yakbd.github.io/spec/windows), [macOS](https://yakbd.github.io/spec/macos),
  [Linux (XKB)](https://yakbd.github.io/spec/xkb), [Android](https://yakbd.github.io/spec/android),
  [Android on-screen](https://yakbd.github.io/spec/androidime), [iOS](https://yakbd.github.io/spec/ios),
  [ChromeOS](https://yakbd.github.io/spec/chromeos), [Keyman](https://yakbd.github.io/spec/keyman),
  [QMK, VIA and Vial](https://yakbd.github.io/spec/qmk), [Kanata](https://yakbd.github.io/spec/kanata)
- [Compatibility and versions](https://yakbd.github.io/spec/compatibility) ·
  [status and changelog](https://yakbd.github.io/spec/status)
- [Design decisions](https://yakbd.github.io/spec/decisions)
- The whole documentation as plain files: [llms-full.txt](https://yakbd.github.io/spec/llms-full.txt),
  [llms-small.txt](https://yakbd.github.io/spec/llms-small.txt), [kbl-docs.json](https://yakbd.github.io/spec/kbl-docs.json)
  (its schema: [kbl-docs.schema.json](https://yakbd.github.io/spec/kbl-docs.schema.json)); in this repository under [`llm/`](llm/)

The JSON Schema is in [`schema/`](schema/), published at
`https://yakbd.github.io/kbl-spec/schema/0.8/kbl.schema.json`, `.../schema/0.7/kbl.schema.json`, `.../schema/0.6/kbl.schema.json`, `.../schema/0.5/kbl.schema.json` and `.../schema/0.4/kbl.schema.json` (the newest version also at `.../schema/latest/`), and [`examples/`](examples/) holds sample layouts.

## Contributing

See [Contributing](https://yakbd.github.io/contributing). Check a change with `npm ci && npm test` (Node.js 22);
the rules for changing the specification, the schema and the checker are in [`AGENTS.md`](AGENTS.md).

## Licence

MIT-0, see [`LICENSE`](LICENSE). Third-party material keeps its own licence and is listed in [`NOTICE`](NOTICE).
