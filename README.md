# kbl-spec

**The `.kbl.json` keyboard-layout format.** A JSON file with one core that defines a keyboard layout: its keys,
layers, dead keys, touch layouts and tests. The core can hold every piece of data a Unicode CLDR Keyboard 3.0
keyboard holds. Each output the file adds under `targets` is a translation of that core into one native format: it
loses what that format cannot express, reports each loss, and has settings of its own. The
[YAKBD](https://yakbd.github.io/) tools build those outputs and convert other keyboard formats to and from the file.

Version **0.12**, a reset: the versions 0.4 to 0.8 are withdrawn ([compatibility](COMPATIBILITY.md)). Version **0.13**
(on `main`, not released) adds keyd. Its outputs:

- Windows (layout DLL with its installer and taskbar icon) and `.klc`
- macOS (`.keylayout` bundle)
- Linux (XKB and Compose, Wayland and X11); keyd (0.13)
- Android (physical keyboards; on-screen keyboard)
- iOS (on-screen keyboard)
- ChromeOS (input-method extension)
- Keyman (`.kmp` package; `.kmn` and touch layouts)
- Programmable keyboards (QMK `keymap.json`, VIA, Vial) and Kanata, through a host-layout table
- CLDR Keyboard 3.0 XML, `.dof`, akl.gg and kbdgen files

It also reads Windows layout DLLs, `.kcm`, `.kmn`, Keyman touch layouts and packages, and kbdgen bundles.

## Documentation

The documentation is on the website:

- [The format: why, an example, validating a file](https://yakbd.github.io/spec/)
- [Specification](https://yakbd.github.io/spec/format) · [reference of every member, with examples](https://yakbd.github.io/spec/reference/)
- Target builds: [Windows](https://yakbd.github.io/spec/windows), [macOS](https://yakbd.github.io/spec/macos),
  [Linux (XKB)](https://yakbd.github.io/spec/xkb), [Android](https://yakbd.github.io/spec/android),
  [Android on-screen](https://yakbd.github.io/spec/androidime), [iOS](https://yakbd.github.io/spec/ios),
  [ChromeOS](https://yakbd.github.io/spec/chromeos), [Keyman](https://yakbd.github.io/spec/keyman),
  [QMK, VIA and Vial](https://yakbd.github.io/spec/qmk), [Kanata](https://yakbd.github.io/spec/kanata),
  [`.dof`](https://yakbd.github.io/spec/dof), [akl.gg](https://yakbd.github.io/spec/akl)
- [Compatibility and versions](https://yakbd.github.io/spec/compatibility) ·
  [status and changelog](https://yakbd.github.io/spec/status)
- [Design decisions](https://yakbd.github.io/spec/decisions)
- The whole documentation as plain files: [llms-full.txt](https://yakbd.github.io/spec/llms-full.txt),
  [llms-small.txt](https://yakbd.github.io/spec/llms-small.txt), [kbl-docs.json](https://yakbd.github.io/spec/kbl-docs.json)
  (its schema: [kbl-docs.schema.json](https://yakbd.github.io/spec/kbl-docs.schema.json)); in this repository under [`llm/`](llm/)

The JSON Schema is in [`schema/`](schema/), published at
`https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json` (also at `.../schema/latest/`), and [`examples/`](examples/) holds sample layouts.

## Contributing

See [Contributing](https://yakbd.github.io/contributing). Check a change with `npm ci && npm test` (Node.js 22);
the rules for changing the specification, the schema and the checker are in [`AGENTS.md`](AGENTS.md).

## Licence

MIT-0, see [`LICENSE`](LICENSE). Third-party material keeps its own licence and is listed in [`NOTICE`](NOTICE).
