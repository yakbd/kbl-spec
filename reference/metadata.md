# `metadata` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §4 metadata](../SPEC.md#4-metadata)) is the normative text: where the two differ, the specification wins.

Who made the layout, what it is called, where it came from.

## Example

*No example yet: `examples/reference/metadata.kbl.json`.*

## Contents

- [`metadata`](#metadata)
  - [`metadata.id`](#metadataid)
  - [`metadata.locales`](#metadatalocales)
  - [`metadata.name`](#metadataname)
  - [`metadata.localizedNames`](#metadatalocalizednames)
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
    - [`metadata.provenance.notes`](#metadataprovenancenotes)

## Fields

### `metadata`

Descriptive data (SPEC §4).

- **Type:** object
- **Required:** yes
- **Members:** [`metadata.id`](#metadataid), [`metadata.locales`](#metadatalocales), [`metadata.name`](#metadataname), [`metadata.localizedNames`](#metadatalocalizednames), [`metadata.description`](#metadatadescription), [`metadata.authors`](#metadataauthors), [`metadata.attribution`](#metadataattribution), [`metadata.layoutPattern`](#metadatalayoutpattern), [`metadata.indicator`](#metadataindicator), [`metadata.version`](#metadataversion), [`metadata.license`](#metadatalicense), [`metadata.copyright`](#metadatacopyright), [`metadata.organization`](#metadataorganization), [`metadata.draft`](#metadatadraft), [`metadata.provenance`](#metadataprovenance)

### `metadata.id`

BCP 47 tag identifying this keyboard (CLDR keyboard3/@locale); its language is the primary locale.

- **Type:** string
- **Rules:** at least 1 character
- **Required:** yes
- **Specification:** [SPEC §4 metadata](../SPEC.md#4-metadata)

**Examples**

```json
"fr-t-k0-azerty"
```

```json
"pt-t-k0-abnt2"
```

**Invalid example**

Rejected: the id is not empty.

```json
""
```

### `metadata.locales`

Further BCP 47 tags of supported languages, in order (CLDR locales).

- **Type:** array of string
- **Rules:** each item at least 1 character
- **Required:** no
- **Items:** string — A BCP 47 tag.

### `metadata.name`

The keyboard's name (CLDR info/@name).

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

### `metadata.localizedNames`

The name in further languages, per BCP 47 tag.

- **Type:** map from string to [`Text`](types.md#text-type)
- **Required:** no
- **Values:** [`Text`](types.md#text-type)

### `metadata.description`

Free text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `metadata.authors`

Authors of the layout.

- **Type:** array of object with `name`, `email`, `url`
- **Required:** no
- **Members:** [`metadata.authors[]`](#metadataauthors-each-item)

### `metadata.authors[]` (each item)

An author.

- **Type:** object with `name`, `email`, `url`
- **Members:** [`metadata.authors[].name`](#metadataauthorsname), [`metadata.authors[].email`](#metadataauthorsemail), [`metadata.authors[].url`](#metadataauthorsurl)

### `metadata.authors[].name`

Name.

- **Type:** [`Text`](types.md#text-type)
- **Required:** yes

### `metadata.authors[].email`

E-mail address.

- **Type:** string
- **Required:** no

### `metadata.authors[].url`

Web address.

- **Type:** string
- **Required:** no

### `metadata.attribution`

Originating entity of the design (CLDR info/@attribution).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `metadata.layoutPattern`

Layout pattern such as QWERTY (CLDR info/@layout).

- **Type:** string
- **Required:** no

### `metadata.indicator`

Short switcher label (CLDR info/@indicator).

- **Type:** string
- **Required:** no

### `metadata.version`

Version of the layout data; Semantic Versioning recommended (CLDR version/@number).

- **Type:** string
- **Required:** no

### `metadata.license`

SPDX licence expression for the layout data.

- **Type:** string
- **Required:** no

### `metadata.copyright`

Copyright statement (.klc COPYRIGHT).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `metadata.organization`

Publishing organisation (.klc COMPANY).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `metadata.draft`

CLDR approval status (keyboard3/@draft).

- **Type:** string, one of `"approved"`, `"contributed"`, `"provisional"`, `"unconfirmed"`
- **Required:** no

### `metadata.provenance`

Informative record of where the data came from; never changes behaviour.

- **Type:** object
- **Required:** no
- **Members:** [`metadata.provenance.source`](#metadataprovenancesource), [`metadata.provenance.format`](#metadataprovenanceformat), [`metadata.provenance.cldrConformsTo`](#metadataprovenancecldrconformsto), [`metadata.provenance.cldrImports`](#metadataprovenancecldrimports), [`metadata.provenance.notes`](#metadataprovenancenotes)

### `metadata.provenance.source`

Source file name or description.

- **Type:** string
- **Required:** no

### `metadata.provenance.format`

Format of the source.

- **Type:** string, one of `"cldr"`, `"klc"`, `"windowsDll"`, `"kbl"`, `"keylayout"`, `"xkb"`, `"kcm"`, `"kbdgen"`, `"kmn"`, `"keymantouch"`, `"other"`
- **Required:** no

### `metadata.provenance.cldrConformsTo`

conformsTo of the CLDR source.

- **Type:** integer
- **Rules:** at least 45
- **Required:** no

### `metadata.provenance.cldrImports`

CLDR import paths that were inlined (cldr: prefix for base=cldr).

- **Type:** array of string
- **Required:** no
- **Items:** string — One import path.

### `metadata.provenance.notes`

Free text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no
