# Releases of the specification

Every version tag from `v0.12.1` on (`v0.12.1`, then `v0.12.2`, …; `COMPATIBILITY.md`) has a GitHub release,
for people who want to self-host the schema or pin its bytes.

## What a release holds

| file | what it is |
|---|---|
| `kbl.schema.json` | `schema/<version>/kbl.schema.json` at the tag, byte for byte, and the same bytes its `$id` URL served when the release was made |
| `kbl-docs.json`, `kbl-docs.schema.json`, `llms-full.txt`, `llms-small.txt` | `llm/` at the tag, byte for byte: the documentation of that version for language models and tools (generated, committed, checked fresh by `npm test`) |
| `kbl.known-values.json` | `schema/<version>/kbl.known-values.json` at the tag: the lists of known values (D285), generated and checked fresh by `npm test`; not hash-pinned |
| `SHA256SUMS` | the SHA-256 of every other file, in the format of `sha256sum` |

The notes are a few lines: the canonical `$id` URL, the `"$schema"` line to put in a layout file, a link to
`SPEC.md` at the tag, and how to self-host (serve the file unchanged; its `$id` stays the canonical URL, so a
validator that resolves `$schema` by `$id` finds the same schema). Only the release of the newest version is marked
latest. There is no build workflow and no attestation: the files are committed, the schema's hash is pinned by
`tools/check` (`frozen`), and every hash is listed in `SHA256SUMS`.

**From `v0.12.1` on, the specification's tags and releases are never moved or deleted** (unlike the releases of the
tool and the editor, which replace each other). A layout file names its schema version for good, so the file of
every version stays downloadable from its release as well as from its `$id`. The previews before 0.4 were withdrawn
with their tags and releases (D281), and so are the versions 0.4 to 0.8 with 0.12 (D334): their tags, releases and
schema paths are removed after `v0.12.0` is released. `v0.12.0` itself was withdrawn with its tag and release when
`v0.12.1` re-issued 0.12 with reworded descriptions and the same validation (D339).

## Making the next one

The release agent tags a version `vV` at the commit of `main` that holds it (`<v>` is its `major.minor`), after
pinning the hash of `schema/<v>/kbl.schema.json` in `frozen` (`tools/check/main.ts`) on that commit:

1. `git show vV:schema/<v>/kbl.schema.json > kbl.schema.json`, then `curl -fsSL <the $id in that file> | cmp - kbl.schema.json`
   (once Pages has published the commit) and compare `sha256sum kbl.schema.json` with `frozen` in
   `tools/check/main.ts` at the tag. Any difference: stop and find out why.
2. `for f in kbl-docs.json kbl-docs.schema.json llms-full.txt llms-small.txt; do git show vV:llm/$f > $f; done`, then
   `git show vV:schema/<v>/kbl.known-values.json > kbl.known-values.json`, then
   `sha256sum kbl.schema.json kbl.known-values.json kbl-docs.json kbl-docs.schema.json llms-full.txt llms-small.txt > SHA256SUMS`.
3. Write the notes as above (copy them from the previous release and change the version, URL and tag).
4. `gh release create vV --verify-tag --latest --title ".kbl.json <v> schema" --notes-file notes.md kbl.schema.json kbl.known-values.json kbl-docs.json kbl-docs.schema.json llms-full.txt llms-small.txt SHA256SUMS`
   (`--verify-tag`: gh must never create the tag). The previous latest release stays, unmarked.
5. Download the assets from the release and `cmp` them with the local files.

A patch tag of the same minor version (a recorded bug fix, `COMPATIBILITY.md`) gets its own release with the file
at its own tag; the earlier release keeps the bytes of its tag.
