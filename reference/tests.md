# `tests` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §15 tests](../SPEC.md#15-tests)) is the normative text: where the two differ, the specification wins.

Test files: keystrokes and the text they must produce.

## Example

*No example yet: `examples/reference/tests.kbl.json`.*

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
                  - [`tests[].suites[].tests[].steps[].keystroke.longPress`](#testssuitestestsstepskeystrokelongpress)
                  - [`tests[].suites[].tests[].steps[].keystroke.tapCount`](#testssuitestestsstepskeystroketapcount)
                  - [`tests[].suites[].tests[].steps[].keystroke.position`](#testssuitestestsstepskeystrokeposition)
                  - [`tests[].suites[].tests[].steps[].keystroke.modifiers`](#testssuitestestsstepskeystrokemodifiers)
                  - [`tests[].suites[].tests[].steps[].keystroke.locks`](#testssuitestestsstepskeystrokelocks)
                - [`tests[].suites[].tests[].steps[].emit`](#testssuitestestsstepsemit)
                - [`tests[].suites[].tests[].steps[].backspace`](#testssuitestestsstepsbackspace)
                - [`tests[].suites[].tests[].steps[].check`](#testssuitestestsstepscheck)
            - [`tests[].suites[].tests[].cldrSpecial`](#testssuitestestscldrspecial)
        - [`tests[].suites[].cldrSpecial`](#testssuitescldrspecial)
    - [`tests[].cldrSpecial`](#testscldrspecial)

## Fields

### `tests`

Test files (SPEC §15).

- **Type:** array of object
- **Required:** no
- **Members:** [`tests[]`](#tests-each-item)

### `tests[]` (each item)

A test file (SPEC §15).

- **Type:** object
- **Members:** [`tests[].info`](#testsinfo), [`tests[].repertoires`](#testsrepertoires), [`tests[].suites`](#testssuites), [`tests[].cldrSpecial`](#testscldrspecial)

### `tests[].info`

Test file information.

- **Type:** object with `name`, `author`, `keyboard`
- **Required:** yes
- **Members:** [`tests[].info.name`](#testsinfoname), [`tests[].info.author`](#testsinfoauthor), [`tests[].info.keyboard`](#testsinfokeyboard)

### `tests[].info.name`

Name.

- **Type:** string
- **Required:** yes

### `tests[].info.author`

Author.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `tests[].info.keyboard`

File name of the tested keyboard.

- **Type:** string
- **Required:** no

### `tests[].repertoires`

Repertoire tests.

- **Type:** array of object with `name`, `chars`, `type`
- **Required:** no
- **Members:** [`tests[].repertoires[]`](#testsrepertoires-each-item)

### `tests[].repertoires[]` (each item)

A repertoire test.

- **Type:** object with `name`, `chars`, `type`
- **Members:** [`tests[].repertoires[].name`](#testsrepertoiresname), [`tests[].repertoires[].chars`](#testsrepertoireschars), [`tests[].repertoires[].type`](#testsrepertoirestype)

### `tests[].repertoires[].name`

Name.

- **Type:** string
- **Required:** yes

### `tests[].repertoires[].chars`

UnicodeSet in CLDR test syntax.

- **Type:** string
- **Required:** yes

### `tests[].repertoires[].type`

How the characters must be typeable.

- **Type:** string, one of `"default"`, `"simple"`, `"gesture"`, `"flick"`, `"longPress"`, `"multiTap"`, `"hardware"`
- **Required:** no

### `tests[].suites`

Test suites.

- **Type:** array of object with `name`, `tests`, `cldrSpecial`
- **Required:** no
- **Members:** [`tests[].suites[]`](#testssuites-each-item)

### `tests[].suites[]` (each item)

A suite.

- **Type:** object with `name`, `tests`, `cldrSpecial`
- **Members:** [`tests[].suites[].name`](#testssuitesname), [`tests[].suites[].tests`](#testssuitestests), [`tests[].suites[].cldrSpecial`](#testssuitescldrspecial)

### `tests[].suites[].name`

Name.

- **Type:** string
- **Required:** yes

### `tests[].suites[].tests`

Tests.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`tests[].suites[].tests[]`](#testssuitestests-each-item)

### `tests[].suites[].tests[]` (each item)

A test.

- **Type:** object
- **Members:** [`tests[].suites[].tests[].name`](#testssuitestestsname), [`tests[].suites[].tests[].startContext`](#testssuitestestsstartcontext), [`tests[].suites[].tests[].steps`](#testssuitestestssteps), [`tests[].suites[].tests[].cldrSpecial`](#testssuitestestscldrspecial)

### `tests[].suites[].tests[].name`

Name.

- **Type:** string
- **Required:** yes

### `tests[].suites[].tests[].startContext`

Text before the insertion point.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `tests[].suites[].tests[].steps`

Steps in order.

- **Type:** array of (object with `keystroke` or object with `emit` or object with `backspace` or object with `check`)
- **Required:** yes
- **Members:** [`tests[].suites[].tests[].steps[]`](#testssuitestestssteps-each-item)

### `tests[].suites[].tests[].steps[]` (each item)

One test step (SPEC §15).

- **Type:** object with `keystroke` or object with `emit` or object with `backspace` or object with `check`
- **One of:**
  - object with `keystroke` — A keystroke.
  - object with `emit` — Input text directly.
  - object with `backspace` — The backspace action.
  - object with `check` — Check the context.
- **Members:** [`tests[].suites[].tests[].steps[].keystroke`](#testssuitestestsstepskeystroke), [`tests[].suites[].tests[].steps[].emit`](#testssuitestestsstepsemit), [`tests[].suites[].tests[].steps[].backspace`](#testssuitestestsstepsbackspace), [`tests[].suites[].tests[].steps[].check`](#testssuitestestsstepscheck)

### `tests[].suites[].tests[].steps[].keystroke`

A CLDR key press with optional gesture, or a hardware position press.

- **Type:** object or object with `position`, `modifiers`, `locks`
- **Required:** yes
- **One of:**
  - object; never together: `flick` and `longPress`; `flick` and `tapCount`; `longPress` and `tapCount` — Press a Key.
  - object with `position`, `modifiers`, `locks` — Press a hardware position.
- **Members:** [`tests[].suites[].tests[].steps[].keystroke.key`](#testssuitestestsstepskeystrokekey), [`tests[].suites[].tests[].steps[].keystroke.flick`](#testssuitestestsstepskeystrokeflick), [`tests[].suites[].tests[].steps[].keystroke.longPress`](#testssuitestestsstepskeystrokelongpress), [`tests[].suites[].tests[].steps[].keystroke.tapCount`](#testssuitestestsstepskeystroketapcount), [`tests[].suites[].tests[].steps[].keystroke.position`](#testssuitestestsstepskeystrokeposition), [`tests[].suites[].tests[].steps[].keystroke.modifiers`](#testssuitestestsstepskeystrokemodifiers), [`tests[].suites[].tests[].steps[].keystroke.locks`](#testssuitestestsstepskeystrokelocks)

### `tests[].suites[].tests[].steps[].keystroke.key`

KeyId.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `tests[].suites[].tests[].steps[].keystroke.flick`

Flick path.

- **Type:** array of string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`
- **Rules:** at least 1 item
- **Required:** no
- **Items:** string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"` — A direction.

### `tests[].suites[].tests[].steps[].keystroke.longPress`

Long-press choice; 0 = default.

- **Type:** integer
- **Rules:** at least 0
- **Required:** no

### `tests[].suites[].tests[].steps[].keystroke.tapCount`

Number of taps, at least 2.

- **Type:** integer
- **Rules:** at least 2
- **Required:** no

### `tests[].suites[].tests[].steps[].keystroke.position`

The position.

- **Type:** [`PositionId`](types.md#positionid-type)
- **Required:** yes

### `tests[].suites[].tests[].steps[].keystroke.modifiers`

Held modifiers, by side: shiftL, shiftR, ctrlL, ctrlR, altL, altR (shift, ctrl, alt = left), custom held components.

- **Type:** array of string
- **Rules:** no item twice; each item matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Items:** string — A modifier component: shift, ctrl, ctrlL, ctrlR, alt, altL, altR, caps, other, or a name declared in customModifiers (SPEC §7).

### `tests[].suites[].tests[].steps[].keystroke.locks`

Locks on: caps, custom lock components.

- **Type:** array of string
- **Rules:** no item twice; each item matches `^[A-Za-z][A-Za-z0-9]{0,31}$`
- **Required:** no
- **Items:** string — A modifier component: shift, ctrl, ctrlL, ctrlR, alt, altL, altR, caps, other, or a name declared in customModifiers (SPEC §7).

### `tests[].suites[].tests[].steps[].emit`

The text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

### `tests[].suites[].tests[].steps[].backspace`

Always true.

- **Type:** `true`
- **Required:** yes

### `tests[].suites[].tests[].steps[].check`

Expected text before the insertion point.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

### `tests[].suites[].tests[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this test, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `tests[].suites[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this suite, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `tests[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this test file, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
