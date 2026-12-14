# `tests` reference

> Reference of the `.kbl.json` format, version 0.12, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §15 tests](../SPEC.md#15-tests)) is the normative text: where the two differ, the specification wins.

Test files: keystrokes and the text they must produce.

## Example

[`examples/reference/tests.kbl.json`](../examples/reference/tests.kbl.json) is a complete, valid file; the lines of `tests` are marked. Reference example for tests: a test file with a repertoire, and a suite whose tests use hardware keystrokes with modifiers and locks, a key keystroke, emit, backspace, check and a start context.

```json {57-128}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "en-t-k0-kbltests",
    "name": "Tests (example)",
    "license": "MIT-0",
    "description": "Reference example for tests: a test file with a repertoire, and a suite whose tests use hardware keystrokes with modifiers and locks, a key keystroke, emit, backspace, check and a start context."
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "Backspace": {
      "scanCode": "0E"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a",
          "KeyB": "b",
          "Backspace": "\b"
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyB": "B"
        }
      },
      {
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyB": "B"
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "Tests example",
        "author": "The YAKBD contributors",
        "keyboard": "tests.kbl.json"
      },
      "repertoires": [
        {
          "name": "letters",
          "chars": "[abAB]",
          "type": "hardware"
        }
      ],
      "suites": [
        {
          "name": "typing",
          "tests": [
            {
              "name": "shift and caps",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyA",
                    "modifiers": [
                      "shift"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyB",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "AB"
                }
              ]
            },
            {
              "name": "start context, emit and backspace",
              "startContext": "x",
              "steps": [
                {
                  "emit": "y"
                },
                {
                  "keystroke": {
                    "key": "a"
                  }
                },
                {
                  "backspace": true
                },
                {
                  "keystroke": {
                    "position": "Backspace"
                  }
                },
                {
                  "check": "x"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## Contents

- [`tests`](#tests)
  - [`tests[]`](#tests-each-item)
    - [`tests[].info`](#testsinfo)
      - [`tests[].info.name`](#testsinfoname)
      - [`tests[].info.author`](#testsinfoauthor)
      - [`tests[].info.keyboard`](#testsinfokeyboard)
    - [`tests[].repertoires`](#testsrepertoires)
      - [`tests[].repertoires[]`](#testsrepertoires-each-item)
        - [`tests[].repertoires[].name`](#testsrepertoiresname)
        - [`tests[].repertoires[].chars`](#testsrepertoireschars)
        - [`tests[].repertoires[].type`](#testsrepertoirestype)
    - [`tests[].suites`](#testssuites)
      - [`tests[].suites[]`](#testssuites-each-item)
        - [`tests[].suites[].name`](#testssuitesname)
        - [`tests[].suites[].tests`](#testssuitestests)
          - [`tests[].suites[].tests[]`](#testssuitestests-each-item)
            - [`tests[].suites[].tests[].name`](#testssuitestestsname)
            - [`tests[].suites[].tests[].startContext`](#testssuitestestsstartcontext)
            - [`tests[].suites[].tests[].steps`](#testssuitestestssteps)
              - [`tests[].suites[].tests[].steps[]`](#testssuitestestssteps-each-item)
                - [`tests[].suites[].tests[].steps[].keystroke`](#testssuitestestsstepskeystroke)
                  - [`tests[].suites[].tests[].steps[].keystroke.key`](#testssuitestestsstepskeystrokekey)
                  - [`tests[].suites[].tests[].steps[].keystroke.flick`](#testssuitestestsstepskeystrokeflick)
                    - [`tests[].suites[].tests[].steps[].keystroke.flick[]`](#testssuitestestsstepskeystrokeflick-each-item)
                  - [`tests[].suites[].tests[].steps[].keystroke.longPress`](#testssuitestestsstepskeystrokelongpress)
                  - [`tests[].suites[].tests[].steps[].keystroke.tapCount`](#testssuitestestsstepskeystroketapcount)
                  - [`tests[].suites[].tests[].steps[].keystroke.position`](#testssuitestestsstepskeystrokeposition)
                  - [`tests[].suites[].tests[].steps[].keystroke.modifiers`](#testssuitestestsstepskeystrokemodifiers)
                    - [`tests[].suites[].tests[].steps[].keystroke.modifiers[]`](#testssuitestestsstepskeystrokemodifiers-each-item)
                  - [`tests[].suites[].tests[].steps[].keystroke.locks`](#testssuitestestsstepskeystrokelocks)
                    - [`tests[].suites[].tests[].steps[].keystroke.locks[]`](#testssuitestestsstepskeystrokelocks-each-item)
                - [`tests[].suites[].tests[].steps[].emit`](#testssuitestestsstepsemit)
                - [`tests[].suites[].tests[].steps[].backspace`](#testssuitestestsstepsbackspace)
                - [`tests[].suites[].tests[].steps[].check`](#testssuitestestsstepscheck)
            - [`tests[].suites[].tests[].cldrSpecial`](#testssuitestestscldrspecial)
              - [`tests[].suites[].tests[].cldrSpecial[]`](#testssuitestestscldrspecial-each-item)
        - [`tests[].suites[].cldrSpecial`](#testssuitescldrspecial)
          - [`tests[].suites[].cldrSpecial[]`](#testssuitescldrspecial-each-item)
    - [`tests[].cldrSpecial`](#testscldrspecial)
      - [`tests[].cldrSpecial[]`](#testscldrspecial-each-item)

## Fields

### `tests`

Test files (SPEC §15), CLDR keyboard tests held in the layout.

- **Type:** array of object
- **Required:** no
- **Each item:** [`[]`](#tests-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

CLDR keyboard test files held in the layout they test, extended with hardware keystrokes (SPEC §15).

**Which tools run them**: a Windows, macOS or XKB build reports `general.testsDropped`, and a CLDR export writes them out. `yakbd validate` (with or without `-target`) runs them on the format's model (SPEC §14), not on a target build: a check that does not hold is the error `kbl.testFailed` at that step, a test that needs something the tool does not model is `kbl.testNotRun` (info, never a pass), and `kbl.tests` (info) gives the counts. These are diagnostics of the tool (SPEC §17.1), not loss kinds, so `onLoss` cannot accept a failing test. `compile`, `installer` and `pin` do not run them. Until a tool has run them, a file that validates is not a tested file.

**Example**

```json
[
  {
    "info": { "name": "smoke" },
    "suites": [
      {
        "name": "letters",
        "tests": [{ "name": "a", "steps": [{ "keystroke": { "position": "KeyA" } }, { "check": "a" }] }]
      }
    ]
  }
]
```

**Invalid example**

Rejected: tests is an array of test files.

```json
{ "info": { "name": "smoke" } }
```

### `tests[]` (each item)

A test file (SPEC §15): a CLDR keyboard test file held in the layout, plus hardware keystrokes.

- **Type:** object
- **Members:** [`info`](#testsinfo), [`repertoires`](#testsrepertoires), [`suites`](#testssuites), [`cldrSpecial`](#testscldrspecial)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

A CLDR keyboard test file, held in the file it tests and extended with hardware keystrokes: `info`, `repertoires` and `suites`. `coverage/cldr-keyboard3.md` §3.7 says how a key-id keystroke, `startContext`, `emit` and `check` apply on a hardware target. Outputs without tests report `general.testsDropped`.

**Example**

```json
{
  "info": { "name": "smoke" },
  "suites": [
    {
      "name": "letters",
      "tests": [{ "name": "a", "steps": [{ "keystroke": { "position": "KeyA" } }, { "check": "a" }] }]
    }
  ]
}
```

**Invalid example**

Rejected: a test file needs info.

```json
{ "suites": [] }
```

### `tests[].info`

Test file information (CLDR info): name, author and tested keyboard.

- **Type:** object with `name`, `author`, `keyboard`
- **Required:** yes
- **Members:** [`name`](#testsinfoname), [`author`](#testsinfoauthor), [`keyboard`](#testsinfokeyboard)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

Information about the test file (CLDR `info`): `name` (required), `author`, `keyboard`.

**Example**

```json
{ "name": "French AZERTY tests", "author": "Ana Silva" }
```

**Invalid example**

Rejected: info needs a name.

```json
{ "author": "Ana Silva" }
```

### `tests[].info.name`

The test file's name.

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The name of the test file (CLDR `info/@name`). Required.

**Example**

```json
"French AZERTY tests"
```

### `tests[].info.author`

The test file's author.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

Who wrote the tests (CLDR `info/@author`).

**Example**

```json
"Ana Silva"
```

### `tests[].info.keyboard`

The file name of the tested keyboard (CLDR info/@keyboard).

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The file name of the keyboard the tests were written for (CLDR `info/@keyboard`). It is informative, since the tests are held in the file they test.

**Example**

```json
"fr-t-k0-azerty.xml"
```

### `tests[].repertoires`

The repertoire tests.

- **Type:** array of object with `name`, `chars`, `type`
- **Required:** no
- **Each item:** [`[]`](#testsrepertoires-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The file's repertoire tests.

**Example**

```json
[{ "name": "French letters", "chars": "[a-z àâæçéèêëîïôœùûüÿ]", "type": "default" }]
```

### `tests[].repertoires[]` (each item)

A repertoire test (CLDR repertoire): a set of characters that must be typeable.

- **Type:** object with `name`, `chars`, `type`
- **Members:** [`name`](#testsrepertoiresname), [`chars`](#testsrepertoireschars), [`type`](#testsrepertoirestype)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

A repertoire test: every character of `chars` can be typed by the means `type` names.

**Example**

```json
{ "name": "French letters", "chars": "[a-z àâæçéèêëîïôœùûüÿ]" }
```

**Invalid example**

Rejected: a repertoire needs chars.

```json
{ "name": "letters" }
```

### `tests[].repertoires[].name`

The repertoire test's name.

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The name of the repertoire test.

**Example**

```json
"French letters"
```

### `tests[].repertoires[].chars`

A UnicodeSet in CLDR test syntax, verbatim (\uXXXX escapes, not \u{…}).

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The characters that must be typeable, a UnicodeSet in CLDR's test syntax, kept verbatim. Note that it uses `\uXXXX` escapes, not the `\u{…}` of Patterns.

**Examples**

```json
"[a-z àâæçéèêëîïôœùûüÿ]"
```

```json
"[\\u00E9\\u00E8]"
```

### `tests[].repertoires[].type`

How the characters must be typeable: default, simple, gesture, flick, longPress, multiTap or hardware.

- **Type:** string, one of `"default"`, `"simple"`, `"gesture"`, `"flick"`, `"longPress"`, `"multiTap"`, `"hardware"`
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

By which means every character of `chars` must be typeable (CLDR): `default`, `simple`, `gesture`, `flick`, `longPress`, `multiTap` or `hardware`.

**Examples**

```json
"default"
```

```json
"longPress"
```

**Invalid example**

Rejected: the types are default, simple, gesture, flick, longPress, multiTap and hardware.

```json
"touch"
```

### `tests[].suites`

The test suites.

- **Type:** array of object with `name`, `tests`, `cldrSpecial`
- **Required:** no
- **Each item:** [`[]`](#testssuites-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The file's test suites.

**Example**

```json
[
  {
    "name": "letters",
    "tests": [{ "name": "a", "steps": [{ "keystroke": { "key": "a" } }, { "check": "a" }] }]
  }
]
```

### `tests[].suites[]` (each item)

A test suite (CLDR tests): a name and its tests.

- **Type:** object with `name`, `tests`, `cldrSpecial`
- **Members:** [`name`](#testssuitesname), [`tests`](#testssuitestests), [`cldrSpecial`](#testssuitescldrspecial)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

A named group of tests (CLDR `tests`).

**Example**

```json
{
  "name": "letters",
  "tests": [{ "name": "a", "steps": [{ "keystroke": { "key": "a" } }, { "check": "a" }] }]
}
```

**Invalid example**

Rejected: a suite has at least one test.

```json
{ "name": "letters", "tests": [] }
```

### `tests[].suites[].name`

The suite's name.

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The name of the suite.

**Example**

```json
"dead keys"
```

### `tests[].suites[].tests`

The suite's tests, at least one.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#testssuitestests-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The tests of the suite, each independent.

**Example**

```json
[{ "name": "a", "steps": [{ "keystroke": { "key": "a" } }, { "check": "a" }] }]
```

**Invalid example**

Rejected: a suite has at least one test.

```json
[]
```

### `tests[].suites[].tests[]` (each item)

A test (CLDR test): a name, a start context and steps.

- **Type:** object
- **Members:** [`name`](#testssuitestestsname), [`startContext`](#testssuitestestsstartcontext), [`steps`](#testssuitestestssteps), [`cldrSpecial`](#testssuitestestscldrspecial)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

One test: from `startContext`, run `steps` in order. Tests are independent of each other.

**Example**

```json
{
  "name": "acute on e",
  "steps": [
    { "keystroke": { "position": "Quote" } },
    { "keystroke": { "position": "KeyE" } },
    { "check": "é" }
  ]
}
```

**Invalid example**

Rejected: a test needs steps.

```json
{ "name": "empty" }
```

### `tests[].suites[].tests[].name`

The test's name.

- **Type:** string
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The name of the test.

**Example**

```json
"acute on e"
```

### `tests[].suites[].tests[].startContext`

The text before the insertion point when the test starts.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The text before the insertion point when the test starts. `check` steps include it. Default: empty.

**Example**

```json
"ab"
```

### `tests[].suites[].tests[].steps`

The steps, in order, with cumulative effect.

- **Type:** array of (object with `keystroke` or object with `emit` or object with `backspace` or object with `check`)
- **Required:** yes
- **Each item:** [`[]`](#testssuitestestssteps-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The steps of the test, run in order with cumulative effect. Each test starts fresh.

**Example**

```json
[{ "keystroke": { "key": "acute" } }, { "keystroke": { "key": "e" } }, { "check": "é" }]
```

### `tests[].suites[].tests[].steps[]` (each item)

One test step (SPEC §15): a keystroke, emit, backspace or check.

- **Type:** object with `keystroke` or object with `emit` or object with `backspace` or object with `check`
- **One of:**
  - object with `keystroke` — A keystroke step: press a Key or a hardware position.
  - object with `emit` — Input this text as if a key produced it (CLDR emit).
  - object with `backspace` — The backspace action (SPEC §14.3).
  - object with `check` — Check that the text before the insertion point (with startContext) equals this.
- **Members:** [`keystroke`](#testssuitestestsstepskeystroke), [`emit`](#testssuitestestsstepsemit), [`backspace`](#testssuitestestsstepsbackspace), [`check`](#testssuitestestsstepscheck)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

One step of a test: `{"keystroke": …}` presses a key, `{"emit": text}` inputs text as if a key produced it, `{"backspace": true}` is the backspace action, and `{"check": text}` checks that the text before the insertion point (including `startContext`) equals `text`.

**Examples**

```json
{ "keystroke": { "key": "a" } }
```

```json
{ "emit": "a" }
```

```json
{ "backspace": true }
```

```json
{ "check": "á" }
```

*as object with `keystroke`:*

```json
{ "keystroke": { "position": "KeyQ" } }
```

*as object with `emit`:*

```json
{ "emit": "é" }
```

*as object with `check`:*

```json
{ "check": "é" }
```

**Invalid examples**

Rejected: backspace is always true.

```json
{ "backspace": false }
```

Rejected: a step does one thing.

```json
{ "emit": "a", "check": "a" }
```

Rejected: a keystroke is an object.

```json
{ "keystroke": "a" }
```

### `tests[].suites[].tests[].steps[].keystroke`

A CLDR key press with an optional gesture, or a hardware position press.

- **Type:** object or object with `position`, `modifiers`, `locks`
- **Required:** yes
- **One of:**
  - object; never together: `flick` and `longPress`; `flick` and `tapCount`; `longPress` and `tapCount` — Press a Key (CLDR keystroke), with at most one gesture: flick, longPress or tapCount.
  - object with `position`, `modifiers`, `locks` — Press a hardware position with these modifiers held and these locks on (kbl extension).
- **Members:** [`key`](#testssuitestestsstepskeystrokekey), [`flick`](#testssuitestestsstepskeystrokeflick), [`longPress`](#testssuitestestsstepskeystrokelongpress), [`tapCount`](#testssuitestestsstepskeystroketapcount), [`position`](#testssuitestestsstepskeystrokeposition), [`modifiers`](#testssuitestestsstepskeystrokemodifiers), [`locks`](#testssuitestestsstepskeystrokelocks)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

Either a CLDR key press `{"key": KeyId, …}` with at most one gesture, or a hardware press `{"position": PositionId, …}`, never both.

**Examples**

```json
{ "key": "a" }
```

```json
{ "position": "KeyA", "modifiers": ["shift"] }
```

*as object:*

```json
{ "key": "e", "longPress": 0 }
```

```json
{ "key": "shift", "tapCount": 2 }
```

*as object with `position`, `modifiers`, `locks`:*

```json
{ "position": "KeyA" }
```

```json
{ "position": "KeyE", "modifiers": ["ctrlR", "altR"] }
```

```json
{ "position": "KeyA", "locks": ["caps"] }
```

**Invalid examples**

Rejected: a keystroke names a key or a position, not both.

```json
{ "key": "a", "position": "KeyA" }
```

Rejected: at most one of flick, longPress, tapCount.

```json
{ "key": "e", "longPress": 0, "tapCount": 2 }
```

Rejected: at most one of flick, longPress, tapCount.

```json
{ "key": "e", "flick": ["n"], "longPress": 1 }
```

Rejected: a keystroke names a key or a position, not both.

```json
{ "position": "KeyA", "key": "a" }
```

### `tests[].suites[].tests[].steps[].keystroke.key`

The KeyId of the key pressed.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The key pressed, a defined or implied KeyId.

**Examples**

```json
"a"
```

```json
"shift"
```

### `tests[].suites[].tests[].steps[].keystroke.flick`

Flick the key along this path of directions.

- **Type:** array of string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#testssuitestestsstepskeystrokeflick-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests), [SPEC §11.1 flicks](../SPEC.md#111-flicks)

Flick the key along this path. It presses the key of the matching flick segment (SPEC §11.1).

**Examples**

```json
["n"]
```

```json
["ne", "s"]
```

**Invalid example**

Rejected: a flick path has at least one direction.

```json
[]
```

### `tests[].suites[].tests[].steps[].keystroke.flick[]` (each item)

A direction: n, e, s, w, ne, nw, se or sw.

- **Type:** string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`

**Example**

```json
"n"
```

### `tests[].suites[].tests[].steps[].keystroke.longPress`

Long-press the key and choose this item, 0 to 999. 0 is the default choice.

- **Type:** integer
- **Rules:** from 0 to 999
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

Long-press the key and choose an item of its `longPressKeyIds`. `0` means the default choice (`longPressDefaultKeyId`).

**Examples**

```json
0
```

```json
2
```

**Invalid examples**

Rejected: the choice is 0 or more.

```json
-1
```

Rejected: the choice is an integer.

```json
1.5
```

Rejected: at most 999.

```json
1000
```

### `tests[].suites[].tests[].steps[].keystroke.tapCount`

Tap the key this many times quickly, 2 to 999.

- **Type:** integer
- **Rules:** from 2 to 999
- **Required:** no
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

Tap the key this many times in quick succession (at least 2), which presses the matching item of its `multiTapKeyIds`.

**Examples**

```json
2
```

```json
3
```

**Invalid examples**

Rejected: a multi-tap is at least 2 taps; one tap is a plain keystroke.

```json
1
```

Rejected: at most 999.

```json
1000
```

### `tests[].suites[].tests[].steps[].keystroke.position`

The hardware position pressed.

- **Type:** [`PositionId`](types.md#positionid-type)
- **Required:** yes
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The physical key pressed, a PositionId of `positions`.

**Examples**

```json
"KeyA"
```

```json
"Backspace"
```

### `tests[].suites[].tests[].steps[].keystroke.modifiers`

Held modifiers by side (shiftL, shiftR, ctrlL, ctrlR, altL, altR, where shift, ctrl and alt mean the left key) and custom held components.

- **Type:** array of string
- **Rules:** no item twice
- **Required:** no
- **Each item:** [`[]`](#testssuitestestsstepskeystrokemodifiers-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The modifiers held during the press. Held modifiers name a side: `shiftL`, `shiftR`, `ctrlL`, `ctrlR`, `altL`, `altR`, or a custom `held` component; `shift`, `ctrl` and `alt` mean the left key. `shiftL`/`shiftR` exist only here, for `bidiMarksOnShiftBackspace`. Each component is listed once.

**Examples**

```json
["shift"]
```

```json
["ctrlR", "altR"]
```

```json
["shiftR"]
```

**Invalid example**

Rejected: each modifier is listed once.

```json
["shift", "shift"]
```

### `tests[].suites[].tests[].steps[].keystroke.modifiers[]` (each item)

A held modifier by side (shiftL, shiftR, ctrlL, ctrlR, altL, altR, where shift, ctrl and alt mean the left key) or a custom held one.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Specification:** [SPEC §7.1 Components](../SPEC.md#71-components), [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

A modifier component: one of the built-in components `shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps` and the special value `other`, or a name declared in `customModifiers`. An ASCII letter, then up to 31 letters or digits.

**Examples**

```json
"shiftR"
```

```json
"altR"
```

```json
"ctrl"
```

### `tests[].suites[].tests[].steps[].keystroke.locks`

The locks that are on during the press: caps and custom lock components.

- **Type:** array of string
- **Rules:** no item twice
- **Required:** no
- **Each item:** [`[]`](#testssuitestestsstepskeystrokelocks-each-item)
- **Specification:** [SPEC §15 tests](../SPEC.md#15-tests)

The locks that are on during this press: `caps` and custom `lock` components, each listed once. Each keystroke states its own locks: a lock is not carried from one step to the next, so a test that turns Caps Lock on for several keys lists `caps` on every one of them. A keystroke without `locks` is typed with every lock off.

**Example**

```json
["caps"]
```

**Invalid example**

Rejected: locks is an array.

```json
"caps"
```

### `tests[].suites[].tests[].steps[].keystroke.locks[]` (each item)

A lock that is on: caps or a custom lock component.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Specification:** [SPEC §7.1 Components](../SPEC.md#71-components), [SPEC §7.2 customModifiers](../SPEC.md#72-custommodifiers)

A modifier component: one of the built-in components `shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps` and the special value `other`, or a name declared in `customModifiers`. An ASCII letter, then up to 31 letters or digits.

**Examples**

```json
"caps"
```

```json
"kana"
```

### `tests[].suites[].tests[].steps[].emit`

The text input as if a key produced it.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

Text that enters the dead-key machine and the transforms as if a key had produced it (CLDR `emit`).

**Example**

```json
"é"
```

### `tests[].suites[].tests[].steps[].backspace`

Always true.

- **Type:** `true`
- **Required:** yes

Always `true`: the step is the backspace action (SPEC §14.3), which runs `transforms.backspace` or deletes the last character.

**Example**

```json
true
```

**Invalid example**

Rejected: backspace is always true.

```json
false
```

### `tests[].suites[].tests[].steps[].check`

The text that must be before the insertion point.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

The text that must now be before the insertion point, including `startContext`.

**Example**

```json
"é"
```

### `tests[].suites[].tests[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this test, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#testssuitestestscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this test, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `tests[].suites[].tests[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `tests[].suites[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this suite, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#testssuitescldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this suite, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `tests[].suites[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `tests[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this test file, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#testscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this test file, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `tests[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
