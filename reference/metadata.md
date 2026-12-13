# `metadata` reference

> Reference of the `.kbl.json` format, version 0.8, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §4 metadata](../SPEC.md#4-metadata)) is the normative text: where the two differ, the specification wins.

Who made the layout, what it is called, where it came from.

## Example

[`examples/reference/metadata.kbl.json`](../examples/reference/metadata.kbl.json) is a complete, valid file; the lines of `metadata` are marked. Reference example for metadata: every member of metadata and the provenance members of a file written by hand (cldrConformsTo and cldrImports apply to CLDR sources), on a layout of one key.

```json {4-34}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "fo-t-k0-kblmeta",
    "locales": [
      "da"
    ],
    "name": "Faroese (metadata example)",
    "localizedNames": {
      "fo": "Føroyskt (dømi)",
      "da": "Færøsk (eksempel)"
    },
    "description": "Reference example for metadata: every member of metadata and the provenance members of a file written by hand (cldrConformsTo and cldrImports apply to CLDR sources), on a layout of one key.",
    "authors": [
      {
        "name": "The YAKBD contributors",
        "url": "https://yakbd.github.io/"
      }
    ],
    "attribution": "Example design",
    "layoutPattern": "QWERTY",
    "indicator": "FO",
    "version": "1.0.0",
    "license": "MIT-0",
    "copyright": "No rights reserved (MIT-0)",
    "organization": "Example Keyboards",
    "draft": "contributed",
    "provenance": {
      "source": "written by hand",
      "format": "kbl",
      "notes": "Not imported; cldrConformsTo and cldrImports describe CLDR sources."
    }
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    }
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a"
        }
      }
    ]
  }
}
```

## Contents

- [`metadata`](#metadata)
  - [`metadata.id`](#metadataid)
  - [`metadata.locales`](#metadatalocales)
    - [`metadata.locales[]`](#metadatalocales-each-item)
  - [`metadata.name`](#metadataname)
  - [`metadata.localizedNames`](#metadatalocalizednames)
    - [`metadata.localizedNames.*`](#metadatalocalizednames-each-value)
  - [`metadata.description`](#metadatadescription)
  - [`metadata.authors`](#metadataauthors)
    - [`metadata.authors[]`](#metadataauthors-each-item)
      - [`metadata.authors[].name`](#metadataauthorsname)
      - [`metadata.authors[].email`](#metadataauthorsemail)
      - [`metadata.authors[].url`](#metadataauthorsurl)
  - [`metadata.attribution`](#metadataattribution)
  - [`metadata.layoutPattern`](#metadatalayoutpattern)
  - [`metadata.indicator`](#metadataindicator)
  - [`metadata.version`](#metadataversion)
  - [`metadata.license`](#metadatalicense)
  - [`metadata.copyright`](#metadatacopyright)
  - [`metadata.organization`](#metadataorganization)
  - [`metadata.draft`](#metadatadraft)
  - [`metadata.provenance`](#metadataprovenance)
    - [`metadata.provenance.source`](#metadataprovenancesource)
    - [`metadata.provenance.format`](#metadataprovenanceformat)
    - [`metadata.provenance.cldrConformsTo`](#metadataprovenancecldrconformsto)
    - [`metadata.provenance.cldrImports`](#metadataprovenancecldrimports)
      - [`metadata.provenance.cldrImports[]`](#metadataprovenancecldrimports-each-item)
    - [`metadata.provenance.notes`](#metadataprovenancenotes)
  - [`metadata.year`](#metadatayear)
  - [`metadata.url`](#metadataurl)

## Fields

### `metadata`

Descriptive data (SPEC §4): id, name, authors, licence, version and provenance.

- **Type:** object
- **Required:** yes
- **Members:** [`id`](#metadataid), [`locales`](#metadatalocales), [`name`](#metadataname), [`localizedNames`](#metadatalocalizednames), [`description`](#metadatadescription), [`authors`](#metadataauthors), [`attribution`](#metadataattribution), [`layoutPattern`](#metadatalayoutpattern), [`indicator`](#metadataindicator), [`version`](#metadataversion), [`license`](#metadatalicense), [`copyright`](#metadatacopyright), [`organization`](#metadataorganization), [`draft`](#metadatadraft), [`provenance`](#metadataprovenance), [`year`](#metadatayear), [`url`](#metadataurl)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

Descriptive data about the layout. Required: `id` (the BCP 47 tag) and `name`. Nothing here changes what a key types; targets use it for names, versions and package data. An output with no field for a member reports `general.metadataDropped`.

**Examples**

```json
{ "id": "fr-t-k0-azerty", "name": "French (AZERTY)" }
```

```json
{
  "id": "fo",
  "name": "Føroyskt",
  "locales": ["da"],
  "version": "1.0.0",
  "license": "MIT-0",
  "authors": [{ "name": "Ana Silva" }]
}
```

**Invalid examples**

Rejected: metadata needs a name.

```json
{ "id": "fr-t-k0-azerty" }
```

Rejected: metadata has no member title.

```json
{ "id": "fr", "name": "French", "title": "French" }
```

### `metadata.id`

BCP 47 tag identifying this keyboard (CLDR keyboard3/@locale); its language is the primary locale.

- **Type:** string
- **Rules:** at least 1 character
- **Required:** yes
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The BCP 47 language tag that identifies this keyboard, as CLDR's `keyboard3/@locale`; its language part is the layout's primary locale. Required.

- **Write it as** the language (and region, when it matters) the layout is for, then `-t-k0-` and a name of the layout of at most 8 letters or digits (each BCP 47 subtag is 1–8 characters): `fo-t-k0-extended`, `da-DK-t-k0-mylayout`. Without the extension (`fo`) it is valid but does not tell two layouts of one language apart.
- **What it drives**: the defaults of many build rules. Windows: `dllName` (`targets/windows.md` §2), `languageName` and `localeName` (the language subtag, and the tag up to its first singleton), and the installer's `productCode` (`targets/windows-install.md` §2). macOS: `bundleId` `org.yakbd.keyboardlayout.<slug>` and `language`; XKB: the symbols file `yakbd-<slug>` and its short description; Android, ChromeOS, iOS and Keyman: package names, engine and keyboard ids and languages (each target's rule index).
- **`und`** (undetermined) is valid, and importers write `und` or `und-x-<name>` when the source names no language. Replace it with the real language before building: with `und` the built files say `und` where the language belongs, and every layout whose id is a bare `und` gets the same macOS bundle id and XKB symbols name, and, with the default `dllName`, the same DLL name and installer product code.
- **Changing it** in a layout that is already installed makes a new Windows product (the default `productCode` comes from it): pin `targets.windows.registration.productCode` first (`yakbd pin`) to upgrade the installed layout in place.

**Examples**

```json
"fr-t-k0-azerty"
```

```json
"pt-t-k0-abnt2"
```

```json
"en"
```

**Invalid example**

Rejected: the id is not empty.

```json
""
```

### `metadata.locales`

Further BCP 47 tags of languages this keyboard intentionally supports, in order (CLDR locales).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#metadatalocales-each-item)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

Further languages the keyboard intentionally supports beyond the language of `metadata.id`, as BCP 47 tags in order (CLDR `locales/locale/@id`).

**Examples**

```json
["br", "oc"]
```

```json
["de-CH"]
```

**Invalid example**

Rejected: locales is an array of tags.

```json
"br oc"
```

### `metadata.locales[]` (each item)

A BCP 47 tag of a further language the keyboard supports.

- **Type:** string
- **Rules:** at least 1 character

**Examples**

```json
"br"
```

```json
"oc"
```

**Invalid example**

Rejected: a tag is not empty.

```json
""
```

### `metadata.name`

The keyboard's name (CLDR info/@name); the default display name everywhere.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The keyboard's name (CLDR `info/@name`), the default display name in every target. Required. Names in further languages go in `localizedNames`.

**Examples**

```json
"French (AZERTY)"
```

```json
"Føroyskt"
```

**Invalid example**

Rejected: name is one Text; translations go in localizedNames.

```json
{ "en": "French" }
```

### `metadata.localizedNames`

The name in further languages, per BCP 47 tag.

- **Type:** map from string to [`Text`](types.md#text-type)
- **Required:** no
- **Each value:** [`*`](#metadatalocalizednames-each-value)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The keyboard's name in further languages, an object from BCP 47 tag to Text. `name` stays the default name. Outputs with no field for localised names report `general.metadataDropped`.

**Example**

```json
{ "fr": "Français (AZERTY)", "de": "Französisch (AZERTY)" }
```

**Invalid example**

Rejected: localizedNames is one object from tag to name.

```json
[{ "fr": "Français" }]
```

**Names of the map**

```json
"fr"
```

```json
"de-CH"
```

### `metadata.localizedNames.*` (each value)

The name in that language.

- **Type:** [`Text`](types.md#text-type)

**Example**

```json
"Français (AZERTY)"
```

### `metadata.description`

Free text describing the keyboard.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

Free text describing the keyboard: what it is for, what is special about it. Outputs without such a field report `general.metadataDropped`.

**Example**

```json
"AZERTY with the dead keys of the French typewriter tradition."
```

### `metadata.authors`

The authors of the layout, in order.

- **Type:** array of object with `name`, `email`, `url`
- **Required:** no
- **Each item:** [`[]`](#metadataauthors-each-item)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The authors of the layout, in order. Outputs that hold only one author keep the first and report `general.metadataDropped` for the others.

**Example**

```json
[{ "name": "Ana Silva", "email": "ana@example.org", "url": "https://example.org/keyboards" }]
```

### `metadata.authors[]` (each item)

An author: a name, and optionally an e-mail address and a web address.

- **Type:** object with `name`, `email`, `url`
- **Members:** [`name`](#metadataauthorsname), [`email`](#metadataauthorsemail), [`url`](#metadataauthorsurl)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

One author of the layout: `name` (required), and optionally `email` and `url`. CLDR's `info/@author` is one string.

**Examples**

```json
{ "name": "Ana Silva", "email": "ana@example.org" }
```

```json
{ "name": "The YAKBD contributors" }
```

**Invalid examples**

Rejected: an author is an object with a name.

```json
"Ana Silva"
```

Rejected: an author needs a name.

```json
{ "email": "ana@example.org" }
```

### `metadata.authors[].name`

The author's name.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The author's name, a person or a group. Required for each author.

**Examples**

```json
"The YAKBD contributors"
```

```json
"Ana Silva"
```

### `metadata.authors[].email`

The author's e-mail address.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The author's e-mail address, a plain string.

**Example**

```json
"ana@example.org"
```

### `metadata.authors[].url`

The author's web address.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

A web address for the author or the project.

**Example**

```json
"https://example.org/keyboards"
```

### `metadata.attribution`

The originating entity of the design, if not the author (CLDR info/@attribution).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The entity the design originates from, when that is not the author: a standards body or the maker of the original layout (CLDR `info/@attribution`).

**Example**

```json
"AFNOR"
```

### `metadata.layoutPattern`

The layout pattern, such as QWERTY, AZERTY or INSCRIPT (CLDR info/@layout); not localised.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The layout pattern the keyboard follows, such as `QWERTY`, `AZERTY` or `INSCRIPT` (CLDR `info/@layout`). Not localised.

**Examples**

```json
"QWERTY"
```

```json
"AZERTY"
```

```json
"INSCRIPT"
```

### `metadata.indicator`

Short identifier for a layout switcher, such as FR (CLDR info/@indicator).

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

A short label for a layout switcher, such as `FR` (CLDR `info/@indicator`). The Windows target does not use it: the taskbar's input indicator shows the language's abbreviation or the layout's icon (`targets/windows.md` §2.3).

**Examples**

```json
"FR"
```

```json
"FO"
```

### `metadata.version`

Version of the layout data; Semantic Versioning 2.0.0 recommended (CLDR version/@number).

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The version of the layout data, a string that SHOULD follow Semantic Versioning 2.0.0 (CLDR `version/@number`). It versions the layout, not the format (`kbl`). Targets derive their own version numbers from its leading numbers (for example Windows `versionInfo`, the macOS bundle version); one that cannot hold it reports a loss such as `windows.versionUnrepresentable`.

**Examples**

```json
"1.0.0"
```

```json
"2.1.0-beta.1"
```

**Invalid example**

Rejected: the version is a string.

```json
1
```

### `metadata.license`

SPDX licence expression for the layout data, such as CC0-1.0 or MIT.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The licence of the layout data as an SPDX licence expression, for example `CC0-1.0`, `MIT` or `Unicode-3.0`.

**Examples**

```json
"CC0-1.0"
```

```json
"MIT"
```

```json
"MIT-0"
```

### `metadata.copyright`

Copyright statement (.klc COPYRIGHT).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The copyright statement of the layout (`.klc` `COPYRIGHT`). Targets that carry one (the Windows version resource, the Keyman package) take it from here.

**Example**

```json
"© 2026 Ana Silva"
```

### `metadata.organization`

Publishing organisation (.klc COMPANY).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The organisation that publishes the layout (`.klc` `COMPANY`). Targets that name a publisher or company (the Windows version resource and uninstall entry) take it from here; without it they name none.

**Example**

```json
"Example Keyboards"
```

### `metadata.draft`

CLDR approval status (keyboard3/@draft): approved, contributed, provisional or unconfirmed.

- **Type:** string, one of `"approved"`, `"contributed"`, `"provisional"`, `"unconfirmed"`
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The CLDR approval status of the whole file (`keyboard3/@draft`): `approved`, `contributed`, `provisional` or `unconfirmed`.

**Example**

```json
"contributed"
```

**Invalid example**

Rejected: the status is approved, contributed, provisional or unconfirmed.

```json
"draft"
```

### `metadata.provenance`

Informative record of where the data came from; never changes behaviour.

- **Type:** object
- **Required:** no
- **Members:** [`source`](#metadataprovenancesource), [`format`](#metadataprovenanceformat), [`cldrConformsTo`](#metadataprovenancecldrconformsto), [`cldrImports`](#metadataprovenancecldrimports), [`notes`](#metadataprovenancenotes)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

An informative record of where the layout data came from: the source, its format, CLDR details and notes. Importers fill it; it never changes what the file means or what any build does. Outputs without a field for it report `general.metadataDropped`.

**Examples**

```json
{ "source": "kbdfr.klc", "format": "klc" }
```

```json
{ "format": "cldr", "cldrConformsTo": 45, "cldrImports": ["cldr:45/keys-Zyyy-punctuation.xml"] }
```

**Invalid example**

Rejected: provenance has only source, format, cldrConformsTo, cldrImports and notes.

```json
{ "tool": "yakbd" }
```

### `metadata.provenance.source`

The source the data came from, such as a file name.

- **Type:** string
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The source the layout data came from, for example the name of the imported file. Informative only.

**Examples**

```json
"kbdfr.klc"
```

```json
"pt-t-k0-abnt2.xml"
```

### `metadata.provenance.format`

The format of the source: cldr, klc, windowsDll, kbl, keylayout, xkb, kcm, kbdgen, kmn, keymantouch, qmk, dof, akl or other.

- **Type:** string, one of `"cldr"`, `"klc"`, `"windowsDll"`, `"kbl"`, `"keylayout"`, `"xkb"`, `"kcm"`, `"kbdgen"`, `"kmn"`, `"keymantouch"`, `"qmk"`, `"dof"`, `"akl"`, `"other"`
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The format of the source: `cldr` (CLDR Keyboard 3.0), `klc`, `windowsDll`, `kbl`, `keylayout` (macOS), `xkb`, `kcm` (Android), `kbdgen`, `kmn` (Keyman), `keymantouch` (Keyman touch layout), `qmk` (QMK `keymap.json`, 0.8), `dof`, `akl` (akl.gg layout `.jsonc`; both 0.8) or `other`. Informative only.

**Examples**

```json
"cldr"
```

```json
"qmk"
```

```json
"dof"
```

```json
"akl"
```

```json
"other"
```

**Invalid example**

Rejected: the format is one of the listed source formats; use other.

```json
"json"
```

### `metadata.provenance.cldrConformsTo`

The keyboard3/@conformsTo of a CLDR source, an integer from 45 to 999.

- **Type:** integer
- **Rules:** from 45 to 999
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

For a CLDR source: its `keyboard3/@conformsTo` value (the CLDR release it conforms to). Informative only.

**Examples**

```json
45
```

```json
49
```

**Invalid examples**

Rejected: conformsTo is an integer, not a string.

```json
"45"
```

Rejected: Keyboard 3.0 files conform to 45 or later.

```json
44
```

Rejected: at most 999 (0.7).

```json
1000
```

### `metadata.provenance.cldrImports`

CLDR import paths that were inlined (cldr: prefix for base=cldr).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#metadataprovenancecldrimports-each-item)
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

The CLDR `import` paths whose data an importer inlined into this file (a file is self-contained, SPEC §1); `cldr:` marks an import with `base="cldr"`. Informative only: the data itself is in the file.

**Example**

```json
["cldr:45/keys-Zyyy-punctuation.xml", "cldr:45/keys-Zyyy-currency.xml"]
```

### `metadata.provenance.cldrImports[]` (each item)

One CLDR import path that was inlined.

- **Type:** string

**Example**

```json
"cldr:45/keys-Zyyy-punctuation.xml"
```

### `metadata.provenance.notes`

Free text about where the data came from.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

Free text about the origin of the data, such as how it was converted or checked. Informative only.

**Example**

```json
"Imported from a .klc file and checked by hand."
```

### `metadata.year`

The year the layout was made, 0 to 9999 (.dof year; since 0.8).

- **Type:** integer
- **Rules:** from 0 to 9999
- **Required:** no
- **Since:** 0.8
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata), [coverage/dof §2 Members](../coverage/dof.md#2-members)

The year the layout was made (`.dof` `year`). Informative. Outputs without a field for it report `general.metadataDropped`.

**Examples**

```json
1936
```

```json
2024
```

**Invalid example**

Rejected: the year is an integer.

```json
"2024"
```

### `metadata.url`

A web page about the layout (.dof link; since 0.8).

- **Type:** string
- **Rules:** at least 1 character
- **Required:** no
- **Since:** 0.8
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata), [coverage/dof §2 Members](../coverage/dof.md#2-members)

A web page with more about the layout (`.dof` `link`). Informative. Outputs without a field for it report `general.metadataDropped`.

**Example**

```json
"https://example.com/layouts/sample"
```

**Invalid example**

Rejected: a URL is not empty.

```json
""
```
