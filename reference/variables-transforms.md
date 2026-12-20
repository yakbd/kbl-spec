# `variables` and `transforms` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §13.1 variables](../SPEC.md#131-variables), [SPEC §13.2 transforms](../SPEC.md#132-transforms)) is the normative text: where the two differ, the specification wins.

Variables, and the transforms and reorders applied to the text after each input.

## Example

[`examples/reference/variables-transforms.kbl.json`](../examples/reference/variables-transforms.kbl.json) is a complete, valid file; the lines of `variables` and `transforms` are marked. Reference example for variables and transforms: string, set and uset variables; a key output that inserts a marker and one that inserts a string variable; a simple transform that turns e plus the marker into é; a transform that uses the uset and the string variable with a group ($1); a reorder group with one rule; and a backspace transform that deletes e together with its marker.

```json {27-43,72-104}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "hi-t-k0-kblxform",
    "name": "Variables and transforms (example)",
    "license": "MIT-0",
    "description": "Reference example for variables and transforms: string, set and uset variables; a key output that inserts a marker and one that inserts a string variable; a simple transform that turns e plus the marker into é; a transform that uses the uset and the string variable with a group ($1); a reorder group with one rule; and a backspace transform that deletes e together with its marker."
  },
  "positions": {
    "KeyE": {
      "scanCode": "12"
    },
    "Quote": {
      "scanCode": "28"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "KeyF": {
      "scanCode": "21"
    },
    "KeyD": {
      "scanCode": "20"
    }
  },
  "variables": [
    {
      "id": "virama",
      "type": "string",
      "value": "\\u{94D}"
    },
    {
      "id": "consonants",
      "type": "uset",
      "value": "[क-ह]"
    },
    {
      "id": "vowelsigns",
      "type": "set",
      "value": "\u093F \u0940"
    }
  ],
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyE": "e",
          "Quote": {
            "output": [
              {
                "marker": "acute"
              }
            ]
          },
          "KeyK": "क",
          "KeyF": {
            "output": [
              {
                "variable": "virama"
              }
            ]
          },
          "KeyD": "\u093F"
        }
      }
    ]
  },
  "transforms": {
    "simple": [
      {
        "transforms": [
          {
            "from": "e\\m{acute}",
            "to": "é"
          },
          {
            "from": "($[consonants])${virama}${virama}",
            "to": "$1\\u{94D}\\u{200C}"
          }
        ]
      },
      {
        "reorders": [
          {
            "from": "\\u{93F}",
            "order": -1
          }
        ]
      }
    ],
    "backspace": [
      {
        "transforms": [
          {
            "from": "e\\m{acute}"
          }
        ]
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "transforms"
      },
      "suites": [
        {
          "name": "transforms",
          "tests": [
            {
              "name": "marker then transform",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyE"
                  }
                },
                {
                  "keystroke": {
                    "position": "Quote"
                  }
                },
                {
                  "check": "é"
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

- [`variables`](#variables)
  - [`variables[]`](#variables-each-item)
    - [`variables[].id`](#variablesid)
    - [`variables[].type`](#variablestype)
    - [`variables[].value`](#variablesvalue)
- [`transforms`](#transforms)
  - [`transforms.simple`](#transformssimple)
    - [`transforms.simple[]`](#transformssimple-each-item)
  - [`transforms.backspace`](#transformsbackspace)
    - [`transforms.backspace[]`](#transformsbackspace-each-item)
  - [`transforms.cldrSpecial`](#transformscldrspecial)
    - [`transforms.cldrSpecial.simple`](#transformscldrspecialsimple)
      - [`transforms.cldrSpecial.simple[]`](#transformscldrspecialsimple-each-item)
    - [`transforms.cldrSpecial.backspace`](#transformscldrspecialbackspace)
      - [`transforms.cldrSpecial.backspace[]`](#transformscldrspecialbackspace-each-item)

## Fields

### `variables`

CLDR variables in order (SPEC §13.1). A value refers only to earlier ones.

- **Type:** array of object with `id`, `type`, `value`
- **Required:** no
- **Each item:** [`[]`](#variables-each-item)
- **Specification:** [SPEC §13.1 variables](../SPEC.md#131-variables)

CLDR's variables, in order: a value may refer only to variables earlier in the array. Transforms, reorders, key outputs and displays use them.

**Example**

```json
[
  { "id": "consonants", "type": "uset", "value": "[क-ह]" },
  { "id": "virama", "type": "string", "value": "\\u{94D}" }
]
```

**Invalid example**

Rejected: variables is an array of {id, type, value}.

```json
{ "virama": "\\u{94D}" }
```

### `variables[]` (each item)

A CLDR variable (SPEC §13.1): an id, a type and a value.

- **Type:** object with `id`, `type`, `value`
- **Members:** [`id`](#variablesid), [`type`](#variablestype), [`value`](#variablesvalue)
- **Specification:** [SPEC §13.1 variables](../SPEC.md#131-variables)

One CLDR variable: a `string`, a `set` of strings or a `uset` (UnicodeSet), by id.

**Examples**

```json
{ "id": "virama", "type": "string", "value": "\\u{94D}" }
```

```json
{ "id": "vowels", "type": "uset", "value": "[aeiou]" }
```

**Invalid example**

Rejected: a variable needs a type.

```json
{ "id": "vowels", "value": "[aeiou]" }
```

### `variables[].id`

The variable's id, unique across all types (CLDR variable/@id).

- **Type:** [`VariableId`](types.md#variableid-type)
- **Required:** yes
- **Specification:** [SPEC §13.1 variables](../SPEC.md#131-variables)

The variable's id: 1–32 ASCII letters, digits or underscores, unique across all types (`general.duplicateVariableId`, fatal). Patterns refer to it with the `${…}` and `$[…]` forms of CLDR syntax. A MarkedText refers to it with `{"variable": id}`.

**Examples**

```json
"vowels"
```

```json
"virama"
```

### `variables[].type`

string, set (whitespace-separated strings) or uset (a UnicodeSet).

- **Type:** string, one of `"string"`, `"set"`, `"uset"`
- **Required:** yes
- **Specification:** [SPEC §13.1 variables](../SPEC.md#131-variables)

`string`: a string usable in patterns, key outputs and displays; `set`: a whitespace-separated list of strings; `uset`: a UnicodeSet (CLDR's subset: no properties, no multi-character strings).

**Examples**

```json
"string"
```

```json
"set"
```

```json
"uset"
```

**Invalid example**

Rejected: the types are string, set and uset.

```json
"unicodeSet"
```

### `variables[].value`

The value in CLDR syntax. It may refer only to variables earlier in the array.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes
- **Specification:** [SPEC §13.1 variables](../SPEC.md#131-variables), [SPEC §2.4 Pattern](../SPEC.md#24-pattern)

The value in CLDR syntax (a Pattern). It may refer only to variables earlier in the array.

**Examples**

```json
"\\u{94D}"
```

```json
"a e i o u"
```

```json
"[aeiou]"
```

### `transforms`

CLDR transforms (SPEC §13.2): the simple and backspace transform groups.

- **Type:** object with `simple`, `backspace`, `cldrSpecial`
- **Required:** no
- **Members:** [`simple`](#transformssimple), [`backspace`](#transformsbackspace), [`cldrSpecial`](#transformscldrspecial)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

CLDR's transforms, kept with their syntax and meaning (UTS #35 Part 7): `simple` groups that rewrite the context after each input, and `backspace` groups for the backspace action. Patterns refer to `variables` and markers. A target that cannot compile them reports its `<target>.transformNotCompiled` kind.

**Example**

```json
{ "simple": [{ "transforms": [{ "from": "e\\m{acute}", "to": "é" }] }] }
```

**Invalid example**

Rejected: simple is an array of groups.

```json
{ "simple": { "transforms": [] } }
```

### `transforms.simple`

Groups run in order after each key event that put text or a marker into the context.

- **Type:** array of ([`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type))
- **Required:** no
- **Each item:** [`[]`](#transformssimple-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms), [SPEC §14.2 Dead keys](../SPEC.md#142-dead-keys)

The groups that run, in order, after every key event that put text or a marker into the context (CLDR `transforms type="simple"`). In each group the first matching rule applies, then the next group runs. They run after the dead-key machine (SPEC §14.2).

**Example**

```json
[{ "transforms": [{ "from": "e\\m{acute}", "to": "é" }] }]
```

### `transforms.simple[]` (each item)

A transform group: transforms or reorders, never both (SPEC §13.2).

- **Type:** [`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type)
- **One of:**
  - [`TransformGroup`](#transformgroup-type)
  - [`ReorderGroup`](#reordergroup-type)

One group of `simple`: a TransformGroup or a ReorderGroup.

**Examples**

```json
{ "transforms": [{ "from": "e\\m{acute}", "to": "é" }] }
```

```json
{ "reorders": [{ "from": "\\u{93F}", "order": -1 }] }
```

**Invalid example**

Rejected: a group holds transforms or reorders, never both.

```json
{ "transforms": [{ "from": "a", "to": "b" }], "reorders": [{ "from": "a" }] }
```

### `transforms.backspace`

Groups run when the backspace action happens; without a match the last character is deleted.

- **Type:** array of ([`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type))
- **Required:** no
- **Each item:** [`[]`](#transformsbackspace-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms), [SPEC §14.3 Backspace action](../SPEC.md#143-backspace-action)

The groups that run when the backspace action reaches the context (CLDR `transforms type="backspace"`; SPEC §14.3). If they change nothing, the default backspace deletes the last character together with the markers next to it.

**Example**

```json
[{ "transforms": [{ "from": "\\u{94D}\\m{.}" }] }]
```

### `transforms.backspace[]` (each item)

A transform group: transforms or reorders, never both (SPEC §13.2).

- **Type:** [`TransformGroup`](#transformgroup-type) or [`ReorderGroup`](#reordergroup-type)
- **One of:**
  - [`TransformGroup`](#transformgroup-type)
  - [`ReorderGroup`](#reordergroup-type)

One group of `backspace`: a TransformGroup or a ReorderGroup.

**Examples**

```json
{ "transforms": [{ "from": "e\\m{acute}", "to": "é" }] }
```

```json
{ "reorders": [{ "from": "\\u{93F}", "order": -1 }] }
```

**Invalid example**

Rejected: a group holds transforms or reorders, never both.

```json
{ "transforms": [{ "from": "a", "to": "b" }], "reorders": [{ "from": "a" }] }
```

### `transforms.cldrSpecial`

The <special> children of the two CLDR transforms elements, simple and backspace.

- **Type:** object with `simple`, `backspace`
- **Required:** no
- **Members:** [`simple`](#transformscldrspecialsimple), [`backspace`](#transformscldrspecialbackspace)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` children of the `transforms` elements: `simple` for `transforms type="simple"`, `backspace` for `type="backspace"`.

**Example**

```json
{
  "simple": ["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
}
```

**Invalid example**

Rejected: only simple and backspace.

```json
{ "final": [] }
```

### `transforms.cldrSpecial.simple`

Complete XML text of each CLDR <special> element whose parent corresponds to transforms type=simple, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#transformscldrspecialsimple-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to transforms type=simple, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `transforms.cldrSpecial.simple[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `transforms.cldrSpecial.backspace`

Complete XML text of each CLDR <special> element whose parent corresponds to transforms type=backspace, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#transformscldrspecialbackspace-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to transforms type=backspace, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `transforms.cldrSpecial.backspace[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

## Types on this page

### `Pattern` type

A CLDR transform/reorder pattern or variable value, verbatim in CLDR syntax (SPEC §2.4).

- **Type:** string
- **Used by:** [`variables[].value`](#variablesvalue), [`TransformGroup.transforms[].from`](#transformgrouptransformsfrom), [`TransformGroup.transforms[].to`](#transformgrouptransformsto), [`ReorderGroup.reorders[].from`](#reordergroupreordersfrom), [`ReorderGroup.reorders[].before`](#reordergroupreordersbefore)
- **Specification:** [SPEC §2.4 Pattern](../SPEC.md#24-pattern)

A string in CLDR's transform syntax (UTS #35 Part 7: the regular-expression subset, `\u{…}` escapes, `\m{…}` markers, `${…}` and `$[…]` variables, `$1`–`$9`), or the `from`/`before` syntax of a reorder. Kept verbatim so that a CLDR file round-trips (D6). The file adds only JSON escaping: the CLDR text `\u{300}` is written `"\\u{300}"` in JSON. Variable values are Patterns too.

**Examples**

```json
"\\u{300}"
```

```json
"a\\m{acute}"
```

```json
"$[vowels]"
```

```json
"(${consonant})\\u{94D}"
```

**Invalid example**

Rejected: a pattern is one string.

```json
["a", "b"]
```

### `TransformGroup` type

A group of transforms (CLDR transformGroup); at most one of its rules applies per run.

- **Type:** object with `transforms`, `cldrSpecial`
- **Members:** [`transforms`](#transformgrouptransforms), [`cldrSpecial`](#transformgroupcldrspecial)
- **Used by:** [`transforms.simple`](#transformssimple), [`transforms.simple[]`](#transformssimple-each-item), [`transforms.backspace`](#transformsbackspace), [`transforms.backspace[]`](#transformsbackspace-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

A group of transform rules (CLDR `transformGroup` with `transform` children). A group holds transforms or reorders, never both.

**Example**

```json
{ "transforms": [{ "from": "e\\m{acute}", "to": "é" }] }
```

**Invalid example**

Rejected: a group is never empty.

```json
{ "transforms": [] }
```

### `TransformGroup.transforms`

Transform rules in order; the first whose from matches applies, then the next group runs.

- **Type:** array of object with `from`, `to`
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#transformgrouptransforms-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The group's rules in order. The first whose `from` matches at the end of the context replaces the match, and processing moves on to the next group (SPEC §13.2).

**Example**

```json
[{ "from": "a\\m{acute}", "to": "á" }, { "from": "e\\m{acute}", "to": "é" }]
```

**Invalid example**

Rejected: a group is never empty.

```json
[]
```

### `TransformGroup.transforms[]` (each item)

A transform: replace a match of from at the end of the context by to.

- **Type:** object with `from`, `to`
- **Members:** [`from`](#transformgrouptransformsfrom), [`to`](#transformgrouptransformsto)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

One transform rule (CLDR `transform`): when `from` matches at the end of the context, the match is replaced by `to` (or deleted without `to`).

**Examples**

```json
{ "from": "e\\m{acute}", "to": "é" }
```

```json
{ "from": "\\m{acute}" }
```

**Invalid example**

Rejected: a transform needs from.

```json
{ "to": "é" }
```

### `TransformGroup.transforms[].from`

The pattern matched at the end of the context (CLDR transform/@from).

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms), [SPEC §2.4 Pattern](../SPEC.md#24-pattern)

The pattern matched at the end of the input context, in CLDR transform syntax (SPEC §2.4): text, `\u{…}` escapes, `\m{…}` markers, `${…}` and `$[…]` variables, groups for `$1`–`$9`.

**Examples**

```json
"e\\m{acute}"
```

```json
"\\u{300}a"
```

```json
"($[consonants])\\u{94D}"
```

### `TransformGroup.transforms[].to`

The replacement (CLDR transform/@to); absent deletes the match.

- **Type:** [`Pattern`](#pattern-type)
- **Required:** no
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms), [SPEC §2.4 Pattern](../SPEC.md#24-pattern)

The text that replaces the match, in CLDR syntax. It may insert markers (`\m{…}`) and groups (`$1`). Absent: the match is deleted.

**Examples**

```json
"é"
```

```json
"$1\\u{94D}"
```

### `TransformGroup.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this transformGroup, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#transformgroupcldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this transformGroup, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `TransformGroup.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `ReorderGroup` type

A group of reorders (CLDR transformGroup with reorder children).

- **Type:** object with `reorders`, `cldrSpecial`
- **Members:** [`reorders`](#reordergroupreorders), [`cldrSpecial`](#reordergroupcldrspecial)
- **Used by:** [`transforms.simple`](#transformssimple), [`transforms.simple[]`](#transformssimple-each-item), [`transforms.backspace`](#transformsbackspace), [`transforms.backspace[]`](#transformsbackspace-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

A group of reorder rules (CLDR `transformGroup` with `reorder` children). A group holds reorders or transforms, never both.

**Example**

```json
{ "reorders": [{ "from": "\\u{93F}", "order": -1 }] }
```

**Invalid example**

Rejected: a group is never empty.

```json
{ "reorders": [] }
```

### `ReorderGroup.reorders`

The group's reorder rules; at least one.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#reordergroupreorders-each-item)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The reorder rules of the group, applied together by CLDR's reorder algorithm.

**Example**

```json
[{ "from": "\\u{93F}", "order": -1 }]
```

**Invalid example**

Rejected: a group is never empty.

```json
[]
```

### `ReorderGroup.reorders[]` (each item)

A reorder rule (CLDR reorder): the matched characters and their sort weights.

- **Type:** object
- **Members:** [`from`](#reordergroupreordersfrom), [`before`](#reordergroupreordersbefore), [`order`](#reordergroupreordersorder), [`tertiary`](#reordergroupreorderstertiary), [`tertiaryBase`](#reordergroupreorderstertiarybase), [`preBase`](#reordergroupreordersprebase)
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

One reorder rule (CLDR `reorder`): which characters it matches (`from`, after an optional `before` context) and their weights (`order`, `tertiary`) and flags (`tertiaryBase`, `preBase`). A `reorders` group sorts the context's last run as CLDR's reorder algorithm says.

**Examples**

```json
{ "from": "\\u{93F}", "order": -1 }
```

```json
{ "from": "\\u{1A60}", "before": "\\u{1A6B}", "order": 27, "tertiary": 1 }
```

**Invalid example**

Rejected: a reorder needs from.

```json
{ "order": 10 }
```

### `ReorderGroup.reorders[].from`

The characters matched (CLDR reorder/@from).

- **Type:** [`Pattern`](#pattern-type)
- **Required:** yes
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The characters the rule applies to, in CLDR's reorder `from` syntax. Required.

**Examples**

```json
"\\u{93F}"
```

```json
"[\\u{1A55}\\u{1A56}]"
```

### `ReorderGroup.reorders[].before`

The context that must precede the match (CLDR reorder/@before).

- **Type:** [`Pattern`](#pattern-type)
- **Required:** no
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The context that must come before the match for the rule to apply (CLDR `reorder/@before`).

**Example**

```json
"\\u{1A6B}"
```

### `ReorderGroup.reorders[].order`

Primary weights, −128…127: one for all, or one per matched element (the last repeats).

- **Type:** integer or array of integer
- **Rules:** each item from -128 to 127
- **Required:** no
- **Items:** integer — The primary weight (−128…127) of one matched element.
- **One of:**
  - integer; from -128 to 127 — One primary weight (−128…127) for every matched element.
  - array of integer; at least 1 item — One primary weight (−128…127) per matched element, in order; the last repeats.
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The primary sort weight of the matched elements, an integer from −128 to 127, or an array with one per element, the last repeating (CLDR rule). The reorder algorithm sorts the context's last run by these weights.

**Examples**

```json
-1
```

```json
[0, 10]
```

**Invalid examples**

Rejected: a weight is −128 to 127.

```json
128
```

Rejected: a weight is an integer.

```json
0.5
```

### `ReorderGroup.reorders[].tertiary`

Tertiary weights, −128…127: one for all, or one per matched element (the last repeats).

- **Type:** integer or array of integer
- **Rules:** each item from -128 to 127
- **Required:** no
- **Items:** integer — The tertiary weight (−128…127) of one matched element.
- **One of:**
  - integer; from -128 to 127 — One tertiary weight (−128…127) for every matched element.
  - array of integer; at least 1 item — One tertiary weight (−128…127) per matched element, in order; the last repeats.
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

The tertiary sort weight of the matched elements (CLDR `reorder/@tertiary`), an integer from −128 to 127, or one per element with the last repeating.

**Examples**

```json
1
```

```json
[1, 2]
```

**Invalid example**

Rejected: a weight is −128 to 127.

```json
-129
```

### `ReorderGroup.reorders[].tertiaryBase`

May carry tertiary characters (CLDR reorder/@tertiaryBase): one value for all, or one per element.

- **Type:** boolean or array of boolean
- **Required:** no
- **Items:** boolean — The flag of one matched element.
- **One of:**
  - boolean — One flag for every matched element.
  - array of boolean; at least 1 item — One flag per matched element, in order; the last repeats.
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

Whether the matched element may carry tertiary characters (CLDR `reorder/@tertiaryBase`): a boolean, or one per element with the last repeating.

**Examples**

```json
true
```

```json
[false, true]
```

**Invalid example**

Rejected: the flag is a JSON boolean.

```json
"true"
```

### `ReorderGroup.reorders[].preBase`

Typed before the base (CLDR reorder/@preBase): one value for all, or one per element.

- **Type:** boolean or array of boolean
- **Required:** no
- **Items:** boolean — The flag of one matched element.
- **One of:**
  - boolean — One flag for every matched element.
  - array of boolean; at least 1 item — One flag per matched element, in order; the last repeats.
- **Specification:** [SPEC §13.2 transforms](../SPEC.md#132-transforms)

Whether the matched element is typed before the base (CLDR `reorder/@preBase`): a boolean, or one per element with the last repeating.

**Examples**

```json
true
```

```json
[true, false]
```

**Invalid example**

Rejected: the flag is a JSON boolean.

```json
1
```

### `ReorderGroup.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this transformGroup, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#reordergroupcldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this transformGroup, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `ReorderGroup.cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```
