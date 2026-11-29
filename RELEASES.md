# Releases of the specification

Every version tag (`v0.1.0-preview`, `v0.2.0-preview`, `v0.3.0-preview`, then `v0.3.1`, `v0.4.0`, …;
`COMPATIBILITY.md`) has a GitHub release, for people who want to self-host the schema or pin its bytes.

## What a release holds

| file | what it is |
|---|---|
| `kbl.schema.json` | `schema/<version>/kbl.schema.json` at the tag, byte for byte, and the same bytes its `$id` URL served when the release was made |
| `SHA256SUMS` | its SHA-256, in the format of `sha256sum` |

The notes are a few lines: the canonical `$id` URL, the `"$schema"` line to put in a layout file, a link to
`SPEC.md` at the tag, and how to self-host (serve the file unchanged; its `$id` stays the canonical URL, so a
validator that resolves `$schema` by `$id` finds the same schema). Only the release of the newest version is marked
latest. There is no build workflow and no attestation: the file is the committed JSON, and its hash is pinned by
`tools/check` (`frozen`) and listed in `SHA256SUMS`.

**These releases are never deleted, and tags are never moved** (unlike the releases of the tool and the editor, which
replace each other). A layout file names its schema version for good, so the file of every version stays
downloadable from its release as well as from its `$id`.

## Making the next one

After the owner tags a version `vV` at the commit of `main` that holds it (`<v>` is its `major.minor`):

1. `git show vV:schema/<v>/kbl.schema.json > kbl.schema.json`, then `curl -fsSL <the $id in that file> | cmp - kbl.schema.json`
   (once Pages has published the commit) and compare `sha256sum kbl.schema.json` with `frozen` in
   `tools/check/main.ts` at the tag. Any difference: stop and find out why.
2. `sha256sum kbl.schema.json > SHA256SUMS`.
3. Write the notes as above (copy them from the previous release and change the version, URL and tag).
4. `gh release create vV --verify-tag --latest --title ".kbl.json <v> schema" --notes-file notes.md kbl.schema.json SHA256SUMS`
   (`--verify-tag`: gh must never create the tag; add `(preview)` to the title for a preview). The previous latest
   release stays, unmarked.
5. Download both assets from the release and `cmp` them with the local files.

A patch tag of the same minor version (a recorded bug fix, `COMPATIBILITY.md`) gets its own release with the file
at its own tag; the earlier release keeps the bytes of its tag.
