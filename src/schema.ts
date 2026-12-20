// The .kbl.json schema, version 0.12, in zod 4. This file is the source of schema/<version>/kbl.schema.json
// (`npm run gen` writes it; CI checks that it is fresh). Normative text: SPEC.md. `versions` lists the versions this
// file generates: 0.12 only (a reset, D334). A released version is frozen: tools/check pins the hash of its generated
// file, so an edit that changes it fails `npm test`.
//
// Every object is a strictObject (JSON Schema `additionalProperties: false`), every exclusive choice a z.xor
// (`oneOf`), and every schema carries a description. A schema with a metadata `id` becomes an entry of `$defs`.
//
// zod does not generate four JSON Schema forms the format needs: `uniqueItems`, a `not` on a property name, and
// `required` combinations under `anyOf`/`oneOf`/`not`. Each is written into the JSON Schema with .meta() and
// enforced in zod by a .refine() that checks the same thing (helpers below), so zod and the JSON Schema accept the
// same files. The cross-reference rules of SPEC §19 are not schema rules; tools/check checks them (a subset).

import * as z from "zod";

// Documentation metadata (src/AGENTS.md "Documentation keys"). `description` is part of the published schema; the
// keys below are not (tools/schema-json.ts leaves them out), so they can be improved after a version is released.
declare module "zod" {
  interface GlobalMeta {
    /** Markdown: what the field means, its default, how it interacts with others, the SPEC §19 rules about it. */
    doc?: string;
    /** Values valid at this position (a whole value of this schema, never a fragment). Checked by zod and ajv. */
    examples?: unknown[];
    /** Values a writer might try that this schema rejects, each with the rule it breaks. Checked as rejected. */
    invalidExamples?: { json: unknown; error: string }[];
    /** Sections that define the field: "SPEC.md §8", "targets/windows.md §1". Checked to exist. */
    spec?: string[];
    /** The format version that added the field; absent means 0.12. */
    since?: string;
    /** The id of a list of known values for the field (data/known-values/, tools/known-values.ts): labels for
     * editors and messages. The field's schema decides whether other values are valid. */
    knownValues?: string;
    /** The field is still accepted but should not be written; kept in the published schema (JSON Schema keyword). */
    deprecated?: boolean;
  }
}

/** True when no two items are equal (JSON Schema `uniqueItems`; the items here are strings). */
const allDifferent = (items: readonly unknown[]) => new Set(items.map((i) => JSON.stringify(i))).size === items.length;

/** An array whose items are all different: `uniqueItems: true` in the JSON Schema, a refinement in zod. */
function unique<T extends z.ZodArray<z.ZodType>>(schema: T) {
  return schema.refine(allDifferent, { error: "items must be unique" }).meta({ uniqueItems: true });
}

/** Whether a JSON object has the member `key` (JSON Schema `required: [key]`). */
const has = (o: object, key: string) => Object.hasOwn(o, key);

/** The CLDR <special> elements kept verbatim for one parent element (SPEC §18). */
const cldrSpecial = (parent: string) =>
  z
    .array(
      z.string().meta({
        description: "The complete XML text of one CLDR <special> element, kept verbatim.",
        examples: ['<special xmlns:ex="https://example.org/ns"><ex:note>kept verbatim</ex:note></special>'],
      }),
    )
    .meta({
      description: `Complete XML text of each CLDR <special> element whose parent corresponds to ${parent}, in document order (SPEC §18).`,
      doc: `The CLDR \`<special>\` elements of the CLDR element that corresponds to ${parent}, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports \`general.extensionDropped\`. Members this specification does not define belong in \`extensions\`.`,
      examples: [['<special xmlns:ex="https://example.org/ns"><ex:note>kept verbatim</ex:note></special>']],
      invalidExamples: [{ json: "<special/>", error: "cldrSpecial is an array of strings, even for one element" }],
      spec: ["SPEC.md §18"],
    });

export const Text = z.string().meta({
  id: "Text",
  description: "Text (SPEC §2.1): a JSON string of Unicode scalar values; no lone surrogates.",
  doc: "A JSON string holding Unicode scalar values. It must not contain a lone surrogate (an unpaired `\\uD800`–`\\uDFFF` escape): many JSON readers silently replace one by U+FFFD. Control characters, U+0000 and noncharacters are allowed, written with JSON escapes. A Text has no escape syntax of its own: `\\` and `$` are ordinary characters (unlike a Pattern). A value a Text cannot hold is written as CodeUnits.",
  examples: ["é", "ß", "\u0000"],
  invalidExamples: [{ json: 233, error: "a Text is a JSON string, not a code point number" }],
  spec: ["SPEC.md §2.1"],
});

export const CodeUnits = z
  .strictObject({
    utf16: z
      .array(
        z
          .string()
          .regex(/^[0-9A-Fa-f]{4}$/u)
          .meta({
            description: "One UTF-16 code unit: exactly four hexadecimal digits, either case.",
            examples: ["D800", "f001"],
            invalidExamples: [
              { json: "E9", error: "a code unit has exactly four hex digits" },
              { json: "1F600", error: "a code unit is 16 bits; a character above U+FFFF is two units" },
            ],
          }),
      )
      .min(1)
      .meta({
        description: "The UTF-16 code units in order, each four hex digits; at least one.",
        doc: "The exact UTF-16 code units, in order, each written as four hexadecimal digits (either case). Use it only for what a Text cannot hold, such as a lone surrogate or `F000`–`F002`.",
        examples: [["D800"], ["F001"], ["0041", "DC00"]],
        invalidExamples: [{ json: [], error: "CodeUnits holds at least one unit" }],
      }),
  })
  .meta({
    id: "CodeUnits",
    description: "CodeUnits (SPEC §2.2): exact UTF-16 code units, for values a Text cannot hold (Windows).",
    doc: "Exact UTF-16 code units, `{\"utf16\": [...]}`, for the Windows targets, which can emit sequences that are not valid Unicode text: a lone surrogate, or the values `F000`–`F002`. Write anything a Text can hold as a Text: a CodeUnits value that is a valid sequence of whole characters (such as the surrogate pair `D83D DE00`) is reported as `general.codeUnitsAreText` (SPEC §19). CodeUnits are never normalised.",
    examples: [{ utf16: ["D800"] }, { utf16: ["DFFF"] }],
    invalidExamples: [
      { json: { utf16: [] }, error: "CodeUnits holds at least one unit" },
      { json: { utf16: ["12G4"] }, error: "a code unit is four hexadecimal digits" },
      { json: { utf16: "D800" }, error: "utf16 is an array of units" },
    ],
    spec: ["SPEC.md §2.2", "SPEC.md §19"],
  });

export const TextOrUnits = z.xor([Text, CodeUnits]).meta({
  id: "TextOrUnits",
  description: "A Text, or a CodeUnits value for what a Text cannot hold.",
  doc: "A Text (SPEC §2.1), or CodeUnits (SPEC §2.2) for a value only the Windows targets can emit. Prefer the Text form whenever it can hold the value.",
  examples: ["´", { utf16: ["D800"] }],
  spec: ["SPEC.md §2.1", "SPEC.md §2.2"],
});

export const Id = z
  .string()
  .regex(/^[^\s,]{1,64}$/u)
  .meta({
    id: "Id",
    description: "A KeyId, FlickId, LayerId, DeadKeyId, MarkerId or FormId (SPEC §2.5): 1–64 characters, no blank, no comma.",
    doc: "The identifier of a key, flick, layer, dead key, marker or form: 1 to 64 characters, none of them white space or a comma (CLDR uses XML NMTOKENs; any such token is accepted). Where an id refers to something, it must be defined, or be an implied key (SPEC §8), or SPEC §19 reports `general.unresolvedReference`.",
    examples: ["acute", "a-acute", "shift", "ü"],
    invalidExamples: [
      { json: "dead acute", error: "an id contains no white space" },
      { json: "a,b", error: "an id contains no comma" },
      { json: "", error: "an id has at least one character" },
    ],
    spec: ["SPEC.md §2.5"],
  });

export const VariableId = z
  .string()
  .regex(/^[0-9A-Za-z_]{1,32}$/u)
  .meta({
    id: "VariableId",
    description: "A variable id (SPEC §13.1): 1–32 ASCII letters, digits or underscores, as CLDR.",
    doc: "The id of a CLDR variable: 1 to 32 ASCII letters, digits or underscores. Ids are unique across all variable types (`general.duplicateVariableId`), and a use must name a defined variable (`general.unresolvedReference`).",
    examples: ["vowels", "virama", "c_1"],
    invalidExamples: [
      { json: "dead-key", error: "a variable id has no hyphen: letters, digits and _ only" },
      { json: "é", error: "a variable id is ASCII only" },
    ],
    spec: ["SPEC.md §2.5", "SPEC.md §13.1"],
  });

export const MarkedText = z
  .xor([
    Text,
    z
      .array(
        z
          .xor([
            Text,
            z
              .strictObject({
                marker: Id.meta({
                  description: "The MarkerId of the marker inserted at this point.",
                  doc: "The id of the marker inserted here. Transforms match it with `\\m{id}` (or any marker with `\\m{.}`). It never reaches the application.",
                  examples: ["acute", "m1"],
                }),
              })
              .meta({
                description: "A CLDR marker (SPEC §13.3): an invisible item in the input context.",
                examples: [{ marker: "acute" }],
              }),
            z
              .strictObject({
                variable: VariableId.meta({
                  description: "The id of a string variable whose value is inserted at this point.",
                  doc: "The id of a variable of type `string` in `variables`, whose value is inserted here. It must be defined (`general.unresolvedReference`).",
                  examples: ["virama"],
                }),
              })
              .meta({
                description: "The value of a string variable (SPEC §13.1), inserted at this point.",
                examples: [{ variable: "virama" }],
              }),
          ])
          .meta({
            description: "One item: literal Text, a marker or a string variable.",
            examples: ["a", { marker: "acute" }, { variable: "virama" }],
          }),
      )
      .min(1)
      .meta({
        description: "Items concatenated in order; at least one.",
        examples: [["a", { marker: "acute" }], [{ variable: "virama" }]],
        invalidExamples: [{ json: [], error: "the array form has at least one item; write \"\" for no text" }],
      }),
  ])
  .meta({
    id: "MarkedText",
    description: "MarkedText (SPEC §2.3): a Text, or an array of Texts, markers and string variables.",
    doc: "A Text, or an array whose items are Texts, markers `{\"marker\": id}` (SPEC §13.3) and string variables `{\"variable\": id}` (SPEC §13.1), concatenated in order. The array form exists because CLDR allows markers and variables inside key outputs and displays. An array of only Texts equals their concatenation, so write the plain Text instead.",
    examples: ["é", ["e", { marker: "acute" }], [{ variable: "virama" }]],
    invalidExamples: [
      { json: [], error: "the array form has at least one item" },
      { json: [{ variable: "dead-key" }], error: "a variable id has letters, digits and _ only" },
      { json: [{ marker: "m", variable: "v" }], error: "an item is a Text, a marker or a variable, one at a time" },
    ],
    spec: ["SPEC.md §2.3"],
  });

export const Pattern = z.string().meta({
  id: "Pattern",
  description: "A CLDR transform/reorder pattern or variable value, verbatim in CLDR syntax (SPEC §2.4).",
  doc: "A string in CLDR's transform syntax (UTS #35 Part 7: the regular-expression subset, `\\u{…}` escapes, `\\m{…}` markers, `${…}` and `$[…]` variables, `$1`–`$9`), or the `from`/`before` syntax of a reorder. Kept verbatim so that a CLDR file round-trips (D6). The file adds only JSON escaping: the CLDR text `\\u{300}` is written `\"\\\\u{300}\"` in JSON. Variable values are Patterns too.",
  examples: ["\\u{300}", "a\\m{acute}", "$[vowels]", "(${consonant})\\u{94D}"],
  invalidExamples: [{ json: ["a", "b"], error: "a pattern is one string" }],
  spec: ["SPEC.md §2.4"],
});

export const PositionId = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9_]{0,63}$/u)
  .meta({
    id: "PositionId",
    description: "A position id (SPEC §2.5, §6.1): a letter, then up to 63 letters, digits or _; W3C UI Events code values are recommended.",
    doc: "The name of a physical key: an ASCII letter, then up to 63 ASCII letters, digits or underscores. The W3C UI Events `KeyboardEvent.code` values (`KeyA`, `Digit1`, `IntlBackslash`, …; SPEC Appendix A) are recommended, and every target's position table uses them. Other names are allowed. Position names are the format's one way to name a physical key.",
    examples: ["KeyA", "IntlBackslash", "Numpad7"],
    invalidExamples: [
      { json: "1Key", error: "a position id starts with a letter" },
      { json: "Key-A", error: "a position id has letters, digits and _ only" },
    ],
    spec: ["SPEC.md §2.5", "SPEC.md §6.1"],
  });

/** A modifier component; not a $defs entry because the old schema inlined it. */
const ModifierComponent = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9]{0,31}$/u)
  .meta({
    description:
      "A modifier component: shift, ctrl, ctrlL, ctrlR, alt, altL, altR, caps, other, or a name declared in customModifiers (SPEC §7).",
    doc: "A modifier component: one of the built-in components `shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps` and the special value `other`, or a name declared in `customModifiers`. An ASCII letter, then up to 31 letters or digits.",
    spec: ["SPEC.md §7.1", "SPEC.md §7.2"],
  });

export const ModifierSet = unique(
  z.array(
    ModifierComponent.meta({
      description: "A component that must be active: built-in (shift, ctrl, ctrlL, …, caps), other, or a custom one.",
      examples: ["shift", "altR", "caps"],
      invalidExamples: [{ json: "alt-gr", error: "a component has letters and digits only" }],
    }),
  ),
).meta({
  id: "ModifierSet",
  description:
    'A modifier set (SPEC §7.1): components active together; [] means none, ["other"] means no other layer matches.',
  doc: "The modifier components that must be active together. Every component not in the set must be inactive (SPEC §7.3). `[]` is CLDR's `none` (nothing active), and `[\"other\"]` is CLDR's `other` (used when no other layer matches) and stands alone. `ctrl` is either Control key, `ctrlL`/`ctrlR` that key and not the other (likewise for Alt). A set may not mix `ctrl` with `ctrlL`/`ctrlR`, `alt` with `altL`/`altR`, or a left with a right variant (`general.modifierSetInvalid`, fatal), and each component used must be built-in or declared (`general.unresolvedReference`). Components are unique.",
  examples: [[], ["shift"], ["ctrlR", "altR"], ["caps", "shift"], ["other"]],
  invalidExamples: [
    { json: ["shift", "shift"], error: "a component appears once in a set" },
    { json: "shift", error: "a modifier set is an array of components" },
  ],
  spec: ["SPEC.md §7.1", "SPEC.md §7.3"],
});

export const Modifiers = z.array(ModifierSet).min(1).meta({
  id: "Modifiers",
  description: "The modifier sets a layer serves, at least one (CLDR's comma-separated layer/@modifiers).",
  doc: "The modifier sets a layer serves: the layer applies when any one of them matches the modifier state (SPEC §7.3). This is CLDR's comma-separated `layer/@modifiers` list, so it is an array of arrays even for one set. Within one layer set no two layers may match the same state (`general.layerOverlap`, fatal).",
  examples: [[[]], [["shift"]], [["ctrl", "alt"], ["altR"]], [["caps"]]],
  invalidExamples: [
    { json: ["shift"], error: "modifiers is an array of sets; write [[\"shift\"]]" },
    { json: [], error: "a layer serves at least one set; [[]] is the set with nothing held" },
  ],
  spec: ["SPEC.md §7.1", "SPEC.md §9.1"],
});

export const Binding = z
  .xor([
    z.string().min(1).meta({
      description: "Shorthand for {\"output\": text}: the key emits this non-empty Text.",
      examples: ["a", "\b"],
      invalidExamples: [{ json: "", error: "the shorthand is non-empty; the explicit nothing is {\"output\": \"\"}" }],
    }),
    z
      .strictObject({
        output: MarkedText.meta({
          description: "The emitted text; \"\" is the explicit nothing, which stops resolution.",
          doc: "The text the key emits, a MarkedText. `\"\"` is the explicit nothing: resolution stops, so Caps Lock and lock fallback do not apply, and a pending dead key stays pending (SPEC §9.2).",
          examples: ["é", "", ["e", { marker: "acute" }]],
        }),
      })
      .meta({ description: "The key emits this MarkedText.", examples: [{ output: "" }, { output: ["e", { marker: "acute" }] }] }),
    z
      .strictObject({
        key: Id.meta({
          description: "The KeyId of a Key of `keys` or an implied key.",
          doc: "The position behaves as this Key: a KeyId of `keys`, or an implied key (`a`, `1`, `space`, …). It must resolve (`general.unresolvedReference`).",
          examples: ["a-acute", "space"],
        }),
      })
      .meta({
        description: "The key behaves as this Key of `keys` (or an implied key).",
        examples: [{ key: "a-acute" }, { key: "space" }],
      }),
    z
      .strictObject({
        deadKey: Id.meta({
          description: "The DeadKeyId of a dead key of `deadKeys`.",
          doc: "The position is this dead key of `deadKeys`: pressing it makes the dead key pending (SPEC §14.2). It must be defined (`general.unresolvedReference`).",
          examples: ["acute"],
        }),
      })
      .meta({ description: "The key is this dead key.", examples: [{ deadKey: "acute" }] }),
    CodeUnits,
  ])
  .meta({
    id: "Binding",
    description: "What a position does in a layer (SPEC §9.2): text, a Key, a dead key or CodeUnits.",
    doc: "What a position does in one hardware layer. A non-empty Text is shorthand for `{\"output\": text}`; `{\"output\": MarkedText}` emits text with markers or variables; `{\"key\": KeyId}` behaves as that Key of `keys` (or an implied key, SPEC §8); `{\"deadKey\": DeadKeyId}` is that dead key; CodeUnits emit exact UTF-16 units (Windows only). `{\"output\": \"\"}` is the **explicit nothing**: resolution stops there, so Caps Lock and lock fallback do not apply and a pending dead key is not disturbed. Where fallback should apply, leave the position out instead (D64). A text of exactly U+0008 is the backspace action (SPEC §14.3). A position that operates a modifier may not have a binding (`general.bindingOnModifier`).",
    examples: ["a", { output: "" }, { key: "a-acute" }, { deadKey: "acute" }, { utf16: ["D800"] }, "\b"],
    invalidExamples: [
      { json: "", error: "the shorthand is non-empty; the explicit nothing is {\"output\": \"\"}" },
      { json: { key: "a", deadKey: "acute" }, error: "a binding is one of its forms, never two at once" },
      { json: null, error: "an absent position does nothing; there is no null binding" },
    ],
    spec: ["SPEC.md §9.2", "SPEC.md §9.3"],
  });

export const DeadKeyRef = z
  .strictObject({
    deadKey: Id.meta({
      description: "The DeadKeyId of a dead key of `deadKeys`.",
      doc: "The id of the dead key referred to, a key of `deadKeys`. It must be defined (`general.unresolvedReference`).",
      examples: ["acute"],
    }),
  })
  .meta({
    id: "DeadKeyRef",
    description: "A reference to a dead key of `deadKeys`, {\"deadKey\": DeadKeyId}.",
    doc: "Names a dead key of `deadKeys` where a value may be either text or a dead key: a dead-key entry's `base` (that dead key pressed while another is pending) or `result` (a chained dead key, now pending), and a Windows table cell. The id must be defined (`general.unresolvedReference`).",
    examples: [{ deadKey: "acute" }],
    invalidExamples: [{ json: "acute", error: "a dead-key reference is an object {\"deadKey\": id}" }],
    spec: ["SPEC.md §10"],
  });

export const Policy = z.enum(["error", "warning", "accept"]).meta({
  id: "Policy",
  description: "error: the build or conversion fails; warning: reported; accept: reported as accepted.",
  doc: "What a loss or defaulted choice does: `error` makes the build or conversion fail (it writes nothing), `warning` reports it, `accept` still lists it in the report with severity `accept` (it never hides it). Kinds marked fatal in SPEC §17.3 are always `error`.",
  examples: ["error", "warning", "accept"],
  invalidExamples: [{ json: "ignore", error: "the policies are error, warning and accept" }],
  spec: ["SPEC.md §17.2"],
});

/** The loss kinds of the core families and of Windows, .klc and CLDR (SPEC §17.3), their prefix wildcards and the
 * windowsDefault.<rule> kinds. */
const lossKindsCore = [
  "cldr.*",
  "cldr.capsFallbackExpanded",
  "cldr.controlKeyLeftOut",
  "cldr.customForm",
  "cldr.customModifierDropped",
  "cldr.idShortened",
  "cldr.keyIdGenerated",
  "cldr.layerSetDropped",
  "cldr.positionNotInForm",
  "cldr.windowsOnlyDropped",
  "dll.*",
  "dll.architectureUnsupported",
  "dll.capsCellUnexpressed",
  "dll.containerIgnored",
  "dll.dispatcherNotRead",
  "dll.duplicateRow",
  "dll.keyboardTypeNotTrusted",
  "dll.ligatureMismatch",
  "dll.malformed",
  "dll.modifierDropped",
  "dll.nlsUnreadable",
  "dll.registrationMissing",
  "dll.resourceDropped",
  "dll.unknownFlags",
  "dll.unreachableColumn",
  "dll.unreachableData",
  "dll.unusualShape",
  "general.*",
  "general.displayDropped",
  "general.duplicateDeadKeyEntry",
  "general.extensionDropped",
  "general.importInlined",
  "general.layerOverlap",
  "general.metadataDropped",
  "general.noLayers",
  "general.normalizationNotApplied",
  "general.outputNormalized",
  "general.bindingOnModifier",
  "general.codeUnitsAreText",
  "general.duplicateScanCode",
  "general.duplicateVariableId",
  "general.longPressDefaultInvalid",
  "general.modifierSetInvalid",
  "general.multiTapSelf",
  "general.touchBaseMissing",
  "general.testsDropped",
  "general.touchDropped",
  "general.unresolvedReference",
  "klc.*",
  "klc.editorDropped",
  "klc.impliedRows",
  "klc.importPinsDropped",
  "klc.nameTooLong",
  "klc.notRepresentable",
  "target.*",
  "target.notAdded",
  "windows.*",
  "windows.altGrConflict",
  "windows.altOnlyLayer",
  "windows.architectureUnsupported",
  "windows.bidiMarksConflict",
  "windows.capsNotExpressible",
  "windows.capsUnmatched",
  "windows.ctrlLetterFallback",
  "windows.deadCharacterCollision",
  "windows.deadCharacterInvalid",
  "windows.deadKeyBaseUnencodable",
  "windows.deadKeyFirstUnitComposes",
  "windows.deadKeyNoMatchExpanded",
  "windows.deadKeyNoMatchNotExpressible",
  "windows.deadKeyResultUnencodable",
  "windows.dispatcherNotCompiled",
  "windows.frameKeyWithoutText",
  "windows.installerMachinesMissing",
  "windows.kanaLockNotExpressible",
  "windows.keyNameShared",
  "windows.langIdMissing",
  "windows.ligatureTooLong",
  "windows.ligatureTruncatedTyped",
  "windows.lockUnmapped",
  "windows.markerNotCompiled",
  "windows.modifierUnmapped",
  "windows.nlsNotCompiled",
  "windows.noHardwareLayers",
  "windows.numpadShiftUnreachable",
  "windows.outputUnencodable",
  "windows.pinOverridesModel",
  "windows.registrationInvalid",
  "windows.scanCodeMissing",
  "windows.scanCodeUnsupported",
  "windows.sgcapsDeadKey",
  "windows.sgcapsLigature",
  "windows.sharedVkRowConflict",
  "windows.sideModifierWidened",
  "windows.sizeLimit",
  "windows.stringKeyDuplicate",
  "windows.stringLanguageUnmapped",
  "windows.tooManyColumns",
  "windows.transformNotCompiled",
  "windows.unreachableState",
  "windows.versionUnrepresentable",
  "windows.vkDuplicate",
  "windows.vkMissing",
  "windows.wow64Missing",
  "windowsDefault.*",
  "windowsDefault.altGr",
  "windowsDefault.attributes",
  "windowsDefault.builds",
  "windowsDefault.deadCharacter",
  "windowsDefault.dllName",
  "windowsDefault.enableForSignInAndNewUsers",
  "windowsDefault.enableForUser",
  "windowsDefault.kbdVersion",
  "windowsDefault.keyboardType",
  "windowsDefault.lrmRlm",
  "windowsDefault.modNumber",
  "windowsDefault.modifierBits",
  "windowsDefault.productCode",
  "windowsDefault.registration",
  "windowsDefault.scanCodeFlags",
  "windowsDefault.scanCodeTableSize",
  "windowsDefault.shiftLock",
  "windowsDefault.strings",
  "windowsDefault.tables",
  "windowsDefault.uninstallEntry",
  "windowsDefault.versionInfo",
  "windowsDefault.vk",
] as const;

// Each further platform target and conversion format appends its own kinds to its own list, sorted, with its
// defaulted-choice kinds `<target>Default.<rule>` (SPEC §17.1); the wildcards are there from the start.

/** The macOS target's kinds (targets/macos.md). */
const lossKindsMacos = [
  "macos.*",
  "macos.deadKeyEndedByEmptyKey",
  "macos.deadKeyNoMatchExpanded",
  "macos.keyCodeDuplicate",
  "macos.keyCodeMissing",
  "macos.keyCodeUnknown",
  "macos.keyMapSetDropped",
  "macos.lockUnmapped",
  "macos.malformed",
  "macos.markerNotCompiled",
  "macos.modifierUnmapped",
  "macos.noHardwareLayers",
  "macos.numLockIgnored",
  "macos.outputBeyondMaxout",
  "macos.outputUnencodable",
  "macos.positionWithoutKey",
  "macos.rangeActionDropped",
  "macos.settingNotCompiled",
  "macos.sideModifierDropped",
  "macos.sideModifierWidened",
  "macos.stateNameDuplicate",
  "macos.stateNotExpressible",
  "macos.transformNotCompiled",
  "macos.xmlDetailsIgnored",
  "macosDefault.*",
  "macosDefault.bundleId",
  "macosDefault.bundleName",
  "macosDefault.bundleVersion",
  "macosDefault.commandMap",
  "macosDefault.controlMap",
  "macosDefault.group",
  "macosDefault.hardwareRanges",
  "macosDefault.inputSourceId",
  "macosDefault.isoKeys",
  "macosDefault.keyCode",
  "macosDefault.keyboardId",
  "macosDefault.language",
  "macosDefault.layoutName",
  "macosDefault.localizedNames",
  "macosDefault.maxout",
  "macosDefault.standardKeys",
  "macosDefault.stateName",
] as const;

/** The XKB target's kinds (targets/xkb.md). */
const lossKindsXkb = [
  "xkb.*",
  "xkb.actionsDropped",
  "xkb.capsLockNotExpressible",
  "xkb.capsLockStacks",
  "xkb.composeBaseNotSingle",
  "xkb.composeSequenceDropped",
  "xkb.controlAltLayerDropped",
  "xkb.customKeyType",
  "xkb.deadKeyChainCut",
  "xkb.deadKeyNoCompose",
  "xkb.deadKeyNoMatchNotCompiled",
  "xkb.deadKeyStacks",
  "xkb.deadKeysymDuplicate",
  "xkb.deadKeysymMissing",
  "xkb.groupDropped",
  "xkb.includeUnresolved",
  "xkb.keyNameDuplicate",
  "xkb.keyNameMissing",
  "xkb.keyNameUnknown",
  "xkb.keyTypeNotExact",
  "xkb.keyTypeUnknown",
  "xkb.keysymNotText",
  "xkb.lockUnmapped",
  "xkb.malformed",
  "xkb.markerNotCompiled",
  "xkb.modifierUnmapped",
  "xkb.multiCharacterOutput",
  "xkb.noHardwareLayers",
  "xkb.numLockKeyReduced",
  "xkb.outputUnencodable",
  "xkb.positionWithoutKey",
  "xkb.settingNotCompiled",
  "xkb.syntaxDetailsIgnored",
  "xkb.systemComposeSequences",
  "xkb.systemLayoutShadowed",
  "xkb.tooManyLevels",
  "xkb.transformNotCompiled",
  "xkb.typeModifierDropped",
  "xkb.utf8Characters",
  "xkbDefault.*",
  "xkbDefault.characters",
  "xkbDefault.compose",
  "xkbDefault.deadKeysym",
  "xkbDefault.description",
  "xkbDefault.keyName",
  "xkbDefault.keyType",
  "xkbDefault.levelThree",
  "xkbDefault.shortDescription",
  "xkbDefault.symbolsName",
  "xkbDefault.variant",
] as const;

/** Kinds of the touch core (SPEC §9.4, §14.4) in the families `general` and `cldr`. Owner: the spec core. */
const lossKindsTouch = [
  "cldr.touchDataDropped",
  "cldr.valueDropped",
  "general.deviceClassDerived",
  "general.rowHeightsMismatch",
] as const;

/** The Android physical-keyboard target (`.kcm`; targets/android.md, coverage/kcm.md). Owner: the kcm work. */
const lossKindsAndroid = [
  "android.*",
  "android.combiningIsDeadKey",
  "android.deadKeyEntryDiffers",
  "android.deadKeyNoAccent",
  "android.kcmFallbackDropped",
  "android.kcmLabelDropped",
  "android.kcmModifierDropped",
  "android.kcmNotOverlay",
  "android.kcmUsageMapDropped",
  "android.keyCodeDuplicate",
  "android.keyCodeMissing",
  "android.keyCodeUnknown",
  "android.modifierUnmapped",
  "android.nameInvalid",
  "android.noHardwareLayers",
  "android.numLockKeyReduced",
  "android.outputMultiCharacter",
  "android.outputOutsideBmp",
  "android.outputUnencodable",
  "android.scanCodeDuplicate",
  "android.settingNotCompiled",
  "android.systemKeyKept",
  "android.transformNotCompiled",
  "androidDefault.*",
  "androidDefault.deadKeyAccent",
  "androidDefault.keyCode",
  "androidDefault.keyboardLocale",
  "androidDefault.label",
  "androidDefault.layoutName",
  "androidDefault.packageName",
  "androidDefault.scanCode",
] as const;

/** The Android on-screen keyboard target (targets/androidime.md). Owner: the touch-target work. */
const lossKindsAndroidime = [
  "androidime.*",
  "androidime.flickPathDropped",
  "androidime.keyCodeMissing",
  "androidime.layerNotDerived",
  "androidime.modifierUnmapped",
  "androidime.nameInvalid",
  "androidime.noTouchLayout",
  "androidime.outputUnencodable",
  "androidime.settingNotCompiled",
  "androidime.sideModifierWidened",
  "androidime.tooManyMarkers",
  "androidime.transformNotCompiled",
  "androidimeDefault.*",
  "androidimeDefault.keyCode",
  "androidimeDefault.language",
  "androidimeDefault.packageName",
  "androidimeDefault.physicalKeys",
  "androidimeDefault.popupColumns",
  "androidimeDefault.returnKeyLabels",
  "androidimeDefault.systemRow",
  "androidimeDefault.touchFromHardware",
] as const;

/** The iOS on-screen keyboard target (targets/ios.md). Owner: the touch-target work. */
const lossKindsIos = [
  "ios.*",
  "ios.flickPathDropped",
  "ios.functionNotSupported",
  "ios.hardwareDropped",
  "ios.layerNotDerived",
  "ios.noTouchLayout",
  "ios.outputUnencodable",
  "ios.tooManyMarkers",
  "ios.transformNotCompiled",
  "iosDefault.*",
  "iosDefault.language",
  "iosDefault.nextKeyboardKey",
  "iosDefault.popupColumns",
  "iosDefault.returnKeyLabels",
  "iosDefault.systemRow",
  "iosDefault.touchFromHardware",
] as const;

/** The ChromeOS input-method target (targets/chromeos.md). Owner: the ChromeOS work. */
const lossKindsChromeos = [
  "chromeos.*",
  "chromeos.codeDuplicate",
  "chromeos.codeMissing",
  "chromeos.controlCharacterDropped",
  "chromeos.markerNotCompiled",
  "chromeos.modifierUnmapped",
  "chromeos.noHardwareLayers",
  "chromeos.outputUnencodable",
  "chromeos.positionWithoutCode",
  "chromeos.reorderNotCompiled",
  "chromeos.settingNotCompiled",
  "chromeos.shortcutsFollowSystemLayout",
  "chromeos.transformNotCompiled",
  "chromeosDefault.*",
  "chromeosDefault.code",
  "chromeosDefault.description",
  "chromeosDefault.engineId",
  "chromeosDefault.language",
  "chromeosDefault.name",
  "chromeosDefault.systemLayout",
  "chromeosDefault.version",
] as const;

/** The Keyman target (targets/keyman.md). Owner: the Keyman package work. */
const lossKindsKeyman = [
  "keyman.*",
  "keyman.compilerRejected",
  "keyman.controlKeyLeftOut",
  "keyman.desktopOnly",
  "keyman.kmcVersionUntested",
  "keyman.noHardwareLayers",
  "keyman.positionUnreachable",
  "keyman.touchNotCompiled",
  "keymanDefault.*",
  "keymanDefault.copyright",
  "keymanDefault.form",
  "keymanDefault.keyboardId",
  "keymanDefault.kmcVersion",
  "keymanDefault.languages",
  "keymanDefault.name",
  "keymanDefault.packageId",
  "keymanDefault.route",
  "keymanDefault.touchFromHardware",
  "keymanDefault.version",
] as const;

/** The conversion formats `kbdgen` (coverage/kbdgen.md), `kmn` (coverage/kmn.md) and `keymantouch`
 * (coverage/keymantouch.md). Each owner appends to its own family. */
const lossKindsKbdgen = [
  "kbdgen.*",
  "kbdgen.bundleDataDropped",
  "kbdgen.deadKeyNotExpressible",
  "kbdgen.entrySkipped",
  "kbdgen.geometryDropped",
  "kbdgen.gestureDropped",
  "kbdgen.hardwareSectionsDiffer",
  "kbdgen.layerNotExpressible",
  "kbdgen.layerUnmapped",
  "kbdgen.layerUnreachable",
  "kbdgen.layoutDataDropped",
  "kbdgen.malformed",
  "kbdgen.setNotExpressible",
  "kbdgen.specialKeyDropped",
  "kbdgen.touchSectionDropped",
  "kbdgen.transformNotExpressible",
] as const;
const lossKindsKmn = [
  "kmn.*",
  "kmn.beginDropped",
  "kmn.capsRuleDropped",
  "kmn.contextRuleAsTransform",
  "kmn.deadKeyNotExpressible",
  "kmn.languageUnknown",
  "kmn.layerNotExpressible",
  "kmn.malformed",
  "kmn.mnemonicLayout",
  "kmn.optionFixed",
  "kmn.outputNotExpressible",
  "kmn.passThroughKeys",
  "kmn.positionNotExpressible",
  "kmn.ruleNotExpressible",
  "kmn.settingDropped",
  "kmn.sourceMissing",
  "kmn.storeDropped",
  "kmn.touchLayoutMissing",
  "kmn.transformNotExpressible",
  "kmn.transformOrderChanged",
] as const;
const lossKindsKeymantouch = [
  "keymantouch.*",
  "keymantouch.flickPathDropped",
  "keymantouch.geometryDropped",
  "keymantouch.keyNotExpressible",
  "keymantouch.malformed",
  "keymantouch.modifierOverrideDropped",
  "keymantouch.noOutput",
  "keymantouch.outputNeedsRules",
  "keymantouch.platformDropped",
  "keymantouch.presentationDropped",
  "keymantouch.setNotExpressible",
] as const;

/** The QMK target and the VIA and Vial outputs, which report the same family (targets/qmk.md). */
const lossKindsQmk = [
  "qmk.*",
  "qmk.boardMissing",
  "qmk.characterNotTypable",
  "qmk.deadKeyNotCompiled",
  "qmk.hostLayoutMissing",
  "qmk.keycodeMissing",
  "qmk.keycodeNotImported",
  "qmk.layerKeyBound",
  "qmk.layerNotImported",
  "qmk.malformed",
  "qmk.matrixMissing",
  "qmk.noHardwareLayers",
  "qmk.outputNotOneCharacter",
  "qmk.positionWithoutBoardKey",
  "qmk.stateFromHost",
  "qmk.tooManyLayers",
  "qmk.transformNotCompiled",
  "qmk.viaIdMissing",
  "qmkDefault.*",
  "qmkDefault.keycode",
  "qmkDefault.keymap",
  "qmkDefault.layerCount",
  "qmkDefault.layers",
  "qmkDefault.matrix",
  "qmkDefault.positions",
  "qmkDefault.viaName",
  "qmkDefault.vialLayoutOptions",
  "qmkDefault.vialUid",
] as const;

/** The Kanata target (targets/kanata.md). */
const lossKindsKanata = [
  "kanata.*",
  "kanata.characterNotTypable",
  "kanata.deadKeyNotCompiled",
  "kanata.hostLayoutMissing",
  "kanata.keyNameDuplicate",
  "kanata.keyNameMissing",
  "kanata.layerKeyBound",
  "kanata.noHardwareLayers",
  "kanata.outputNotOneCharacter",
  "kanata.stateFromHost",
  "kanata.transformNotCompiled",
  "kanataDefault.*",
  "kanataDefault.keyName",
  "kanataDefault.layers",
] as const;

/** The dof conversion (targets/dof.md). */
const lossKindsDof = [
  "dof.*",
  "dof.comboDropped",
  "dof.deadKeyDropped",
  "dof.layerDropped",
  "dof.layerKeyDropped",
  "dof.layerNotExpressible",
  "dof.malformed",
  "dof.memberDropped",
  "dof.outputNotExpressible",
  "dof.positionNotExpressible",
  "dof.specialKeyDropped",
  "dof.transformNotExpressible",
  "dofDefault.*",
  "dofDefault.board",
  "dofDefault.cells",
  "dofDefault.finger",
  "dofDefault.layerNames",
] as const;

/** The akl conversion (targets/akl.md). */
const lossKindsAkl = [
  "akl.*",
  "akl.comboDropped",
  "akl.deadKeyDropped",
  "akl.duplicateOutput",
  "akl.layerDropped",
  "akl.layersDropped",
  "akl.malformed",
  "akl.memberDropped",
  "akl.outputNotExpressible",
  "akl.positionNotExpressible",
  "akl.ruleDropped",
  "akl.tokenDropped",
  "akl.transformNotExpressible",
  "aklDefault.*",
  "aklDefault.board",
  "aklDefault.cells",
  "aklDefault.finger",
] as const;

/** Every loss kind `onLoss` accepts, in the order of the lists above. */
const lossKinds = [
  ...lossKindsCore,
  ...lossKindsMacos,
  ...lossKindsXkb,
  ...lossKindsTouch,
  ...lossKindsAndroid,
  ...lossKindsAndroidime,
  ...lossKindsIos,
  ...lossKindsChromeos,
  ...lossKindsKeyman,
  ...lossKindsKbdgen,
  ...lossKindsKmn,
  ...lossKindsKeymantouch,
  ...lossKindsQmk,
  ...lossKindsKanata,
  ...lossKindsDof,
  ...lossKindsAkl,
] as const;

export const OnLoss = z
  .strictObject({
    default: Policy.meta({
      description: "Policy for every kind that `kinds` does not name, directly or by its prefix wildcard.",
      doc: "The policy for a kind that no entry of `kinds` names, by its full name or by its `<prefix>.*` wildcard. Without it, each kind keeps its default policy of SPEC §17.3. In a target's `onLoss`, `default` comes after both `kinds` maps (step 4 of SPEC §17.2).",
      examples: ["warning", "error"],
      spec: ["SPEC.md §17.2"],
    }).optional(),
    kinds: z
      .partialRecord(
        z.enum(lossKinds).meta({
          description: "A loss kind of SPEC §17.3, a prefix wildcard <family>.*, or <target>Default.<rule>.",
          examples: ["windows.altOnlyLayer", "general.*", "windowsDefault.dllName", "windowsDefault.*"],
          invalidExamples: [
            { json: "windows.notAKind", error: "only the kinds of SPEC §17.3 (and their wildcards) are accepted" },
            { json: "*", error: "a wildcard names its family: <family>.*" },
          ],
        }),
        Policy,
      )
      .meta({
        description: "Policy per loss kind, per `<prefix>.*`, or per defaulted-choice kind `<target>Default.<rule>`.",
        doc: "A policy per loss kind (SPEC §17.3), per family wildcard `<family>.*` (the part before the dot), or per defaulted-choice kind `<target>Default.<rule>`. A full name wins over a wildcard, and a target's own entry over the file's (SPEC §17.2). Only kinds defined for this version are accepted. A file that wants every Windows choice explicit sets `\"windowsDefault.*\": \"error\"`.",
        examples: [
          { "windows.altOnlyLayer": "accept" },
          { "general.*": "warning", "general.noLayers": "error" },
          { "windowsDefault.*": "error" },
        ],
        invalidExamples: [
          { json: { "windows.altOnlyLayer": "ignore" }, error: "a policy is error, warning or accept" },
          { json: { "general.notAKind": "error" }, error: "the key is a defined loss kind or wildcard" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3"],
      })
      .optional(),
  })
  .meta({
    id: "OnLoss",
    description: "Loss policy (SPEC §17.2): a default policy and policies per loss kind or wildcard.",
    doc: "How the losses and defaulted choices of a build or conversion are treated. The policy of a kind K in target T is the first that applies: `targets.T.onLoss.kinds[K]`, `onLoss.kinds[K]`, `targets.T.onLoss.kinds[\"<prefix>.*\"]`, `onLoss.kinds[\"<prefix>.*\"]`, `targets.T.onLoss.default`, `onLoss.default`, and finally the kind's default policy in SPEC §17.3. Kinds marked fatal are always `error`, whatever the file says. A build fails, writing nothing, when any entry has severity `error`.",
    examples: [
      { default: "warning" },
      { default: "error", kinds: { "general.metadataDropped": "accept" } },
      { kinds: { "windowsDefault.*": "error" } },
    ],
    invalidExamples: [
      { json: { policy: "error" }, error: "OnLoss has only default and kinds" },
      { json: "error", error: "OnLoss is an object; write {\"default\": \"error\"}" },
    ],
    spec: ["SPEC.md §17.1", "SPEC.md §17.2", "SPEC.md §17.3"],
  });

export const Version4 = z
  .string()
  .regex(/^(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])\.(\d{1,4}|[0-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])$/u)
  .meta({
    id: "Version4",
    description: "A Windows four-part version a.b.c.d (each 0–65535).",
    doc: "A version as Windows version resources hold it: four dot-separated decimal numbers `a.b.c.d`, each 0–65535.",
    examples: ["1.0.0.0", "2.3.1.0"],
    invalidExamples: [
      { json: "1.0.0", error: "a Windows version has four parts" },
      { json: "1.0.65536.0", error: "each part of a Windows version is at most 65535" },
    ],
    spec: ["SPEC.md §16.1"],
  });

export const LangIdText = z
  .record(
    z
      .string()
      .regex(/^[0-9A-Fa-f]{4}$/u)
      .meta({
        description: "A Windows LANGID: four hexadecimal digits.",
        knownValues: "windowsLangId",
        examples: ["0409", "040C"],
        invalidExamples: [{ json: "en-US", error: "a LANGID is four hex digits, not a BCP 47 tag" }],
      }),
    Text,
  )
  .meta({
    id: "LangIdText",
    description: "Text per Windows LANGID (four hex digits).",
    doc: "An object from Windows LANGID (four hexadecimal digits) to Text: one string per language, as Windows string resources hold them.",
    examples: [{ "0409": "Example layout" }],
    invalidExamples: [{ json: { "en-US": "French" }, error: "keys are LANGIDs, four hex digits" }],
    spec: ["SPEC.md §16.1"],
  });

export const WinCell = z
  .xor([
    Text,
    CodeUnits,
    DeadKeyRef,
    z.null().meta({ description: "No character (WCH_NONE).", examples: [null] }),
  ])
  .meta({
    id: "WinCell",
    description: "A Windows table cell of an extra row: Text, CodeUnits, a dead key, or null (WCH_NONE).",
    doc: "One cell of a Windows character row that no position produces (`targets.windows.extraRows`): a Text, CodeUnits, a dead key `{\"deadKey\": id}`, or `null` for no character (`WCH_NONE`).",
    examples: ["a", { utf16: ["DC00"] }, { deadKey: "acute" }, null],
    invalidExamples: [{ json: 97, error: "a cell is Text, CodeUnits, a dead key or null" }],
    spec: ["SPEC.md §16.1"],
  });

/** The source formats of `metadata.provenance.format`. */
const formats = [
  "cldr",
  "klc",
  "windowsDll",
  "kbl",
  "keylayout",
  "xkb",
  "kcm",
  "kbdgen",
  "kmn",
  "keymantouch",
  "qmk",
  "dof",
  "akl",
  "other",
] as const;

/** Where the data came from. */
const MetadataProvenance =
  z
    .strictObject({
      source: z
        .string()
        .meta({
          description: "The source the data came from, such as a file name.",
          doc: "The source the layout data came from, for example the name of the imported file. Informative only.",
          examples: ["kbdfr.klc", "pt-t-k0-abnt2.xml"],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      format: z
        .enum(formats)
        .meta({
          description: "The format of the source: cldr, klc, windowsDll, kbl, keylayout, xkb, kcm, kbdgen, kmn, keymantouch, qmk, dof, akl or other.",
          doc: "The format of the source: `cldr` (CLDR Keyboard 3.0), `klc`, `windowsDll`, `kbl`, `keylayout` (macOS), `xkb`, `kcm` (Android), `kbdgen`, `kmn` (Keyman), `keymantouch` (Keyman touch layout), `qmk` (QMK `keymap.json`), `dof`, `akl` (akl.gg layout `.jsonc`) or `other`. Informative only.",
          examples: ["cldr", "klc", "qmk", "dof", "akl", "other"],
          invalidExamples: [{ json: "json", error: "the format is one of the listed source formats; use other" }],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      cldrConformsTo: z
        .int()
        .min(45)
        .max(999)
        .meta({
          description: "The keyboard3/@conformsTo of a CLDR source, an integer from 45 to 999.",
          doc: "For a CLDR source: its `keyboard3/@conformsTo` value (the CLDR release it conforms to). Informative only.",
          examples: [45, 49],
          invalidExamples: [
            { json: "45", error: "conformsTo is an integer, not a string" },
            { json: 44, error: "Keyboard 3.0 files conform to 45 or later" },
            { json: 1000, error: "at most 999" },
          ],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      cldrImports: z
        .array(
          z.string().meta({
            description: "One CLDR import path that was inlined.",
            examples: ["cldr:45/keys-Zyyy-punctuation.xml"],
          }),
        )
        .meta({
          description: "CLDR import paths that were inlined (cldr: prefix for base=cldr).",
          doc: "The CLDR `import` paths whose data an importer inlined into this file (a file is self-contained, SPEC §1). `cldr:` marks an import with `base=\"cldr\"`. Informative only: the data itself is in the file.",
          examples: [["cldr:45/keys-Zyyy-punctuation.xml", "cldr:45/keys-Zyyy-currency.xml"]],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      notes: Text.meta({
        description: "Free text about where the data came from.",
        doc: "Free text about the origin of the data, such as how it was converted or checked. Informative only.",
        examples: ["Imported from a .klc file and checked by hand."],
        spec: ["SPEC.md §4"],
      }).optional(),
    })
    .meta({
      id: "Provenance",
      description: "Informative record of where the data came from; never changes behaviour.",
      doc: "An informative record of where the layout data came from: the source, its format, CLDR details and notes. Importers fill it. It never changes what the file means or what any build does. Outputs without a field for it report `general.metadataDropped`.",
      examples: [{ source: "kbdfr.klc", format: "klc" }, { format: "cldr", cldrConformsTo: 45, cldrImports: ["cldr:45/keys-Zyyy-punctuation.xml"] }],
      invalidExamples: [{ json: { tool: "yakbd" }, error: "provenance has only source, format, cldrConformsTo, cldrImports and notes" }],
      spec: ["SPEC.md §4"],
    });

const Metadata =
  z
    .strictObject({
      id: z.string().min(1).meta({
        description: "BCP 47 tag identifying this keyboard (CLDR keyboard3/@locale); its language is the primary locale.",
        doc: "The BCP 47 language tag that identifies this keyboard, as CLDR's `keyboard3/@locale`. Its language part is the layout's primary locale. Required.\n\n- **Write it as** the language (and region, when it matters) the layout is for, then `-t-k0-` and a name of the layout of at most 8 letters or digits (each BCP 47 subtag is 1–8 characters): `fo-t-k0-extended`, `da-DK-t-k0-mylayout`. Without the extension (`fo`) it is valid but does not tell two layouts of one language apart.\n- **What it drives**: the defaults of many build rules. Windows: `dllName` (`targets/windows.md` §2), `languageName` and `localeName` (the language subtag, and the tag up to its first singleton), and the installer's `productCode` (`targets/windows-install.md` §2). macOS: `bundleId` `org.yakbd.keyboardlayout.<slug>` and `language`; XKB: the symbols file `yakbd-<slug>` and its short description; Android, ChromeOS, iOS and Keyman: package names, engine and keyboard ids and languages (each target's rule index).\n- **`und`** (undetermined) is valid, and importers write `und` or `und-x-<name>` when the source names no language. Replace it with the real language before building: with `und` the built files say `und` where the language belongs, and every layout whose id is a bare `und` gets the same macOS bundle id and XKB symbols name, and, with the default `dllName`, the same DLL name and installer product code.\n- **Changing it** in a layout that is already installed makes a new Windows product (the default `productCode` comes from it). To upgrade the installed layout in place, pin `targets.windows.registration.productCode` first (`yakbd pin`).",
        examples: ["fr-t-k0-azerty", "pt-t-k0-abnt2", "en"],
        invalidExamples: [{ json: "", error: "the id is not empty" }],
        spec: ["SPEC.md §4"],
      }),
      locales: z
        .array(
          z.string().min(1).meta({
            description: "A BCP 47 tag of a further language the keyboard supports.",
            examples: ["br", "oc"],
            invalidExamples: [{ json: "", error: "a tag is not empty" }],
          }),
        )
        .meta({
          description: "Further BCP 47 tags of languages this keyboard intentionally supports, in order (CLDR locales).",
          doc: "Further languages the keyboard intentionally supports beyond the language of `metadata.id`, as BCP 47 tags in order (CLDR `locales/locale/@id`).",
          examples: [["br", "oc"], ["de-CH"]],
          invalidExamples: [{ json: "br oc", error: "locales is an array of tags" }],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      name: Text.meta({
        description: "The keyboard's name (CLDR info/@name); the default display name of every output.",
        doc: "The keyboard's name (CLDR `info/@name`), the default display name of every output. Required. Names in further languages go in `localizedNames`.",
        examples: ["French (AZERTY)", "Føroyskt"],
        invalidExamples: [{ json: { en: "French" }, error: "name is one Text; translations go in localizedNames" }],
        spec: ["SPEC.md §4"],
      }),
      localizedNames: z
        .record(
          z.string().meta({ description: "A BCP 47 language tag.", examples: ["fr", "de-CH"] }),
          Text.meta({ description: "The name in that language.", examples: ["Français (AZERTY)"] }),
        )
        .meta({
          description: "The name in further languages, per BCP 47 tag.",
          doc: "The keyboard's name in further languages, an object from BCP 47 tag to Text. `name` stays the default name. Outputs with no field for localised names report `general.metadataDropped`.",
          examples: [{ fr: "Français (AZERTY)", de: "Französisch (AZERTY)" }],
          invalidExamples: [{ json: [{ fr: "Français" }], error: "localizedNames is one object from tag to name" }],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      description: Text.meta({
        description: "Free text describing the keyboard.",
        doc: "Free text describing the keyboard: what it is for, what is special about it. Outputs without such a field report `general.metadataDropped`.",
        examples: ["AZERTY with the dead keys of the French typewriter tradition."],
        spec: ["SPEC.md §4"],
      }).optional(),
      authors: z
        .array(
          z
            .strictObject({
              name: Text.meta({
                description: "The author's name.",
                doc: "The author's name, a person or a group. Required for each author.",
                examples: ["The YAKBD contributors", "Ana Silva"],
                spec: ["SPEC.md §4"],
              }),
              email: z
                .string()
                .meta({
                  description: "The author's e-mail address.",
                  doc: "The author's e-mail address, a plain string.",
                  examples: ["ana@example.org"],
                  spec: ["SPEC.md §4"],
                })
                .optional(),
              url: z
                .string()
                .meta({
                  description: "The author's web address.",
                  doc: "A web address for the author or the project.",
                  examples: ["https://example.org/keyboards"],
                  spec: ["SPEC.md §4"],
                })
                .optional(),
            })
            .meta({
              id: "Author",
              description: "An author: a name, and optionally an e-mail address and a web address.",
              doc: "One author of the layout: `name` (required), and optionally `email` and `url`. CLDR's `info/@author` is one string.",
              examples: [{ name: "Ana Silva", email: "ana@example.org" }, { name: "The YAKBD contributors" }],
              invalidExamples: [
                { json: "Ana Silva", error: "an author is an object with a name" },
                { json: { email: "ana@example.org" }, error: "an author needs a name" },
              ],
              spec: ["SPEC.md §4"],
            }),
        )
        .meta({
          description: "The authors of the layout, in order.",
          doc: "The authors of the layout, in order. Outputs that hold only one author keep the first and report `general.metadataDropped` for the others.",
          examples: [[{ name: "Ana Silva", email: "ana@example.org", url: "https://example.org/keyboards" }]],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      attribution: Text.meta({
        description: "The originating entity of the design, if not the author (CLDR info/@attribution).",
        doc: "The entity the design originates from, when that is not the author: a standards body or the maker of the original layout (CLDR `info/@attribution`).",
        examples: ["AFNOR"],
        spec: ["SPEC.md §4"],
      }).optional(),
      layoutPattern: z
        .string()
        .meta({
          description: "The layout pattern, such as QWERTY, AZERTY or INSCRIPT (CLDR info/@layout); not localised.",
          doc: "The layout pattern the keyboard follows, such as `QWERTY`, `AZERTY` or `INSCRIPT` (CLDR `info/@layout`). Not localised.",
          examples: ["QWERTY", "AZERTY", "INSCRIPT"],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      indicator: z
        .string()
        .meta({
          description: "Short identifier for a layout switcher, such as FR (CLDR info/@indicator).",
          doc: "A short label for a layout switcher, such as `FR` (CLDR `info/@indicator`). The Windows target does not use it: the taskbar's input indicator shows the language's abbreviation or the layout's icon (`targets/windows.md` §2.3).",
          examples: ["FR", "FO"],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      version: z
        .string()
        .meta({
          description: "Version of the layout data; Semantic Versioning 2.0.0 recommended (CLDR version/@number).",
          doc: "The version of the layout data, a string that SHOULD follow Semantic Versioning 2.0.0 (CLDR `version/@number`). It versions the layout, not the format (`kbl`). Targets derive their own version numbers from its leading numbers (for example Windows `versionInfo`, the macOS bundle version). A target that cannot hold it reports a loss such as `windows.versionUnrepresentable`.",
          examples: ["1.0.0", "2.1.0-beta.1"],
          invalidExamples: [{ json: 1, error: "the version is a string" }],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      license: z
        .string()
        .meta({
          description: "SPDX licence expression for the layout data, such as CC0-1.0 or MIT.",
          doc: "The licence of the layout data as an SPDX licence expression, for example `CC0-1.0`, `MIT` or `Unicode-3.0`.",
          examples: ["CC0-1.0", "MIT", "MIT-0"],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      copyright: Text.meta({
        description: "Copyright statement (.klc COPYRIGHT).",
        doc: "The copyright statement of the layout (`.klc` `COPYRIGHT`). Targets that carry one (the Windows version resource, the Keyman package) take it from here.",
        examples: ["© 2026 Ana Silva"],
        spec: ["SPEC.md §4"],
      }).optional(),
      organization: Text.meta({
        description: "Publishing organisation (.klc COMPANY).",
        doc: "The organisation that publishes the layout (`.klc` `COMPANY`). Targets that name a publisher or company (the Windows version resource and uninstall entry) take it from here. Without it, they name none.",
        examples: ["Example Keyboards"],
        spec: ["SPEC.md §4"],
      }).optional(),
      draft: z
        .enum(["approved", "contributed", "provisional", "unconfirmed"])
        .meta({
          description: "CLDR approval status (keyboard3/@draft): approved, contributed, provisional or unconfirmed.",
          doc: "The CLDR approval status of the whole file (`keyboard3/@draft`): `approved`, `contributed`, `provisional` or `unconfirmed`.",
          examples: ["contributed"],
          invalidExamples: [{ json: "draft", error: "the status is approved, contributed, provisional or unconfirmed" }],
          spec: ["SPEC.md §4"],
        })
        .optional(),
      provenance: MetadataProvenance.optional(),
    })
    .meta({
      id: "Metadata",
      description: "Descriptive data (SPEC §4): id, name, authors, licence, version and provenance.",
      doc: "Descriptive data about the layout. Required: `id` (the BCP 47 tag) and `name`. Nothing here changes what a key types. Targets use it for names, versions and package data. An output with no field for a member reports `general.metadataDropped`.",
      examples: [
        { id: "fr-t-k0-azerty", name: "French (AZERTY)" },
        { id: "fo", name: "Føroyskt", locales: ["da"], version: "1.0.0", license: "MIT-0", authors: [{ name: "Ana Silva" }] },
      ],
      invalidExamples: [
        { json: { id: "fr-t-k0-azerty" }, error: "metadata needs a name" },
        { json: { id: "fr", name: "French", title: "French" }, error: "metadata has no member title" },
      ],
      spec: ["SPEC.md §4"],
    });

const Settings = z
  .strictObject({
    normalization: z
      .enum(["enabled", "disabled"])
      .meta({
        description: "CLDR normalisation: enabled (default; NFC output, NFD matching) or disabled (exact code points).",
        doc: "CLDR `settings/@normalization`. `enabled` (the default): output, matching and context are normalised as CLDR describes (NFC output, NFD matching), using UAX #15 for Unicode 18.0.0. `disabled`: exact code points everywhere. A target that does not normalise while typing normalises each output at build time instead (`general.outputNormalized`, `general.normalizationNotApplied`). CodeUnits are never normalised.",
        examples: ["enabled", "disabled"],
        invalidExamples: [{ json: "NFC", error: "the values are enabled and disabled" }],
        spec: ["SPEC.md §5"],
      })
      .optional(),
    capsLockFallback: z
      .boolean()
      .meta({
        description:
          "With Caps Lock on and no binding in the matched layer, resolve again without Caps Lock (default true).",
        doc: "With Caps Lock on, when the layer for the full modifier state has no binding for the key, resolve the key again without Caps Lock (SPEC §9.3). Default `true`: Caps Lock layers need only the keys Caps Lock changes. CLDR has no such rule, so a file imported from CLDR has `false`. The explicit nothing `{\"output\": \"\"}` stops the fallback for one key.",
        examples: [true, false],
        invalidExamples: [{ json: "true", error: "the value is a JSON boolean" }],
        spec: ["SPEC.md §5", "SPEC.md §9.3"],
      })
      .optional(),
    capsLockOffBy: z
      .enum(["capsLock", "shift"])
      .meta({
        description: "What turns Caps Lock off: capsLock (default) or shift (Shift Lock, typewriter rule).",
        doc: "What turns Caps Lock off: `capsLock` (the default), pressing Caps Lock again; or `shift`, pressing Shift (\"Shift Lock\", the typewriter rule; Windows `KLLF_SHIFTLOCK`). Not in CLDR: a CLDR writer reports `cldr.windowsOnlyDropped` for `shift`.",
        examples: ["capsLock", "shift"],
        invalidExamples: [{ json: "shiftLock", error: "the values are capsLock and shift" }],
        spec: ["SPEC.md §5"],
      })
      .optional(),
    bidiMarksOnShiftBackspace: z
      .boolean()
      .meta({
        description: "Left/right Shift + Backspace type LRM/RLM (default false).",
        doc: "`true`: left Shift + Backspace types U+200E LEFT-TO-RIGHT MARK and right Shift + Backspace U+200F RIGHT-TO-LEFT MARK, whatever else is held, without disturbing a pending dead key (SPEC §14.1 step 3). Default `false`. Not in CLDR (`cldr.windowsOnlyDropped`); Windows `KLLF_LRM_RLM`. Tests press the sides with `shiftL`/`shiftR`.",
        examples: [true],
        invalidExamples: [{ json: 1, error: "the value is a JSON boolean" }],
        spec: ["SPEC.md §5", "SPEC.md §14.1"],
      })
      .optional(),
  })
  .meta({
    id: "Settings",
    description: "Behaviour settings (SPEC §5): normalisation, Caps Lock fallback and release, bidi marks.",
    doc: "Settings that change how keys behave across the whole layout. Every member is optional and has a default, so an absent `settings` means: normalisation enabled, Caps Lock fallback on, Caps Lock turned off by Caps Lock, no bidi marks on Shift + Backspace.",
    examples: [{}, { capsLockFallback: false }, { normalization: "disabled", capsLockOffBy: "shift" }],
    invalidExamples: [{ json: { capsLock: "fallback" }, error: "settings has only the four members of SPEC §5" }],
    spec: ["SPEC.md §5"],
  });

const fingers = ["LP", "LR", "LM", "LI", "LT", "RT", "RI", "RM", "RR", "RP"] as const;

const PositionsEntry = z
  .strictObject({
    scanCode: z
      .string()
      .regex(/^([0-9A-Fa-f]{2}|[Ee][01][0-9A-Fa-f]{2})$/u)
      .meta({
        description: "PC scan code (set 1 make code): 2 hex digits, or 4 with the prefix E0 or E1; unique among positions.",
        doc: "The key's PC scan code, the set-1 make code: two hexadecimal digits (`\"1E\"`), or four with the prefix `E0` (`\"E01D\"`) or `E1` (`\"E11D\"`, Pause), in either case. Two positions may not have the same scan code (`general.duplicateScanCode`, fatal). SPEC Appendix A lists the codes of the recommended position names, but a file always states its own.",
        examples: ["1E", "E01D", "E11D", "56"],
        invalidExamples: [
          { json: "0x1E", error: "a scan code is plain hex digits, no 0x" },
          { json: "E21D", error: "a four-digit scan code starts with E0 or E1" },
          { json: 30, error: "a scan code is a string of hex digits" },
        ],
        spec: ["SPEC.md §6.1"],
      })
      .optional(),
    numLock: z
      .boolean()
      .meta({
        description: "true: the key is a number-pad key subject to Num Lock (SPEC §14.1); default false.",
        doc: "`true`: a number-pad key subject to Num Lock. With Num Lock on and Shift not held, its binding is resolved as usual. Otherwise it is a navigation key that produces no text (SPEC §14.1 step 2). Default `false`.",
        examples: [true],
        invalidExamples: [{ json: "on", error: "the value is a JSON boolean" }],
        spec: ["SPEC.md §6.1", "SPEC.md §14.1"],
      })
      .optional(),
    description: Text.meta({
      description: "Free text about the position.",
      doc: "Free text about the physical key, for people reading the file.",
      examples: ["The extra key left of Z on ISO keyboards."],
      spec: ["SPEC.md §6.1"],
    }).optional(),
    finger: z
      .enum(fingers)
      .meta({
        description: "The finger that presses the key: L or R hand, then P pinky, R ring, M middle, I index, T thumb.",
        doc: [
          "The finger that presses the key, as the `.dof` and akl.gg fingerings give it: `L` or `R` for the hand, then `P` (pinky), `R` (ring), `M` (middle), `I` (index) or `T` (thumb). In the order `LP`, `LR`, `LM`, `LI`, `LT`, `RT`, `RI`, `RM`, `RR`, `RP` they are the digits `0` to `9` of those formats.",
          "",
          "- Informative: no build changes what a key types because of it. The `dof` and `akl` conversions write and read it (`targets/dof.md` §3, `targets/akl.md` §3).",
          "- Without it those conversions use the `finger` column of their position table (rule `finger`).",
        ].join("\n"),
        examples: ["LI", "RP", "LT"],
        invalidExamples: [
          { json: "3", error: "a finger is a name such as LI; the digits are those of the dof and akl.gg files" },
          { json: "LX", error: "the second letter is P, R, M, I or T" },
        ],
        spec: ["SPEC.md §6.1", "targets/dof.md §3", "targets/akl.md §3"],
      })
      .optional(),
  })
  .meta({
    id: "Position",
    description: "A physical key (SPEC §6.1): its scan code, Num Lock behaviour and finger.",
    doc: "One physical key of a hardware keyboard, which is not the same as a CLDR key (SPEC §8): the layers bind positions to outputs. Every member is optional. A position with no binding anywhere still means something: it can carry a scan code, a name and target data (Escape or F1 on Windows).",
    examples: [{ scanCode: "1E" }, { scanCode: "01" }, { scanCode: "47", numLock: true }, { scanCode: "1E", finger: "LP" }, {}],
    invalidExamples: [{ json: { scanCode: "1E", vk: "A" }, error: "virtual keys go in targets.windows.keys, not in positions" }],
    spec: ["SPEC.md §6.1"],
  });

const Positions = z
  .record(PositionId, PositionsEntry)
  .meta({
    description: "Physical keys by PositionId (SPEC §6.1).",
    doc: "The physical keys of the hardware keyboard, an object from PositionId to Position. W3C UI Events `code` values (`KeyA`, `Digit1`, …) are the recommended names (SPEC Appendix A). Other ids are allowed. Bindings, forms, custom modifiers and target pins name positions by these ids.",
    examples: [{ KeyA: { scanCode: "1E" }, IntlBackslash: { scanCode: "56" }, Escape: { scanCode: "01" } }],
    invalidExamples: [{ json: { "1": { scanCode: "02" } }, error: "a position id starts with a letter" }],
    spec: ["SPEC.md §6.1"],
  });

const FormsEntry = z
  .strictObject({
    rows: z
      .array(
        z.array(PositionId).meta({
          description: "One row, its positions left to right.",
          examples: [["KeyZ", "KeyX", "KeyC"]],
        }),
      )
      .min(1)
      .meta({
        description: "Rows top to bottom, each a list of positions left to right; only the non-frame keys.",
        doc: "The rows of the form, top to bottom, each an array of PositionIds left to right. As in CLDR, only the non-frame keys are listed (the implied forms in SPEC Appendix A show which). Every position used must be defined in `positions` (`general.unresolvedReference`).",
        examples: [[["Digit1", "Digit2", "Digit3"], ["KeyQ", "KeyW", "KeyE"], ["Space"]]],
        invalidExamples: [
          { json: [], error: "a form has at least one row" },
          { json: ["KeyQ", "KeyW"], error: "rows is an array of rows, each an array" },
        ],
        spec: ["SPEC.md §6.2"],
      }),
    cldrSpecial: cldrSpecial("this form").optional(),
  })
  .meta({
    id: "Form",
    description: "A hardware form (SPEC §6.2): rows of positions (CLDR form).",
    doc: "A hardware arrangement: rows of positions, top to bottom and left to right (CLDR `form`, whose rows list scan codes; here the scan code lives on the position).",
    examples: [{ rows: [["KeyQ", "KeyW", "KeyE"], ["KeyA", "KeyS", "KeyD"], ["Space"]] }],
    invalidExamples: [{ json: { rows: [["KeyQ"]], name: "mini" }, error: "a form has only rows and cldrSpecial" }],
    spec: ["SPEC.md §6.2"],
  });

const Forms = z
  .record(
    Id.meta({
      not: { const: "touch" },
      description: 'A FormId; "touch" is reserved, and us, iso, abnt2, jis and ks mean CLDR\'s implied forms.',
      examples: ["us", "iso", "ergo60"],
    }),
    FormsEntry,
  )
  .refine((forms) => !has(forms, "touch"), { error: 'a FormId must not be "touch"' })
  .meta({
    description: "Hardware forms by FormId (SPEC §6.2).",
    doc: "Hardware arrangements by FormId. The ids `us`, `iso`, `abnt2`, `jis` and `ks` mean CLDR's implied forms: a file that uses one MUST still include it here (a file is self-contained), with CLDR's rows translated to positions (SPEC Appendix A). The id `touch` is reserved. `hardware.formId` names the form the layout was designed on.",
    examples: [{ ergo: { rows: [["KeyQ", "KeyW", "KeyE"], ["KeyA", "KeyS", "KeyD"]] } }],
    invalidExamples: [{ json: { touch: { rows: [["KeyQ"]] } }, error: "the form id touch is reserved" }],
    spec: ["SPEC.md §6.2"],
  });

const CustomModifiersEntry = z
  .strictObject({
    kind: z.enum(["held", "lock"]).meta({
      description: "held: active while one of its positions is held (like Shift); lock: toggled by a press (like Caps Lock).",
      doc: "`held`: the component is active while one of its positions is held, like Shift. `lock`: each press of one of its positions toggles it, like Caps Lock. Required.",
      examples: ["held", "lock"],
      invalidExamples: [{ json: "toggle", error: "the kinds are held and lock" }],
      spec: ["SPEC.md §7.2"],
    }),
    positions: unique(z.array(PositionId).min(1)).meta({
      description: "The positions that operate the component; at least one, each once.",
      doc: "The positions that operate the component. A position may operate one `held` and one `lock` component at once (the Japanese Kana key). A position that operates a modifier produces no text: a binding on it is a fatal error (`general.bindingOnModifier`). Each position must be defined (`general.unresolvedReference`).",
      examples: [["CapsLock"], ["AltRight", "IntlRo"]],
      invalidExamples: [
        { json: [], error: "a custom modifier has at least one position" },
        { json: ["CapsLock", "CapsLock"], error: "each position is listed once" },
      ],
      spec: ["SPEC.md §7.2", "SPEC.md §19"],
    }),
    fallback: z
      .boolean()
      .meta({
        description:
          "lock only: with the lock on and no binding in the matched layer, resolve again without it (SPEC §9.3). Default true.",
        doc: "For a `lock` component only: with the lock on and no binding in the matched layer, resolve the key again without the lock (SPEC §9.3), as `settings.capsLockFallback` does for Caps Lock. Default `true`. Several active locks fall back in ascending name order, after Caps Lock. Set `false` for a lock that should type nothing on unlisted keys.",
        examples: [false, true],
        spec: ["SPEC.md §7.2", "SPEC.md §9.3"],
      })
      .optional(),
    description: Text.meta({
      description: "Free text about the component.",
      doc: "Free text about the custom modifier, for people reading the file.",
      examples: ["Kana lock on the Katakana/Hiragana key."],
      spec: ["SPEC.md §7.2"],
    }).optional(),
  })
  .meta({
    id: "CustomModifier",
    description: "A custom modifier component (SPEC §7.2): held or lock, and the positions that operate it.",
    doc: "A modifier component beyond the built-in ones: `held` (active while held, like Shift) or `lock` (toggled, like Caps Lock), operated by its `positions`. Its name, the key in `customModifiers`, can then be used in modifier sets like a built-in component. CLDR cannot express custom modifiers: a CLDR writer reports `cldr.customModifierDropped`.",
    examples: [{ kind: "held", positions: ["AltRight"] }, { kind: "lock", positions: ["KanaMode"], fallback: false }],
    invalidExamples: [
      { json: { positions: ["CapsLock"] }, error: "a custom modifier needs a kind" },
      { json: { kind: "lock", positions: "CapsLock" }, error: "positions is an array" },
    ],
    spec: ["SPEC.md §7.2"],
  });

/** Names a custom modifier component cannot take (SPEC §7.2). */
const reservedComponents = ["none", "other", "shift", "ctrl", "ctrlL", "ctrlR", "alt", "altL", "altR", "caps"];

const CustomModifiers = z
  .record(
    ModifierComponent.refine((name) => !reservedComponents.includes(name), {
      error: "a built-in component name cannot be redefined",
    }).meta({
      not: { enum: reservedComponents },
      description: "The name of a custom component: a letter, then letters or digits; never a built-in name.",
      examples: ["kana", "level5", "fn"],
      invalidExamples: [
        { json: "shift", error: "a built-in component name cannot be redefined" },
        { json: "level_5", error: "a component name has letters and digits only" },
      ],
    }),
    CustomModifiersEntry,
  )
  .meta({
    description: "Custom modifier components by name (SPEC §7.2).",
    doc: "Further modifier components, an object from component name to CustomModifier. A name is an ASCII letter followed by up to 31 letters or digits, and MUST NOT be a built-in component (`shift`, `ctrl`, `ctrlL`, `ctrlR`, `alt`, `altL`, `altR`, `caps`, `none`, `other`).",
    examples: [{ kana: { kind: "lock", positions: ["KanaMode"] }, level5: { kind: "held", positions: ["IntlBackslash"] } }],
    invalidExamples: [{ json: { caps: { kind: "lock", positions: ["CapsLock"] } }, error: "caps is built in and cannot be redefined" }],
    spec: ["SPEC.md §7.2"],
  });

/** The `function` values of a key (D153). */
const keyFunctions = ["backspace", "enter", "tab", "escape", "shift", "capsLock", "space", "nextKeyboard"] as const;

/** A key of `keys`. */
const KeysEntry =
  z
    .strictObject({
      output: MarkedText.meta({
        description: "The text emitted when the key is pressed (CLDR key/@output); excludes deadKey.",
        doc: "The text the key emits when pressed (CLDR `key/@output`), a MarkedText: plain text, or an array with markers and string variables. It goes through the dead-key machine and the transforms like any input (SPEC §14.2). A key has `output` or `deadKey`, not both.",
        examples: ["a", "ŋ", ["e", { marker: "acute" }]],
        spec: ["SPEC.md §8"],
      }).optional(),
      deadKey: Id.meta({
        description: "The key is this dead key of `deadKeys` (SPEC §10); excludes output.",
        doc: "The DeadKeyId of a dead key in `deadKeys`: pressing the key makes that dead key pending (SPEC §14.2). Excludes `output`. The id must be defined (`general.unresolvedReference`).",
        examples: ["acute", "grave"],
        spec: ["SPEC.md §8", "SPEC.md §10"],
      }).optional(),
      gap: z
        .literal(true)
        .meta({
          description: "true: the key is empty space of its width (CLDR key/@gap); excludes every member except width.",
          doc: "`true`: the key is an empty space of `width` in a touch row (CLDR `key/@gap`). It does nothing. A gap key has no member other than `width`. The implied key `gap` is such a key of width 1.",
          examples: [true],
          invalidExamples: [{ json: false, error: "gap is true or absent" }],
          spec: ["SPEC.md §8"],
        })
        .optional(),
      width: z
        .number()
        .min(0.01)
        .max(100)
        .meta({
          description: "Width in key units, 0.01–100, default 1 (CLDR key/@width).",
          doc: "The key's width in key units, from 0.01 to 100, default 1 (CLDR `key/@width`). In a touch layer the widest row fills the keyboard's width, so one key unit is that width divided by the widest row's total (SPEC §9.4).",
          examples: [1.5, 0.5, 5],
          invalidExamples: [
            { json: 0, error: "the width is at least 0.01" },
            { json: 101, error: "the width is at most 100" },
          ],
          spec: ["SPEC.md §8", "SPEC.md §9.4"],
        })
        .optional(),
      stretch: z
        .literal(true)
        .meta({
          description: "true: a touch layout may stretch the key to fill its row (CLDR key/@stretch).",
          doc: "`true`: in a touch row shorter than the widest one, the space left over goes to the row's `stretch` keys in proportion to their widths (SPEC §9.4; CLDR `key/@stretch`). The implied key `space` stretches.",
          examples: [true],
          invalidExamples: [{ json: false, error: "stretch is true or absent" }],
          spec: ["SPEC.md §8", "SPEC.md §9.4"],
        })
        .optional(),
      layerId: Id.meta({
        description: "Pressing switches the touch layout to this layer, after the output if any (CLDR key/@layerId).",
        doc: "Pressing the key switches the touch layout to this layer, after emitting its output if it has one (CLDR `key/@layerId`). It is ignored on hardware. It must name a layer of the set whose rows place the key, and a key placed in several sets needs that layer in each (`general.unresolvedReference`, D266).",
        examples: ["shift", "base", "symbols"],
        spec: ["SPEC.md §8", "SPEC.md §14.4"],
      }).optional(),
      flickId: Id.meta({
        description: "The key's flicks, a FlickId of `flicks` (CLDR key/@flickId).",
        doc: "The key's flicks: the FlickId of a Flick in `flicks` (SPEC §11.1; CLDR `key/@flickId`). The id must be defined (`general.unresolvedReference`).",
        examples: ["a-flicks"],
        spec: ["SPEC.md §8", "SPEC.md §11.1"],
      }).optional(),
      longPressKeyIds: z
        .array(Id.meta({ description: "A KeyId offered on long press.", examples: ["a-acute"] }))
        .min(1)
        .meta({
          description: "Long-press choices, in order (CLDR key/@longPressKeyIds).",
          doc: "The keys offered on a long press, in order (CLDR `key/@longPressKeyIds`). Releasing on a choice presses that key. The gestures of the keys named here are ignored (SPEC §11.2, §14.4). Each id must be a defined or implied key.",
          examples: [["a-acute", "a-grave", "a-ring"]],
          invalidExamples: [{ json: [], error: "write no longPressKeyIds rather than an empty list" }],
          spec: ["SPEC.md §8", "SPEC.md §11.2"],
        })
        .optional(),
      longPressDefaultKeyId: Id.meta({
        description: "The default long-press choice; MUST be one of longPressKeyIds.",
        doc: "The long-press choice that is preselected. It MUST be one of `longPressKeyIds`: otherwise SPEC §19 reports `general.longPressDefaultInvalid`. A typical `hint` shows it on the key cap.",
        examples: ["a-acute"],
        spec: ["SPEC.md §8", "SPEC.md §14.4"],
      }).optional(),
      multiTapKeyIds: z
        .array(Id.meta({ description: "The KeyId a further quick tap emits.", examples: ["capsLock"] }))
        .min(1)
        .meta({
          description: "Keys emitted by 2, 3, … quick taps (CLDR key/@multiTapKeyIds); never the key itself.",
          doc: "The keys pressed by the second, third, … quick tap on the key, each replacing the text the previous tap emitted (CLDR `key/@multiTapKeyIds`; SPEC §14.4 step 5). It MUST NOT contain the key itself (`general.multiTapSelf`). Past the end of the list the behaviour is implementation-defined. Caps lock on a touch layout is a shift key whose `multiTapKeyIds` names a key with `function: \"capsLock\"`.",
          examples: [["capsLock"], ["b", "c"]],
          invalidExamples: [{ json: [], error: "write no multiTapKeyIds rather than an empty list" }],
          spec: ["SPEC.md §8", "SPEC.md §11.2", "SPEC.md §14.4"],
        })
        .optional(),
      function: z
        .enum(keyFunctions)
        .meta({
          description: "The touch key's identity (backspace, enter, tab, escape, shift, capsLock, space, nextKeyboard).",
          doc: "What the touch key is, which CLDR cannot say (\"this key is Backspace\"). Without an `output` the function acts (SPEC §14.4 step 3): `backspace` is the backspace action, `enter`, `tab`, `escape` and `space` send the platform's own Return (or the field's action), Tab, Escape and space, `nextKeyboard` switches to the system's next keyboard (the globe key), and `shift` and `capsLock` give no input, only their layer switch. A key without an output and with a function shows the target's own symbol. CLDR writers report `cldr.touchDataDropped`.",
          examples: ["backspace", "shift", "nextKeyboard"],
          invalidExamples: [{ json: "delete", error: "the functions are backspace, enter, tab, escape, shift, capsLock, space and nextKeyboard" }],
          spec: ["SPEC.md §8", "SPEC.md §14.4"],
        })
        .optional(),
      hint: Text.meta({
        description: "A small secondary label on the touch key cap, such as its long-press default; display only.",
        doc: "A small secondary label drawn on the touch key cap (in a corner, as phones show the long-press default or a digit). Display only, never typed. No default: without it there is no hint.",
        examples: ["á", "1"],
        invalidExamples: [{ json: true, error: "a hint is a Text" }],
        spec: ["SPEC.md §8", "SPEC.md §14.4"],
      }).optional(),
    })
    .refine((key) => ["output", "deadKey", "gap", "layerId", "function"].some((k) => has(key, k)), {
      error: "a key needs output, deadKey, gap, layerId or function",
    })
    .refine((key) => !(has(key, "output") && has(key, "deadKey")), {
      error: "a key has output or deadKey, not both",
      path: ["deadKey"],
    })
    .meta({
      id: "Key",
      description: "A CLDR key (SPEC §8): an output or dead key with gestures and touch properties.",
      doc: "An output definition with gestures and touch properties, CLDR's `key`. Touch rows always place keys, and hardware bindings may refer to them with `{\"key\": KeyId}`. A key needs at least one of `output`, `deadKey`, `gap`, `layerId` or `function`, and never both `output` and `deadKey`. A `gap` key has no member but `width`. Single characters `0`–`9`, `A`–`Z`, `a`–`z`, and `space` and `gap`, are **implied keys** when used without a definition (SPEC §8). A definition with such an id wins.",
      examples: [
        { output: "a", longPressKeyIds: ["a-acute"], longPressDefaultKeyId: "a-acute", hint: "á" },
        { function: "shift", layerId: "shift", multiTapKeyIds: ["capsLock"] },
        { gap: true, width: 0.5 },
        { function: "backspace", width: 1.5 },
      ],
      invalidExamples: [
        { json: { output: "a", deadKey: "acute" }, error: "a key has output or deadKey, not both" },
        { json: { width: 2 }, error: "a key needs output, deadKey, gap, layerId or function" },
        { json: { output: "a", width: 0 }, error: "the width is at least 0.01" },
      ],
      spec: ["SPEC.md §8"],
      anyOf: [
        { required: ["output"] },
        { required: ["deadKey"] },
        { required: ["gap"] },
        { required: ["layerId"] },
        { required: ["function"] },
      ],
      not: { required: ["output", "deadKey"] },
    });

const Keys = z.record(Id, KeysEntry).meta({
  description: "CLDR's bag of keys by KeyId (SPEC §8).",
  doc: "CLDR's \"bag of keys\", an object from KeyId to Key. Touch rows, gestures, `displays` and hardware bindings `{\"key\": id}` refer to keys by id. Keys whose id is a single ASCII letter or digit, `space` or `gap` need no entry (implied keys).",
  examples: [{ "a-acute": { output: "á" }, shift: { function: "shift", layerId: "shift" } }],
  invalidExamples: [{ json: { "two words": { output: "x" } }, error: "a KeyId has no white space" }],
  spec: ["SPEC.md §8"],
});

const HardwareLayers = z
  .strictObject({
    id: Id.meta({
      description: "The layer's id (CLDR layer/@id); optional on hardware.",
      doc: "An optional id for the layer (CLDR `layer/@id`). Hardware layers are chosen by their modifier sets, not by id.",
      examples: ["base", "altgr"],
      spec: ["SPEC.md §9.1"],
    }).optional(),
    modifiers: Modifiers.meta({
      description: "The modifier sets this layer serves; the layer applies when one of them matches.",
      doc: "The modifier states this layer serves (CLDR's comma-separated list), an array of modifier sets: the layer applies when any one of them matches (SPEC §7.3). A set matches **exactly**: every component it names is active and every other one is not, Caps Lock included. So `[\"altR\"]` serves AltGr alone, not Shift+AltGr (`[\"shift\", \"altR\"]`) and not AltGr with Caps Lock on (`[\"caps\", \"altR\"]`). Each of those needs a set of its own, in this layer or another. `ctrl` and `alt` accept either side, `ctrlL`/`ctrlR`/`altL`/`altR` one side only. No two layers may match the same state (`general.layerOverlap`, fatal).",
      examples: [[[]], [["shift"]], [["ctrl", "alt"], ["altR"]]],
      invalidExamples: [{ json: ["shift"], error: "modifiers is an array of sets: [[\"shift\"]]" }],
      spec: ["SPEC.md §9.1", "SPEC.md §7.3"],
    }),
    bindings: z
      .record(PositionId, Binding)
      .meta({
        description: "Binding per position; an absent position does nothing in this layer.",
        doc: "What each position does in this layer, an object from PositionId to Binding (SPEC §9.2). A position not listed does nothing in this layer, but Caps Lock and lock fallback may then find a binding in another (SPEC §9.3). `{\"output\": \"\"}` is the explicit nothing that stops the fallback. Each position must be defined in `positions`, and a position that operates a modifier may not be bound (`general.bindingOnModifier`).",
        examples: [{ KeyA: "a", KeyQ: { deadKey: "circumflex" }, Backspace: "\b" }],
        invalidExamples: [{ json: { KeyA: "" }, error: "an empty text is not a binding; write {\"output\": \"\"}" }],
        spec: ["SPEC.md §9.1", "SPEC.md §9.2"],
      }),
    cldrSpecial: cldrSpecial("this layer").optional(),
  })
  .meta({
    id: "HardwareLayer",
    description: "A hardware layer (SPEC §9.1): the modifier sets it serves and a binding per position.",
    doc: "One layer of the physical keyboard: the modifier sets it serves (`modifiers`) and what each position does in it (`bindings`). The binding of a key press is found by SPEC §9.3's resolution.",
    examples: [
      { modifiers: [[]], bindings: { KeyA: "a" } },
      { id: "caps", modifiers: [["caps"]], bindings: { KeyA: "A" } },
    ],
    invalidExamples: [
      { json: { modifiers: [[]] }, error: "a hardware layer needs bindings" },
      { json: { bindings: { KeyA: "a" } }, error: "a hardware layer needs modifiers" },
    ],
    spec: ["SPEC.md §9.1"],
  });

const Hardware = z
  .strictObject({
    formId: Id.meta({
      description: "The form the layout was designed on (CLDR layers/@formId); MUST be in `forms`.",
      doc: "The form the layout was designed on (CLDR `layers/@formId`). When given it MUST be a key of `forms` (`general.unresolvedReference`), also for CLDR's implied forms `us`, `iso`, `abnt2`, `jis`, `ks`.",
      examples: ["iso", "us"],
      spec: ["SPEC.md §9.1", "SPEC.md §6.2"],
    }).optional(),
    minDeviceWidth: z
      .int()
      .min(1)
      .max(999)
      .meta({
        description: "CLDR layers/@minDeviceWidth, millimetres, 1–999.",
        doc: "CLDR's `layers/@minDeviceWidth` for the hardware layers, in millimetres (1–999).",
        examples: [150],
        invalidExamples: [{ json: 0, error: "the width is 1 to 999 mm" }],
        spec: ["SPEC.md §9.1"],
      })
      .optional(),
    layers: z.array(HardwareLayers).min(1).meta({
      description: "The hardware layers; at least one.",
      doc: "The hardware layers. Order carries no meaning for resolution: each modifier state matches at most one layer (SPEC §7.3). The base layer is the one whose modifier set is `[]`. A key's output in a state (SPEC §9.3) is the binding of the layer that matches the state. If that layer does not list the key, or no layer matches, and Caps Lock is on, the same state without Caps Lock is tried (`settings.capsLockFallback`, default `true`), then without each custom lock that has `fallback`. Otherwise the key types nothing (an `[\"other\"]` layer serves states no layer matches). So a Caps Lock layer lists only the keys Caps Lock changes, and `{\"output\": \"\"}` stops the fallback for one key.",
      examples: [[{ modifiers: [[]], bindings: { KeyA: "a" } }, { modifiers: [["shift"]], bindings: { KeyA: "A" } }]],
      invalidExamples: [{ json: [], error: "hardware has at least one layer; leave hardware out instead" }],
      spec: ["SPEC.md §9.1"],
    }),
    cldrSpecial: cldrSpecial("the hardware layers element").optional(),
  })
  .meta({
    id: "Hardware",
    description: "The physical keyboard's layers (SPEC §9.1), at most one hardware layer set.",
    doc: "The layers of the physical keyboard. A file has at most one hardware layer set, as in CLDR. A file needs `hardware` or `touch` to describe a usable layout: with neither, every build reports `general.noLayers`.",
    examples: [{ formId: "iso", layers: [{ modifiers: [[]], bindings: { KeyA: "a" } }] }],
    invalidExamples: [{ json: { layers: [] }, error: "hardware has at least one layer" }],
    spec: ["SPEC.md §9.1"],
  });

/** A touch layer. */
const TouchLayers =
  z
    .strictObject({
      id: Id.meta({
        description: "The layer's id; one layer of each set is base.",
        doc: "The layer's id, required on touch: keys switch to layers by id (`layerId`, `returnLayerId`). Each set has a layer `base`, where the layout starts (`general.touchBaseMissing`).",
        examples: ["base", "shift", "symbols"],
        spec: ["SPEC.md §9.4"],
      }),
      modifiers: Modifiers.meta({
        description: "The modifier states the layer stands for; they never change what its keys emit.",
        doc: "The modifier sets the layer stands for (as in CLDR). They never change what the layer's keys emit, which is always the key's own output. A target may use them to show the layer while a physical modifier is held (SPEC §14.4 step 6).",
        examples: [[["shift"]]],
        spec: ["SPEC.md §9.4", "SPEC.md §14.4"],
      }).optional(),
      rows: z
        .array(
          z.array(Id.meta({ description: "A KeyId placed in this row.", examples: ["q", "shift", "gap"] })).meta({
            description: "One row, its KeyIds left to right.",
            examples: [["q", "w", "e", "r", "t", "y"]],
          }),
        )
        .min(1)
        .meta({
          description: "The rows, top to bottom, each an array of KeyIds left to right.",
          doc: "The rows of the layer, top to bottom, each an array of KeyIds left to right. Implied keys (`a`, `1`, `space`, `gap`) need no definition. With the set's `systemRow` the rows leave out the bottom row. A key never spans several rows.",
          examples: [[["q", "w", "e"], ["a", "s", "d"], ["shift", "z", "x", "bksp"], ["space"]]],
          invalidExamples: [
            { json: [], error: "a touch layer has at least one row" },
            { json: ["q", "w", "e"], error: "rows is an array of rows, each an array of KeyIds" },
          ],
          spec: ["SPEC.md §9.4"],
        }),
      cldrSpecial: cldrSpecial("this layer").optional(),
      rowHeights: z
        .array(
          z.number().min(0.01).max(100).meta({
            description: "The height of one row relative to the others, 0.01–100.",
            examples: [1, 1.2],
          }),
        )
        .min(1)
        .meta({
          description: "The height of each row, in order, relative to the others; exactly one per row; default 1 each.",
          doc: "The height of each row, in order, relative to the others: a row of height 2 is twice as tall as one of height 1. The target chooses the keyboard's height and the rows share it in this proportion. Exactly one entry per row (`general.rowHeightsMismatch`). Default: every row 1. CLDR writers report `cldr.touchDataDropped`.",
          examples: [[1, 1, 1, 1.2]],
          invalidExamples: [
            { json: [], error: "rowHeights has one entry per row; leave it out for equal rows" },
            { json: [1, 0], error: "a row height is at least 0.01" },
          ],
          spec: ["SPEC.md §9.4", "SPEC.md §19"],
        })
        .optional(),
      returnLayerId: Id.meta({
        description: "After a key of this layer without a layerId of its own, switch to this layer (a one-shot layer).",
        doc: "After a key of this layer that has no `layerId` of its own is pressed, the layout switches to this layer: a one-shot layer, such as a shift layer that returns to `base` after one letter (SPEC §14.4 step 3). It must name a layer of the same set (`general.unresolvedReference`). Default: none, the layer stays. A caps layer has none.",
        examples: ["base"],
        spec: ["SPEC.md §9.4", "SPEC.md §14.4"],
      }).optional(),
    })
    .meta({
      id: "TouchLayer",
      description: "A touch layer (SPEC §9.4): an id, rows of KeyIds, row heights and an optional return layer.",
      doc: "One layer of a touch layout: its `id`, its `rows` of KeyIds, optional relative `rowHeights`, an optional one-shot `returnLayerId`, and the `modifiers` it stands for. Layers switch by keys with `layerId`.",
      examples: [
        { id: "base", rows: [["q", "w", "e"], ["shift", "space"]] },
        { id: "shift", rows: [["Q", "W", "E"], ["unshift", "space"]], returnLayerId: "base", rowHeights: [1, 1.2] },
      ],
      invalidExamples: [
        { json: { rows: [["q"]] }, error: "a touch layer needs an id" },
        { json: { id: "base" }, error: "a touch layer needs rows" },
      ],
      spec: ["SPEC.md §9.4"],
    });

/** A touch layer set. */
const Touch =
  z
    .strictObject({
      minDeviceWidth: z
        .int()
        .min(1)
        .max(999)
        .meta({
          description: "The minimum width of the touch surface in millimetres (1–999) from which the set applies.",
          doc: "The minimum width of the touch surface, in millimetres (1–999), from which the set applies (CLDR's meaning). Of the sets that fit the current width and orientation, the one with the largest `minDeviceWidth` wins, and an absent width counts as 0 (SPEC §14.4 step 1). No two sets may have the same width (or both none) and the same `orientation` (or both none). Writers that need a device class derive it from this width when `deviceClass` is absent.",
          examples: [90, 150],
          invalidExamples: [{ json: 1000, error: "the width is 1 to 999 mm" }],
          spec: ["SPEC.md §9.4", "SPEC.md §14.4"],
        })
        .optional(),
      layers: z.array(TouchLayers).min(1).meta({
        description: "The set's layers; one of them has the id base.",
        doc: "The layers of the set; one has the id `base` (`general.touchBaseMissing`), where the layout starts and restarts when the set is chosen again. Every `layerId` of a key placed here and every `returnLayerId` names a layer of this set.",
        examples: [[{ id: "base", rows: [["q", "w", "e"], ["space"]] }]],
        invalidExamples: [{ json: [], error: "a touch set has at least one layer" }],
        spec: ["SPEC.md §9.4", "SPEC.md §19"],
      }),
      cldrSpecial: cldrSpecial("this layers element").optional(),
      orientation: z
        .enum(["portrait", "landscape"])
        .meta({
          description: "The screen orientation the set is for: portrait or landscape; default both.",
          doc: "The set is only for this screen orientation. Default: both. Of two candidate sets with the same width, the one that names the current orientation wins. A phone layout that should stay in landscape gives its sets orientations rather than relying on width (SPEC §14.4 step 1). CLDR writers report `cldr.touchDataDropped`.",
          examples: ["portrait", "landscape"],
          invalidExamples: [{ json: "both", error: "leave orientation out for both orientations" }],
          spec: ["SPEC.md §9.4", "SPEC.md §14.4"],
        })
        .optional(),
      deviceClass: z
        .enum(["phone", "tablet"])
        .meta({
          description: "The device class the set is for (phone or tablet), a label for formats that name one.",
          doc: "A label naming the kind of device the set is for, for formats and targets that sort layouts by device class (kbdgen, Keyman). It never changes which set is chosen. No default in the file: a writer that needs a class takes `tablet` when `minDeviceWidth` is 90 or more, else `phone`, and reports `general.deviceClassDerived`.",
          examples: ["phone", "tablet"],
          invalidExamples: [{ json: "desktop", error: "the device classes are phone and tablet" }],
          spec: ["SPEC.md §9.4"],
        })
        .optional(),
      systemRow: z
        .boolean()
        .meta({
          description: "true: the rows leave out the bottom row and the target adds its own. Default false.",
          doc: "`true`: the layers' rows leave out the bottom row of next-keyboard, layer-switch, space and enter keys, and the target adds the platform's own bottom row below the rows of every layer (the target's document says what it holds). Default `false`: the rows are the whole layout. CLDR writers report `cldr.touchDataDropped`.",
          examples: [true, false],
          invalidExamples: [{ json: "auto", error: "systemRow is a JSON boolean" }],
          spec: ["SPEC.md §9.4"],
        })
        .optional(),
    })
    .meta({
      id: "TouchLayerSet",
      description: "A touch layer set (SPEC §9.4): the layers of one touch layout for a device width and orientation.",
      doc: "One touch layout (CLDR `layers formId=\"touch\"`), for devices at least `minDeviceWidth` millimetres wide and, optionally, one orientation. Its layers start at `base`. When no set fits, an implementation may show the hardware layers as a touch layout.",
      examples: [
        { layers: [{ id: "base", rows: [["q", "w", "e"], ["space"]] }] },
        { minDeviceWidth: 150, deviceClass: "tablet", systemRow: true, layers: [{ id: "base", rows: [["q", "w", "e"]] }] },
      ],
      invalidExamples: [
        { json: { minDeviceWidth: 90 }, error: "a touch set needs layers" },
        { json: { layers: [{ id: "base", rows: [["q"]] }], formId: "touch" }, error: "a touch set has no formId; touch is implied" },
      ],
      spec: ["SPEC.md §9.4"],
    });

const DeadKeysEntry = z
  .strictObject({
    spacing: TextOrUnits.meta({
      description: "What the dead key stands for when it does not combine; emitted by emitBoth and emitSpacing.",
      doc: "What the dead key stands for when it does not combine: emitted by `noMatch` `emitBoth` and `emitSpacing`, and shown on the key cap unless `display` says otherwise. On Windows it is also the dead character by default (`targets/windows.md` §8). Required. A Text, or CodeUnits for a value only Windows can emit.",
      examples: ["´", "^", "˝"],
      spec: ["SPEC.md §10", "SPEC.md §14.2"],
    }),
    name: Text.meta({
      description: "The dead key's name (Windows dead-key names, .klc KEYNAME_DEAD).",
      doc: "The dead key's name as a user interface shows it (Windows dead-key names, `.klc` `KEYNAME_DEAD`).",
      examples: ["ACUTE ACCENT", "CIRCUMFLEX"],
      spec: ["SPEC.md §10"],
    }).optional(),
    entries: z
      .array(
        z
          .strictObject({
            base: z.xor([Text, DeadKeyRef, CodeUnits]).meta({
              description: "The input that composes: the text a key produced, another dead key, or code units.",
              doc: "The input that composes: the text a key event produced (exact match, after Caps Lock has been applied), `{\"deadKey\": id}` for another dead key pressed while this one is pending, or CodeUnits. A base of U+0008 matches the backspace action (SPEC §14.2).",
              examples: ["e", "E", { deadKey: "acute" }, " "],
              spec: ["SPEC.md §10", "SPEC.md §14.2"],
            }),
            result: z.xor([Text, DeadKeyRef, CodeUnits]).meta({
              description: "The result: emitted text of any length, a chained dead key that becomes pending, or code units.",
              doc: "What the composition gives: a Text of any length is emitted; `{\"deadKey\": id}` makes that dead key pending instead (chained dead keys, any depth, cycles allowed); or CodeUnits.",
              examples: ["é", "É", { deadKey: "acute-dot" }],
              spec: ["SPEC.md §10", "SPEC.md §14.2"],
            }),
          })
          .meta({
            id: "DeadKeyEntry",
            description: "A dead-key table entry (SPEC §10): a base input and its result.",
            doc: "One composition of a dead key: when `base` is the next input while the dead key is pending, `result` happens. The first entry with a matching base wins, and a later entry with the same base is unreachable (`general.duplicateDeadKeyEntry`).",
            examples: [{ base: "e", result: "é" }, { base: { deadKey: "acute" }, result: "´" }, { base: " ", result: "´" }],
            invalidExamples: [
              { json: { base: "e" }, error: "an entry needs a result" },
              { json: { e: "é" }, error: "an entry is {\"base\": …, \"result\": …}, not a map" },
            ],
            spec: ["SPEC.md §10"],
          }),
      )
      .meta({
        description: "The composition table, in order; the first entry whose base matches wins. May be empty.",
        doc: "The composition table, in order: the first entry whose `base` equals the next input wins (SPEC §14.2). Required, but may be empty (a dead key whose every input takes `noMatch`).",
        examples: [[{ base: "e", result: "é" }, { base: "a", result: "á" }], []],
        invalidExamples: [{ json: { e: "é" }, error: "entries is an array of {base, result}" }],
        spec: ["SPEC.md §10"],
      }),
    noMatch: z
      .enum(["emitBoth", "emitText", "emitSpacing", "emitNothing"])
      .meta({
        description: "What happens when the next input has no entry: emitBoth (default), emitText, emitSpacing or emitNothing.",
        doc: "What happens when the next input has no entry (SPEC §14.2): `emitBoth` (the default) emits the spacing text, then the input; `emitText` only the input; `emitSpacing` only the spacing text; `emitNothing` nothing. In every case the dead key is no longer pending. A dead key pressed as the input stands for its spacing text and does not become pending.",
        examples: ["emitBoth", "emitNothing"],
        invalidExamples: [{ json: "both", error: "the values are emitBoth, emitText, emitSpacing and emitNothing" }],
        spec: ["SPEC.md §10", "SPEC.md §14.2"],
      })
      .optional(),
    display: MarkedText.meta({
      description: "Key-cap text when it should differ from spacing.",
      doc: "The text shown on the dead key's key cap when it should differ from `spacing`.",
      examples: ["◌́", "´"],
      spec: ["SPEC.md §10"],
    }).optional(),
  })
  .meta({
    id: "DeadKey",
    description: "A dead key (SPEC §10): its spacing text, composition table and no-match behaviour.",
    doc: "A dead key: pressing it makes it pending, and the next input is looked up in its `entries` (SPEC §14.2). This model is the only dead-key model of the format. Every target builds its native form from it (D110), and a target section adds only what its form needs beyond it (such as the Windows dead character).",
    examples: [
      { spacing: "´", entries: [{ base: "e", result: "é" }, { base: "E", result: "É" }] },
      { spacing: "^", name: "CIRCUMFLEX", entries: [{ base: "a", result: "â" }], noMatch: "emitText" },
    ],
    invalidExamples: [
      { json: { entries: [] }, error: "a dead key needs spacing" },
      { json: { spacing: "´" }, error: "a dead key needs entries, even an empty list" },
    ],
    spec: ["SPEC.md §10", "SPEC.md §14.2"],
  });

const DeadKeys = z.record(Id, DeadKeysEntry).meta({
  description: "Dead keys by DeadKeyId (SPEC §10).",
  doc: "The dead keys, an object from DeadKeyId to DeadKey. Bindings `{\"deadKey\": id}`, keys' `deadKey`, entries' bases and results, and target sections refer to them by id.",
  examples: [{ acute: { spacing: "´", entries: [{ base: "e", result: "é" }] } }],
  invalidExamples: [{ json: [{ spacing: "´", entries: [] }], error: "deadKeys is an object by id, not an array" }],
  spec: ["SPEC.md §10"],
});

const FlicksEntry = z
  .strictObject({
    segments: z
      .array(
        z
          .strictObject({
            directions: z
              .array(
                z.enum(["n", "e", "s", "w", "ne", "nw", "se", "sw"]).meta({
                  description: "A direction: n, e, s, w, ne, nw, se or sw.",
                  examples: ["n", "se"],
                  invalidExamples: [{ json: "up", error: "directions are compass points: n, e, s, w, ne, nw, se, sw" }],
                }),
              )
              .min(1)
              .meta({
                description: "The flick's path, a non-empty sequence of directions.",
                doc: "The path of the flick, a non-empty sequence of the directions `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`.",
                examples: [["n"], ["ne", "s"]],
                invalidExamples: [{ json: [], error: "a path has at least one direction" }],
                spec: ["SPEC.md §11.1"],
              }),
            keyId: Id.meta({
              description: "The key a flick along this path emits; its own gestures are ignored.",
              doc: "The KeyId of the key a flick along this path presses. That key's own gestures are ignored. It must be defined or implied.",
              examples: ["a-acute", "1"],
              spec: ["SPEC.md §11.1"],
            }),
          })
          .meta({
            id: "FlickSegment",
            description: "One flick path and the key it emits.",
            doc: "One flick: a path of `directions` and the key `keyId` that a flick along it presses.",
            examples: [{ directions: ["n"], keyId: "1" }, { directions: ["ne", "s"], keyId: "a-acute" }],
            invalidExamples: [{ json: { directions: "n", keyId: "1" }, error: "directions is an array" }],
            spec: ["SPEC.md §11.1"],
          }),
      )
      .min(1)
      .meta({
        description: "The flick paths and the keys they emit; at least one.",
        doc: "The flick paths of the set and the key each presses.",
        examples: [[{ directions: ["n"], keyId: "1" }, { directions: ["s"], keyId: "a-grave" }]],
        invalidExamples: [{ json: [], error: "a flick set has at least one segment" }],
        spec: ["SPEC.md §11.1"],
      }),
    cldrSpecial: cldrSpecial("this flick").optional(),
  })
  .meta({
    id: "Flick",
    description: "A flick set (SPEC §11.1): paths of directions and the keys they emit.",
    doc: "A key's flicks (CLDR `flick`): each segment's path of directions and the key a flick along it presses. A key uses a flick set through its `flickId`.",
    examples: [{ segments: [{ directions: ["n"], keyId: "1" }] }],
    invalidExamples: [{ json: { segments: [] }, error: "a flick set has at least one segment" }],
    spec: ["SPEC.md §11.1"],
  });

const Flicks = z.record(Id, FlicksEntry).meta({
  description: "Flicks by FlickId (SPEC §11.1).",
  doc: "The flick sets, an object from FlickId to Flick; keys refer to them with `flickId`. Targets and outputs without flicks report `general.touchDropped`.",
  examples: [{ "a-flicks": { segments: [{ directions: ["n"], keyId: "a-acute" }, { directions: ["s"], keyId: "a-grave" }] } }],
  invalidExamples: [{ json: { "a flicks": { segments: [{ directions: ["n"], keyId: "1" }] } }, error: "a FlickId has no white space" }],
  spec: ["SPEC.md §11.1"],
});

const Displays = z
  .strictObject({
    entries: z
      .array(
        z
          .strictObject({
            output: MarkedText.meta({
              description: "Every key whose output equals this gets the cap; excludes keyId.",
              doc: "Every key whose output equals this text gets the key cap `display`. Exactly one of `output` and `keyId`.",
              examples: ["́", ["e", { marker: "acute" }]],
              spec: ["SPEC.md §12"],
            }).optional(),
            keyId: Id.meta({
              description: "The KeyId of the key that gets this cap; excludes output.",
              doc: "The key that gets the key cap `display`, by KeyId. It must be defined or implied (`general.unresolvedReference`). Exactly one of `output` and `keyId`.",
              examples: ["bksp", "a-acute"],
              spec: ["SPEC.md §12"],
            }).optional(),
            display: MarkedText.meta({
              description: "The text to show on the key cap; a non-spacing mark stands on U+25CC.",
              doc: "The text shown on the key cap. A non-spacing mark stands on U+25CC (CLDR rule) unless `baseCharacter` names another base. Required.",
              examples: ["◌́", "⌫", "´"],
              spec: ["SPEC.md §12"],
            }),
          })
          .refine((rule) => has(rule, "output") !== has(rule, "keyId"), { error: "a rule has output or keyId" })
          .meta({
            id: "DisplayRule",
            description: "One display rule: the cap for keys with this output, or for the key keyId.",
            doc: "One key-cap rule: `display` is shown for any key whose output equals `output`, or for the key `keyId`: exactly one of the two.",
            examples: [{ output: "́", display: "´" }, { keyId: "bksp", display: "⌫" }],
            invalidExamples: [
              { json: { output: "a", keyId: "a", display: "A" }, error: "a rule has output or keyId, not both" },
              { json: { display: "A" }, error: "a rule needs output or keyId" },
            ],
            spec: ["SPEC.md §12"],
            oneOf: [{ required: ["output"] }, { required: ["keyId"] }],
          }),
      )
      .meta({
        description: "The display rules, each for an output or for one key.",
        doc: "Key-cap rules, each for keys with a given output or for one key by id. Outputs that show no key caps report `general.displayDropped`.",
        examples: [[{ keyId: "bksp", display: "⌫" }, { output: "́", display: "´" }]],
        spec: ["SPEC.md §12"],
      })
      .optional(),
    baseCharacter: Text.meta({
      description: "A hint: show combining marks on this character instead of U+25CC (CLDR displayOptions/@baseCharacter).",
      doc: "A hint: show combining marks on this character instead of U+25CC DOTTED CIRCLE (CLDR `displayOptions/@baseCharacter`).",
      examples: ["x", " "],
      spec: ["SPEC.md §12"],
    }).optional(),
    cldrSpecial: cldrSpecial("displays").optional(),
  })
  .meta({
    id: "Displays",
    description: "Key-cap display data (SPEC §12): display rules and a base for combining marks.",
    doc: "What key caps show where a key's output is not the right label (combining marks, function keys). Without a rule, a key cap shows the key's output, and a function key without either shows the target's own symbol (SPEC §14.4).",
    examples: [{ entries: [{ keyId: "bksp", display: "⌫" }] }, { baseCharacter: "x" }],
    invalidExamples: [{ json: [{ keyId: "bksp", display: "⌫" }], error: "displays is an object with entries" }],
    spec: ["SPEC.md §12"],
  });

const TransformGroup = z
  .strictObject({
    transforms: z
      .array(
        z
          .strictObject({
            from: Pattern.meta({
              description: "The pattern matched at the end of the context (CLDR transform/@from).",
              doc: "The pattern matched at the end of the input context, in CLDR transform syntax (SPEC §2.4): text, `\\u{…}` escapes, `\\m{…}` markers, `${…}` and `$[…]` variables, groups for `$1`–`$9`.",
              examples: ["e\\m{acute}", "\\u{300}a", "($[consonants])\\u{94D}"],
              spec: ["SPEC.md §13.2", "SPEC.md §2.4"],
            }),
            to: Pattern.meta({
              description: "The replacement (CLDR transform/@to); absent deletes the match.",
              doc: "The text that replaces the match, in CLDR syntax. It may insert markers (`\\m{…}`) and groups (`$1`). Absent: the match is deleted.",
              examples: ["é", "$1\\u{94D}"],
              spec: ["SPEC.md §13.2", "SPEC.md §2.4"],
            }).optional(),
          })
          .meta({
            id: "Transform",
            description: "A transform: replace a match of from at the end of the context by to.",
            doc: "One transform rule (CLDR `transform`): when `from` matches at the end of the context, the match is replaced by `to` (or deleted without `to`).",
            examples: [{ from: "e\\m{acute}", to: "é" }, { from: "\\m{acute}" }],
            invalidExamples: [{ json: { to: "é" }, error: "a transform needs from" }],
            spec: ["SPEC.md §13.2"],
          }),
      )
      .min(1)
      .meta({
        description: "Transform rules in order; the first whose from matches applies, then the next group runs.",
        doc: "The group's rules in order. The first whose `from` matches at the end of the context replaces the match, and processing moves on to the next group (SPEC §13.2).",
        examples: [[{ from: "a\\m{acute}", to: "á" }, { from: "e\\m{acute}", to: "é" }]],
        invalidExamples: [{ json: [], error: "a group is never empty" }],
        spec: ["SPEC.md §13.2"],
      }),
    cldrSpecial: cldrSpecial("this transformGroup").optional(),
  })
  .meta({
    id: "TransformGroup",
    description: "A group of transforms (CLDR transformGroup); at most one of its rules applies per run.",
    doc: "A group of transform rules (CLDR `transformGroup` with `transform` children). A group holds transforms or reorders, never both.",
    examples: [{ transforms: [{ from: "e\\m{acute}", to: "é" }] }],
    invalidExamples: [{ json: { transforms: [] }, error: "a group is never empty" }],
    spec: ["SPEC.md §13.2"],
  });

/** One reorder weight list item or value, with the CLDR rule that the last value repeats. */
const reorderValue = <T extends z.ZodType>(one: T, what: string, examples: unknown[], invalid: { json: unknown; error: string }[]) =>
  z
    .xor([
      one.meta({ description: `One ${what} for every matched element.` }),
      z
        .array(one.meta({ description: `The ${what} of one matched element.` }))
        .min(1)
        .meta({ description: `One ${what} per matched element, in order; the last repeats.` }),
    ])
    .meta({ examples, invalidExamples: invalid });

const Reorder = z
  .strictObject({
    from: Pattern.meta({
      description: "The characters matched (CLDR reorder/@from).",
      doc: "The characters the rule applies to, in CLDR's reorder `from` syntax. Required.",
      examples: ["\\u{93F}", "[\\u{1A55}\\u{1A56}]"],
      spec: ["SPEC.md §13.2"],
    }),
    before: Pattern.meta({
      description: "The context that must precede the match (CLDR reorder/@before).",
      doc: "The context that must come before the match for the rule to apply (CLDR `reorder/@before`).",
      examples: ["\\u{1A6B}"],
      spec: ["SPEC.md §13.2"],
    }).optional(),
    order: reorderValue(z.int().min(-128).max(127), "primary weight (−128…127)", [-1, [0, 10]], [
      { json: 128, error: "a weight is −128 to 127" },
      { json: 0.5, error: "a weight is an integer" },
    ])
      .meta({
        description: "Primary weights, −128…127: one for all, or one per matched element (the last repeats).",
        doc: "The primary sort weight of the matched elements, an integer from −128 to 127, or an array with one per element, the last repeating (CLDR rule). The reorder algorithm sorts the context's last run by these weights.",
        spec: ["SPEC.md §13.2"],
      })
      .optional(),
    tertiary: reorderValue(z.int().min(-128).max(127), "tertiary weight (−128…127)", [1, [1, 2]], [
      { json: -129, error: "a weight is −128 to 127" },
    ])
      .meta({
        description: "Tertiary weights, −128…127: one for all, or one per matched element (the last repeats).",
        doc: "The tertiary sort weight of the matched elements (CLDR `reorder/@tertiary`), an integer from −128 to 127, or one per element with the last repeating.",
        spec: ["SPEC.md §13.2"],
      })
      .optional(),
    tertiaryBase: reorderValue(z.boolean(), "flag", [true, [false, true]], [{ json: "true", error: "the flag is a JSON boolean" }])
      .meta({
        description: "May carry tertiary characters (CLDR reorder/@tertiaryBase): one value for all, or one per element.",
        doc: "Whether the matched element may carry tertiary characters (CLDR `reorder/@tertiaryBase`): a boolean, or one per element with the last repeating.",
        spec: ["SPEC.md §13.2"],
      })
      .optional(),
    preBase: reorderValue(z.boolean(), "flag", [true, [true, false]], [{ json: 1, error: "the flag is a JSON boolean" }])
      .meta({
        description: "Typed before the base (CLDR reorder/@preBase): one value for all, or one per element.",
        doc: "Whether the matched element is typed before the base (CLDR `reorder/@preBase`): a boolean, or one per element with the last repeating.",
        spec: ["SPEC.md §13.2"],
      })
      .optional(),
  })
  .meta({
    id: "Reorder",
    description: "A reorder rule (CLDR reorder): the matched characters and their sort weights.",
    doc: "One reorder rule (CLDR `reorder`): which characters it matches (`from`, after an optional `before` context) and their weights (`order`, `tertiary`) and flags (`tertiaryBase`, `preBase`). A `reorders` group sorts the context's last run as CLDR's reorder algorithm says.",
    examples: [{ from: "\\u{93F}", order: -1 }, { from: "\\u{1A60}", before: "\\u{1A6B}", order: 27, tertiary: 1 }],
    invalidExamples: [{ json: { order: 10 }, error: "a reorder needs from" }],
    spec: ["SPEC.md §13.2"],
  });

const ReorderGroup = z
  .strictObject({
    reorders: z.array(Reorder).min(1).meta({
      description: "The group's reorder rules; at least one.",
      doc: "The reorder rules of the group, applied together by CLDR's reorder algorithm.",
      examples: [[{ from: "\\u{93F}", order: -1 }]],
      invalidExamples: [{ json: [], error: "a group is never empty" }],
      spec: ["SPEC.md §13.2"],
    }),
    cldrSpecial: cldrSpecial("this transformGroup").optional(),
  })
  .meta({
    id: "ReorderGroup",
    description: "A group of reorders (CLDR transformGroup with reorder children).",
    doc: "A group of reorder rules (CLDR `transformGroup` with `reorder` children). A group holds reorders or transforms, never both.",
    examples: [{ reorders: [{ from: "\\u{93F}", order: -1 }] }],
    invalidExamples: [{ json: { reorders: [] }, error: "a group is never empty" }],
    spec: ["SPEC.md §13.2"],
  });

const TransformsSpecial = z
  .strictObject({
    simple: cldrSpecial("transforms type=simple").optional(),
    backspace: cldrSpecial("transforms type=backspace").optional(),
  })
  .meta({
    description: "The <special> children of the two CLDR transforms elements, simple and backspace.",
    doc: "The CLDR `<special>` children of the `transforms` elements: `simple` for `transforms type=\"simple\"`, `backspace` for `type=\"backspace\"`.",
    examples: [{ simple: ['<special xmlns:ex="https://example.org/ns"><ex:note>kept verbatim</ex:note></special>'] }],
    invalidExamples: [{ json: { final: [] }, error: "only simple and backspace" }],
    spec: ["SPEC.md §18"],
  });

/** A transform group: transforms or reorders. */
const Group = (when: string) =>
  z.xor([TransformGroup, ReorderGroup]).meta({
    description: "A transform group: transforms or reorders, never both (SPEC §13.2).",
    examples: [{ transforms: [{ from: "e\\m{acute}", to: "é" }] }, { reorders: [{ from: "\\u{93F}", order: -1 }] }],
    invalidExamples: [
      {
        json: { transforms: [{ from: "a", to: "b" }], reorders: [{ from: "a" }] },
        error: "a group holds transforms or reorders, never both",
      },
    ],
    doc: `One group ${when}: a TransformGroup or a ReorderGroup.`,
  });

const Transforms = z
  .strictObject({
    simple: z
      .array(Group("of `simple`"))
      .meta({
        description: "Groups run in order after each key event that put text or a marker into the context.",
        doc: "The groups that run, in order, after every key event that put text or a marker into the context (CLDR `transforms type=\"simple\"`). In each group the first matching rule applies, then the next group runs. They run after the dead-key machine (SPEC §14.2).",
        examples: [[{ transforms: [{ from: "e\\m{acute}", to: "é" }] }]],
        spec: ["SPEC.md §13.2", "SPEC.md §14.2"],
      })
      .optional(),
    backspace: z
      .array(Group("of `backspace`"))
      .meta({
        description: "Groups run when the backspace action happens; without a match the last character is deleted.",
        doc: "The groups that run when the backspace action reaches the context (CLDR `transforms type=\"backspace\"`; SPEC §14.3). If they change nothing, the default backspace deletes the last character together with the markers next to it.",
        examples: [[{ transforms: [{ from: "\\u{94D}\\m{.}" }] }]],
        spec: ["SPEC.md §13.2", "SPEC.md §14.3"],
      })
      .optional(),
    cldrSpecial: TransformsSpecial.optional(),
  })
  .meta({
    id: "Transforms",
    description: "CLDR transforms (SPEC §13.2): the simple and backspace transform groups.",
    doc: "CLDR's transforms, kept with their syntax and meaning (UTS #35 Part 7): `simple` groups that rewrite the context after each input, and `backspace` groups for the backspace action. Patterns refer to `variables` and markers. A target that cannot compile them reports its `<target>.transformNotCompiled` kind.",
    examples: [{ simple: [{ transforms: [{ from: "e\\m{acute}", to: "é" }] }] }],
    invalidExamples: [{ json: { simple: { transforms: [] } }, error: "simple is an array of groups" }],
    spec: ["SPEC.md §13.2"],
  });

const KeyPress = z
  .strictObject({
    key: Id.meta({
      description: "The KeyId of the key pressed.",
      doc: "The key pressed, a defined or implied KeyId.",
      examples: ["a", "shift"],
      spec: ["SPEC.md §15"],
    }),
    flick: z
      .array(
        z.enum(["n", "e", "s", "w", "ne", "nw", "se", "sw"]).meta({
          description: "A direction: n, e, s, w, ne, nw, se or sw.",
          examples: ["n"],
        }),
      )
      .min(1)
      .meta({
        description: "Flick the key along this path of directions.",
        doc: "Flick the key along this path. It presses the key of the matching flick segment (SPEC §11.1).",
        examples: [["n"], ["ne", "s"]],
        invalidExamples: [{ json: [], error: "a flick path has at least one direction" }],
        spec: ["SPEC.md §15", "SPEC.md §11.1"],
      })
      .optional(),
    longPress: z
      .int()
      .min(0)
      .max(999)
      .meta({
        description: "Long-press the key and choose this item, 0 to 999. 0 is the default choice.",
        doc: "Long-press the key and choose an item of its `longPressKeyIds`. `0` means the default choice (`longPressDefaultKeyId`).",
        examples: [0, 2],
        invalidExamples: [
          { json: -1, error: "the choice is 0 or more" },
          { json: 1.5, error: "the choice is an integer" },
          { json: 1000, error: "at most 999" },
        ],
        spec: ["SPEC.md §15"],
      })
      .optional(),
    tapCount: z
      .int()
      .min(2)
      .max(999)
      .meta({
        description: "Tap the key this many times quickly, 2 to 999.",
        doc: "Tap the key this many times in quick succession (at least 2), which presses the matching item of its `multiTapKeyIds`.",
        examples: [2, 3],
        invalidExamples: [
          { json: 1, error: "a multi-tap is at least 2 taps; one tap is a plain keystroke" },
          { json: 1000, error: "at most 999" },
        ],
        spec: ["SPEC.md §15"],
      })
      .optional(),
  })
  .refine((press) => ["flick", "longPress", "tapCount"].filter((k) => has(press, k)).length <= 1, {
    error: "at most one of flick, longPress, tapCount",
  })
  .meta({
    id: "KeyPress",
    description: "Press a Key (CLDR keystroke), with at most one gesture: flick, longPress or tapCount.",
    doc: "A CLDR keystroke: press the Key `key`, plainly or with at most one gesture (`flick`, `longPress` or `tapCount`).",
    examples: [{ key: "a" }, { key: "e", longPress: 0 }, { key: "shift", tapCount: 2 }],
    invalidExamples: [
      { json: { key: "e", longPress: 0, tapCount: 2 }, error: "at most one of flick, longPress, tapCount" },
      { json: { key: "e", flick: ["n"], longPress: 1 }, error: "at most one of flick, longPress, tapCount" },
    ],
    spec: ["SPEC.md §15"],
    not: {
      anyOf: [
        { required: ["flick", "longPress"] },
        { required: ["flick", "tapCount"] },
        { required: ["longPress", "tapCount"] },
      ],
    },
  });

const PositionPress = z
  .strictObject({
    position: PositionId.meta({
      description: "The hardware position pressed.",
      doc: "The physical key pressed, a PositionId of `positions`.",
      examples: ["KeyA", "Backspace"],
      spec: ["SPEC.md §15"],
    }),
    modifiers: unique(
      z.array(
        ModifierComponent.meta({
          description: "A held modifier by side (shiftL, shiftR, ctrlL, ctrlR, altL, altR, where shift, ctrl and alt mean the left key) or a custom held one.",
          examples: ["shiftR", "altR", "ctrl"],
        }),
      ),
    )
      .meta({
        description:
          "Held modifiers by side (shiftL, shiftR, ctrlL, ctrlR, altL, altR, where shift, ctrl and alt mean the left key) and custom held components.",
        doc: "The modifiers held during the press. Held modifiers name a side: `shiftL`, `shiftR`, `ctrlL`, `ctrlR`, `altL`, `altR`, or a custom `held` component; `shift`, `ctrl` and `alt` mean the left key. `shiftL`/`shiftR` exist only here, for `bidiMarksOnShiftBackspace`. Each component is listed once.",
        examples: [["shift"], ["ctrlR", "altR"], ["shiftR"]],
        invalidExamples: [{ json: ["shift", "shift"], error: "each modifier is listed once" }],
        spec: ["SPEC.md §15"],
      })
      .optional(),
    locks: unique(
      z.array(
        ModifierComponent.meta({ description: "A lock that is on: caps or a custom lock component.", examples: ["caps", "kana"] }),
      ),
    )
      .meta({
        description: "The locks that are on during the press: caps and custom lock components.",
        doc: "The locks that are on during this press: `caps` and custom `lock` components, each listed once. Each keystroke states its own locks: a lock is not carried from one step to the next, so a test that turns Caps Lock on for several keys lists `caps` on every one of them. A keystroke without `locks` is typed with every lock off.",
        examples: [["caps"]],
        invalidExamples: [{ json: "caps", error: "locks is an array" }],
        spec: ["SPEC.md §15"],
      })
      .optional(),
  })
  .meta({
    id: "PositionPress",
    description: "Press a hardware position with these modifiers held and these locks on (kbl extension).",
    doc: "A kbl extension of CLDR's tests: press the physical key `position` with `modifiers` held and `locks` on, resolved as SPEC §14.1 says.",
    examples: [{ position: "KeyA" }, { position: "KeyE", modifiers: ["ctrlR", "altR"] }, { position: "KeyA", locks: ["caps"] }],
    invalidExamples: [{ json: { position: "KeyA", key: "a" }, error: "a keystroke names a key or a position, not both" }],
    spec: ["SPEC.md §15"],
  });

const KeystrokeStep = z
  .strictObject({
    keystroke: z.xor([KeyPress, PositionPress]).meta({
      description: "A CLDR key press with an optional gesture, or a hardware position press.",
      doc: "Either a CLDR key press `{\"key\": KeyId, …}` with at most one gesture, or a hardware press `{\"position\": PositionId, …}`, never both.",
      examples: [{ key: "a" }, { position: "KeyA", modifiers: ["shift"] }],
      invalidExamples: [{ json: { key: "a", position: "KeyA" }, error: "a keystroke names a key or a position, not both" }],
      spec: ["SPEC.md §15"],
    }),
  })
  .meta({
    id: "KeystrokeStep",
    description: "A keystroke step: press a Key or a hardware position.",
    doc: "A test step that presses a key: a CLDR keystroke or a hardware position press.",
    examples: [{ keystroke: { key: "a" } }, { keystroke: { position: "KeyQ" } }],
    invalidExamples: [{ json: { keystroke: "a" }, error: "a keystroke is an object" }],
    spec: ["SPEC.md §15"],
  });

const Test = z
  .strictObject({
    name: z.string().meta({
      description: "The test's name.",
      doc: "The name of the test.",
      examples: ["acute on e"],
      spec: ["SPEC.md §15"],
    }),
    startContext: Text.meta({
      description: "The text before the insertion point when the test starts.",
      doc: "The text before the insertion point when the test starts. `check` steps include it. Default: empty.",
      examples: ["ab"],
      spec: ["SPEC.md §15"],
    }).optional(),
    steps: z
      .array(
        z
          .xor([
            KeystrokeStep,
            z
              .strictObject({
                emit: Text.meta({
                  description: "The text input as if a key produced it.",
                  doc: "Text that enters the dead-key machine and the transforms as if a key had produced it (CLDR `emit`).",
                  examples: ["é"],
                }),
              })
              .meta({ description: "Input this text as if a key produced it (CLDR emit).", examples: [{ emit: "é" }] }),
            z
              .strictObject({
                backspace: z.literal(true).meta({
                  description: "Always true.",
                  doc: "Always `true`: the step is the backspace action (SPEC §14.3), which runs `transforms.backspace` or deletes the last character.",
                  examples: [true],
                  invalidExamples: [{ json: false, error: "backspace is always true" }],
                }),
              })
              .meta({ description: "The backspace action (SPEC §14.3).", examples: [{ backspace: true }] }),
            z
              .strictObject({
                check: Text.meta({
                  description: "The text that must be before the insertion point.",
                  doc: "The text that must now be before the insertion point, including `startContext`.",
                  examples: ["é"],
                }),
              })
              .meta({
                description: "Check that the text before the insertion point (with startContext) equals this.",
                examples: [{ check: "é" }],
              }),
          ])
          .meta({
            id: "TestStep",
            description: "One test step (SPEC §15): a keystroke, emit, backspace or check.",
            doc: "One step of a test: `{\"keystroke\": …}` presses a key, `{\"emit\": text}` inputs text as if a key produced it, `{\"backspace\": true}` is the backspace action, and `{\"check\": text}` checks that the text before the insertion point (including `startContext`) equals `text`.",
            examples: [{ keystroke: { key: "a" } }, { emit: "a" }, { backspace: true }, { check: "á" }],
            invalidExamples: [
              { json: { backspace: false }, error: "backspace is always true" },
              { json: { emit: "a", check: "a" }, error: "a step does one thing" },
            ],
            spec: ["SPEC.md §15"],
          }),
      )
      .meta({
        description: "The steps, in order, with cumulative effect.",
        doc: "The steps of the test, run in order with cumulative effect. Each test starts fresh.",
        examples: [[{ keystroke: { key: "acute" } }, { keystroke: { key: "e" } }, { check: "é" }]],
        spec: ["SPEC.md §15"],
      }),
    cldrSpecial: cldrSpecial("this test").optional(),
  })
  .meta({
    id: "Test",
    description: "A test (CLDR test): a name, a start context and steps.",
    doc: "One test: from `startContext`, run `steps` in order. Tests are independent of each other.",
    examples: [{ name: "acute on e", steps: [{ keystroke: { position: "Quote" } }, { keystroke: { position: "KeyE" } }, { check: "é" }] }],
    invalidExamples: [{ json: { name: "empty" }, error: "a test needs steps" }],
    spec: ["SPEC.md §15"],
  });

const TestSuite = z
  .strictObject({
    name: z.string().meta({
      description: "The suite's name.",
      doc: "The name of the suite.",
      examples: ["dead keys"],
      spec: ["SPEC.md §15"],
    }),
    tests: z.array(Test).min(1).meta({
      description: "The suite's tests, at least one.",
      doc: "The tests of the suite, each independent.",
      examples: [[{ name: "a", steps: [{ keystroke: { key: "a" } }, { check: "a" }] }]],
      invalidExamples: [{ json: [], error: "a suite has at least one test" }],
      spec: ["SPEC.md §15"],
    }),
    cldrSpecial: cldrSpecial("this suite").optional(),
  })
  .meta({
    id: "TestSuite",
    description: "A test suite (CLDR tests): a name and its tests.",
    doc: "A named group of tests (CLDR `tests`).",
    examples: [{ name: "letters", tests: [{ name: "a", steps: [{ keystroke: { key: "a" } }, { check: "a" }] }] }],
    invalidExamples: [{ json: { name: "letters", tests: [] }, error: "a suite has at least one test" }],
    spec: ["SPEC.md §15"],
  });

const Tests = z
  .strictObject({
    info: z
      .strictObject({
        name: z.string().meta({
          description: "The test file's name.",
          doc: "The name of the test file (CLDR `info/@name`). Required.",
          examples: ["French AZERTY tests"],
          spec: ["SPEC.md §15"],
        }),
        author: Text.meta({
          description: "The test file's author.",
          doc: "Who wrote the tests (CLDR `info/@author`).",
          examples: ["Ana Silva"],
          spec: ["SPEC.md §15"],
        }).optional(),
        keyboard: z
          .string()
          .meta({
            description: "The file name of the tested keyboard (CLDR info/@keyboard).",
            doc: "The file name of the keyboard the tests were written for (CLDR `info/@keyboard`). It is informative, since the tests are held in the file they test.",
            examples: ["fr-t-k0-azerty.xml"],
            spec: ["SPEC.md §15"],
          })
          .optional(),
      })
      .meta({
        description: "Test file information (CLDR info): name, author and tested keyboard.",
        doc: "Information about the test file (CLDR `info`): `name` (required), `author`, `keyboard`.",
        examples: [{ name: "French AZERTY tests", author: "Ana Silva" }],
        invalidExamples: [{ json: { author: "Ana Silva" }, error: "info needs a name" }],
        spec: ["SPEC.md §15"],
      }),
    repertoires: z
      .array(
        z
          .strictObject({
            name: z.string().meta({
              description: "The repertoire test's name.",
              doc: "The name of the repertoire test.",
              examples: ["French letters"],
              spec: ["SPEC.md §15"],
            }),
            chars: z.string().meta({
              description: "A UnicodeSet in CLDR test syntax, verbatim (\\uXXXX escapes, not \\u{…}).",
              doc: "The characters that must be typeable, a UnicodeSet in CLDR's test syntax, kept verbatim. Note that it uses `\\uXXXX` escapes, not the `\\u{…}` of Patterns.",
              examples: ["[a-z àâæçéèêëîïôœùûüÿ]", "[\\u00E9\\u00E8]"],
              spec: ["SPEC.md §15"],
            }),
            type: z
              .enum(["default", "simple", "gesture", "flick", "longPress", "multiTap", "hardware"])
              .meta({
                description: "How the characters must be typeable: default, simple, gesture, flick, longPress, multiTap or hardware.",
                doc: "By which means every character of `chars` must be typeable (CLDR): `default`, `simple`, `gesture`, `flick`, `longPress`, `multiTap` or `hardware`.",
                examples: ["default", "longPress"],
                invalidExamples: [{ json: "touch", error: "the types are default, simple, gesture, flick, longPress, multiTap and hardware" }],
                spec: ["SPEC.md §15"],
              })
              .optional(),
          })
          .meta({
            id: "Repertoire",
            description: "A repertoire test (CLDR repertoire): a set of characters that must be typeable.",
            doc: "A repertoire test: every character of `chars` can be typed by the means `type` names.",
            examples: [{ name: "French letters", chars: "[a-z àâæçéèêëîïôœùûüÿ]" }],
            invalidExamples: [{ json: { name: "letters" }, error: "a repertoire needs chars" }],
            spec: ["SPEC.md §15"],
          }),
      )
      .meta({
        description: "The repertoire tests.",
        doc: "The file's repertoire tests.",
        examples: [[{ name: "French letters", chars: "[a-z àâæçéèêëîïôœùûüÿ]", type: "default" }]],
        spec: ["SPEC.md §15"],
      })
      .optional(),
    suites: z
      .array(TestSuite)
      .meta({
        description: "The test suites.",
        doc: "The file's test suites.",
        examples: [[{ name: "letters", tests: [{ name: "a", steps: [{ keystroke: { key: "a" } }, { check: "a" }] }] }]],
        spec: ["SPEC.md §15"],
      })
      .optional(),
    cldrSpecial: cldrSpecial("this test file").optional(),
  })
  .meta({
    id: "TestFile",
    description: "A test file (SPEC §15): a CLDR keyboard test file held in the layout, plus hardware keystrokes.",
    doc: "A CLDR keyboard test file, held in the file it tests and extended with hardware keystrokes: `info`, `repertoires` and `suites`. `coverage/cldr-keyboard3.md` §3.7 says how a key-id keystroke, `startContext`, `emit` and `check` apply on a hardware target. Outputs without tests report `general.testsDropped`.",
    examples: [{ info: { name: "smoke" }, suites: [{ name: "letters", tests: [{ name: "a", steps: [{ keystroke: { position: "KeyA" } }, { check: "a" }] }] }] }],
    invalidExamples: [{ json: { suites: [] }, error: "a test file needs info" }],
    spec: ["SPEC.md §15"],
  });

/** The VK forms of SPEC §16.1, for documentation: a name of targets/windows-vk-names.tsv or a hex value. */
const vkDoc =
  "A virtual key: a name of `targets/windows-vk-names.tsv` without the `VK_` prefix (any case, at most 32 characters, `0`–`9` and `A`–`Z` for the digit and letter keys, D96) or `0xNN` (two hex digits).";

/**
 * A VK of SPEC §16.1: a name of 1–32 letters, digits and underscores that does not start with `VK_` (any case), or
 * `0xNN`. Written without lookahead, since tools match it with RE2: a first character other than V, or V and a
 * second character other than K, or VK and a third character other than `_`.
 */
const vkPattern =
  /^([A-UW-Za-uw-z0-9_][A-Za-z0-9_]{0,31}|[Vv]([A-JL-Za-jl-z0-9_][A-Za-z0-9_]{0,30})?|[Vv][Kk]([A-Za-z0-9][A-Za-z0-9_]{0,29})?|0[xX][0-9A-Fa-f]{2})$/u;

/** Documentation of the carried NLS and dispatcher data (targets/windows.md §11): kept as read, never built. */
const carriedDoc = (what: string, kind: string) =>
  `Part of ${what}, which is **carried, not compiled**: the format keeps it so that nothing is lost, \`yakbd pin\` keeps it, and a build does not emit it (\`${kind}\`). The value is kept as written, and this repository's documents give it no further meaning.`;

/** Eight VK_FPARAM entries of zeros, the shape of NLSFEProc and NLSFEProcAlt. */
const vkFParamsExample = Array.from({ length: 8 }, () => ({ index: 0, param: 0 }));
const vkFExample = {
  vk: "CAPITAL",
  procType: 1,
  procCurrent: 0,
  procSwitch: 0,
  proc: vkFParamsExample,
  procAlt: vkFParamsExample,
};

/** One VK_FPARAM entry (NLSFEProcIndex, NLSFEProcParam) of NLSFEProc or NLSFEProcAlt. */
const vkFParam = (array: string) =>
  z
    .strictObject({
      index: z
        .int()
        .min(0)
        .max(15)
        .meta({
          description: `NLSFEProcIndex (0–15) of one VK_FPARAM entry of ${array}.`,
          doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
          examples: [0, 15],
          invalidExamples: [
            { json: 16, error: "NLSFEProcIndex is 0 to 15" },
            { json: -1, error: "NLSFEProcIndex is not negative" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §11"],
        }),
      param: z
        .int()
        .min(0)
        .max(4294967295)
        .meta({
          description: `NLSFEProcParam (an unsigned 32-bit integer) of one VK_FPARAM entry of ${array}.`,
          doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
          examples: [0, 4294967295],
          invalidExamples: [
            { json: -1, error: "NLSFEProcParam is not negative" },
            { json: 4294967296, error: "NLSFEProcParam fits 32 bits" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §11"],
        }),
    })
    .meta({ description: `One VK_FPARAM entry of ${array}: NLSFEProcIndex and NLSFEProcParam.` });

const TargetsWindowsModifiers = z
  .strictObject({
    bits: z
      .array(
        z
          .strictObject({
            vk: z
              .string()
              .regex(vkPattern)
              .meta({
                knownValues: "windowsVk",
                description: "Virtual key that sets this bit, a VK name without VK_ or 0xNN (SPEC §16.1).",
                doc: `${vkDoc} \`SHIFT\`, \`CONTROL\` and \`MENU\` for the three standard bits. For a custom modifier, the VK of its first position (\`keys.<p>.vk\`), which has no default: without it the build reports \`windows.modifierUnmapped\`.`,
                examples: ["SHIFT", "MENU", "OEM_8"],
                invalidExamples: [
                  { json: "OEM-8", error: "a VK name has only letters, digits and underscores" },
                  { json: "VK_SHIFT", error: "a VK name is written without the VK_ prefix: SHIFT" },
                  { json: "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFG", error: "a VK name has at most 32 characters" },
                ],
                spec: ["SPEC.md §16.1", "targets/windows.md §4"],
              }),
            bit: z.literal([1, 2, 4, 8, 16, 32, 64, 128]).meta({
              description: "The modifier bit this VK sets: one of 1, 2, 4, 8, 16, 32, 64, 128 (rule modifierBits).",
              doc: "The bit of the shift state the key sets. Rule `modifierBits` gives `SHIFT` 1, `CONTROL` 2 and `MENU` 4, then each custom modifier of `kind: held`, in ascending name order, the next of 8, 16, 32 and 128 (hex 08, 10, 20, 80). A fifth custom modifier has no bit (`windows.modifierUnmapped`). An imported DLL keeps its bits as read, and its bit 64 (hex 40), which has no name of its own, becomes a component `bit40`.",
              examples: [1, 8, 16],
              invalidExamples: [
                { json: 3, error: "a modifier bit is a single power of two from 1 to 128" },
                { json: 256, error: "the highest modifier bit is 128" },
              ],
              spec: ["targets/windows.md §4", "coverage/windows.md §3"],
            }),
            component: z
              .string()
              .regex(/^[A-Za-z][A-Za-z0-9]{0,31}$/u)
              .meta({
                description: "The modifier component this bit stands for: shift, ctrl, alt or a custom modifier name.",
                doc: "The component of the general data (SPEC §7) that the bit represents: `shift`, `ctrl` or `alt` for the standard bits, otherwise the name of a `customModifiers` entry of `kind: held`. The DLL importer names custom bits after the bit (`kana`, `roya`, `loya`, `grpSelTap`, `bit40`).",
                examples: ["shift", "kana", "level3"],
                invalidExamples: [
                  { json: "level-3", error: "a component name has only letters and digits" },
                  { json: "3rdLevel", error: "a component name starts with a letter" },
                ],
                spec: ["targets/windows.md §4", "coverage/windows.md §11"],
              }),
          })
          .meta({ description: "One VK_TO_BIT entry: a modifier key's VK, its bit and the component it stands for." }),
      )
      .min(1)
      .meta({
        description: "The VK_TO_BIT entries in order: which virtual key sets which modifier bit (rule modifierBits).",
        doc: "Pins the `VK_TO_BIT` table. Default (rule `modifierBits`): `SHIFT`→1 (`shift`), `CONTROL`→2 (`ctrl`), `MENU`→4 (`alt`), then one entry per custom modifier of `kind: held` in ascending name order with the bits 8, 16, 32, 128. A custom `lock` is not listed here; the Kana lock is `kanaLockComponent`. The `.klc` importer and the DLL importer pin the table as read. A DLL entry with no bit or with several bits is dropped (`dll.unreachableData`, `dll.modifierDropped`).",
        examples: [
          [
            { vk: "SHIFT", bit: 1, component: "shift" },
            { vk: "CONTROL", bit: 2, component: "ctrl" },
            { vk: "MENU", bit: 4, component: "alt" },
          ],
          [
            { vk: "SHIFT", bit: 1, component: "shift" },
            { vk: "CONTROL", bit: 2, component: "ctrl" },
            { vk: "MENU", bit: 4, component: "alt" },
            { vk: "KANA", bit: 8, component: "kana" },
            { vk: "OEM_8", bit: 16, component: "level3" },
          ],
        ],
        invalidExamples: [
          { json: [], error: "bits, when present, has at least one entry" },
          { json: [{ vk: "SHIFT", bit: 1 }], error: "every entry names its component" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §4", "coverage/windows.md §3"],
      })
      .optional(),
    modNumber: z
      .array(
        z
          .xor([
            z
              .int()
              .min(0)
              .max(14)
              .meta({ description: "The column (0–14) of the character tables that this bit combination selects." }),
            z.null().meta({ description: "SHFT_INVALID: this bit combination selects no column." }),
          ])
          .meta({ description: "The column of one bit combination, or null when it selects none (SHFT_INVALID)." }),
      )
      .min(1)
      .max(256)
      .meta({
        description: "ModNumber: the column for each bit combination (the array index); null means SHFT_INVALID (rule modNumber).",
        doc: "Index *s* is the bit combination (the OR of the bits of `bits`). The value is the column of the character tables it selects, or `null` (`SHFT_INVALID`). The length is `wMaxModBits` + 1. Several combinations may share a column. Default (rule `modNumber`): the distinct states of the hardware layers' modifier sets (sets with `caps` or a lock left out) in ascending order, one column each; an `[\"other\"]` layer gets one more column for the states still invalid. A state with Alt (4) but not Ctrl (2) is never reached (`windows.altOnlyLayer`). More than 15 columns is `windows.tooManyColumns`. A pinned entry is kept as written. A state of the layers that the pin does not list (past its end, or `null`) gets a new column after the pinned ones, in ascending state order, so a new layer needs no edit here (D299, `targets/windows.md` §4).",
        examples: [
          [0, 1, null, null, null, null, 2, 3],
          [0, 1, 2, null, null, null, 3, 4],
        ],
        invalidExamples: [
          { json: [], error: "modNumber has at least one entry" },
          { json: [0, 1, 15], error: "a column is 0 to 14" },
          { json: [0, 1, "SHFT_INVALID"], error: "an invalid combination is written null" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §4", "coverage/windows.md §3"],
      })
      .optional(),
    kanaLockComponent: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9]{0,31}$/u)
      .meta({
        description: "The custom lock component that is Windows' Kana lock (KANALOK rows).",
        doc: "Names the `customModifiers` entry of `kind: lock` that Windows treats as the Kana lock. Only then can rule `attributes` give a key `KANALOK` (its Kana-lock output equals the Kana column's cell, `windows.kanaLockNotExpressible` otherwise). No default: any custom lock that is not pinned here reports `windows.lockUnmapped`. The DLL importer writes `kanaLock` when the DLL has `KANALOK` rows.",
        examples: ["kanaLock"],
        invalidExamples: [{ json: "kana lock", error: "a component name has only letters and digits" }],
        spec: ["targets/windows.md §4", "targets/windows.md §6", "coverage/windows.md §3"],
      })
      .optional(),
  })
  .meta({
    id: "WindowsModifiers",
    description: "The MODIFIERS table: modifier VKs and bits, and the column of each bit combination (rules modifierBits, modNumber).",
    doc: "Pins how modifier keys become shift states and columns. Absent members come from rules `modifierBits` and `modNumber`, computed from the hardware layers and `customModifiers`. Every use is reported as `windowsDefault.modifierBits` or `windowsDefault.modNumber`.",
    examples: [
      {
        bits: [
          { vk: "SHIFT", bit: 1, component: "shift" },
          { vk: "CONTROL", bit: 2, component: "ctrl" },
          { vk: "MENU", bit: 4, component: "alt" },
        ],
        modNumber: [0, 1, null, null, null, null, 2, 3],
      },
      {
        bits: [
          { vk: "SHIFT", bit: 1, component: "shift" },
          { vk: "CONTROL", bit: 2, component: "ctrl" },
          { vk: "MENU", bit: 4, component: "alt" },
          { vk: "KANA", bit: 8, component: "kana" },
        ],
        modNumber: [0, 1, 2, null, null, null, 3, null, 4, 5],
        kanaLockComponent: "kanaLock",
      },
    ],
    invalidExamples: [{ json: { modNumbers: [0, 1] }, error: "unknown member: the member is modNumber" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §4", "coverage/windows.md §3"],
  });

/** The row attributes of SPEC §16.1, shared by keys.<p>.attributes and extraRows[].attributes. */
const windowsAttributeDescription =
  "A row attribute: CAPLOK, SGCAPS, CAPLOKALTGR, KANALOK or GRPSELTAP (targets/windows.md §6).";

const TargetsWindowsKeysEntry = z
  .strictObject({
    vk: z
      .string()
      .regex(vkPattern)
      .meta({
        knownValues: "windowsVk",
        description: "The virtual key of the position, a VK name without VK_ or 0xNN (rule vk).",
        doc: `${vkDoc} Default (rule \`vk\`): the VK Table A (\`targets/windows-default-vk.tsv\`) gives the position's name (or its scan code when the name is not in Table A), otherwise none. With \`useTableA: false\`, only this pin gives it. A position with a binding and no VK reports \`windows.vkMissing\`. \`_none_\` (VK \`FF\`) maps the scan code to nothing, for example to remove a Table A row. Windows has one character row per VK: positions with the same VK share the row of the lowest scan code (\`windows.sharedVkRowConflict\`), and the same VK on two positions is \`windows.vkDuplicate\` except in the cases of D38, D59 and D86.`,
        examples: ["OEM_102", "A", "_none_", "0xC1"],
        invalidExamples: [
          { json: "VK-A", error: "a VK name has only letters, digits and underscores" },
          { json: "VK_OEM_1", error: "a VK name is written without the VK_ prefix: OEM_1" },
          { json: "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFG", error: "a VK name has at most 32 characters" },
          { json: "", error: "a VK name has at least one character" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §6"],
      })
      .optional(),
    scanCodeFlags: unique(
      z.array(
        z.enum(["ext", "multiVk", "special", "numpad", "unicode", "injectedVk", "mappedVk", "break"]).meta({
          description:
            "A scan-code flag: ext, multiVk, special, numpad, unicode, injectedVk, mappedVk, break (KBDEXT … KBDBREAK).",
        }),
      ),
    )
      .meta({
        description: "The flags of the position's scan-code entry, each at most once (rule scanCodeFlags).",
        doc: "The flags written with the VK into the scan-code table: `ext` (`KBDEXT`), `multiVk`, `special`, `numpad`, `unicode`, `injectedVk`, `mappedVk`, `break`. Default (rule `scanCodeFlags`, Table A's `flags` column): `ext` for every `E0` scan code and for 36 and 45; `multiVk` for 37, 45 and 46; `numpad` and `special` for the number-pad scan codes 47–49, 4B–4D, 4F–53; nothing else. `unicode`, `injectedVk`, `mappedVk` and `break` are never set by default and are kept for reading DLLs. An empty array pins no flags. With `vk: \"_none_\"` the flags alone are written (an `FF` entry with flags).",
        examples: [[], ["ext"], ["numpad", "special"]],
        invalidExamples: [
          { json: ["EXT"], error: "flag names are lower camel case" },
          { json: ["ext", "ext"], error: "each flag appears at most once" },
          { json: ["extended"], error: "unknown scan-code flag" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §6"],
      })
      .optional(),
    attributes: unique(
      z.array(
        z.enum(["CAPLOK", "SGCAPS", "CAPLOKALTGR", "KANALOK", "GRPSELTAP"]).meta({ description: windowsAttributeDescription }),
      ),
    )
      .meta({
        description: "The attributes of the position's character row, each at most once (rule attributes).",
        doc: "How Caps Lock and the Kana lock act on the position's row. Default (rule `attributes`), by comparing the Caps Lock layers with the layers without Caps Lock: `CAPLOK` when Caps Lock swaps the base and Shift outputs, `SGCAPS` (with its own Caps Lock row for columns 0 and 1) when it gives other outputs, `CAPLOKALTGR` when it swaps the AltGr and Shift+AltGr outputs, and `KANALOK` when the pinned `modifiers.kanaLockComponent` gives the Kana column's output. `GRPSELTAP` is never set by default (it has no general meaning). What no attribute can say is `windows.capsNotExpressible`. A pin wins. Where it contradicts the layers, the build reports `windows.pinOverridesModel`. An empty array pins no attributes.",
        examples: [[], ["CAPLOK"], ["CAPLOK", "CAPLOKALTGR"], ["SGCAPS"]],
        invalidExamples: [
          { json: ["caplok"], error: "attribute names are upper case" },
          { json: ["SGCAPS", "SGCAPS"], error: "each attribute appears at most once" },
          { json: ["ALTGR"], error: "unknown row attribute" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §6", "coverage/windows.md §4"],
      })
      .optional(),
    name: Text.meta({
      description: "The key's name as Windows shows it, such as Esc or Num Enter: the key-name tables of the DLL, .klc KEYNAME.",
      doc: "The key's name as a Windows user interface shows it (`Esc`, `Num Enter`): the key-name tables `pKeyNames` / `pKeyNamesExt` of the layout DLL, `.klc` `KEYNAME` / `KEYNAME_EXT`, at the entry Windows reads for the key (`coverage/windows.md` §2). No default: a position without it has no key name. It names the physical key, and the layers hold what the key types.",
      examples: ["Esc", "Num Enter", "Backspace"],
      spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §2"],
    }).optional(),
  })
  .meta({
    id: "WindowsKey",
    description: "The Windows data of one position: its virtual key, scan-code flags, row attributes and key name.",
    doc: "Each of `vk`, `scanCodeFlags` and `attributes` pins one rule for this position. Absent ones come from those rules. `name` is the key's name in the key-name tables. The position's scan code is `positions.<p>.scanCode`.",
    examples: [
      { vk: "A", attributes: ["CAPLOK"] },
      { vk: "RMENU", scanCodeFlags: ["ext"] },
      { vk: "_none_", scanCodeFlags: ["ext"] },
      { name: "Esc" },
    ],
    invalidExamples: [{ json: { vk: "A", flags: ["ext"] }, error: "unknown member: the member is scanCodeFlags" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §5", "targets/windows.md §6"],
  });

const TargetsWindowsKeys = z.record(PositionId, TargetsWindowsKeysEntry).meta({
  description: "Windows data per position (PositionId → WindowsKey): VK, scan-code flags and row attributes.",
  doc: "Pins the rules `vk`, `scanCodeFlags` and `attributes` per position. Every key must be a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`). Positions not listed take the rules. Table A positions the file does not name are added to the scan-code table by rule `vk` unless `useTableA` is `false`. `yakbd pin` writes an entry for every position in the DLL.",
  examples: [
    {
      KeyA: { vk: "A", attributes: ["CAPLOK"] },
      AltRight: { vk: "RMENU", scanCodeFlags: ["ext"] },
    },
    { KeyY: { vk: "Z" }, KeyZ: { vk: "Y" } },
  ],
  invalidExamples: [
    { json: { "1Key": { vk: "A" } }, error: "a position id starts with a letter" },
    { json: { KeyA: "A" }, error: "each entry is an object with vk, scanCodeFlags or attributes" },
  ],
  spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §6"],
});

const TargetsWindowsTables = z
  .strictObject({
    width: z
      .int()
      .min(1)
      .max(15)
      .meta({
        description: "The number of columns (1–15) of every row of this table.",
        doc: "Every row of the table holds this many cells. Default (rule `tables`): a row's width is one more than its highest non-empty column, and rows of equal width form one table. A pinned table keeps its stated width: a listed row that needs more columns leaves it and goes to a table of the rule after the listed tables, so nothing is cut (D299, `targets/windows.md` §7).",
        examples: [2, 4],
        invalidExamples: [
          { json: 0, error: "a table has at least one column" },
          { json: 16, error: "a table has at most 15 columns" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §7"],
      }),
    rows: z
      .array(
        z
          .xor([
            PositionId.meta({ description: "A position, for the row of its virtual key." }),
            z
              .strictObject({
                vk: z
                  .string()
                  .regex(vkPattern)
                  .meta({
                    knownValues: "windowsVk",
                    description: "The VK of an entry of extraRows, a VK name without VK_ or 0xNN.",
                    doc: `${vkDoc} It names the entry of \`extraRows\` with that \`vk\`.`,
                    examples: ["DECIMAL", "SEPARATOR"],
                    invalidExamples: [{ json: "VK DECIMAL", error: "a VK name has no spaces" }],
                    spec: ["SPEC.md §16.1", "targets/windows.md §7"],
                  }),
              })
              .meta({ description: "The row of an extraRows entry, named by its VK." }),
          ])
          .meta({ description: "One row: a PositionId, or {vk} for a row of extraRows." }),
      )
      .meta({
        description: "The rows of this table in order: a position, or {vk} for a row of extraRows.",
        doc: "Each row is a PositionId (the row of that position's VK) or `{\"vk\"}` (an entry of `extraRows`). Default order (rule `tables`): by scan code (unprefixed, then `E0`, then `E1`, each ascending; number-pad rows at their position's scan code), then the extra rows of that width in file order. A row's dead-character row and SGCAPS row follow it by themselves. Every PositionId must be a position of the file (SPEC §19 item 1). A listed row that gives nothing is kept.",
        examples: [
          ["KeyA", "Space"],
          ["Escape", "KeyQ", { vk: "DECIMAL" }],
        ],
        invalidExamples: [
          { json: ["1Key"], error: "a position id starts with a letter" },
          { json: [{ vk: "DECIMAL", cells: [","] }], error: "a {vk} row only names an extra row; its cells are in extraRows" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §7"],
      }),
  })
  .meta({
    id: "WindowsTable",
    doc: "One entry of a pinned `tables` list. A pinned list is built as listed (D59): each entry is one table, in the listed order, with its stated `width` and its rows in the listed order, even when two entries share a width. Rows the pin leaves out are added after the listed tables by rule `tables` (a row's width is one more than its highest non-empty column). A listed row that needs more than its table's `width` moves to a table of the rule after the listed ones (D299).",
    description: "One character table: its width and its rows in order (rule tables).",
    examples: [
      { width: 2, rows: ["KeyA", "Space"] },
      { width: 1, rows: [{ vk: "DECIMAL" }] },
    ],
    invalidExamples: [{ json: { width: 2 }, error: "a table lists its rows" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §7"],
  });

const TargetsWindowsExtraRows = z
  .strictObject({
    vk: z
      .string()
      .regex(vkPattern)
      .meta({
        knownValues: "windowsVk",
        description: "The VK of this row (a VK name without VK_ or 0xNN), one that no position of the file produces.",
        doc: `${vkDoc} The VK must be one that no position of the file produces. For example, a \`.klc\` import keeps the implied row of NumpadDivide's \`DIVIDE\` here when the file maps that scan code to another VK (\`coverage/windows.md\` §10 item 6). Every extra row is placed in the tables by width, after the positions' rows (rule \`tables\`), or where a pinned \`tables\` lists it as \`{\"vk\"}\`.`,
        examples: ["DECIMAL", "SEPARATOR", "DIVIDE"],
        invalidExamples: [{ json: "VK-DECIMAL", error: "a VK name has only letters, digits and underscores" }],
        spec: ["SPEC.md §16.1", "coverage/windows.md §4", "coverage/windows.md §10"],
      }),
    attributes: unique(
      z.array(
        z.enum(["CAPLOK", "SGCAPS", "CAPLOKALTGR", "KANALOK", "GRPSELTAP"]).meta({ description: windowsAttributeDescription }),
      ),
    )
      .meta({
        description: "The attributes of this row, each at most once. No default (none).",
        doc: "The row attributes, as for `keys.<p>.attributes`, but taken as written: no rule computes them for an extra row. The DLL importer writes them as read. A Caps Lock row of an extra row has no home (`dll.capsCellUnexpressed`).",
        examples: [["CAPLOK"]],
        invalidExamples: [
          { json: ["SGCAPS", "SGCAPS"], error: "each attribute appears at most once" },
          { json: ["capLok"], error: "attribute names are upper case" },
        ],
        spec: ["SPEC.md §16.1", "coverage/windows.md §11"],
      })
      .optional(),
    cells: z
      .array(WinCell)
      .min(1)
      .max(15)
      .meta({
        description: "The row's cells, one per column from column 0 (1–15 cells).",
        doc: "Cell *i* is the output of column *i* (`modifiers.modNumber`): a Text, a CodeUnits value, `{\"deadKey\": id}` or `null` (`WCH_NONE`). Cells are taken as written: no NFC normalisation is applied to them (`settings.normalization`). A dead key must be defined in `deadKeys`.",
        examples: [[","], [".", ",", null, { deadKey: "grave" }], [{ utf16: ["0000"] }]],
        invalidExamples: [
          { json: [], error: "an extra row has at least one cell" },
          { json: [5], error: "a cell is a Text, CodeUnits, a dead key or null" },
          {
            json: ["a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a"],
            error: "a row has at most 15 cells",
          },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §6"],
      }),
  })
  .meta({
    id: "WindowsExtraRow",
    doc: "A row of the character tables for a virtual key that no position produces (no default: none). It joins the table of its width after the position rows, in file order (`targets/windows.md` §7). A `.klc` cannot write one (`klc.notRepresentable`).",
    description: "A character row for a virtual key that no position of the file produces.",
    examples: [{ vk: "DECIMAL", cells: [","] }],
    invalidExamples: [{ json: { vk: "DECIMAL" }, error: "an extra row has cells" }],
    spec: ["SPEC.md §16.1", "coverage/windows.md §4"],
  });

const TargetsWindowsRegistration = z
  .strictObject({
    klid: z
      .string()
      .regex(/^[0-9A-Fa-f]{8}$/u)
      .meta({
        description:
          "A fixed KLID, the layout's key under Keyboard Layouts: 8 hex digits whose low word is langId. When it is absent, the installer allocates one on the machine (targets/windows-install.md §5).",
        doc: "The keyboard layout identifier the installer registers the layout under, 8 hex digits.\n\n- **Absent** (the usual case): no default rule. The installer picks one on the machine at install time, the first free `<high word><langId>` with the high word counting up from `A000`. Nothing is reported or pinned for it, because it cannot be known when the file is built.\n- **Given**: a demand, not a preference. The installer uses exactly this KLID (an existing key with this product's `productCode` is an upgrade) and refuses when the key exists for another product. Fixed values collide on machines that already use them, so most files leave it out.\n- Its low word must equal `langId`. Otherwise the build fails with `windows.registrationInvalid` (a cross-field check, not a schema rule). A high word in `A000`–`AFFF` is the recommended range.",
        examples: ["A0010438", "A0000C00"],
        invalidExamples: [
          { json: "0438", error: "A KLID is 8 hex digits, not a LANGID of 4." },
          { json: "0xA0010438", error: "Written without a 0x prefix: exactly 8 hex digits." },
        ],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §5"],
      })
      .optional(),
    langId: z
      .string()
      .regex(/^[0-9A-Fa-f]{4}$/u)
      .meta({
        description:
          "The LANGID the layout is filed under, 4 hex digits: the KLID's low word and the language of the enabling call. No default: a build without it fails (windows.langIdMissing).",
        doc: "The Windows language identifier the layout belongs to, 4 hex digits without a prefix. It becomes the low word of the KLID and the language part of the `<LLLL>:<KLID>` string the installer enables.\n\n- **No default rule** (D30). Without it (D284), an installer chooses the LANGID when the layout is installed: a LANGID given on its command line, else the installing user's current keyboard language (`targets/windows-install.md` §6.1). In that case `validate` reports the warning `windows.langIdMissing` (`error` in `onLoss` makes it fail), `pin` accepts the file, and the strings use the key `0000`. Only a bare DLL build (`yakbd compile -target windows`) fails with `windows.langIdMissing` (D321).\n- Known values with their names: the list `windowsLangId` (`reference/known-values.md`), from Microsoft's [MS-LCID].\n- **Choosing one**: the language the layout's users type, which is usually the language of `metadata.id`. Find it in the list by its language tag (`fo-FO` → `0438`, `da-DK` → `0406`). The file alone often does not say which language is meant (an import of a Danish layout may become a Faroese one), so a tool or a language model that edits a file takes the language the person names for the layout (\"US English\" → `0409`), never one inferred from the letters or the file. When the person names none, it asks, or leaves `langId` out and says that an installer then uses the keyboard language the user has switched to when installing. A DLL import takes it from `-langid`, or from the registry of the machine when that names the DLL under one language. When the registry names it under several, the import warns and lists them (`dll.registrationMissing`), and `-langid auto` takes the lowest of them whose Layout Text is a plain layout name (\"US\", not \"Chinese (Traditional) - US Keyboard\"; D309). A language the list lacks (no LCID) is `0C00` with `localeName`.\n- `0C00` is a language Windows has no LCID for. The layout then also needs `localeName` (the language tag the installer adds to the user's language list) and `customLanguageName`; `install.enableForSignInAndNewUsers` cannot be `true` with it.\n- `1000`, `1400` and the transient LANGIDs (`2000`, `2400`, … `4C00`), which Windows assigns per user, fail the build with `windows.registrationInvalid`.",
        knownValues: "windowsLangId",
        examples: ["0438", "0409", "0C00"],
        invalidExamples: [
          { json: "438", error: "A LANGID is exactly 4 hex digits." },
          { json: "0x0438", error: "Written without a 0x prefix." },
          { json: "fo", error: "A LANGID is a hex number, not a language tag." },
        ],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §6"],
      })
      .optional(),
    layoutId: z
      .string()
      .regex(/^[0-9A-Fa-f]{4}$/u)
      .meta({
        description:
          "A fixed Layout Id registry value, 4 hex digits (0001–0FFF). When it is absent, the installer picks a free id from 00FF down to 00C0 on the machine (targets/windows-install.md §5).",
        doc: "The `Layout Id` value written under the layout's KLID. Only 12 bits of it reach the keyboard layout handle.\n\n- **Absent** (the usual case): no default rule. The installer takes the highest id from `00FF` down to `00C0` that no layout of any language uses. Nothing is reported or pinned.\n- **Given**: a demand. The installer uses it unless another KLID of the same LANGID already has it, and then refuses. Most files leave it out.\n- `0000` and values above `0FFF` fail the build with `windows.registrationInvalid`.\n- Upgrade and repair keep the id that was recorded at the first install.",
        examples: ["00C5", "00FF"],
        invalidExamples: [
          { json: "C5", error: "A Layout Id is exactly 4 hex digits." },
          { json: "0x00C5", error: "Written without a 0x prefix." },
        ],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §5"],
      })
      .optional(),
    layoutText: Text.meta({
      description:
        "The Layout Text registry value, the layout's plain name in the registry (rule registration: metadata.name).",
      doc: "The `Layout Text` value of the layout's registry key. **Default** (rule `registration` of `targets/windows.md`, reported as `windowsDefault.registration`): `metadata.name`. It is not the name Windows shows: the input switcher, Settings and the indicator's flyout show string 1000 of the DLL (`strings.layoutName`, by default `metadata.name`), which `Layout Display Name` points at. `Layout Text` is only a fallback, shown when `Layout Display Name` is missing. To rename a layout, change `metadata.name` or `strings.layoutName` (`targets/windows.md` §2.3).",
      examples: ["Faroese (example)", "Reference sample (example)"],
      spec: ["SPEC.md §16.1", "targets/windows.md §9", "targets/windows-install.md §2"],
    }).optional(),
    localeName: z
      .string()
      .meta({
        description:
          "The Layout Locale Name registry value and the language tag enabled for a 0C00 layout (rule registration: strings.localeName).",
        doc: "For a layout of a language without an LCID (`langId` `0C00`): the `Layout Locale Name` value, and the language tag the installer adds to the installing user's language list before it enables the layout under the transient LANGID Windows gives that tag. The installer removes the tag again on uninstall when it added it.\n\n**Default** (rule `registration`, `windowsDefault.registration`): `strings.localeName`. For a layout with an ordinary LANGID it plays no part.",
        examples: ["qaa-Latn"],
        spec: ["SPEC.md §16.1", "targets/windows.md §9", "targets/windows-install.md §6"],
      })
      .optional(),
    customLanguageName: Text.meta({
      description:
        "The Custom Language Name registry value of a 0C00 layout, the language's name (rule registration: the languageName string).",
      doc: "For a layout of a language without an LCID (`langId` `0C00`): the `Custom Language Name` value. The installer also writes `Custom Language Display Name`, which points at string 1100 of the DLL (`strings.languageName`) and has no field.\n\n**Default** (rule `registration`, `windowsDefault.registration`): the `languageName` string.",
      examples: ["Sample language"],
      spec: ["SPEC.md §16.1", "targets/windows.md §9", "targets/windows-install.md §6"],
    }).optional(),
    productCode: z
      .string()
      .regex(/^\{[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}\}$/u)
      .meta({
        description:
          "The product GUID, {XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}: the ownership marker, the key of the uninstall entry and the upgrade identity (rule productCode, targets/windows-install.md §2).",
        doc: "The product's identity on the machine: the `Layout Product Code` value that marks the KLID as this product's, the key of the uninstall entry, and what an installer looks for to upgrade in place.\n\n- **Default** (rule `productCode`, reported as `windowsDefault.productCode`): a name-based UUID (version 5) of a fixed namespace and `<metadata.id> <dllName>` in lower case, written in upper case in braces. Every rebuild of the same file gets the same code, so a new version upgrades the installed one without a pin, and two layouts whose default DLL names collide get different codes.\n- Changing `metadata.id` or `dllName` therefore makes a new product. A file that renames either and wants to keep upgrading the installed layout pins this value first (`yakbd pin` writes it).",
        examples: ["{2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79}", "{706CBB9E-9327-5859-A4F1-8241F5A4002A}"],
        invalidExamples: [
          { json: "2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79", error: "The GUID is written in braces." },
          { json: "{2BC7A0C6F16B5CCE9C634360BD88AF79}", error: "The GUID has hyphens between its 8-4-4-4-12 groups." },
        ],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §8"],
      })
      .optional(),
  })
  .meta({
    id: "WindowsRegistration",
    description:
      "The registry data an installer writes for the layout: LANGID, KLID, Layout Id, names and product code (rule registration; targets/windows-install.md §2).",
    doc: "What the installer writes under the layout's key in the registry. Every member is optional: without `langId` an installer chooses the LANGID on the machine (D284), `validate` warns (`windows.langIdMissing`) and only a bare DLL build fails with it (D321). `klid` and `layoutId` are normally left out and chosen on the machine at install time. `layoutText`, `localeName` and `customLanguageName` come from rule `registration`, and `productCode` from rule `productCode`. `localeName` and `customLanguageName` matter only for a `langId` of `0C00`.\n\nThe build checks the combination and fails with `windows.registrationInvalid` for a `klid` whose low word is not `langId` (or a `klid` without `langId`), a `layoutId` of `0000` or above `0FFF`, and a reserved or transient `langId`. `Layout File` and `Layout Display Name` follow from `dllName` and have no field. None of these values is part of the DLL itself.",
    examples: [
      { langId: "0438" },
      { langId: "0438", layoutText: "Faroese (example)", productCode: "{2BC7A0C6-F16B-5CCE-9C63-4360BD88AF79}" },
      {
        langId: "0C00",
        klid: "A0000C00",
        layoutId: "00C5",
        layoutText: "Sample language (example)",
        localeName: "qaa-Latn",
        customLanguageName: "Sample language",
      },
    ],
    invalidExamples: [
      { json: { langId: "0438", layoutName: "Faroese" }, error: "Unknown member: the DLL's names are in strings, the registry's in layoutText." },
    ],
    spec: ["SPEC.md §16.1", "targets/windows.md §9", "targets/windows-install.md §2", "coverage/windows.md §8"],
  });

const TargetsWindowsInstall = z
  .strictObject({
    enableForUser: z
      .boolean()
      .meta({
        description: "Add the layout to the installing user's input list (rule enableForUser, default true).",
        doc: "Whether the installer, after registering the layout, adds it to the input list of the user who runs the installer, in that user's own session. **Default** `true` (rule `enableForUser`, reported as `windowsDefault.enableForUser`): the person who installs a layout wants to type with it.\n\nOnly that user: other existing accounts are never changed, and the layout never becomes the default input method. `false` installs the layout so that users add it themselves in Settings. A failed enabling keeps the installed layout and ends the run with a result of its own. A tool may let the person running the installer override this value.",
        examples: [true, false],
        invalidExamples: [{ json: "true", error: "A boolean, not a string." }],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §7"],
      })
      .optional(),
    enableForSignInAndNewUsers: z
      .boolean()
      .meta({
        description:
          "Also add the layout to the sign-in screen and to accounts created later (rule enableForSignInAndNewUsers, default false; targets/windows-install.md §7.1).",
        doc: "Whether the installer also puts the layout on the sign-in screen and into the profile that new accounts are made from. **Default** `false` (rule `enableForSignInAndNewUsers`, reported as `windowsDefault.enableForSignInAndNewUsers`): a layout that fails to load on the sign-in screen is risky, so this is opt-in.\n\n- Independent of `enableForUser`, except that a language those profiles lack must be taken from a user who has it.\n- `true` with `registration.langId` `0C00` fails the build (`windows.registrationInvalid`): a transient LANGID is per user.\n- Not applied on ARM64 machines. The run says so and records the option as off.\n- The field decides a fresh install only. Upgrade and repair keep the recorded state unless a run-time override says otherwise. Uninstall always removes the layout from these places.",
        examples: [false, true],
        invalidExamples: [{ json: "yes", error: "A boolean, not a string." }],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §7.1", "targets/windows-install.md §9"],
      })
      .optional(),
    productName: Text.meta({
      description: "Display name of the uninstall entry (rule uninstallEntry: metadata.name).",
      doc: "The name the uninstall entry shows in the list of installed programs. **Default** (rule `uninstallEntry`, reported as `windowsDefault.uninstallEntry`): `metadata.name`.",
      examples: ["Faroese (example)", "Reference sample keyboard"],
      spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §8"],
    }).optional(),
    productVersion: z
      .string()
      .min(1)
      .meta({
        description:
          "Version shown in the uninstall entry, free text (rule uninstallEntry: the resolved versionInfo.productVersion).",
        doc: "The version the uninstall entry shows, free text of at least one character. **Default** (rule `uninstallEntry`, `windowsDefault.uninstallEntry`): the resolved `versionInfo.productVersion` of the DLL (`targets/windows.md` §2), a four-part `a.b.c.d`.\n\nAn installer never installs an older version over a newer one of the same product (`registration.productCode`).",
        examples: ["1.0.0.0", "2.1"],
        invalidExamples: [{ json: "", error: "At least one character." }],
        spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §8"],
      })
      .optional(),
    publisher: Text.meta({
      description: "Publisher of the uninstall entry (rule uninstallEntry: metadata.organization; none when that is absent).",
      doc: "The publisher the uninstall entry shows. **Default** (rule `uninstallEntry`, `windowsDefault.uninstallEntry`): `metadata.organization`. When that is absent, the entry has no publisher (never another vendor's name).",
      examples: ["Example Keyboards"],
      spec: ["SPEC.md §16.1", "targets/windows-install.md §2", "targets/windows-install.md §8"],
    }).optional(),
  })
  .meta({
    id: "WindowsInstall",
    description:
      "Installer choices: whom the layout is enabled for, and the uninstall entry's name, version and publisher (targets/windows-install.md).",
    doc: "What an installer built from the file does beyond registering the layout. Every member is optional and has a default rule: `enableForUser` (`true`), `enableForSignInAndNewUsers` (`false`), and `uninstallEntry` for `productName`, `productVersion` and `publisher`. Each default used is reported as `windowsDefault.<rule>`, and `yakbd pin` writes them into the file.\n\nThe install itself (files per machine kind, registration, upgrade, repair, uninstall) is installer behaviour, not data: `targets/windows-install.md` §3–§9.",
    examples: [
      {},
      { enableForUser: true, enableForSignInAndNewUsers: false },
      {
        enableForUser: true,
        enableForSignInAndNewUsers: true,
        productName: "Faroese (example)",
        productVersion: "1.2.3.0",
        publisher: "Example Keyboards",
      },
    ],
    invalidExamples: [
      { json: { enableForAllUsers: true }, error: "Unknown member: the option is enableForSignInAndNewUsers." },
    ],
    spec: ["SPEC.md §16.1", "targets/windows-install.md §1", "targets/windows-install.md §2", "coverage/windows.md §8"],
  });

const TargetsWindowsNlsVkToF = z
  .strictObject({
    vk: z
      .string()
      .regex(vkPattern)
      .meta({
        knownValues: "windowsVk",
        description: "The virtual key of this VK_F entry, a VK name without VK_ or 0xNN.",
        doc: `${vkDoc} ${carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled")}`,
        examples: ["CAPITAL"],
        invalidExamples: [{ json: "VK CAPITAL", error: "a VK name has no spaces" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
    procType: z
      .int()
      .min(0)
      .max(2)
      .meta({
        description: "NLSFEProcType of this VK_F entry, 0 to 2.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [0, 1, 2],
        invalidExamples: [{ json: 3, error: "NLSFEProcType is 0 to 2" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
    procCurrent: z
      .int()
      .min(0)
      .max(255)
      .meta({
        description: "NLSFEProcCurrent of this VK_F entry, one byte (0–255).",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [0],
        invalidExamples: [{ json: 256, error: "NLSFEProcCurrent is one byte" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
    procSwitch: z
      .int()
      .min(0)
      .max(255)
      .meta({
        description: "NLSFEProcSwitch of this VK_F entry, one byte (0–255).",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [0],
        invalidExamples: [{ json: 256, error: "NLSFEProcSwitch is one byte" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
    proc: z
      .array(vkFParam("NLSFEProc"))
      .min(8)
      .max(8)
      .meta({
        description: "NLSFEProc: exactly eight VK_FPARAM entries, in order.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [vkFParamsExample],
        invalidExamples: [{ json: vkFParamsExample.slice(0, 7), error: "NLSFEProc has exactly eight entries" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
    procAlt: z
      .array(vkFParam("NLSFEProcAlt"))
      .min(8)
      .max(8)
      .meta({
        description: "NLSFEProcAlt: exactly eight VK_FPARAM entries, in order.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [vkFParamsExample],
        invalidExamples: [
          { json: [...vkFParamsExample, { index: 0, param: 0 }], error: "NLSFEProcAlt has exactly eight entries" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      }),
  })
  .meta({
    id: "WindowsVkF",
    doc: "One `VK_F` entry of `targets.windows.nls` (the `KbdNlsLayerDescriptor` table). The table is filled when a DLL is imported and kept by `pin`, but the build does not emit it (`windows.nlsNotCompiled`).",
    description: "One VK_F entry of the KbdNlsLayerDescriptor table: a VK and its NLSFEProc data.",
    examples: [vkFExample],
    invalidExamples: [{ json: { vk: "CAPITAL", procType: 1 }, error: "a VK_F entry has all of its members" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §11"],
  });

const TargetsWindowsNls = z
  .strictObject({
    oemIdentifier: z
      .int()
      .min(0)
      .max(65535)
      .meta({
        description: "OEMIdentifier of the KbdNlsLayerDescriptor table, 0 to 65535.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [0],
        invalidExamples: [{ json: 65536, error: "OEMIdentifier is 16 bits" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
    layoutInformation: z
      .int()
      .min(0)
      .max(65535)
      .meta({
        description: "LayoutInformation of the KbdNlsLayerDescriptor table, 0 to 65535.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [0],
        invalidExamples: [{ json: -1, error: "LayoutInformation is not negative" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
    vkToF: z
      .array(TargetsWindowsNlsVkToF)
      .meta({
        description: "The VK_F entries of the KbdNlsLayerDescriptor table, in order.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [[vkFExample]],
        invalidExamples: [{ json: [{ vk: "CAPITAL" }], error: "a VK_F entry has all of its members" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
    mouseVKeys: z
      .array(
        z
          .strictObject({
            vk: z
              .string()
              .regex(vkPattern)
              .meta({
                knownValues: "windowsVk",
                description: "The virtual key of this pusMouseVKey entry, a VK name without VK_ or 0xNN.",
                doc: `${vkDoc} ${carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled")}`,
                examples: ["CLEAR"],
                invalidExamples: [{ json: "", error: "a VK name has at least one character" }],
                spec: ["SPEC.md §16.1", "targets/windows.md §11"],
              }),
            flags: unique(
              z.array(
                z
                  .enum(["ext", "multiVk", "special", "numpad"])
                  .meta({ description: "A flag of the entry: ext, multiVk, special or numpad." }),
              ),
            )
              .meta({
                description: "The flags of this pusMouseVKey entry (ext, multiVk, special, numpad), each at most once.",
                doc: `The flags stored with the VK, named as in \`keys.<p>.scanCodeFlags\`. Only these four occur here. ${carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled")}`,
                examples: [[], ["numpad", "special"]],
                invalidExamples: [
                  { json: ["unicode"], error: "only ext, multiVk, special and numpad occur here" },
                  { json: ["ext", "ext"], error: "each flag appears at most once" },
                ],
                spec: ["SPEC.md §16.1", "targets/windows.md §11"],
              })
              .optional(),
          })
          .meta({ description: "One pusMouseVKey entry: a VK and its flags." }),
      )
      .meta({
        description: "The pusMouseVKey entries of the KbdNlsLayerDescriptor table, in order.",
        doc: carriedDoc("`targets.windows.nls`", "windows.nlsNotCompiled"),
        examples: [[], [{ vk: "CLEAR", flags: ["numpad", "special"] }]],
        invalidExamples: [{ json: [{ flags: ["ext"] }], error: "every entry names its vk" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
  })
  .meta({
    id: "WindowsNls",
    description: "The KbdNlsLayerDescriptor table of a layout DLL (export 2): carried, not compiled.",
    doc: "The DLL importer fills this from the table behind the DLL's export 2 (`KbdNlsLayerDescriptor`). A table it cannot read is dropped, and the layout is still imported (`dll.nlsUnreadable`). The format keeps it so that nothing is lost and `yakbd pin` keeps it, but no build emits it: a build of a file with `nls` reports `windows.nlsNotCompiled` (warning). No default: absent means none.",
    examples: [{ oemIdentifier: 0, layoutInformation: 0, vkToF: [vkFExample], mouseVKeys: [] }],
    invalidExamples: [{ json: { vkToF: {} }, error: "vkToF is an array of VK_F entries" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §11", "coverage/windows.md §1", "coverage/windows.md §11"],
  });

const TargetsWindowsDispatcher = z
  .strictObject({
    tables: z
      .array(
        z
          .strictObject({
            dllName: z.string().meta({
              description: "The file name of a layout DLL that this KBDTABLE_DESC entry lists.",
              doc: carriedDoc("`targets.windows.dispatcher`", "windows.dispatcherNotCompiled"),
              examples: ["kblref1.dll"],
              invalidExamples: [{ json: 1, error: "a file name is a string" }],
              spec: ["SPEC.md §16.1", "targets/windows.md §11"],
            }),
            type: z
              .int()
              .min(0)
              .max(4294967295)
              .meta({
                description: "dwType of this KBDTABLE_DESC entry, an unsigned 32-bit integer (compare keyboardType.type).",
                doc: carriedDoc("`targets.windows.dispatcher`", "windows.dispatcherNotCompiled"),
                examples: [4],
                invalidExamples: [
                  { json: -1, error: "dwType is not negative" },
                  { json: 1.5, error: "dwType is an integer" },
                  { json: 4294967296, error: "at most 4294967295" },
                ],
                spec: ["SPEC.md §16.1", "targets/windows.md §11"],
              }),
            subType: z
              .int()
              .min(0)
              .max(4294967295)
              .meta({
                description: "dwSubType of this KBDTABLE_DESC entry, an unsigned 32-bit integer (compare keyboardType.subType).",
                doc: carriedDoc("`targets.windows.dispatcher`", "windows.dispatcherNotCompiled"),
                examples: [0],
                invalidExamples: [
                  { json: "0", error: "dwSubType is a number" },
                  { json: 4294967296, error: "at most 4294967295" },
                ],
                spec: ["SPEC.md §16.1", "targets/windows.md §11"],
              }),
          })
          .meta({ description: "One KBDTABLE_DESC entry: a layout DLL file name with its dwType and dwSubType." }),
      )
      .max(8)
      .meta({
        description: "The KBDTABLE_DESC entries of the dispatcher's multi-table list (at most 8), in order.",
        doc: carriedDoc("`targets.windows.dispatcher`", "windows.dispatcherNotCompiled"),
        examples: [[{ dllName: "kblref1.dll", type: 4, subType: 0 }]],
        invalidExamples: [
          {
            json: Array.from({ length: 9 }, () => ({ dllName: "kblref1.dll", type: 4, subType: 0 })),
            error: "the list has at most 8 entries",
          },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
    realDllFile: z
      .string()
      .meta({
        description: "The file name that the dispatcher's KbdLayerRealDllFile export returns.",
        doc: carriedDoc("`targets.windows.dispatcher`", "windows.dispatcherNotCompiled"),
        examples: ["kblref1.dll"],
        invalidExamples: [{ json: null, error: "a file name is a string" }],
        spec: ["SPEC.md §16.1", "targets/windows.md §11"],
      })
      .optional(),
  })
  .meta({
    id: "WindowsDispatcher",
    description: "Multi-table data of a dispatcher DLL (exports 3, 5, 6): carried, not compiled, and written by hand only.",
    doc: "Only written by hand: a dispatcher DLL's list sits behind code with no public prototype, so the DLL importer cannot read it (`dll.dispatcherNotRead`) and leaves this absent. The format and `yakbd pin` keep it, but no build emits it: a build of a file with `dispatcher` reports `windows.dispatcherNotCompiled` (warning). No default: absent means none.",
    examples: [{ tables: [{ dllName: "kblref1.dll", type: 4, subType: 0 }], realDllFile: "kblref1.dll" }],
    invalidExamples: [{ json: { tables: [{ dllName: "kblref1.dll" }] }, error: "every entry has dllName, type and subType" }],
    spec: ["SPEC.md §16.1", "targets/windows.md §11", "coverage/windows.md §1"],
  });

/** A tiny real .ico (one 16x16 32-bit PNG frame, 109 bytes) for the examples. */
const exampleIco =
  "AAABAAEAEBAAAAEAIABXAAAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAB5JREFUeNpjUFBQ+E8JZgAR5IJRA0YNGDWA2gZQggF+AV9iDkPcnAAAAABJRU5ErkJggg==";

const TargetsWindowsIndicatorIcon = z
  .strictObject({
    ico: z
      .string()
      .regex(/^[A-Za-z0-9+/]+={0,2}$/u)
      .meta({
        description:
          "The bytes of a .ico file, base64 (RFC 4648 §4, no line breaks): the layout's icon in the taskbar's input indicator.",
        doc:
          "The icon file itself, base64-encoded with the standard alphabet and no line breaks, held in the file because a `.kbl.json` file is self-contained (SPEC §1). It must be a `.ico` file Windows can read: its header, at least one frame, and every frame a PNG image or a bitmap. A build or `validate` that cannot read it reports the tool diagnostic `icon.invalid` (error, SPEC §17.1). Windows draws the icon as a square of the small-icon size (16 px at 100 % display scaling, up to 40 px at 250 %) from a frame about twice that size, so the frames 16, 20, 24, 28, 32, 40, 48, 56, 64 and 80 serve every scaling. A missing size is the warning `icon.sizesMissing`, and a frame that is not square is the warning `icon.notSquare` (Windows squeezes it into the square). yakbd makes such a file from a PNG and puts it here: `yakbd icon <image.png> -into <layout.kbl.json>` (`targets/windows.md` §2.2).",
        examples: [exampleIco],
        invalidExamples: [
          { json: "AAABAAEAEBAA AAEAIABXAAAAFgAAAA==", error: "base64 without spaces or line breaks" },
          { json: "data:image/x-icon;base64,AAABAA==", error: "the bare base64 text, not a data URL" },
          { json: "", error: "the icon is not empty" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §2.2"],
      }),
    placement: z
      .enum(["dll", "file"])
      .meta({
        description:
          "Where the installed icon lives: dll (the default) is an icon resource of the layout DLL, and file is a .ico file of its own.",
        doc:
          "Where the icon of an installed layout lives, and so what the registration names (`targets/windows-install.md` §7.2).\n\n" +
          '- `"dll"` (**default** when absent): every build of the layout DLL carries the icon as its first icon resource, and the registration names the DLL in the system folder with index 0. Nothing else is installed. A new icon comes with an upgrade, which replaces a DLL in use only at the next restart.\n' +
          '- `"file"`: the installer writes the icon as a `.ico` file of its own and names that file. The DLL is built without it. A new icon written over that file shows at the next switch to the layout, without a restart.\n\n' +
          "The default is a plain value of the field, not a default rule: nothing is reported as `windowsDefault.<rule>` for it.",
        examples: ["dll", "file"],
        invalidExamples: [
          { json: "exe", error: "the placements are dll and file" },
          { json: "DLL", error: "placements are lower case" },
        ],
        spec: ["SPEC.md §16.1", "targets/windows.md §2.2", "targets/windows-install.md §7.2"],
      })
      .optional(),
  })
  .meta({
    description:
      "The layout's icon in the taskbar's input indicator and the Windows key + Space list. Without it, Windows shows the language's abbreviation.",
    doc:
      "The icon Windows shows for the layout in the taskbar's input indicator and in the Windows key + Space list, in place of the language's abbreviation (`ENG`, `DAN`). An installer registers it for every account it adds the layout to (`targets/windows-install.md` §7.2). Microsoft does not document that registration, so the icon is best effort: measured on Windows 11, it shows after the next sign-in. A bare DLL build carries the icon (placement `dll`) but registers nothing.\n\n" +
      '- `ico` is required, and `placement` defaults to `"dll"`.',
    examples: [{ ico: exampleIco }, { ico: exampleIco, placement: "file" }],
    invalidExamples: [
      { json: { placement: "dll" }, error: "an indicator icon needs its ico data" },
      { json: { png: exampleIco }, error: "an indicator icon has only ico and placement" },
    ],
    spec: ["SPEC.md §16.1", "targets/windows.md §2.2", "targets/windows-install.md §7.2"],
  });


const TargetsWindows =
  z
    .strictObject({
      dllName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]{0,7}$/u)
        .meta({
          description: "The DLL's file name without .dll: a letter, then up to 7 letters, digits or underscores (rule dllName).",
          doc: "Every build has this file name. Default (rule `dllName`): `metadata.id` in lower case with every character outside `a`–`z` and `0`–`9` removed, prefixed with `k` when that is empty or starts with a digit, cut to 8 characters (`pt-t-k0-abnt2` → `pttk0abn`). The installer never overwrites a foreign file of that name. The DLL importer writes the input file's name in lower case when it fits this pattern.",
          examples: ["winref", "kblfo1", "pttk0abn"],
          invalidExamples: [
            { json: "win-ref", error: "only letters, digits and underscores" },
            { json: "1winref", error: "the name starts with a letter" },
            { json: "winreference", error: "at most 8 characters" },
            { json: "winref.dll", error: "the name is written without .dll" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §1"],
        })
        .optional(),
      builds: unique(
        z
          .array(
            z
              .enum(["x86", "x64", "wow64", "arm64x"])
              .meta({ description: "A DLL build: x86, x64, wow64 or arm64x (targets/windows.md §2.1)." }),
          )
          .min(1),
      )
        .meta({
          description: "The DLL builds to make, each one file, each at most once (rule builds).",
          doc: "`x86` (32-bit Windows), `x64` (64-bit processes on x64 Windows), `wow64` (32-bit processes on x64 and ARM64 Windows), `arm64x` (native ARM64 and emulated x64 processes on ARM64 Windows). One installer per platform carries every build and installs the ones the machine needs. Default (rule `builds`): every build the tool can make; the ones it cannot make yet are skipped and listed in `windowsDefault.builds`. A listed build the tool cannot make fails with `windows.architectureUnsupported`, so listing `arm64x` demands ARM64 support and leaving it out of the list makes the installer refuse ARM64 Windows. `x64` or `arm64x` without `wow64` reports `windows.wow64Missing`. `yakbd pin` writes the builds as the tool decided them.",
          examples: [
            ["x86", "x64", "wow64", "arm64x"],
            ["x86", "x64", "wow64"],
          ],
          invalidExamples: [
            { json: [], error: "builds, when present, lists at least one build" },
            { json: ["x64", "x64"], error: "each build appears at most once" },
            { json: ["arm64"], error: "unknown build: a plain ARM64 file is not a build, the build is arm64x" },
            { json: ["X64"], error: "build names are lower case" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §2", "targets/windows.md §2.1", "coverage/windows.md §1"],
        })
        .optional(),
      useTableA: z
        .boolean()
        .meta({
          description:
            "With false, rule vk uses no Table A at all and the file's VKs are exactly its pins (default true; targets/windows.md §5).",
          doc: "With `true` (the default) rule `vk` takes a position's VK from Table A when it has no `keys.<p>.vk` pin, and adds Table A's rows for the scan codes no position uses (Escape, F1, the arrows, …). With `false` (D54) Table A is not used at all: a position's VK is its `keys.<p>.vk` pin or none, and no row is added, so the DLL holds exactly the file's scan codes, and `windows.vkDuplicate` is then not reported (D59). The DLL importer writes `false`. A `.klc` export of such a file reports `klc.notRepresentable` when this changes the tables.",
          examples: [true, false],
          invalidExamples: [{ json: "false", error: "useTableA is a boolean, not a string" }],
          spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §11"],
        })
        .optional(),
      localeFlags: z
        .strictObject({
          altGr: z
            .boolean()
            .meta({
              description: "KLLF_ALTGR: right Alt acts as Ctrl+Alt (rule altGr).",
              doc: "Default (rule `altGr`): `true` when any modifier set of a hardware layer contains `altR`, else `false`. With the flag, a modifier set with `altR` has the state of Ctrl+Alt (6); without it, `altR` is plain Alt and reports `windows.sideModifierWidened`. The `.klc` importer pins `true` when the file has `ATTRIBUTES ALTGR` or a Ctrl+Alt state (D41). A `.klc` export of a Ctrl+Alt column without the flag reports `klc.notRepresentable`.",
              examples: [true, false],
              invalidExamples: [{ json: "true", error: "a flag is a boolean" }],
              spec: ["SPEC.md §16.1", "targets/windows.md §3", "targets/windows.md §4", "coverage/windows.md §2"],
            })
            .optional(),
          shiftLock: z
            .boolean()
            .meta({
              description: "KLLF_SHIFTLOCK: pressing Shift turns Caps Lock off (rule shiftLock).",
              doc: "Default (rule `shiftLock`): `settings.capsLockOffBy == \"shift\"`. The DLL importer pins the flag and also sets `settings.capsLockOffBy: \"shift\"` when it is on.",
              examples: [false, true],
              invalidExamples: [{ json: 1, error: "a flag is a boolean" }],
              spec: ["SPEC.md §16.1", "targets/windows.md §3", "coverage/windows.md §2"],
            })
            .optional(),
          lrmRlm: z
            .boolean()
            .meta({
              description: "KLLF_LRM_RLM: Shift+Backspace types LRM (left Shift) or RLM (right Shift) (rule lrmRlm).",
              doc: "Default (rule `lrmRlm`): `settings.bidiMarksOnShiftBackspace`. With the flag Windows replaces every Shift column of Backspace: left Shift gives U+200E whatever else is held, only the right Shift U+200F, and a pending dead key stays pending. A layer that binds Backspace with Shift to anything else reports `windows.bidiMarksConflict` (the marks win).",
              examples: [false, true],
              invalidExamples: [{ json: "yes", error: "a flag is a boolean" }],
              spec: ["SPEC.md §16.1", "targets/windows.md §3", "coverage/windows.md §2"],
            })
            .optional(),
        })
        .meta({
          description: "The low word of fLocaleFlags: KLLF_ALTGR, KLLF_SHIFTLOCK, KLLF_LRM_RLM (rules altGr, shiftLock, lrmRlm).",
          doc: "Each flag absent here comes from its rule (`altGr`, `shiftLock`, `lrmRlm`), which reads the general data. A pin wins. The DLL importer pins all three as read.",
          examples: [{ altGr: true }, { altGr: true, shiftLock: false, lrmRlm: false }],
          invalidExamples: [{ json: { KLLF_ALTGR: true }, error: "unknown member: the members are altGr, shiftLock, lrmRlm" }],
          spec: ["SPEC.md §16.1", "targets/windows.md §3", "coverage/windows.md §2"],
        })
        .optional(),
      kbdVersion: z
        .int()
        .min(0)
        .max(65535)
        .meta({
          description: "The high word of fLocaleFlags, the version word KBD_VERSION, 0–65535 (rule kbdVersion).",
          doc: "Default (rule `kbdVersion`): `1`, which ligatures (outputs of several units) need. A pinned `0` in a file with multi-unit outputs reports `windows.pinOverridesModel`. A `.klc` cannot hold the version word (`klc.notRepresentable`).",
          examples: [1, 0],
          invalidExamples: [
            { json: 65536, error: "the version word is 16 bits" },
            { json: -1, error: "the version word is not negative" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §3", "coverage/windows.md §2"],
        })
        .optional(),
      keyboardType: z
        .strictObject({
          type: z
            .int()
            .min(0)
            .max(4294967295)
            .meta({
              description: "dwType: the keyboard type the layout reports, an unsigned 32-bit integer.",
              doc: "Written into the DLL's `KBDTABLES` as `dwType`, the keyboard type reported by `GetKeyboardType`. Default (rule `keyboardType`): `0`.",
              knownValues: "windowsKeyboardType",
              examples: [0, 4],
              invalidExamples: [
                { json: -1, error: "dwType is not negative" },
                { json: 4294967296, error: "dwType fits 32 bits" },
              ],
              spec: ["targets/windows.md §3", "coverage/windows.md §2"],
            }),
          subType: z
            .int()
            .min(0)
            .max(4294967295)
            .meta({
              description: "dwSubType: the keyboard subtype the layout reports, an unsigned 32-bit integer.",
              doc: "Written into the DLL's `KBDTABLES` as `dwSubType`, the subtype reported by `GetKeyboardType`. Default (rule `keyboardType`): `0`.",
              examples: [0, 1],
              invalidExamples: [{ json: 0.5, error: "dwSubType is an integer" }],
              spec: ["targets/windows.md §3", "coverage/windows.md §2"],
            }),
        })
        .meta({
          description: "dwType and dwSubType, the keyboard type and subtype the layout reports (rule keyboardType).",
          doc: "Default (rule `keyboardType`): `{\"type\": 0, \"subType\": 0}`. Both members are required when the object is given. The DLL importer does not keep a DLL's values (`dll.keyboardTypeNotTrusted`) unless it is told to. A `.klc` cannot hold them (`klc.notRepresentable`).",
          examples: [
            { type: 0, subType: 0 },
            { type: 4, subType: 0 },
          ],
          invalidExamples: [
            { json: { type: 4 }, error: "subType is required with type" },
            { json: { dwType: 4, dwSubType: 0 }, error: "the members are type and subType" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §3", "coverage/windows.md §2"],
        })
        .optional(),
      modifiers: TargetsWindowsModifiers.optional(),
      keys: TargetsWindowsKeys.optional(),
      scanCodeTableSize: z
        .int()
        .min(1)
        .max(255)
        .meta({
          description: "bMaxVSCtoVK, the number of entries of the unprefixed scan-code table, 1–255 (rule scanCodeTableSize).",
          doc: "Default (rule `scanCodeTableSize`): 127 (`7F`), or one more than the highest unprefixed scan code of the DLL when that is higher. The DLL importer pins the value read.",
          examples: [127, 128],
          invalidExamples: [
            { json: 0, error: "the table has at least one entry" },
            { json: 256, error: "at most 255" },
            { json: "7F", error: "a number, not a hex string" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §5", "coverage/windows.md §6"],
        })
        .optional(),
      tables: z
        .array(TargetsWindowsTables)
        .meta({
          description: "The character tables in order, each with its width and rows (rule tables).",
          doc: "Default (rule `tables`): rows of equal width form one table, tables in ascending width, rows by scan code, then the `extraRows` of that width. A pinned `tables` is built **as listed** (D59): each entry one table, in the listed order and widths, even two tables of one width or widths not ascending, as Windows' own files do. Rows the pin does not list are added by the rule after the listed tables. A listed row that needs more columns than its table moves to a table of the rule after the listed ones (D299). Row order matters to Windows (`VkKeyScanEx`). A `.klc` cannot hold the order (`klc.notRepresentable`).",
          examples: [
            [
              { width: 2, rows: ["Escape", "KeyA", "Space"] },
              { width: 4, rows: ["KeyO"] },
            ],
          ],
          invalidExamples: [
            { json: [{ width: 2 }], error: "a table lists its rows" },
            { json: [{ width: 16, rows: ["KeyA"] }], error: "a table has at most 15 columns" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §7", "coverage/windows.md §4"],
        })
        .optional(),
      extraRows: z
        .array(TargetsWindowsExtraRows)
        .meta({
          description: "Character rows for virtual keys that no position of the file produces (no default: none).",
          doc: "Each entry is one row of the character tables for its `vk`, with its own cells and attributes. The rules compute nothing for it. Absent means none. The `.klc` importer writes an implied MSKLC row here when no position produces its VK, and the DLL importer every row whose VK no scan code gives, in table order. A `.klc` export reports `klc.notRepresentable`.",
          examples: [[{ vk: "DECIMAL", cells: [","] }]],
          invalidExamples: [
            { json: [{ vk: "DECIMAL" }], error: "an extra row has cells" },
            { json: [{ vk: "DECIMAL", cells: [5] }], error: "a cell is a Text, CodeUnits, a dead key or null" },
          ],
          spec: ["SPEC.md §16.1", "coverage/windows.md §4", "coverage/windows.md §10", "coverage/windows.md §11"],
        })
        .optional(),
      deadKeys: z
        .record(
          Id,
          z
            .strictObject({
              character: TextOrUnits.meta({
                description: "The dead character, one UTF-16 unit, written after WCH_DEAD (rule deadCharacter).",
                doc: "The character Windows writes in the dead-character row after a `WCH_DEAD` cell, and the dead character that `pKeyNamesDead` and the `DEADKEY` entries use. Default (rule `deadCharacter`): the dead key's `spacing`. It must be exactly one unit (`windows.deadCharacterInvalid`) and differ from every other dead key's (`windows.deadCharacterCollision`). Both are build checks, not schema rules. It is taken as written, without normalisation. `{\"utf16\": [\"0000\"]}` is a dead character of `0000` (nothing pending).",
                examples: ["´", "`", { utf16: ["0000"] }],
                invalidExamples: [
                  { json: { utf16: [] }, error: "CodeUnits has at least one unit" },
                  { json: 180, error: "a Text or CodeUnits value, not a number" },
                ],
                spec: ["SPEC.md §16.1", "targets/windows.md §8", "coverage/windows.md §5"],
              }).optional(),
            })
            .meta({ description: "The Windows data of one dead key: its dead character." }),
        )
        .meta({
          description: "Windows data per dead key (DeadKeyId → {character}): the dead character of each.",
          doc: "Every key must be a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`). Dead keys not listed take their `spacing` as dead character (rule `deadCharacter`). `yakbd pin` writes an entry for every dead key.",
          examples: [{ grave: { character: "`" } }, { acute: { character: "´" }, doubleAcute: { character: "˝" } }],
          invalidExamples: [
            { json: { grave: "`" }, error: "each entry is an object with character" },
            { json: { grave: { char: "`" } }, error: "unknown member: the member is character" },
            { json: { "dead grave": { character: "`" } }, error: "each key is a DeadKeyId, without spaces" },
          ],
          spec: ["SPEC.md §16.1", "targets/windows.md §8", "coverage/windows.md §5"],
        })
        .optional(),
      strings: z
        .strictObject({
          layoutName: LangIdText.meta({
            description: "String 1000 (the layout name) per LANGID.",
            doc: "Default (rule `strings`): `{ <langId>: metadata.name }` with the LANGID `registration.langId`. Without a LANGID, the key is `0000` (LANG_NEUTRAL) for an installer, which chooses the LANGID at install time, and a bare DLL build fails (`windows.langIdMissing`, D284). `metadata.localizedNames` are not used (`windows.stringLanguageUnmapped`). Written into every build. This is the name Windows shows for the layout in the input switcher (Windows key + Space), the indicator's flyout and Settings. `registration.layoutText` is only a fallback. A new name shows once Windows loads the new DLL: after an upgrade whose installer says a restart is needed, after the restart (`targets/windows.md` §2.3).",
            examples: [{ "0409": "Windows reference example" }, { "0409": "Faroese (example)", "0438": "Føroyskt (dømi)" }],
            invalidExamples: [
              { json: { "409": "Windows reference example" }, error: "a LANGID has four hex digits" },
              { json: { "en-US": "Windows reference example" }, error: "a LANGID is hex, not a language tag" },
            ],
            spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §1"],
          }).optional(),
          languageName: LangIdText.meta({
            description: "String 1100 (the language name) per LANGID.",
            doc: "Default (rule `strings`): `{ <langId>: the language subtag of metadata.id }` (`pt` for `pt-t-k0-abnt2`). For `registration.langId` `0C00` (a language without an LCID) it is also the default of `registration.customLanguageName`.",
            examples: [{ "0409": "English" }, { "0409": "Faroese", "0438": "Føroyskt" }],
            invalidExamples: [{ json: { "0409": 1 }, error: "each value is a Text" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2", "targets/windows.md §9"],
          }).optional(),
          localeName: z.string().meta({
            description: "String 1200, the locale name of the layout.",
            doc: "Default (rule `strings`): `metadata.id` up to its first singleton extension (`-t-`, `-u-`, `-x-`, …): `pt-t-k0-abnt2` → `pt`. For `registration.langId` `0C00` it is also the default of `registration.localeName`. The DLL importer uses it as `metadata.id` when it is a well-formed BCP 47 tag.",
            examples: ["en-US", "pt"],
            invalidExamples: [{ json: 1033, error: "the locale name is a string" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §11"],
          }).optional(),
        })
        .meta({
          description: "The DLL's string resources 1000, 1100 and 1200 (rule strings).",
          doc: "Each member absent here comes from rule `strings`. A pin wins. The DLL importer pins every resource language it reads.",
          examples: [
            {
              layoutName: { "0409": "Windows reference example" },
              languageName: { "0409": "English" },
              localeName: "en-US",
            },
          ],
          invalidExamples: [{ json: { layoutName: "Windows reference example" }, error: "layoutName maps LANGIDs to texts" }],
          spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §1"],
        })
        .optional(),
      versionInfo: z
        .strictObject({
          fileVersion: Version4.meta({
            description: "FileVersion of the version resource, a.b.c.d.",
            doc: "Default (rule `versionInfo`): the first three dot-separated numbers of `metadata.version` followed by `.0` (missing numbers are 0; a part above 65535 or not a number is 0 and reports `windows.versionUnrepresentable`).",
            examples: ["1.4.0.0", "2.0.1.7"],
            invalidExamples: [
              { json: "1.4.0", error: "a version has four parts" },
              { json: "v1.4.0.0", error: "a version has only digits and dots" },
            ],
            spec: ["SPEC.md §16.1", "targets/windows.md §2"],
          }).optional(),
          productVersion: Version4.meta({
            description: "ProductVersion of the version resource, a.b.c.d.",
            doc: "Default (rule `versionInfo`): the same value as `fileVersion`'s default, from `metadata.version`.",
            examples: ["1.4.0.0"],
            invalidExamples: [{ json: "1.4.0.0.0", error: "a version has four parts" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2"],
          }).optional(),
          companyName: Text.meta({
            description: "CompanyName of the version resource: who makes this file.",
            doc: "Default (rule `versionInfo`): `metadata.organization`, absent when that is absent, and never another vendor's name. The DLL importer does not keep a DLL's CompanyName here but in `metadata.attribution` (D58), so a rebuilt file does not name the original vendor as its maker.",
            examples: ["The YAKBD contributors"],
            invalidExamples: [{ json: 42, error: "a Text is a string" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §11"],
          }).optional(),
          legalCopyright: Text.meta({
            description: "LegalCopyright of the version resource.",
            doc: "Default (rule `versionInfo`): `metadata.copyright`, absent when that is absent. The DLL importer keeps it here and in `metadata.copyright`.",
            examples: ["Copyright 2026 The YAKBD contributors"],
            invalidExamples: [{ json: null, error: "a Text is a string" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §11"],
          }).optional(),
          fileDescription: Text.meta({
            description: "FileDescription of the version resource.",
            doc: "Default (rule `versionInfo`): `metadata.name`.",
            examples: ["Windows reference example"],
            invalidExamples: [{ json: ["Windows reference example"], error: "a Text is a string" }],
            spec: ["SPEC.md §16.1", "targets/windows.md §2"],
          }).optional(),
        })
        .meta({
          description: "The DLL's version resource: file and product version, company, copyright, description (rule versionInfo).",
          doc: "Each member absent here comes from rule `versionInfo`. A pin wins. The product name and the tool's version are the tool's own and have no member.",
          examples: [
            {
              fileVersion: "1.4.0.0",
              productVersion: "1.4.0.0",
              companyName: "The YAKBD contributors",
              legalCopyright: "Copyright 2026 The YAKBD contributors",
              fileDescription: "Windows reference example",
            },
          ],
          invalidExamples: [{ json: { version: "1.4.0.0" }, error: "unknown member: the members are fileVersion and productVersion" }],
          spec: ["SPEC.md §16.1", "targets/windows.md §2", "coverage/windows.md §1"],
        })
        .optional(),
      registration: TargetsWindowsRegistration.optional(),
      install: TargetsWindowsInstall.optional(),
      nls: TargetsWindowsNls.optional(),
      dispatcher: TargetsWindowsDispatcher.optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for Windows builds, consulted before the file's onLoss at each step of SPEC §17.2.",
        doc: "The policies of the entries a Windows build reports: its own kinds `windows.*` (SPEC §17.3), `windowsDefault.<rule>` (the rules of `targets/windows.md` §1, default `accept`), and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard (`\"windows.*\"`, `\"windowsDefault.*\"`, `\"general.*\"`) here then there, `default` here then there, then K's own default. Fatal kinds (`windows.sizeLimit`) are always errors. `{\"kinds\": {\"windowsDefault.*\": \"error\"}}` makes a file fully explicit: every choice left to a default rule fails the build.",
        examples: [
          { kinds: { "windowsDefault.*": "error" } },
          { kinds: { "windows.ctrlLetterFallback": "accept", "windows.capsUnmatched": "error" } },
          { default: "warning", kinds: { "windows.nlsNotCompiled": "accept", "windows.dispatcherNotCompiled": "accept" } },
        ],
        invalidExamples: [
          { json: { kinds: { "windows.notAKind": "error" } }, error: "unknown loss kind" },
          { json: { kinds: { "windows.altOnlyLayer": "ignore" } }, error: "a policy is error, warning or accept" },
          { json: { "windowsDefault.*": "error" }, error: "policies per kind go under kinds" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/windows.md §0"],
      }).optional(),
      indicatorIcon: TargetsWindowsIndicatorIcon.optional(),
    })
    .meta({
      id: "TargetsWindows",
      description: "Windows build choices (SPEC §16.1, targets/windows.md).",
      doc: "The explicit choices for the Windows keyboard-layout DLL and its installer. Every member is optional: where the file is silent a default rule of `targets/windows.md` decides, and each use is reported as `windowsDefault.<rule>`. `yakbd pin -target windows` writes every rule's result here as a starting point. `nls` and `dispatcher` are carried, not compiled.",
      examples: [
        {
          dllName: "winref",
          localeFlags: { altGr: true },
          deadKeys: { grave: { character: "`" } },
          onLoss: { kinds: { "windowsDefault.*": "warning" } },
        },
      ],
      spec: ["SPEC.md §16", "SPEC.md §16.1", "targets/windows.md §1", "targets/windows.md §10"],
    });

// ---- the other targets ----
// Each platform target has its own object here (`TargetsMacos`, SPEC §16.4, targets/macos.md; `TargetsXkb`, SPEC
// §16.5, targets/xkb.md; and the ones below) and its own loss-kind list near OnLoss above. Nothing else in this file
// is per platform.

/** A `.keylayout` state name (TN2056 `when/@state`, an XML NMTOKEN); `none` is the base state. */
const MacosStateName = z
  .string()
  .regex(/^[A-Za-z0-9._:-]{1,64}$/u)
  .meta({ description: "A .keylayout state name: an XML NMTOKEN of 1–64 characters, where none is the base state (macos.stateNameDuplicate)." });

/** A reverse-DNS name (bundle identifier, input-source id). */
const MacosReverseDns = z.string().regex(/^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/u).max(255);

/** A name used as a file name inside the bundle (no slash, colon or control character). */
const MacosFileName = z.string().regex(/^[^/:\x00-\x1f\x7f]{1,128}$/u);

/** MacOS `.keylayout` build choices */
const TargetsMacos =
  z
  .strictObject({
    layoutName: MacosFileName.meta({
      description:
        "The layout name: keyboard/@name, the .keylayout and .icns file names and the KLInfo_<name> key of Info.plist (rule layoutName).",
      doc:
        "The name of the layout inside its bundle: the `name` attribute of `<keyboard>`, the file names `Resources/<layoutName>.keylayout` and `Resources/<layoutName>.icns`, the `KLInfo_<layoutName>` dictionary of `Info.plist` and the key of every `InfoPlist.strings` line.\n\n" +
        "- Default (rule `layoutName`): `metadata.name` with `/`, `:` and control characters removed, cut to 128 characters; `metadata.id` when nothing is left. Reported as `macosDefault.layoutName`.\n" +
        "- 1–128 characters, no `/`, `:` or control character, because it is a file name.\n" +
        "- It is also the default of `bundleName`, and its slug is part of the default `inputSourceId`.",
      examples: ["Nordic Extended", "Nordic Extended (ISO)"],
      invalidExamples: [
        { json: "a/b", error: "a layout name is a file name and holds no slash" },
        { json: "Nordic: Extended", error: "a layout name holds no colon" },
        { json: "", error: "a layout name has at least one character" },
      ],
      spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
    }).optional(),
    bundleName: MacosFileName.meta({
      description: "The bundle folder name <bundleName>.bundle (without .bundle) and CFBundleName of Info.plist (rule bundleName).",
      doc:
        "The name of the bundle folder, `<bundleName>.bundle`, and the `CFBundleName` of its `Info.plist`.\n\n" +
        "- Default (rule `bundleName`): the layout name (`layoutName`, pinned or by its rule). Reported as `macosDefault.bundleName`.\n" +
        "- The same form as `layoutName`: 1–128 characters, no `/`, `:` or control character. It is written without `.bundle`.",
      examples: ["Nordic Extended", "Nordic Layouts"],
      invalidExamples: [
        { json: "Nordic/Extended", error: "a bundle name is a folder name and holds no slash" },
        { json: "x".repeat(129), error: "a bundle name has at most 128 characters" },
      ],
      spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
    }).optional(),
    bundleId: MacosReverseDns.meta({
      description: "CFBundleIdentifier of Info.plist, a reverse-DNS name of at least two labels (rule bundleId).",
      doc:
        "The bundle's `CFBundleIdentifier`, a reverse-DNS name: two or more dot-separated labels of ASCII letters, digits and `-`, at most 255 characters.\n\n" +
        "- Default (rule `bundleId`): `org.yakbd.keyboardlayout.` followed by the slug of `metadata.id` (lower case, every run of other characters than `a`–`z`, `0`–`9` replaced by one `-`). Reported as `macosDefault.bundleId`.\n" +
        "- An author who owns a domain pins it (D125).\n" +
        "- The default `inputSourceId` extends it.",
      examples: ["org.example.keyboardlayout.nordic", "org.yakbd.keyboardlayout.fo-t-k0-macref"],
      invalidExamples: [
        { json: "layout", error: "a bundle id has at least two dot-separated labels" },
        { json: "org.example.keyboard_layout", error: "a label holds only ASCII letters, digits and hyphens" },
        { json: "org..example", error: "a label is not empty" },
      ],
      spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
    }).optional(),
    inputSourceId: MacosReverseDns.meta({
      description: "TISInputSourceID in KLInfo_<layoutName>, the reverse-DNS id the system enables and selects the layout by (rule inputSourceId).",
      doc:
        "The `TISInputSourceID` of the layout's `KLInfo_<layoutName>` dictionary: the id by which the system enables and selects the layout.\n\n" +
        "- Default (rule `inputSourceId`): the bundle id (`bundleId`), `.` and the slug of the layout name. Reported as `macosDefault.inputSourceId`.\n" +
        "- The same form as `bundleId`.\n" +
        "- Rule `keyboardId` hashes it (FNV-1a over its UTF-8 bytes) to give the default `id`, so changing it changes the default `id`.",
      examples: ["org.example.keyboardlayout.nordic.nordic-extended"],
      invalidExamples: [
        { json: "nordic-extended", error: "an input-source id has at least two dot-separated labels" },
        { json: "org.example.nordic extended", error: "a label holds no space" },
      ],
      spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
    }).optional(),
    language: z
      .string()
      .regex(/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/u)
      .meta({
        description: "TISIntendedLanguage in KLInfo_<layoutName>: the BCP 47 tag of the language the layout is for (rule language).",
        doc:
          "The `TISIntendedLanguage` of the layout's `KLInfo_<layoutName>` dictionary, a BCP 47 tag.\n\n" +
          "- Default (rule `language`): the language subtag of `metadata.id` (`fo` for `fo-t-k0-macref`). Reported as `macosDefault.language`.",
        examples: ["fo", "en-US", "und"],
        invalidExamples: [
          { json: "f", error: "a language subtag has 2–8 letters" },
          { json: "fo_FO", error: "BCP 47 subtags are separated by hyphens" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
      })
      .optional(),
    localizedNames: z
      .record(
        z
          .string()
          .regex(/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/u)
          .meta({ description: "A BCP 47 tag: the folder Resources/<tag>.lproj that holds the name." }),
        Text.meta({ description: "The layout name shown in that language (one InfoPlist.strings line)." }),
      )
      .meta({
        description: "The layout name per language, each written as Resources/<tag>.lproj/InfoPlist.strings (rule localizedNames).",
        doc:
          "The name the system shows for the layout, per language. Each entry becomes `Resources/<tag>.lproj/InfoPlist.strings` holding the one line `\"<layoutName>\" = \"<name>\";` (UTF-8, `\"` and `\\` escaped).\n\n" +
          "- Default (rule `localizedNames`): `metadata.localizedNames`. Reported as `macosDefault.localizedNames`.\n" +
          "- Keys are BCP 47 tags. A hyphenated tag (`en-US`) and names with letters outside ASCII were both measured to be used (D130).",
        examples: [{ en: "Nordic Extended", de: "Nordisch erweitert" }, { "en-US": "Nordic Extended" }],
        invalidExamples: [
          { json: { en_US: "Nordic Extended" }, error: "a key is a BCP 47 tag with hyphens" },
          { json: { en: 1 }, error: "a localised name is a string" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
      })
      .optional(),
    bundleVersion: z
      .string()
      .regex(/^[0-9]{1,9}(\.[0-9]{1,9}){0,2}$/u)
      .meta({
        description: "CFBundleShortVersionString and CFBundleVersion of Info.plist: a, a.b or a.b.c in digits (rule bundleVersion).",
        doc:
          "The bundle version, written both as `CFBundleShortVersionString` and as `CFBundleVersion`: one to three dot-separated numbers of up to 9 digits.\n\n" +
          "- Default (rule `bundleVersion`): the leading `a`, `a.b` or `a.b.c` digits of `metadata.version`, or `1.0` when there are none. Reported as `macosDefault.bundleVersion`.",
        examples: ["1.0", "0.2.0", "3"],
        invalidExamples: [
          { json: "1.2.3.4", error: "a bundle version has at most three parts" },
          { json: "1.0-beta", error: "a bundle version holds only digits and dots" },
          { json: "v1.0", error: "a bundle version starts with a digit" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
      })
      .optional(),
    icon: z
      .strictObject({
        icns: z
          .string()
          .regex(/^[A-Za-z0-9+/]+={0,2}$/u)
          .meta({
            description: "The bytes of the .icns file, base64 (RFC 4648 §4, no line breaks), written as Resources/<layoutName>.icns.",
            doc:
              "The icon file itself, base64-encoded with the standard alphabet and no line breaks. The build decodes it into `Resources/<layoutName>.icns`. The file holds the icon because a `.kbl.json` file is self-contained (SPEC §1, D120).",
            examples: ["aWNucwAAAAg="],
            invalidExamples: [
              { json: "aWNu cwAAAAg=", error: "base64 without spaces or line breaks" },
              { json: "data:image/icns;base64,aWNucwAAAAg=", error: "the bare base64 text, not a data URL" },
              { json: "", error: "the icon is not empty" },
            ],
            spec: ["SPEC.md §16.4", "targets/macos.md §5", "coverage/macos.md §5"],
          }),
        template: z
          .boolean()
          .meta({
            description: "TISIconIsTemplate in KLInfo_<layoutName>: the icon is a template image that the system tints. Default false.",
            doc:
              "Written as `TISIconIsTemplate` in the layout's `KLInfo_<layoutName>` dictionary. `true`: the icon is a template image the system tints. Absent: `false`.",
            examples: [true, false],
            invalidExamples: [{ json: "true", error: "template is a JSON boolean" }],
            spec: ["SPEC.md §16.4", "targets/macos.md §5", "coverage/macos.md §5"],
          })
          .optional(),
      })
      .meta({
        description: "The layout's icon, written as Resources/<layoutName>.icns. Without it, the system shows its generic icon.",
        doc:
          "The layout's icon, held in the file. No default rule: without `icon` the bundle has no `.icns` file and the system shows its generic icon.\n\n" +
          "- `icns` is required in it, and `template` defaults to `false`.",
        examples: [{ icns: "aWNucwAAAAg=", template: true }, { icns: "aWNucwAAAAg=" }],
        invalidExamples: [
          { json: { template: true }, error: "an icon needs its icns data" },
          { json: { png: "aWNucwAAAAg=" }, error: "an icon has only icns and template" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "coverage/macos.md §5"],
      })
      .optional(),
    group: z
      .int()
      .min(0)
      .max(32767)
      .meta({
        description: "keyboard/@group, the script code of the layout, 0–32767, where 126 is Unicode (rule group).",
        doc:
          "The `group` attribute of `<keyboard>`, the layout's script code.\n\n" +
          "- Default (rule `group`): `126` (Unicode). Reported as `macosDefault.group`.\n" +
          "- `group` 126 with a negative `id` marks a Unicode layout (TN2056).",
        examples: [126],
        invalidExamples: [
          { json: 32768, error: "a group is at most 32767" },
          { json: -1, error: "a group is not negative" },
          { json: 126.5, error: "a group is an integer" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5"],
      })
      .optional(),
    id: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description: "keyboard/@id, a 32-bit signed integer. Unicode layouts use negative ids (rule keyboardId).",
        doc:
          "The `id` attribute of `<keyboard>`, also the `KeyboardLayout ID` of the enabled-input-sources entry an installer writes.\n\n" +
          "- Default (rule `keyboardId`): −2 − (FNV-1a 32 of the UTF-8 input-source id, mod 32767), a number from −32768 to −2, so the same file always gets the same id. Reported as `macosDefault.keyboardId`.\n" +
          "- Unicode layouts (`group` 126) use negative ids; the system renumbers on a clash (TN2056).",
        examples: [-5205, -32768],
        invalidExamples: [
          { json: 2147483648, error: "an id is a 32-bit signed integer" },
          { json: -1.5, error: "an id is an integer" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5"],
      })
      .optional(),
    maxout: z
      .int()
      .min(1)
      .max(65535)
      .meta({
        description: "keyboard/@maxout: the most UTF-16 units of any one output. A terminator and the key output after it count separately (rule maxout).",
        doc:
          "The `maxout` attribute of `<keyboard>`, the longest output of the layout in UTF-16 units.\n\n" +
          "- Default (rule `maxout`): the longest single output (a terminator, a key output or a `when` output), at least 1. Reported as `macosDefault.maxout`.\n" +
          "- macOS applies it to each output on its own: a terminator and the key output typed after it in the same press count separately (measured, D128).\n" +
          "- An output longer than a pinned value reports `macos.outputBeyondMaxout` (an error by default).",
        examples: [1, 2],
        invalidExamples: [
          { json: 0, error: "maxout is at least 1" },
          { json: 65536, error: "maxout is at most 65535" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §5", "SPEC.md §17.3"],
      })
      .optional(),
    hardwareRanges: z
      .array(
        z
          .strictObject({
            first: z
              .int()
              .min(0)
              .max(255)
              .meta({
                description: "layout/@first: the first hardware keyboard type, 0–255, of the range this <layout> serves.",
                doc: "The `first` attribute of one `<layout>` element: the lowest hardware keyboard type of the range, 0–255.",
                examples: [0, 18],
                invalidExamples: [{ json: 256, error: "a hardware keyboard type is at most 255" }],
                spec: ["SPEC.md §16.4", "targets/macos.md §3"],
              }),
            last: z
              .int()
              .min(0)
              .max(255)
              .meta({
                description: "layout/@last: the last hardware keyboard type, 0–255, of the range this <layout> serves.",
                doc: "The `last` attribute of one `<layout>` element: the highest hardware keyboard type of the range, 0–255.",
                examples: [255, 17],
                invalidExamples: [{ json: -1, error: "a hardware keyboard type is not negative" }],
                spec: ["SPEC.md §16.4", "targets/macos.md §3"],
              }),
          })
          .meta({ description: "One <layout first last> element: a range of hardware keyboard types served by the key map set." }),
      )
      .min(1)
      .meta({
        description: "The <layout> elements, in order, each a range of hardware keyboard types, all selecting the one key map set (rule hardwareRanges).",
        doc:
          "The `<layouts>` element: one `<layout first last>` per entry, in this order. Every range gets the build's one modifier map and one key map set, so the ranges only say which hardware keyboard types the layout claims.\n\n" +
          "- Default (rule `hardwareRanges`): one range `0`–`255`, so every hardware keyboard type gets the same tables. TN2056 has the first `<layout>` also serve types no range names (measured). Reported as `macosDefault.hardwareRanges`.\n" +
          "- At least one range; both ends 0–255.\n" +
          "- An importer keeps only the first `<layout>`'s key map set (`macos.keyMapSetDropped` for the others).",
        examples: [[{ first: 0, last: 255 }], [{ first: 0, last: 17 }, { first: 18, last: 255 }]],
        invalidExamples: [
          { json: [], error: "hardwareRanges has at least one range" },
          { json: [{ first: 0 }], error: "a range needs first and last" },
          { json: [{ first: 0, last: 256 }], error: "a hardware keyboard type is at most 255" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §3", "coverage/macos.md §3"],
      })
      .optional(),
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            keyCode: z
              .int()
              .min(0)
              .max(255)
              .meta({
                description: "The position's macOS virtual key code, key/@code, 0–255 (rules keyCode, isoKeys).",
                doc:
                  "The `code` attribute of the position's `<key>` elements, a macOS virtual key code 0–255.\n\n" +
                  "- Default (rule `keyCode`): the code of `targets/macos-default-keycode.tsv` for the position's name (the codes of ANSI hardware), with rule `isoKeys` giving `Backquote` 10 and `IntlBackslash` 50 when a hardware layer binds `IntlBackslash`. Reported as `macosDefault.keyCode` and `macosDefault.isoKeys`.\n" +
                  "- A pin on `Backquote` or `IntlBackslash` turns rule `isoKeys` off for both.\n" +
                  "- Two positions with one code report `macos.keyCodeDuplicate` (error).",
                examples: [0, 10, 50],
                invalidExamples: [
                  { json: 256, error: "a key code is at most 255" },
                  { json: "0x32", error: "a key code is a decimal JSON integer" },
                ],
                spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §2"],
              }),
          })
          .meta({ description: "The macOS data of one position: its virtual key code." }),
      )
      .meta({
        description: "The macOS virtual key code per position, overriding the position table (rules keyCode, isoKeys).",
        doc:
          "Pins of the key code of positions, by PositionId. A position not listed takes its code from the position table `targets/macos-default-keycode.tsv` (rules `keyCode`, `isoKeys`).\n\n" +
          "- Every key is a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`).\n" +
          "- A position with bindings and no code: `macos.positionWithoutKey` (a warning) when another target's position table has it, else `macos.keyCodeMissing` (an error). A pin builds it.\n" +
          "- Positions that operate Shift, Option, Control, Caps Lock or Command need no code: macOS reads those keys itself.\n" +
          "- `yakbd pin` writes a code for every position of the layout.",
        examples: [
          { Backquote: { keyCode: 10 }, IntlBackslash: { keyCode: 50 } },
          { KeyA: { keyCode: 0 }, MacKey93: { keyCode: 93 } },
        ],
        invalidExamples: [
          { json: { KeyA: { keyCode: 256 } }, error: "a key code is at most 255" },
          { json: { KeyA: {} }, error: "a key entry needs keyCode" },
          { json: { KeyA: { code: 0 } }, error: "the member is keyCode" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §2", "SPEC.md §19"],
      })
      .optional(),
    standardKeys: z
      .boolean()
      .meta({
        description:
          "With true, standard keys (Return, Tab, Delete, Escape, arrows, …) that a key map leaves unbound get the outputs of the position table (rule standardKeys, default true).",
        doc:
          "Whether the build fills in the standard keys. `true` (the default, rule `standardKeys`): in every key map, a key code whose table row has an `output` (Return, Tab, Delete, Escape, Clear, the number pad, Help, Home, End, Page Up, Page Down, Forward Delete, the arrows, the function keys) and to which the key map gives nothing gets that output, whether or not the file has the position. `false`: no such outputs.\n\n" +
          "- An explicit nothing (`{\"output\": \"\"}`) is not filled. A binding always wins.\n" +
          "- Reported as `macosDefault.standardKeys` when absent.",
        examples: [true, false],
        invalidExamples: [{ json: "true", error: "standardKeys is a JSON boolean" }],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §2", "targets/macos.md §3"],
      })
      .optional(),
    commandMap: z
      .enum(["withoutCommand", "base"])
      .meta({
        description:
          "What a state with Command that no layer serves types: withoutCommand, the key map of the same state without Command, or base, the base key map (rule commandMap).",
        doc:
          "Fills the states with Command that no layer serves (a state with Command is served only through a modifier set that holds `modifiers.command`, so without that component every Command state is filled by this rule).\n\n" +
          "- `withoutCommand` (the default, rule `commandMap`): the key map of the same state without Command (Command-Option-E types what Option-E types; programs read shortcuts from it).\n" +
          "- `base`: the key map of the base state.\n" +
          "- For a state with Control too, `controlMap` then builds the state without Command if no layer serves it.\n" +
          "- Reported as `macosDefault.commandMap` when absent.",
        examples: ["withoutCommand", "base"],
        invalidExamples: [
          { json: "optionToo", error: "commandMap is withoutCommand or base" },
          { json: "WithoutCommand", error: "the values are case-sensitive" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §3"],
      })
      .optional(),
    controlMap: z
      .enum(["controlCharacters", "withoutControl", "nothing"])
      .meta({
        description:
          "What a state with Control that no layer serves types: the key map without Control with A–Z, a–z turned into U+0001–U+001A, that key map unchanged, or nothing (rule controlMap).",
        doc:
          "Fills the states with Control that no layer serves.\n\n" +
          "- `controlCharacters` (the default, rule `controlMap`): the key map of the same state without Control, where each output that is exactly one letter `A`–`Z` or `a`–`z` becomes the control character U+0001–U+001A of that letter (Control-C types U+0003, as on Windows).\n" +
          "- `withoutControl`: that key map unchanged.\n" +
          "- `nothing`: no output.\n" +
          "- A layer that serves the state always wins. Reported as `macosDefault.controlMap` when absent.",
        examples: ["controlCharacters", "withoutControl", "nothing"],
        invalidExamples: [
          { json: "control", error: "controlMap is controlCharacters, withoutControl or nothing" },
          { json: "none", error: "the value for no output is nothing" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §3"],
      })
      .optional(),
    modifiers: z
      .strictObject({
        command: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9]{0,31}$/u)
          .meta({
            description: "The custom held component (SPEC §7.2) that is the Command key; layers that use it serve the Command states.",
            doc:
              "Names a custom `held` component of `customModifiers` (SPEC §7.2) as macOS's Command key. Its layers serve the states with Command; every other Command state is filled by `commandMap`.\n\n" +
              "- No default: without it no layer is reached with Command.\n" +
              "- It must be a component of `customModifiers` (SPEC §19 item 1, `general.unresolvedReference`).\n" +
              "- Any other custom `held` component a layer needs reports `macos.modifierUnmapped`.",
            examples: ["cmd", "command"],
            invalidExamples: [
              { json: "1cmd", error: "a component name starts with a letter" },
              { json: "cmd-left", error: "a component name holds only letters and digits" },
            ],
            spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §3", "SPEC.md §7.2"],
          })
          .optional(),
      })
      .meta({
        description: "Which custom components are macOS modifier keys: command, the custom component that is the Command key.",
        doc:
          "Maps custom components (SPEC §7.2) to macOS modifier keys. Shift, Option (`alt`), Control (`ctrl`) and Caps Lock (`caps`) are built in; only Command needs a custom component. No default (no rule exists for it).",
        examples: [{ command: "cmd" }],
        invalidExamples: [
          { json: { option: "opt" }, error: "modifiers has only command" },
          { json: { command: "" }, error: "a component name is not empty" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §3"],
      })
      .optional(),
    deadKeys: z
      .record(
        Id,
        z
          .strictObject({
            state: MacosStateName.meta({
              description: "The dead key's .keylayout state name, an XML NMTOKEN of 1–64 characters other than none (rule stateName).",
              doc:
                "The name of the `.keylayout` state the dead key puts the machine in (the `state`/`next` of its `<when>` elements and its terminator).\n\n" +
                "- Default (rule `stateName`): the dead key's id when that is an XML NMTOKEN of at most 64 characters other than `none`, else `dk<n>` (n = its 1-based place in ascending id order). Reported as `macosDefault.stateName`.\n" +
                "- `none` is the base state: a pin of `none`, or two dead keys with one name, report `macos.stateNameDuplicate` (an error).",
              examples: ["acute", "acute-circumflex", "dk1"],
              invalidExamples: [
                { json: "acute circumflex", error: "a state name is an XML NMTOKEN, without spaces" },
                { json: "", error: "a state name has at least one character" },
                { json: "x".repeat(65), error: "a state name has at most 64 characters" },
              ],
              spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §4"],
            }).optional(),
          })
          .meta({ description: "The macOS data of one dead key: its .keylayout state name." }),
      )
      .meta({
        description: "The .keylayout state name per dead key, by dead-key id (rule stateName).",
        doc:
          "Pins of the state names of dead keys, by dead-key id. A dead key not listed gets its name by rule `stateName`.\n\n" +
          "- Every key is a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).\n" +
          "- State names must differ from each other and from `none` (`macos.stateNameDuplicate`).",
        examples: [{ acute: { state: "acute" }, acuteCircumflex: { state: "acute-circumflex" } }],
        invalidExamples: [
          { json: { acute: { state: "acute circumflex" } }, error: "a state name is an XML NMTOKEN, without spaces" },
          { json: { acute: { name: "acute" } }, error: "a dead-key entry has only state" },
          { json: { "dead acute": { state: "acute" } }, error: "each key is a DeadKeyId, without spaces" },
        ],
        spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §4", "SPEC.md §19"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "The loss policy of macOS builds, applied before the file-wide onLoss (SPEC §17.2).",
      doc:
        "Policies for the loss kinds and defaulted choices of macOS builds and `.keylayout` imports. A kind is looked up here first, then in the file-wide `onLoss`, then by its `macos.*` wildcard here and there, then the `default`s, then its default policy (SPEC §17.2).\n\n" +
        "- The kinds are `macos.*` (SPEC §17.3) and `macosDefault.<rule>` (the rule index of `targets/macos.md`, default policy `accept`). `\"macosDefault.*\": \"error\"` makes the file fully explicit.\n" +
        "- `macos.malformed` is fatal whatever the file says.",
      examples: [
        { kinds: { "macos.sideModifierWidened": "error", "macos.deadKeyEndedByEmptyKey": "accept" } },
        { default: "warning", kinds: { "macosDefault.*": "error" } },
      ],
      invalidExamples: [
        { json: { kinds: { "macos.controlMapUsed": "accept" } }, error: "macos.controlMapUsed is not a loss kind" },
        { json: { kinds: { "macos.keyCodeMissing": "ignore" } }, error: "a policy is error, warning or accept" },
      ],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/macos.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsMacos",
    description: "macOS build choices: the .keylayout and its bundle (SPEC §16.4, targets/macos.md).",
    doc:
      "The choices of a macOS build: a `.keylayout` file in a `.bundle`. Every member is optional. Where the file is silent, a default rule of `targets/macos.md` §1 decides, and each such choice is reported as `macosDefault.<rule>`. `yakbd pin -target macos` writes those choices into the file. Every member is compiled; none is only carried.",
    examples: [
      {
        bundleId: "org.example.keyboardlayout.nordic",
        modifiers: { command: "cmd" },
        onLoss: { kinds: { "macos.sideModifierWidened": "error" } },
      },
    ],
    spec: ["SPEC.md §16.4", "targets/macos.md §1", "targets/macos.md §6", "targets/macos.md §7"],
  });

/** An XKB symbols file or section name (rules symbolsName, variant). */
const XkbFileName = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,63}$/u);

/** An XKB key type: a stock type of targets/xkb.md §3, or a yakbd type named by its level map. */
const XkbKeyType = z
  .xor([
    z
      .enum([
        "ONE_LEVEL",
        "TWO_LEVEL",
        "ALPHABETIC",
        "FOUR_LEVEL",
        "CTRL+ALT",
        "FOUR_LEVEL_ALPHABETIC",
        "FOUR_LEVEL_SEMIALPHABETIC",
        "FOUR_LEVEL_PLUS_LOCK",
        "EIGHT_LEVEL",
        "EIGHT_LEVEL_ALPHABETIC",
        "EIGHT_LEVEL_SEMIALPHABETIC",
      ])
      .meta({ description: "A stock key type of xkeyboard-config that the build uses (targets/xkb.md §3)." }),
    z
      .string()
      .regex(/^YAKBD_[1-8]{8}([1-8]{8})?$/u)
      .meta({
        description:
          "A yakbd key type: YAKBD_ and the level of each of the 8 (or 16, with LevelFive) states, with Lock always consumed (targets/xkb.md §3).",
      }),
  ])
  .meta({ description: "An XKB key type name: a stock type or a yakbd type YAKBD_<levels> (rule keyType)." });

/** A modifier component that drives an XKB level shift (a built-in Alt component or a custom held one). */
const XkbLevelComponent = z.string().regex(/^[A-Za-z][A-Za-z0-9]{0,31}$/u);

/** Linux XKB build choices */
const TargetsXkb =
  z
  .strictObject({
    symbolsName: XkbFileName.meta({
      description: "The symbols file symbols/<symbolsName> and the layout's name in rules/evdev.xml, the name a user selects (rule symbolsName).",
      doc:
        "The name of the symbols file (`xkb/symbols/<symbolsName>`) and of the layout in the registry `rules/evdev.xml`: the name a user selects (`xkb_layout`, `setxkbmap -layout`). It also names the types file and the Compose file of the build and the install blocks.\n\n" +
        "- Default (rule `symbolsName`): `yakbd-` and the slug of `metadata.id`, cut to 64 characters. Reported as `xkbDefault.symbolsName`.\n" +
        "- 1–64 characters: lower-case ASCII letters, digits, `_` and `-`, starting with a letter or digit.\n" +
        "- A user file with a system file's name hides that file. The `yakbd-` prefix avoids that. A `variant` other than `basic` with a name that does not begin with `yakbd-` reports `xkb.systemLayoutShadowed`.",
      examples: ["yakbd-fo-t-k0-windows", "yakbd-nordic", "fo"],
      invalidExamples: [
        { json: "Yakbd", error: "a symbols name is lower case" },
        { json: "a".repeat(65), error: "a symbols name has at most 64 characters" },
        { json: "-nordic", error: "a symbols name starts with a letter or digit" },
        { json: "nordic.ext", error: "a symbols name holds only a–z, 0–9, _ and -" },
      ],
      spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §5", "coverage/xkb.md §5"],
    }).optional(),
    variant: XkbFileName.meta({
      description:
        "The section name: basic (default) is the file's default section and a layout of its own. Any other name is a variant of the layout symbolsName (rule variant).",
      doc:
        "The name of the one `xkb_symbols` section the build writes.\n\n" +
        "- `basic` (the default, rule `variant`): the section is marked `default`, and the registry lists the layout `symbolsName` itself. Reported as `xkbDefault.variant`.\n" +
        "- Any other name: the section is the variant `<variant>` of the layout `symbolsName`, which may be a system layout. Users select it as `symbolsName(variant)`. With a symbols name that does not begin with `yakbd-`, the build reports `xkb.systemLayoutShadowed`.\n" +
        "- A build with levels of several keysyms adds the section `<variant>-x11` for X11.\n" +
        "- The same form as `symbolsName`.",
      examples: ["basic", "extended"],
      invalidExamples: [
        { json: "Basic", error: "a section name is lower case" },
        { json: "basic(x11)", error: "a section name holds only a–z, 0–9, _ and -" },
      ],
      spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "targets/xkb.md §5", "coverage/xkb.md §6"],
    }).optional(),
    description: Text.meta({
      description: "The layout's name as the settings apps show it: name[Group1] in the symbols file and the registry's <description> (rule description).",
      doc:
        "The layout's human-readable name: `name[Group1]` of the symbols section and the `description` of its registry entry, which the settings apps show.\n\n" +
        "- Default (rule `description`): `metadata.name`. Reported as `xkbDefault.description`.\n" +
        "- Written as a string literal with `\"` and `\\` escaped.",
      examples: ["Nordic Extended (yakbd)", "Føroyskt (yakbd)"],
      invalidExamples: [{ json: 42, error: "the description is a string" }],
      spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "targets/xkb.md §5", "coverage/xkb.md §5"],
    }).optional(),
    shortDescription: z
      .string()
      .regex(/^[^\x00-\x1f\x7f]{1,16}$/u)
      .meta({
        description: "The registry's <shortDescription>, the short label of the active layout: 1–16 characters, no control character (rule shortDescription).",
        doc:
          "The `shortDescription` of the registry entry, the short label a desktop shows for the active layout.\n\n" +
          "- Default (rule `shortDescription`): the language subtag of `metadata.id`. Reported as `xkbDefault.shortDescription`.\n" +
          "- 1–16 characters, no control character.",
        examples: ["fo", "nor"],
        invalidExamples: [
          { json: "x".repeat(17), error: "a short description has at most 16 characters" },
          { json: "", error: "a short description has at least one character" },
          { json: "fo\tx", error: "a short description holds no control character" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §5", "coverage/xkb.md §5"],
      })
      .optional(),
    languages: unique(
      z
        .array(z.string().regex(/^[a-z]{3}$/u).meta({ description: "An ISO 639-2 or 639-3 language code: three lower-case letters." }))
        .min(1),
    )
      .meta({
        description: "The registry's <languageList>: ISO 639-2 or 639-3 codes, three letters each. No default (no list is written).",
        doc:
          "The languages of the registry entry, each written as an `iso639Id` element of its `languageList`. Codes are ISO 639-2 or 639-3, three lower-case letters, at least one, each once.\n\n" +
          "- No default rule: without `languages` no list is written.",
        examples: [["fao"], ["fao", "dan"]],
        invalidExamples: [
          { json: ["en"], error: "a language code has three letters" },
          { json: ["eng", "eng"], error: "the codes are unique" },
          { json: [], error: "the list has at least one code" },
          { json: ["ENG"], error: "a language code is lower case" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §5", "coverage/xkb.md §5"],
      })
      .optional(),
    characters: z
      .enum(["keysyms", "utf8"])
      .meta({
        description:
          "How characters are written in the symbols file: keysym names and Uxxxx (any libxkbcommon, xkbcomp) or UTF-8 strings (libxkbcommon 1.9 and later only) (rule characters).",
        doc:
          "How the symbols file spells a level's characters.\n\n" +
          "- `keysyms` (the default, rule `characters`): the keysym libxkbcommon itself gives each character, a name of `keysymdef.h` or `U` + hex (`oe`, `U1E9E`). Every libxkbcommon and `xkbcomp` read it. Reported as `xkbDefault.characters`.\n" +
          "- `utf8`: each level of printable characters as a UTF-8 string (`\"æ\"`), which only libxkbcommon 1.9 and later read. It reports `xkb.utf8Characters`.\n" +
          "- The Compose file always uses keysyms.",
        examples: ["keysyms", "utf8"],
        invalidExamples: [
          { json: "names", error: "characters is keysyms or utf8" },
          { json: "UTF8", error: "the values are case-sensitive" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "SPEC.md §17.3"],
      })
      .optional(),
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            keyName: z
              .string()
              .regex(/^[0-9A-Za-z_+-]{1,4}$/u)
              .meta({
                description: "The position's XKB key name, 1–4 characters without the angle brackets (rule keyName).",
                doc:
                  "The XKB key name of the position, written `<name>` in the symbols file.\n\n" +
                  "- Default (rule `keyName`): the name of `targets/xkb-default-keyname.tsv` for the position's name. Reported as `xkbDefault.keyName`.\n" +
                  "- 1–4 characters of ASCII letters, digits, `_`, `+` and `-`, without the angle brackets.\n" +
                  "- Two positions with one name report `xkb.keyNameDuplicate` (error). An importer pins the names of positions it had to call `Xkb…`.",
                examples: ["AC01", "LSGT", "KP1"],
                invalidExamples: [
                  { json: "ABCDE", error: "a key name has at most 4 characters" },
                  { json: "<AC01>", error: "a key name is written without the angle brackets" },
                ],
                spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §2"],
              })
              .optional(),
            type: XkbKeyType.meta({
              description: "The key type of the position's key: a stock type of targets/xkb.md §3 or a yakbd type YAKBD_<levels> (rule keyType).",
              doc:
                "The XKB key type of the position's key, which maps each state (Shift, Lock, LevelThree, LevelFive) to a level.\n\n" +
                "- Default (rule `keyType`): the first stock type of `targets/xkb.md` §3 that gives every state its output; when none fits, the closest one (`xkb.capsLockNotExpressible`), or with `customTypes` a yakbd type. Reported as `xkbDefault.keyType`.\n" +
                "- A yakbd type is `YAKBD_` and one level digit 1–8 per state: 8 digits, or 16 with LevelFive. Writing one reports `xkb.customKeyType`.\n" +
                "- A pinned type that does not give some state its output reports `xkb.keyTypeNotExact`.\n" +
                "- Does not apply to `numLock` positions with a keypad keysym, which always get `KEYPAD`.",
              examples: ["FOUR_LEVEL_SEMIALPHABETIC", "CTRL+ALT", "YAKBD_12213434", "YAKBD_1221343456657878"],
              invalidExamples: [
                { json: "KEYPAD", error: "KEYPAD is not a type a file can pin" },
                { json: "YAKBD_12345679", error: "a yakbd type has levels 1–8 only" },
                { json: "YAKBD_123412341234", error: "a yakbd type has 8 or 16 level digits" },
                { json: "four_level", error: "stock type names are upper case" },
              ],
              spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3"],
            }).optional(),
          })
          .meta({ description: "The XKB data of one position: its key name and its key type." }),
      )
      .meta({
        description: "The XKB key name and key type per position, overriding the position table and rule keyType.",
        doc:
          "Pins of the key name and key type of positions, by PositionId. A member left out is decided by its rule (`keyName`, `keyType`).\n\n" +
          "- Every key is a position of `positions` (SPEC §19 item 1, `general.unresolvedReference`).\n" +
          "- A position with bindings and no key name: `xkb.positionWithoutKey` (a warning) when another target's position table has it, else `xkb.keyNameMissing` (an error). A pinned `keyName` builds it.\n" +
          "- `yakbd pin` writes the key name of every position the build writes and the type of every key.",
        examples: [
          { KeyA: { keyName: "AC01", type: "FOUR_LEVEL_ALPHABETIC" }, KeyT: { keyName: "AD05", type: "YAKBD_12213434" } },
          { XkbI120: { keyName: "I120" } },
        ],
        invalidExamples: [
          { json: { KeyA: { keyName: "ABCDE" } }, error: "a key name has at most 4 characters" },
          { json: { KeyA: { name: "AC01" } }, error: "the members are keyName and type" },
          { json: { KeyA: { type: "KEYPAD" } }, error: "KEYPAD is not a type a file can pin" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §2", "targets/xkb.md §3", "SPEC.md §19"],
      })
      .optional(),
    customTypes: z
      .boolean()
      .meta({
        description:
          "With true, a key no stock type fits gets a yakbd key type, installed with the layout (needs libxkbcommon 1.13, or a types option on X11). Default false (rule keyType).",
        doc:
          "What rule `keyType` does for a key no stock type fits.\n\n" +
          "- `false` (the default): the stock type that gives the most states their output, and `xkb.capsLockNotExpressible`.\n" +
          "- `true`: a yakbd type, written to `xkb/types/<symbolsName>-types` with a `rules/evdev.post` rule set. It reports `xkb.customKeyType`. libxkbcommon reads `.post` rules since 1.13; older versions and `xkbcomp` without the types fall back to another type. More than 8 levels: `xkb.tooManyLevels`.\n" +
          "- A pinned yakbd type in `keys.<p>.type` is written whatever this says.",
        examples: [true, false],
        invalidExamples: [{ json: "true", error: "customTypes is a JSON boolean" }],
        spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "targets/xkb.md §5"],
      })
      .optional(),
    modifiers: z
      .strictObject({
        levelThree: XkbLevelComponent.meta({
          description: "The component that is the level-3 shift (ISO_Level3_Shift): altR, alt or a custom held component (rule levelThree).",
          doc:
            "The component (SPEC §7) whose keys type `ISO_Level3_Shift`.\n\n" +
            "- Default (rule `levelThree`): `altR`, the right Alt key (AltGr). Reported as `xkbDefault.levelThree`.\n" +
            "- `altR`: `<RALT>` is the shift; `alt`: `<LALT>` and `<RALT>` both are; a custom `held` component: each of its positions is.\n" +
            "- The shift keys are written only when a compiled layer uses the component. A layer with an Alt component other than this one is left out (`xkb.controlAltLayerDropped`).\n" +
            "- Must be `altR`, `alt` or a `held` component of `customModifiers` (SPEC §19 item 1).",
          examples: ["altR", "alt", "iso3"],
          invalidExamples: [
            { json: "alt-r", error: "a component name holds only letters and digits" },
            { json: "", error: "a component name is not empty" },
          ],
          spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "SPEC.md §19"],
        }).optional(),
        levelFive: XkbLevelComponent.meta({
          description: "The component that is the level-5 shift (ISO_Level5_Shift): altR, alt or a custom held component. No default: without it, no level 5.",
          doc:
            "The component (SPEC §7) whose keys type `ISO_Level5_Shift`, which works like the level-3 shift.\n\n" +
            "- No default rule: without it the build has no LevelFive and at most 8 states.\n" +
            "- `altR`: `<RALT>` is the shift; `alt`: `<LALT>` and `<RALT>` both are; a custom `held` component: each of its positions is. It must be one of these (SPEC §19 item 1).\n" +
            "- With it, and a compiled layer that uses it, the build has 16 states, and yakbd types have 16 digits.",
          examples: ["lvl5", "altR", "alt"],
          invalidExamples: [
            { json: "level_5", error: "a component name holds only letters and digits" },
            { json: "5th", error: "a component name starts with a letter" },
          ],
          spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §3", "SPEC.md §19"],
        }).optional(),
      })
      .meta({
        description: "Which components shift XKB levels: levelThree (ISO_Level3_Shift) and levelFive (ISO_Level5_Shift).",
        doc:
          "Which components (SPEC §7) are XKB's level shifts. A layer that needs a custom `held` component other than these two reports `xkb.modifierUnmapped`. A layer that needs Control, or an Alt component that is not the level-3 shift, is left out (`xkb.controlAltLayerDropped`).",
        examples: [{ levelThree: "altR" }, { levelThree: "altR", levelFive: "lvl5" }],
        invalidExamples: [
          { json: { levelFour: "altR" }, error: "modifiers has only levelThree and levelFive" },
          { json: { levelThree: "alt r" }, error: "a component name holds only letters and digits" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §3"],
      })
      .optional(),
    deadKeys: z
      .record(
        Id,
        z
          .strictObject({
            keysym: z
              .string()
              .regex(/^dead_[A-Za-z0-9_]{1,40}$/u)
              .meta({
                description: "The dead_* keysym that the dead key's keys type and its Compose sequences start with (rule deadKeysym).",
                doc:
                  "The `dead_*` keysym of the dead key: the level of every key that is this dead key, and the first keysym of its Compose sequences.\n\n" +
                  "- Default (rule `deadKeysym`), in ascending id order, the first not already taken: `dead_` + the id when that is a dead keysym of `targets/xkb.md` §4; else the keysym of the dead key's `spacing` (§4 table); else the first free spare (`dead_lowline`, `dead_aboveverticalline`, `dead_belowverticalline`, `dead_longsolidusoverlay`). None left: `xkb.deadKeysymMissing`. Reported as `xkbDefault.deadKeysym`.\n" +
                  "- `dead_` and 1–40 letters, digits or `_`. Two dead keys with one keysym report `xkb.deadKeysymDuplicate` (error).",
                examples: ["dead_acute", "dead_lowline"],
                invalidExamples: [
                  { json: "acute", error: "a dead-key keysym starts with dead_" },
                  { json: "dead_", error: "a dead-key keysym has a name after dead_" },
                  { json: "Dead_acute", error: "the prefix is dead_ in lower case" },
                ],
                spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §4"],
              })
              .optional(),
          })
          .meta({ description: "The XKB data of one dead key: its dead_* keysym." }),
      )
      .meta({
        description: "The dead_* keysym per dead key, by dead-key id (rule deadKeysym).",
        doc:
          "Pins of the keysyms of dead keys, by dead-key id. A dead key not listed gets its keysym by rule `deadKeysym`. Only dead keys that a key types need one.\n\n" +
          "- Every key is a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).",
        examples: [{ acute: { keysym: "dead_acute" }, ring: { keysym: "dead_abovering" } }],
        invalidExamples: [
          { json: { acute: { keysym: "acute" } }, error: "a dead-key keysym starts with dead_" },
          { json: { acute: { state: "acute" } }, error: "a dead-key entry has only keysym" },
          { json: { "dead acute": { keysym: "dead_acute" } }, error: "each key is a DeadKeyId, without spaces" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §4", "SPEC.md §19"],
      })
      .optional(),
    compose: z
      .strictObject({
        write: z
          .boolean()
          .meta({
            description: "Whether the build writes a Compose file with the dead-key sequences. Default: when the file has dead keys.",
            doc:
              "`true`: the build writes `compose/<symbolsName>.XCompose` with the sequences of the dead keys. Default (rule `compose`): `true` when the file has dead keys, else `false`. Reported as `xkbDefault.compose`.",
            examples: [true, false],
            invalidExamples: [{ json: 1, error: "write is a JSON boolean" }],
            spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §4"],
          })
          .optional(),
        includeLocale: z
          .boolean()
          .meta({
            description: 'Whether the Compose file starts with include "%L", which keeps the system\'s sequences for the locale. Default true.',
            doc:
              "`true` (the default, rule `compose`): the Compose file starts with `include \"%L\"`. A user Compose file replaces the system's file for the locale, so without the include every other layout of the user loses its dead keys. With it, the system's sequences for the same dead keysyms also apply (`xkb.systemComposeSequences`).",
            examples: [true, false],
            invalidExamples: [{ json: "true", error: "includeLocale is a JSON boolean" }],
            spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §4"],
          })
          .optional(),
      })
      .meta({
        description: "The Compose file of the build: whether it is written and whether it includes the system's sequences (rule compose).",
        doc:
          "The Compose file that carries the dead-key sequences (a keymap holds only the dead keysyms). It is per user, not per layout: its sequences apply in every layout the user selects, and the install script adds them in marked blocks.\n\n" +
          "- Default (rule `compose`): written when the file has dead keys, starting with `include \"%L\"`.\n" +
          "- Every build with dead keys reports `xkb.deadKeyStacks`: some stacks do not read the Compose file.",
        examples: [{ write: true, includeLocale: true }, { write: false }],
        invalidExamples: [
          { json: { file: "x" }, error: "compose has only write and includeLocale" },
          { json: { write: "yes" }, error: "write is a JSON boolean" },
        ],
        spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §4", "targets/xkb.md §5"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "The loss policy of XKB builds, applied before the file-wide onLoss (SPEC §17.2).",
      doc:
        "Policies for the loss kinds and defaulted choices of XKB builds and imports. A kind is looked up here first, then in the file-wide `onLoss`, then by its `xkb.*` wildcard here and there, then the `default`s, then its default policy (SPEC §17.2).\n\n" +
        "- The kinds are `xkb.*` (SPEC §17.3) and `xkbDefault.<rule>` (the rule index of `targets/xkb.md`, default policy `accept`). `\"xkbDefault.*\": \"error\"` makes the file fully explicit.\n" +
        "- `xkb.malformed` is fatal whatever the file says.",
      examples: [
        { kinds: { "xkb.customKeyType": "accept", "xkb.deadKeyStacks": "accept" } },
        { default: "warning", kinds: { "xkbDefault.*": "error" } },
      ],
      invalidExamples: [
        { json: { kinds: { "xkb.keyTypeMissing": "accept" } }, error: "xkb.keyTypeMissing is not a loss kind" },
        { json: { kinds: { "xkb.customKeyType": "ignore" } }, error: "a policy is error, warning or accept" },
      ],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/xkb.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsXkb",
    description: "Linux XKB build choices: the symbols file, its registry entry and the Compose file (SPEC §16.5, targets/xkb.md).",
    doc:
      "The choices of a Linux build for Wayland and X11: an XKB symbols file, an entry of the registry `rules/evdev.xml`, a Compose file for the dead keys and, with yakbd types, a types file. Every member is optional. Where the file is silent, a default rule of `targets/xkb.md` §1 decides, and each such choice is reported as `xkbDefault.<rule>`. `yakbd pin -target xkb` writes those choices into the file. Every member is compiled; none is only carried.",
    examples: [
      {
        symbolsName: "yakbd-nordic",
        description: "Nordic Extended (yakbd)",
        languages: ["fao"],
        customTypes: true,
        onLoss: { kinds: { "xkb.customKeyType": "accept" } },
      },
    ],
    spec: ["SPEC.md §16.5", "targets/xkb.md §1", "targets/xkb.md §6", "targets/xkb.md §7"],
  });

// Android, the Android on-screen keyboard, iOS, ChromeOS and Keyman (SPEC §16.6–§16.10, each its targets/<name>.md),
// each a closed object of its own. The touch model they read (SPEC §8, §9.4, §14.4) is shared and edited only by the
// spec core.

/** Android physical keyboards, a `.kcm` key character map and its resources for the developer's app (SPEC §16.6). */
/** The combining accents of targets/android.md §4 (Android 15), in code point order. */
const androidAccents = [
  0x0300, 0x0301, 0x0302, 0x0303, 0x0304, 0x0306, 0x0307, 0x0308, 0x0309, 0x030a, 0x030b, 0x030c, 0x030d, 0x030e,
  0x0312, 0x0313, 0x0314, 0x0315, 0x031b, 0x0323, 0x0327, 0x0328, 0x0329, 0x0331, 0x0335, 0x0340, 0x0341, 0x0343,
].map((c) => String.fromCodePoint(c)) as [string, ...string[]];

const TargetsAndroid =
  z
    .strictObject({
      packageName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/u)
        .max(255)
        .meta({
          description:
            "The Java package of the layout's receiver class <packageName>.Layouts, part of the layout's descriptor (rule packageName).",
          doc: [
            "The Java package of the empty receiver class `<packageName>.Layouts` that the build writes and whose meta-data names the layout. The layout's descriptor is `<applicationId>/<packageName>.Layouts/<layoutName>`.",
            "",
            "- **Default** (rule `packageName`, reported as `androidDefault.packageName`): `org.yakbd.keyboard.` + the package slug of `metadata.id` + `.kcm`, so `fo-t-k0-windows` gives `org.yakbd.keyboard.fo_t_k0_windows.kcm`.",
            "- The suffix `.kcm` keeps it apart from the package of the same layout's on-screen keyboard (`targets.androidime.packageName`, default suffix `.ime`), so one app can carry both.",
            "- Two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters. A segment that is a Java or Kotlin keyword passes the schema, but the build refuses it (`android.nameInvalid`, an error).",
            "- The app's own application id, name, version and signing are the developer's, never the file's.",
          ].join("\n"),
          examples: ["org.example.keyboards.de_ref.kcm", "org.yakbd.keyboard.fo_t_k0_windows.kcm"],
          invalidExamples: [
            { json: "keyboard", error: "a package name has at least two segments joined by dots" },
            { json: "org.example.fo-case", error: "a segment holds only letters, digits and _ (no hyphen)" },
            { json: "org.1example.kcm", error: "every segment starts with a letter" },
          ],
          spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §5", "coverage/kcm.md §3"],
        })
        .optional(),
      label: Text.meta({
        description: "The layout's name in Android's physical-keyboard settings, android:label of its keyboard-layout (rule label).",
        doc: [
          "The name the user sees when choosing the layout under Settings → System → Keyboard → Physical keyboard. It is written as `android:label` of the `keyboard-layout` element.",
          "",
          "- **Default** (rule `label`, `androidDefault.label`): `metadata.name`, or `metadata.id` when the name is empty.",
          "- An importer of a `.kcm` resource reads it from `keyboard-layout@label`.",
        ].join("\n"),
        examples: ["German (reference example)", "Føroyskt"],
        invalidExamples: [{ json: 42, error: "a label is a JSON string (Text)" }],
        spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §5", "coverage/kcm.md §3"],
      }).optional(),
      layoutName: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,99}$/u)
        .meta({
          description:
            "The keyboard layout's android:name, the last part of its descriptor, and the name of the raw resource res/raw/<layoutName>.kcm (rule layoutName).",
          doc: [
            "Names the key character map and its resources: `src/main/res/raw/<layoutName>.kcm`, the list `src/main/res/xml/yakbd_layouts_<layoutName>.xml`, and `android:name` of its `keyboard-layout`, the last part of the descriptor `<applicationId>/<packageName>.Layouts/<layoutName>`.",
            "",
            "- **Default** (rule `layoutName`, `androidDefault.layoutName`): the package slug of `metadata.id` (`fo-t-k0-windows` → `fo_t_k0_windows`).",
            "- A lower-case letter, then up to 99 lower-case letters, digits and `_`: an Android resource name. A `layoutName` the build cannot use as a resource name is `android.nameInvalid` (an error).",
          ].join("\n"),
          examples: ["de_ref", "fo_t_k0_windows"],
          invalidExamples: [
            { json: "En", error: "a layout name is lower case" },
            { json: "de-ref", error: "a layout name holds only a–z, 0–9 and _ (no hyphen)" },
            { json: "1layout", error: "a layout name starts with a letter" },
          ],
          spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §5", "coverage/kcm.md §3"],
        })
        .optional(),
      keyboardLocale: z
        .array(
          z
            .string()
            .regex(/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/u)
            .meta({ description: "A BCP 47 language tag the layout is meant for." }),
        )
        .min(1)
        .meta({
          description:
            "android:keyboardLocale, the languages the layout is for, by which Android offers it and may choose it (rule keyboardLocale).",
          doc: [
            "The languages the layout is for, written as `android:keyboardLocale` of its `keyboard-layout`, the tags joined by `|`. Android offers the layout by them, and from Android 15 may choose it by itself when a tag matches the language of the current on-screen keyboard subtype.",
            "",
            "- **Default** (rule `keyboardLocale`, `androidDefault.keyboardLocale`): the language subtag of `metadata.id`, then the tags of `metadata.locales`, without repeats.",
            "- At least one tag. An importer splits the attribute at `|` and `,`.",
          ].join("\n"),
          examples: [["de", "de-AT"], ["fo"]],
          invalidExamples: [
            { json: [], error: "keyboardLocale holds at least one tag" },
            { json: ["de_AT"], error: "subtags are joined by a hyphen, not an underscore" },
            { json: "de", error: "keyboardLocale is an array of tags" },
          ],
          spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §5", "coverage/kcm.md §3"],
        })
        .optional(),
      keyboardLayoutType: z
        .enum(["qwerty", "qwertz", "azerty", "dvorak", "colemak", "workman", "turkish_q", "turkish_f", "extended"])
        .meta({
          description: "android:keyboardLayoutType of the keyboard layout. It has no default rule and is not written when absent.",
          doc: [
            "The kind of layout, written as `android:keyboardLayoutType` of the `keyboard-layout` element.",
            "",
            "- **No default rule**: when the member is absent, the attribute is not written and Android treats the layout's type as undefined. There is no rule, so there is no `androidDefault` kind.",
            "- One of the nine values, in lower case.",
          ].join("\n"),
          examples: ["qwertz", "azerty"],
          invalidExamples: [
            { json: "bepo", error: "bepo is not one of Android's layout types" },
            { json: "QWERTZ", error: "layout types are lower case" },
          ],
          spec: ["SPEC.md §16.6", "targets/android.md §1", "coverage/kcm.md §3"],
        })
        .optional(),
      keys: z
        .record(
          PositionId,
          z
            .strictObject({
              keyCode: z
                .string()
                .regex(/^KEYCODE_[A-Z0-9_]{1,40}$/u)
                .meta({
                  description: "The Android key code of the position, a KEYCODE_ name of KeyEvent (rule keyCode).",
                  doc: [
                    "The key code Android gives this position's key. The key character map's block for the position is written under this key code.",
                    "",
                    "- **Default** (rule `keyCode`, `androidDefault.keyCode`): the position's row of `targets/android-default-keycode.tsv`. A position with bindings and no row has no key code and is left out (`android.keyCodeMissing`).",
                    "- When it is not the key code Android's generic key layout gives the position's scan code, the build writes a `map key <scanCode> <keyCode>` line, as for a pinned Dvorak letter or Caps Lock pinned to `KEYCODE_ESCAPE`.",
                    "- A name Android 15 does not know is `android.keyCodeUnknown` (an error: Android would drop the whole file). Two positions with the same key code are `android.keyCodeDuplicate` (an error).",
                    "- A key code of a `system` row of the table (modifiers, Enter, Backspace, navigation, function keys, …) gets no block: Android keeps the key's own behaviour. A binding there other than the control character the key types anyway is `android.systemKeyKept`.",
                    "- Also read by the physical-key mode of `targets.androidime` (its rule `keyCode`).",
                  ].join("\n"),
                  examples: ["KEYCODE_Z", "KEYCODE_PLUS", "KEYCODE_ESCAPE"],
                  invalidExamples: [
                    { json: "A", error: "a key code is a name beginning with KEYCODE_" },
                    { json: "keycode_a", error: "key code names are upper case" },
                  ],
                  spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §2", "coverage/kcm.md §2"],
                })
                .optional(),
              scanCode: z
                .int()
                .min(0)
                .max(1023)
                .meta({
                  description:
                    "The Linux input scan code of the position's key, 0–1023, used for its map key line (rule scanCode).",
                  doc: [
                    "The Linux input scan code of the key, a decimal integer. Android reads a hardware key as scan code → key code → character, and this number is the first part of the position's `map key` line.",
                    "",
                    "- **Default** (rule `scanCode`, `androidDefault.scanCode`): the position's row of `targets/android-default-keycode.tsv`.",
                    "- A position whose scan code is not in the table always gets a `map key` line. An importer names such a position `Scan<n>` and pins its scan code here.",
                    "- Two positions with the same scan code: `android.scanCodeDuplicate` (an error).",
                  ].join("\n"),
                  examples: [86, 44],
                  invalidExamples: [
                    { json: 1024, error: "a scan code is at most 1023" },
                    { json: "1E", error: "a scan code is a JSON integer, not a hex string" },
                    { json: -1, error: "a scan code is at least 0" },
                  ],
                  spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §2", "coverage/kcm.md §2"],
                })
                .optional(),
            })
            .meta({ description: "The Android key code and scan code pinned for one position; each absent member comes from the table." }),
        )
        .meta({
          description:
            "Android key codes and scan codes per position, pins over targets/android-default-keycode.tsv (rules keyCode, scanCode).",
          doc: [
            "Per position (a PositionId), the Android key code and the Linux scan code. Together they decide the `map key` lines of the key character map. A member that is absent comes from the position table `targets/android-default-keycode.tsv`.",
            "",
            "- Every key of the map must name a position of the file (SPEC §19 item 1, `general.unresolvedReference`).",
            "- `yakbd pin -target android` writes both codes of every position the build uses.",
            "- One map for both Android builds: the on-screen target's physical-key mode reads its key codes from here too (`targets.androidime`, rule `keyCode`).",
          ].join("\n"),
          examples: [
            {
              KeyY: { keyCode: "KEYCODE_Z", scanCode: 21 },
              KeyZ: { keyCode: "KEYCODE_Y", scanCode: 44 },
              IntlBackslash: { keyCode: "KEYCODE_PLUS", scanCode: 86 },
            },
            { CapsLock: { keyCode: "KEYCODE_ESCAPE" } },
          ],
          invalidExamples: [
            { json: { KeyA: { keyCode: "A" } }, error: "a key code begins with KEYCODE_" },
            { json: { KeyA: { scanCode: 1024 } }, error: "a scan code is at most 1023" },
            { json: { "1Key": { scanCode: 2 } }, error: "a position id starts with a letter" },
            { json: { KeyA: { vk: "A" } }, error: "an entry has only keyCode and scanCode" },
          ],
          spec: ["SPEC.md §16.6", "SPEC.md §16", "targets/android.md §2", "targets/android.md §6"],
        })
        .optional(),
      deadKeys: z
        .record(
          Id,
          z
            .strictObject({
              accent: z
                .enum(androidAccents)
                .meta({
                  description:
                    "The combining character Android composes this dead key with, one of the accents of targets/android.md §4 (rule deadKeyAccent).",
                  doc: [
                    "A `.kcm` has no dead-key table: a key that types one of Android's combining accents is a dead key, shows the accent's spacing form and composes the next character with it (Unicode NFC, plus Android's own stroke pairs with U+0335). This member names that combining character, and the dead key's keys type it.",
                    "",
                    "- **Default** (rule `deadKeyAccent`, `androidDefault.deadKeyAccent`): the combining character whose spacing accent is the dead key's `spacing` (`` ` ``, `^`, `~`, `'` and `\"` count as U+0300, U+0302, U+0303, U+0301, U+0308). Otherwise it is the accent that composes the most of its entries, and on a tie the one with the lowest code point.",
                    "- One of the 28 combining accents of `targets/android.md` §4 (U+0300–U+0304, U+0306–U+030E, U+0312–U+0315, U+031B, U+0323, U+0327–U+0329, U+0331, U+0335, U+0340, U+0341, U+0343). A dead key without a pin that no accent fits is `android.deadKeyNoAccent`: its keys type `spacing` when that is one UTF-16 unit, else nothing.",
                    "- Entries that Android composes differently from the file are `android.deadKeyEntryDiffers`.",
                  ].join("\n"),
                  examples: ["́", "̈", "̌"],
                  invalidExamples: [
                    { json: "a", error: "the accent is a combining character, not a letter" },
                    { json: "´", error: "the accent is the combining character U+0301, not the spacing acute U+00B4" },
                    { json: "́̈", error: "the accent is exactly one character" },
                    { json: "̅", error: "U+0305 is not one of the Android accents of targets/android.md §4" },
                  ],
                  spec: ["SPEC.md §16.6", "targets/android.md §1", "targets/android.md §4"],
                })
                .optional(),
            })
            .meta({ description: "The Android accent pinned for one dead key; when absent, rule deadKeyAccent chooses it." }),
        )
        .meta({
          description: "The Android accent per dead key of `deadKeys` (DeadKeyId → { accent }) (rule deadKeyAccent).",
          doc: [
            "Per dead key of the file (a DeadKeyId of `deadKeys`), the Android combining accent it is built as. A dead key without an entry here gets one by rule `deadKeyAccent`.",
            "",
            "- Every key of the map must be a dead key of `deadKeys` (SPEC §19 item 1, `general.unresolvedReference`).",
            "- `yakbd pin -target android` writes the accent of every dead key a key reaches.",
            "- Composition beyond the file's entries, and `noMatch`, follow Android (always the accent followed by the character) and are not reported.",
          ].join("\n"),
          examples: [{ acute: { accent: "́" }, circumflex: { accent: "̂" } }, { caron: { accent: "̌" } }],
          invalidExamples: [
            { json: { x: { accent: "a" } }, error: "an accent is one Android combining character" },
            { json: { acute: "́" }, error: "each entry is an object with an accent member" },
          ],
          spec: ["SPEC.md §16.6", "targets/android.md §4", "targets/android.md §6"],
        })
        .optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for builds of this target. At each step of SPEC §17.2 it is asked before the file's own onLoss.",
        doc: [
          "The policy per loss kind for builds of this target. At each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `android.*` and `androidDefault.<rule>`.",
          "",
          "- `\"androidDefault.*\": \"error\"` makes the build fail on every choice a default rule made, so the file must be fully pinned.",
          "- Kinds marked fatal in SPEC §17.3 stay errors whatever is written here. The kinds `android.keyCodeUnknown`, `android.keyCodeDuplicate`, `android.scanCodeDuplicate`, `android.nameInvalid` and `android.noHardwareLayers` default to `error`.",
        ].join("\n"),
        examples: [
          { kinds: { "androidDefault.*": "error" } },
          { default: "warning", kinds: { "android.outputMultiCharacter": "error", "android.deadKeyEntryDiffers": "accept" } },
        ],
        invalidExamples: [
          { json: { kinds: { "android.noSuchKind": "error" } }, error: "a kind must be one of SPEC §17.3 or a prefix wildcard" },
          { json: { default: "ignore" }, error: "a policy is error, warning or accept" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/android.md §0"],
      }).optional(),
    })
    .meta({
      id: "TargetsAndroid",
      doc: "Build choices for Android physical keyboards: a `.kcm` key character map and the resources that offer it, for a developer to build into their own app, whose layout the system lists under its physical-keyboard settings. One file builds one layout. The app, its name, version and signing are the developer's. Every member is optional: an absent one is supplied by its default rule in `targets/android.md`, reported as `androidDefault.<rule>`.",
      spec: ["SPEC.md §16.6"],
      description:
        "Android physical-keyboard build choices: a .kcm key character map and its resources for the developer's app (SPEC §16.6, targets/android.md).",
      examples: [
        {
          packageName: "org.example.keyboards.de_ref.kcm",
          label: "German (reference example)",
          layoutName: "de_ref",
          keyboardLocale: ["de", "de-AT"],
          keyboardLayoutType: "qwertz",
          keys: { KeyY: { keyCode: "KEYCODE_Z" }, KeyZ: { keyCode: "KEYCODE_Y" } },
          deadKeys: { acute: { accent: "́" } },
        },
      ],
      invalidExamples: [
        { json: { versionCode: 1 }, error: "the app's version is the developer's, not a member of targets.android" },
        { json: { notAMember: true }, error: "targets.android is a closed object" },
      ],
    });

// The two on-screen keyboard targets share the shape of their presentation fields (targets/androidime.md, targets/ios.md).

/** A BCP 47 language tag of an on-screen keyboard (Android subtype locale, iOS PrimaryLanguage). */
const TouchLanguage = z.string().regex(/^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/u);

/** The bottom row a touch target adds to a set with systemRow (targets/androidime.md §2, targets/ios.md §2). */
const SystemRow = z
  .array(
    z
      .xor([
        z
          .enum(["layerSwitch", "nextKeyboard", "space", "enter"])
          .meta({
            description:
              "A key the target makes: layerSwitch (123/ABC, width 1.5), nextKeyboard (width 1), space (width 5, stretch) or enter (width 1.5).",
          }),
        z
          .strictObject({
            keyId: Id.meta({
              description: "The KeyId of a key of `keys`, or an implied key, placed at this point of the system row.",
              doc: [
                "Places a key of the file in the system row, with its own width and behaviour.",
                "",
                "- The key must be defined in `keys` or be an implied key (`0`–`9`, `A`–`Z`, `a`–`z`, `space` or `gap`, SPEC §8); a missing one is `general.unresolvedReference` (SPEC §19 item 1) and the file is not built.",
                "- The file's KeyIds never meet the keys the target makes, whose ids begin with `@`.",
              ].join("\n"),
              examples: ["comma", "period", "space"],
              invalidExamples: [
                { json: "my key", error: "a KeyId has no white space" },
                { json: "", error: "a KeyId is not empty" },
              ],
              spec: ["targets/androidime.md §2.1", "targets/androidime.md §2.4", "SPEC.md §8", "SPEC.md §19"],
            }),
          })
          .meta({ description: "A key of the file, by its KeyId, placed in the system row." }),
      ])
      .meta({ description: "One key of the system row: a key the target makes, or a key of the file by KeyId." }),
  )
  .min(1);

/** The long-press popup's choices per row. */
const PopupColumns = z.int().min(1).max(16);

/** Return-key labels per field action of one target. */
const returnKeyLabels = (actions: readonly [string, ...string[]], what: string) =>
  z
    .partialRecord(z.enum(actions).meta({ description: `${what} of the text field.` }), Text)
    .meta({ description: "The Return key's label per action of the text field (rule returnKeyLabels)." });

/** An Android on-screen keyboard, the sources of one input method for this layout (SPEC §16.7). */
const TargetsAndroidime =
  z
    .strictObject({
      packageName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/u)
        .max(255)
        .meta({
          description:
            "The Kotlin package of the input method's sources, which also names its resources and asset (rule packageName).",
          doc: [
            "The Kotlin package of the sources the build writes: the service `<packageName>.YakbdIme`, its engine `<packageName>.engine`, the input-method declaration `res/xml/yakbd_<package with _ for .>.xml` and the compiled layout `assets/yakbd/<packageName>.json`. Distinct package names let one app carry several keyboards.",
            "",
            "- **Default** (rule `packageName`, `androidimeDefault.packageName`): `org.yakbd.keyboard.` + the package slug of `metadata.id` + `.ime` (`fo-t-k0-windows` → `org.yakbd.keyboard.fo_t_k0_windows.ime`).",
            "- The suffix `.ime` keeps it apart from the receiver package of the same layout's physical-keyboard build (`targets.android.packageName`, suffix `.kcm`).",
            "- Two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters. A hyphen is not allowed. A segment that is a Java or Kotlin keyword passes the schema but the build refuses it (`androidime.settingNotCompiled`, as an error).",
            "- The app's application id, name, version and signing are the developer's.",
          ].join("\n"),
          examples: ["org.example.keyboards.sv_ref.ime", "org.yakbd.keyboard.fo_t_k0_windows.ime"],
          invalidExamples: [
            { json: "keyboard", error: "a package name has at least two segments joined by dots" },
            { json: "org.example.fo-case", error: "a segment holds only letters, digits and _ (no hyphen)" },
            { json: "org.example.", error: "a package name does not end with a dot" },
          ],
          spec: ["SPEC.md §16.7", "targets/androidime.md §1", "targets/androidime.md §5"],
        })
        .optional(),
      language: TouchLanguage.meta({
        description: "The language of the input method's one subtype, a BCP 47 tag (rule language).",
        doc: [
          "The language of the one subtype the input method declares (`languageTag` and `imeSubtypeLocale` of the subtype). From Android 15 a physical-keyboard layout whose `keyboardLocale` matches it may be chosen by the system (`targets/android.md` §5).",
          "",
          "- **Default** (rule `language`, `androidimeDefault.language`): the language subtag of `metadata.id`.",
          "- A BCP 47 tag: letters, then subtags joined by `-`.",
        ].join("\n"),
        examples: ["sv", "fo", "sr-Latn"],
        invalidExamples: [
          { json: "da_DK", error: "subtags are joined by a hyphen, not an underscore" },
          { json: "d", error: "a language subtag has at least two letters" },
        ],
        spec: ["SPEC.md §16.7", "targets/androidime.md §1", "targets/androidime.md §5"],
      }).optional(),
      physicalKeys: z
        .boolean()
        .meta({
          description:
            "true: while this input method is active, a physical keyboard types the file's hardware layers (rule physicalKeys).",
          doc: [
            "With `true`, the input method also serves a physical keyboard: it receives the key events before the application and types what the hardware layers say (SPEC §9.3), which lifts the limits of a `.kcm` (strings, every dead key, characters outside the BMP).",
            "",
            "- **Default** (rule `physicalKeys`, `androidimeDefault.physicalKeys`): `true` when the file has hardware layers, else `false`.",
            "- Key codes come from `targets.android.keys.<p>.keyCode`, else the table of `android` (rule `keyCode`). A position with bindings and no code is `androidime.keyCodeMissing`.",
            "- Shift, Caps Lock, Control and left and right Alt are read. `ctrlL`/`ctrlR` layers are widened (`androidime.sideModifierWidened`). Custom components are not compiled (`androidime.modifierUnmapped`), and neither are `capsLockOffBy` `shift` and `bidiMarksOnShiftBackspace` (`androidime.settingNotCompiled`).",
            "- A key with no binding in exactly the event's state, and Control or left Alt shortcuts no layer names, reach the application unchanged.",
          ].join("\n"),
          examples: [true, false],
          invalidExamples: [{ json: "true", error: "physicalKeys is a JSON boolean, not a string" }],
          spec: ["SPEC.md §16.7", "targets/androidime.md §1", "targets/androidime.md §3"],
        })
        .optional(),
      returnKeyLabels: returnKeyLabels(
        ["default", "go", "search", "send", "next", "done", "previous"],
        "An Android editor action (EditorInfo IME_ACTION_*; default: none or unspecified)",
      )
        .meta({
          description:
            "The Return key's label per Android editor action of the text field (EditorInfo IME_ACTION_*) (rule returnKeyLabels).",
          doc: [
            "The label of the Return key (the system row's `enter`, and a key with `function` `enter` that no `displays` entry or output labels) for each editor action a text field asks for. `default` stands for no action and an unspecified one.",
            "",
            "- **Default** (rule `returnKeyLabels`, `androidimeDefault.returnKeyLabels`), per action: `default` ⏎ (U+23CE), `go` Go, `search` Search, `send` Send, `next` Next, `done` Done, `previous` Previous. An action the file leaves out keeps its default label, and the build still reports `androidimeDefault.returnKeyLabels` for it.",
            "- The key performs the action, or types a newline where the field is multi-line or asks for no Enter action.",
            "- The actions are Android's; iOS return key types such as `emergencyCall` are not accepted here.",
          ].join("\n"),
          examples: [
            { default: "⏎", go: "Gå", search: "Sök", send: "Skicka", next: "Nästa", done: "Klar", previous: "Föregående" },
            { done: "OK" },
          ],
          invalidExamples: [
            { json: { emergencyCall: "SOS" }, error: "emergencyCall is an iOS return key type, not an Android action" },
            { json: { Done: "Klar" }, error: "action names are lower case" },
            { json: { done: 1 }, error: "a label is a JSON string (Text)" },
          ],
          spec: ["SPEC.md §16.7", "targets/androidime.md §1", "targets/androidime.md §2.3"],
        })
        .optional(),
      popupColumns: PopupColumns.meta({
        description: "Long-press popup: the number of choices per row, 1–16 (rule popupColumns).",
        doc: [
          "How many long-press choices (`longPressKeyIds`, SPEC §11.2) the popup shows per row. The popup is drawn inside the keyboard's own window.",
          "",
          "- **Default** (rule `popupColumns`, `androidimeDefault.popupColumns`): 8.",
          "- An integer from 1 to 16.",
        ].join("\n"),
        examples: [8, 5],
        invalidExamples: [
          { json: 17, error: "popupColumns is at most 16" },
          { json: 0, error: "popupColumns is at least 1" },
          { json: 4.5, error: "popupColumns is an integer" },
        ],
        spec: ["SPEC.md §16.7", "targets/androidime.md §1", "targets/androidime.md §2.3"],
      }).optional(),
      systemRow: SystemRow.meta({
        description:
          "The keys of the bottom row the target adds to every layer of a touch set with systemRow: true, left to right (rule systemRow).",
        doc: [
          "The row the target adds below the rows of every layer of a touch set with `systemRow: true` (SPEC §9.4). Sets without it are not changed. The row has height 1 in `rowHeights` units and takes part in the layer's geometry like any other row.",
          "",
          "- **Default** (rule `systemRow`, `androidimeDefault.systemRow`): `layerSwitch`, `nextKeyboard`, `space`, `enter`.",
          "- `layerSwitch` switches from a letter layer (`base` and the layers a `shift` or `capsLock` key reaches) to the first symbol layer in file order (`123`), and from a symbol layer to `base` (`ABC`); a set without symbol layers gets none.",
          "- `nextKeyboard` is hidden while the platform says the keyboard need not offer one. Its width then goes to the row's `space` key.",
          "- `enter` is labelled by `returnKeyLabels`. `{ \"keyId\": … }` places a key of the file.",
          "- At least one item. The target's own keys get ids beginning with `@` (`@layerSwitch.<layer>`, `@nextKeyboard`, `@space`, `@enter`).",
        ].join("\n"),
        examples: [
          ["layerSwitch", "nextKeyboard", "space", "enter"],
          ["layerSwitch", "nextKeyboard", { keyId: "comma" }, "space", { keyId: "period" }, "enter"],
        ],
        invalidExamples: [
          { json: [], error: "systemRow holds at least one key" },
          { json: ["emoji"], error: "an item is layerSwitch, nextKeyboard, space, enter or { keyId }" },
          { json: ["Space"], error: "the target's key names are lower case (space)" },
          { json: [{ keyId: "a", item: "space" }], error: "a { keyId } item has no other member" },
        ],
        spec: ["SPEC.md §16.7", "SPEC.md §9.4", "targets/androidime.md §1", "targets/androidime.md §2.1"],
      }).optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for builds of this target. At each step of SPEC §17.2 it is asked before the file's own onLoss.",
        doc: [
          "The policy per loss kind for builds of this target. At each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `androidime.*` and `androidimeDefault.<rule>`.",
          "",
          "- `\"androidimeDefault.*\": \"error\"` makes the build fail on every choice a default rule made.",
          "- `androidime.noTouchLayout` (no touch sets and no hardware layers) is fatal and `androidime.nameInvalid` (a `packageName` with a keyword segment) defaults to `error`; the others of the family default to `warning`.",
        ].join("\n"),
        examples: [
          { kinds: { "androidimeDefault.*": "error" } },
          { kinds: { "androidime.flickPathDropped": "error", "androidime.layerNotDerived": "accept" } },
        ],
        invalidExamples: [
          { json: { kinds: { "androidime.noSuchKind": "error" } }, error: "a kind must be one of SPEC §17.3 or a prefix wildcard" },
          { json: { default: "fail" }, error: "a policy is error, warning or accept" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/androidime.md §0"],
      }).optional(),
    })
    .meta({
      id: "TargetsAndroidime",
      doc: "Build choices for an Android on-screen keyboard: the sources of one input method for this layout, built from the touch layers and, for a physical keyboard used with it, the hardware layers. The app is the developer's. Every member is optional: an absent one is supplied by its default rule in `targets/androidime.md`, reported as `androidimeDefault.<rule>`. The target has no position table.",
      spec: ["SPEC.md §16.7"],
      description:
        "Android on-screen keyboard build choices: the sources of one input method for this layout (SPEC §16.7, targets/androidime.md).",
      examples: [
        {
          packageName: "org.example.keyboards.sv_ref.ime",
          language: "sv",
          physicalKeys: true,
          returnKeyLabels: { done: "Klar" },
          popupColumns: 5,
          systemRow: ["layerSwitch", "nextKeyboard", "space", "enter"],
        },
      ],
      invalidExamples: [
        { json: { appName: "Case" }, error: "the app's name is the developer's, not a member of targets.androidime" },
        { json: { notAMember: true }, error: "targets.androidime is a closed object" },
      ],
    });

/** An iOS on-screen keyboard, the sources of one keyboard extension for this layout (SPEC §16.8). */
const TargetsIos =
  z
    .strictObject({
      language: TouchLanguage.meta({
        description: "PrimaryLanguage of the keyboard extension's Info.plist, a BCP 47 tag (rule language).",
        doc: [
          "The keyboard's language, written as `PrimaryLanguage` in `NSExtensionAttributes` of the extension's `Info.plist`.",
          "",
          "- **Default** (rule `language`, `iosDefault.language`): the language subtag of `metadata.id`.",
          "- A BCP 47 tag: letters, then subtags joined by `-`.",
        ].join("\n"),
        examples: ["sv", "fo", "sr-Latn"],
        invalidExamples: [
          { json: "da_DK", error: "subtags are joined by a hyphen, not an underscore" },
          { json: "", error: "a language tag is not empty" },
        ],
        spec: ["SPEC.md §16.8", "targets/ios.md §1", "targets/ios.md §4"],
      }).optional(),
      returnKeyLabels: returnKeyLabels(
        ["default", "go", "google", "join", "next", "route", "search", "send", "yahoo", "done", "emergencyCall", "continue"],
        "An iOS return key type (UIReturnKeyType)",
      )
        .meta({
          description:
            "The Return key's label per iOS return key type of the text field (UIReturnKeyType) (rule returnKeyLabels).",
          doc: [
            "The label of the Return key (the system row's `enter`, and a key with `function` `enter` that no `displays` entry or output labels) for each return key type a text field asks for. The key inserts U+000A.",
            "",
            "- **Default** (rule `returnKeyLabels`, `iosDefault.returnKeyLabels`), per type: `default` ⏎ (U+23CE), `go` Go, `google` Google, `join` Join, `next` Next, `route` Route, `search` Search, `send` Send, `yahoo` Yahoo, `done` Done, `emergencyCall` Emergency, `continue` Continue. A type the file leaves out keeps its default label, and the build still reports `iosDefault.returnKeyLabels` for it.",
            "- The types are iOS's; Android's `previous` is not accepted here.",
          ].join("\n"),
          examples: [
            { default: "⏎", go: "Gå", search: "Sök", send: "Skicka", next: "Nästa", done: "Klar", continue: "Fortsätt" },
            { emergencyCall: "Nödsamtal", route: "Vägbeskrivning" },
          ],
          invalidExamples: [
            { json: { previous: "Back" }, error: "previous is an Android action, not an iOS return key type" },
            { json: { emergency: "SOS" }, error: "the return key type is emergencyCall" },
            { json: { done: null }, error: "a label is a JSON string (Text)" },
          ],
          spec: ["SPEC.md §16.8", "targets/ios.md §1", "targets/ios.md §2"],
        })
        .optional(),
      popupColumns: PopupColumns.meta({
        description: "Long-press popup: the number of choices per row, 1–16 (rule popupColumns).",
        doc: [
          "How many long-press choices (`longPressKeyIds`, SPEC §11.2) the popup shows per row. The popup is drawn inside the keyboard's own view.",
          "",
          "- **Default** (rule `popupColumns`, `iosDefault.popupColumns`): 8.",
          "- An integer from 1 to 16.",
        ].join("\n"),
        examples: [8, 5],
        invalidExamples: [
          { json: 0, error: "popupColumns is at least 1" },
          { json: 17, error: "popupColumns is at most 16" },
        ],
        spec: ["SPEC.md §16.8", "targets/ios.md §1", "targets/ios.md §2"],
      }).optional(),
      systemRow: SystemRow.meta({
        description:
          "The keys of the bottom row the target adds to every layer of a touch set with systemRow: true, left to right (rule systemRow).",
        doc: [
          "The row the target adds below the rows of every layer of a touch set with `systemRow: true`, as for `targets.androidime.systemRow` (`targets/androidime.md` §2.1). Sets without it are not changed.",
          "",
          "- **Default** (rule `systemRow`, `iosDefault.systemRow`): `layerSwitch`, `nextKeyboard`, `space`, `enter`.",
          "- `nextKeyboard` is hidden while iOS says the keyboard need not offer one (`needsInputModeSwitchKey` false).",
          "- A set without `systemRow` is not served by this member: rule `nextKeyboardKey` adds a next-keyboard key at the start of the last row of each of its layers that has none.",
          "- `{ \"keyId\": … }` places a key of the file. The key must exist (SPEC §19 item 1).",
        ].join("\n"),
        examples: [
          ["layerSwitch", "nextKeyboard", "space", "enter"],
          ["nextKeyboard", "layerSwitch", "space", { keyId: "period" }, "enter"],
        ],
        invalidExamples: [
          { json: [], error: "systemRow holds at least one key" },
          { json: [{ keyId: "a", item: "space" }], error: "a { keyId } item has no other member" },
          { json: ["globe"], error: "the next-keyboard key is named nextKeyboard" },
        ],
        spec: ["SPEC.md §16.8", "SPEC.md §9.4", "targets/ios.md §1", "targets/ios.md §2", "targets/androidime.md §2.1"],
      }).optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for builds of this target. At each step of SPEC §17.2 it is asked before the file's own onLoss.",
        doc: [
          "The policy per loss kind for builds of this target. At each step of SPEC §17.2 it is asked before the file's top-level `onLoss`: the exact kind here, then the file's exact kind, then the `<prefix>.*` wildcard here and in the file, then `default` here and in the file. The kinds of this target are `ios.*` and `iosDefault.<rule>`.",
          "",
          "- `\"iosDefault.*\": \"error\"` makes the build fail on every choice a default rule made.",
          "- `ios.noTouchLayout` (no touch sets and no hardware layers) is fatal. `ios.hardwareDropped` (a file with touch sets and hardware layers, whose hardware layers iOS cannot serve) defaults to `accept`.",
        ].join("\n"),
        examples: [
          { kinds: { "iosDefault.*": "error" } },
          { default: "warning", kinds: { "ios.hardwareDropped": "accept", "ios.functionNotSupported": "error" } },
        ],
        invalidExamples: [
          { json: { kinds: { "ios.noSuchKind": "error" } }, error: "a kind must be one of SPEC §17.3 or a prefix wildcard" },
          { json: { kinds: { "iosDefault.*": "ignore" } }, error: "a policy is error, warning or accept" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/ios.md §0"],
      }).optional(),
    })
    .meta({
      id: "TargetsIos",
      doc: "Build choices for an iOS on-screen keyboard: the sources of one keyboard extension for this layout, built from the touch layers. The app, its bundle ids, version and signing are the developer's, not the file's. Every member is optional: an absent one is supplied by its default rule in `targets/ios.md`, reported as `iosDefault.<rule>`. The target has no position table.",
      spec: ["SPEC.md §16.8"],
      description:
        "iOS on-screen keyboard build choices: the sources of one keyboard extension for this layout (SPEC §16.8, targets/ios.md).",
      examples: [
        {
          language: "sv",
          returnKeyLabels: { done: "Klar" },
          popupColumns: 5,
          systemRow: ["nextKeyboard", "layerSwitch", "space", "enter"],
        },
      ],
      invalidExamples: [
        { json: { bundleId: "org.example.fo-case" }, error: "bundle ids are the developer's build settings, not a member of targets.ios" },
        { json: { notAMember: true }, error: "targets.ios is a closed object" },
      ],
    });

/** ChromeOS, a Manifest V3 input-method extension (SPEC §16.9). */
const TargetsChromeos =
  z
    .strictObject({
      name: z
        .string()
        .regex(/^[^\x00-\x1f\x7f]{1,75}$/u)
        .meta({
          description:
            "The extension's name and the input method's name in the ChromeOS settings: manifest name and input_components name, at most 75 characters (rule name).",
          doc: [
            "The name of the extension, written twice into `manifest.json`: as the manifest's `name` and as the `name` of its one `input_components` entry, which is the name the ChromeOS settings list the input method under.",
            "",
            "- **Default** (rule `name`, reported as `chromeosDefault.name`): `metadata.name`, cut to its first 75 characters (Unicode scalar values).",
            "- 1 to 75 characters, no control character (U+0000–U+001F, U+007F). The manifest's own limit is 75.",
            "- Localised names are not written (`general.metadataDropped`). The manifest has no `default_locale` or `_locales`.",
          ].join("\n"),
          examples: ["Latin AltGr (example)", "Føroyskt"],
          invalidExamples: [
            { json: "x".repeat(76), error: "a ChromeOS name has at most 75 characters" },
            { json: "", error: "a ChromeOS name has at least one character" },
            { json: "Latin\tAltGr", error: "a ChromeOS name has no control character" },
          ],
          spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "targets/chromeos.md §5", "coverage/chromeos.md §2"],
        })
        .optional(),
      engineId: z
        .string()
        .regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u)
        .meta({
          description:
            "The input component's id (input_components id), the engine id chrome.input.ime names; not Chrome's extension id (rule engineId).",
          doc: [
            "The `id` of the extension's one `input_components` entry: `chrome.input.ime` passes it as `engineID`, and the ChromeOS settings remember the input method by it. The build also names its output folder after it.",
            "",
            "- **Default** (rule `engineId`, `chromeosDefault.engineId`): `yakbd-` followed by the slug of `metadata.id` (the slug of `targets/macos.md` §1), cut to 64 characters.",
            "- 1 to 64 characters: ASCII letters, digits, `.`, `_` and `-`, starting with a letter or digit.",
            "- It is **not** the extension id: Chrome derives that itself, from the unpacked folder or the key the extension is published with.",
          ].join("\n"),
          examples: ["yakbd-en-t-k0-kblcros", "yakbd-fo-fo"],
          invalidExamples: [
            { json: "yakbd fo", error: "an engine id has no spaces" },
            { json: "-yakbd-fo", error: "an engine id starts with a letter or digit" },
            { json: "y".repeat(65), error: "an engine id has at most 64 characters" },
          ],
          spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "targets/chromeos.md §5", "coverage/chromeos.md §2"],
        })
        .optional(),
      version: z
        .string()
        .regex(/^(([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])){0,3}|0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])){0,2}|0\.0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])(\.(0|[1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5]))?|0\.0\.0\.([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5]))$/u)
        .meta({
          description:
            "The manifest version: one to four dot-separated integers 0–65535 without leading zeros, not all of them 0 (rule version).",
          doc: [
            "The manifest's `version`. An update of an installed build needs a higher version than the installed one. `metadata.version` is not written as `version_name`.",
            "",
            "- **Default** (rule `version`, `chromeosDefault.version`): the leading `a`, `a.b`, `a.b.c` or `a.b.c.d` digits of `metadata.version` when each part is 0–65535, has no leading zero and not every part is 0; otherwise `1.0`.",
            "- One to four dot-separated integers 0–65535 without leading zeros, not all of them 0 (the manifest versions Chrome accepts).",
          ].join("\n"),
          examples: ["1.2.0", "1.0", "2026.11.29.1"],
          invalidExamples: [
            { json: "1.2.3.4.5", error: "a ChromeOS version has at most four parts" },
            { json: "1.02", error: "a ChromeOS version part has no leading zero" },
            { json: "1.0-beta", error: "a ChromeOS version holds only digits and dots" },
            { json: "1.65536", error: "a ChromeOS version part is at most 65535" },
            { json: "0.0", error: "a ChromeOS version is not all zeros" },
          ],
          spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "coverage/chromeos.md §2"],
        })
        .optional(),
      language: TouchLanguage.meta({
        description: "The input component's language, a BCP 47 tag (rule language).",
        doc: [
          "The `language` of the extension's input component, written as a one-item list.",
          "",
          "- **Default** (rule `language`, `chromeosDefault.language`): the language subtag of `metadata.id`.",
          "- Form: letter subtags of 2–8 letters first, then `-` and subtags of 1–8 letters or digits.",
        ].join("\n"),
        examples: ["en", "fo", "da"],
        invalidExamples: [
          { json: "en_US", error: "a language tag separates its subtags with -" },
          { json: "e", error: "a language subtag has at least two letters" },
        ],
        spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "targets/chromeos.md §5", "coverage/chromeos.md §2"],
      }).optional(),
      description: z
        .string()
        .regex(/^[^\x00-\x1f\x7f]{1,132}$/u)
        .meta({
          description: "The manifest description, at most 132 characters (rule description).",
          doc: [
            "The manifest's `description`.",
            "",
            "- **Default** (rule `description`, `chromeosDefault.description`): `metadata.description`, else `metadata.name`, cut to its first 132 characters.",
            "- 1 to 132 characters, no control character. The manifest's own limit is 132.",
          ].join("\n"),
          examples: ["A small Latin layout with an AltGr layer and an acute dead key."],
          invalidExamples: [
            { json: "d".repeat(133), error: "a ChromeOS description has at most 132 characters" },
            { json: "Line one\nline two", error: "a ChromeOS description has no control character" },
          ],
          spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "coverage/chromeos.md §2"],
        })
        .optional(),
      systemLayout: z
        .string()
        .regex(/^[A-Za-z0-9][A-Za-z0-9:()_+-]{0,63}$/u)
        .meta({
          description:
            "The input component's layouts entry: the system keyboard layout ChromeOS keeps under the input method, which gives the keys the layout leaves to the system, Control and Alt shortcuts among them (rule systemLayout).",
          doc: [
            "The one `layouts` entry of the input component: the system keyboard layout ChromeOS keeps under the input method. The runtime types every key the layout owns itself. The system layout acts only on what the runtime passes through: keys the layout leaves alone, and every Control and Alt shortcut.",
            "",
            "- **Default** (rule `systemLayout`, `chromeosDefault.systemLayout`): `us`, which gives shortcuts the US letters.",
            "- A builder whose users expect shortcuts on other letters pins another value, in ChromeOS's own spelling, written as given. Only `us` has been measured.",
            "- With `us`, positions whose base-layer letter differs from the `us` letter there are listed by `chromeos.shortcutsFollowSystemLayout` (a warning): their shortcuts follow the `us` key caps.",
            "- 1 to 64 characters: ASCII letters, digits and `:`, `(`, `)`, `_`, `+`, `-`, starting with a letter or digit.",
          ].join("\n"),
          examples: ["us", "us(intl)"],
          invalidExamples: [
            { json: "us/intl", error: "a system layout has no /" },
            { json: "", error: "a system layout has at least one character" },
          ],
          spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "targets/chromeos.md §3", "coverage/chromeos.md §2"],
        })
        .optional(),
      keys: z
        .record(
          PositionId,
          z
            .strictObject({
              code: z
                .string()
                .regex(/^[A-Za-z][A-Za-z0-9]{0,63}$/u)
                .meta({
                  description: "The DOM KeyboardEvent code that ChromeOS reports for this position's key events. The runtime identifies the position by it (rule code).",
                  doc: [
                    "The `code` of the key events of this position: the runtime finds the position from the event's `code`, not from its `key`, which comes from the system layout (read only for Num Lock on `numLock` positions).",
                    "",
                    "- **Default** (rule `code`, `chromeosDefault.code`): the code of the position's name in `targets/chromeos-default-code.tsv`. Position names are W3C code values, so the table is the identity on the positions it lists.",
                    "- 1 to 64 ASCII letters and digits, starting with a letter.",
                    "- Two positions with one code are `chromeos.codeDuplicate`.",
                  ].join("\n"),
                  examples: ["KeyA", "IntlBackslash", "Numpad7"],
                  invalidExamples: [
                    { json: "1Key", error: "a DOM code starts with a letter" },
                    { json: "Key_A", error: "a DOM code holds only letters and digits" },
                  ],
                  spec: ["targets/chromeos.md §2", "coverage/chromeos.md §3"],
                }),
            })
            .meta({ description: "The ChromeOS key of one position: the DOM code that identifies it in key events." }),
        )
        .meta({
          description:
            "Per position: the DOM KeyboardEvent code its key events carry. Positions left out take the table's code (rule code, targets/chromeos-default-code.tsv).",
          doc: [
            "A map from position id to the DOM `KeyboardEvent.code` of that position. A pin overrides the position table for that position only.",
            "",
            "- **Default** (rule `code`, `chromeosDefault.code`): for a position not in the map, the code of its name in `targets/chromeos-default-code.tsv`. A position named otherwise (not a W3C code value) needs an entry here.",
            "- A position with a binding and no code is left out of the build: `chromeos.positionWithoutCode` (a warning) when another target's table has a row for it (`SysRq`, `Break`), `chromeos.codeMissing` (an error) otherwise.",
            "- Two positions with one code: `chromeos.codeDuplicate`. Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).",
            "- `pin -target chromeos` writes the code of every built position.",
          ].join("\n"),
          examples: [
            { KeyQ: { code: "KeyQ" }, KeyA: { code: "KeyA" }, Quote: { code: "Quote" } },
            { IntlBackslash: { code: "IntlBackslash" }, extraKey: { code: "IntlRo" } },
          ],
          invalidExamples: [
            { json: { KeyA: { code: "1Key" } }, error: "a DOM code starts with a letter" },
            { json: { KeyA: "KeyA" }, error: "each entry is an object with a code" },
            { json: { KeyA: {} }, error: "each entry needs code" },
            { json: { KeyA: { code: "KeyA", vk: "41" } }, error: "an entry holds only code" },
            { json: { "1Key": { code: "KeyA" } }, error: "a position id starts with a letter" },
          ],
          spec: ["SPEC.md §16", "SPEC.md §16.9", "SPEC.md §19", "targets/chromeos.md §1", "targets/chromeos.md §2", "coverage/chromeos.md §3"],
        })
        .optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for the ChromeOS build: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
        doc: [
          "The loss policy of the ChromeOS build (SPEC §17.2), for its `chromeos.*` losses, its defaulted choices `chromeosDefault.*` and the `general.*` losses it reports.",
          "",
          "- Precedence for a kind K (SPEC §17.2): `kinds[K]` here, then the file's `onLoss.kinds[K]`, then `<prefix>.*` here and in the file, then `default` here and in the file, then the default policy of K in SPEC §17.3. `accept` still lists the entry in the report.",
          "- Every use of a default rule is reported as `chromeosDefault.<rule>` with policy `accept` by default. `\"chromeosDefault.*\": \"error\"` makes the build fail unless every choice is pinned.",
          "- Kinds this target reports, with their default policies (SPEC §17.3): `chromeos.noHardwareLayers`, `chromeos.codeMissing` and `chromeos.codeDuplicate` (errors); `chromeos.positionWithoutCode`, `chromeos.shortcutsFollowSystemLayout`, `chromeos.modifierUnmapped`, `chromeos.controlCharacterDropped`, `chromeos.outputUnencodable`, `chromeos.settingNotCompiled`, `chromeos.markerNotCompiled`, `chromeos.transformNotCompiled` and `chromeos.reorderNotCompiled` (warnings); and `general.touchDropped` for touch layer sets.",
        ].join("\n"),
        examples: [
          { default: "warning", kinds: { "chromeosDefault.*": "error", "general.metadataDropped": "accept" } },
          { kinds: { "chromeos.shortcutsFollowSystemLayout": "accept", "chromeos.transformNotCompiled": "error" } },
        ],
        invalidExamples: [
          { json: { kinds: { "chromeos.noSuchKind": "error" } }, error: "chromeos.noSuchKind is not a loss kind" },
          { json: { kinds: { "chromeos.codeMissing": "ignore" } }, error: "a policy is error, warning or accept" },
          { json: { policy: "accept" }, error: "onLoss holds only default and kinds" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/chromeos.md §0", "targets/chromeos.md §2", "targets/chromeos.md §3", "targets/chromeos.md §4"],
      }).optional(),
    })
    .meta({
      id: "TargetsChromeos",
      description: "ChromeOS input-method build choices (SPEC §16.9, targets/chromeos.md).",
      doc: "The choices of the ChromeOS build: one Manifest V3 extension with one input component, a fixed runtime and the layout as data, built from the hardware layers by DOM `code`. Every member is optional. Where one is absent, its rule in `targets/chromeos.md` §1 decides and the build reports `chromeosDefault.<rule>`. `pin -target chromeos` writes every decided value, so the file no longer depends on the rules or the position table. Touch layer sets, displays and tests are not built (`targets/chromeos.md` §7).",
      examples: [
        {
          name: "Latin AltGr (example)",
          engineId: "yakbd-en-t-k0-kblcros",
          version: "1.2.0",
          language: "en",
          description: "A small Latin layout with an AltGr layer and an acute dead key.",
          systemLayout: "us",
          keys: { KeyQ: { code: "KeyQ" }, KeyA: { code: "KeyA" } },
          onLoss: { kinds: { "chromeosDefault.*": "error" } },
        },
      ],
      spec: ["SPEC.md §16.9", "targets/chromeos.md §1", "coverage/chromeos.md §2"],
    });

/** A Keyman keyboard or package id, also a file name (kmc: lower case letters, digits and _, no digit first). */
const KeymanId = z.string().regex(/^[a-z_][a-z0-9_]*$/u);

/** Keyman, a keyboard package `.kmp` with this one keyboard (SPEC §16.10). */
const TargetsKeyman =
  z
    .strictObject({
      keyboardId: KeymanId.meta({
        description:
          "The Keyman keyboard id: the base name of the keyboard source and of the compiled .kmx, the keyboard ID of the package; lower case letters, digits and _, not starting with a digit (rule keyboardId).",
        doc: [
          "The id Keyman knows the keyboard by: the base name of the keyboard source `source/<keyboardId>.xml`, of the compiled `build/<keyboardId>.kmx` and `.kvk`, the name of the build's folder, and the `ID` of the package's one `Keyboard`. Keyman installs and lists the keyboard by the `.kmx`.",
          "",
          "- **Default** (rule `keyboardId`, `keymanDefault.keyboardId`): `yakbd_` + the slug of `metadata.id`: lower case, each run of characters other than `a`–`z` and `0`–`9` becomes one `_`, no `_` at the start or end (`fo-FO` gives `yakbd_fo_fo`). The prefix keeps it clear of the ids of Keyman's own keyboard repository.",
          "- Lower case letters, digits and `_`, not starting with a digit. `kmc` warns (KM0400E) about a package name of another form, and both ids follow it.",
          "- The same on both routes.",
        ].join("\n"),
        examples: ["yakbd_fo_fo", "yakbd_und_latn_t_k0_kbldemo", "_fo_basic2"],
        invalidExamples: [
          { json: "fo-basic", error: "a Keyman id has no hyphen" },
          { json: "Fo_basic", error: "a Keyman id is lower case" },
          { json: "1fo", error: "a Keyman id does not start with a digit" },
          { json: "", error: "a Keyman id has at least one character" },
        ],
        spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §5"],
      }).optional(),
      packageId: KeymanId.meta({
        description:
          "The base name of the package source (.kps) and of the compiled package (.kmp); lower case letters, digits and _, not starting with a digit (rule packageId).",
        doc: [
          "The base name of the package source `source/<packageId>.kps` and of the package `build/<packageId>.kmp`. On Linux the installed keyboard lives under `…/<packageId>/<keyboardId>.kmx`.",
          "",
          "- **Default** (rule `packageId`, `keymanDefault.packageId`): the keyboard id (`keyboardId` or its default).",
          "- Same form as `keyboardId`: lower case letters, digits and `_`, not starting with a digit.",
        ].join("\n"),
        examples: ["yakbd_fo_fo", "fo_basic"],
        invalidExamples: [
          { json: "1fo", error: "a Keyman id does not start with a digit" },
          { json: "fo.basic", error: "a Keyman id holds only lower case letters, digits and _" },
        ],
        spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §5"],
      }).optional(),
      name: z
        .string()
        .regex(/^[^\x00-\x1f\x7f]+$/u)
        .meta({
          description: "The name of the keyboard and of its package, as Keyman shows it; no control character (rule name).",
          doc: [
            "The keyboard's name in Keyman: the `name` of the Keyman copy's keyboard source, the package's `Info` `Name` and its `Keyboard` `Name`.",
            "",
            "- **Default** (rule `name`, `keymanDefault.name`): `metadata.name`.",
            "- At least one character, no control character (U+0000–U+001F, U+007F). There is no length limit.",
          ].join("\n"),
          examples: ["Nordic Latin (example)", "Føroyskt & co"],
          invalidExamples: [
            { json: "a\tb", error: "a Keyman name has no control character" },
            { json: "", error: "a Keyman name has at least one character" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §3", "targets/keyman.md §5"],
        })
        .optional(),
      version: z
        .string()
        .regex(/^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/u)
        .meta({
          description:
            "The keyboard and package version, major.minor.patch: three integers without leading zeros, as kmc requires (rule version).",
          doc: [
            "The version of the keyboard (in its source) and of the package (`Info` `Version` and the `Keyboard`'s `Version`). `kmc` wants `major.minor.patch` (KM0000D otherwise).",
            "",
            "- **Default** (rule `version`, `keymanDefault.version`): the leading one, two or three dot-separated integers of `metadata.version`, written without leading zeros and padded with `.0` to three (`2.1` gives `2.1.0`, `01.2` gives `1.2.0`); `1.0.0` when it has none.",
            "- Exactly three integers without leading zeros.",
          ].join("\n"),
          examples: ["2.1.0", "0.10.0", "1.0.0"],
          invalidExamples: [
            { json: "1.0", error: "a Keyman version has three parts" },
            { json: "1.01.0", error: "a Keyman version part has no leading zero" },
            { json: "1.0.0.0", error: "a Keyman version has three parts" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §3"],
        })
        .optional(),
      copyright: z
        .string()
        .regex(/^[^\x00-\x1f\x7f]+$/u)
        .meta({
          description: "The package's copyright line (Info Copyright of the .kps); no control character (rule copyright).",
          doc: [
            "The `Copyright` of the package source's `Info`. The keyboard source carries none: the copyright moves to the package.",
            "",
            "- **Default** (rule `copyright`, `keymanDefault.copyright`): `metadata.copyright`. Without one, the package has no copyright line.",
            "- At least one character, no control character. There is no way to pin \"no line\": a pin leaves the default in place when `metadata.copyright` is empty.",
          ].join("\n"),
          examples: ["© 2026 The YAKBD contributors"],
          invalidExamples: [
            { json: "", error: "a copyright line has at least one character" },
            { json: "© 2026\nSomeone", error: "a copyright line has no control character" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §5", "targets/keyman.md §6"],
        })
        .optional(),
      languages: unique(
        z.array(TouchLanguage.meta({ description: "A BCP 47 tag the package lists for the keyboard." })).min(1),
      )
        .meta({
          description: "The BCP 47 tags the package lists for the keyboard, in order, at least one, each once (rule languages).",
          doc: [
            "The `Languages` of the package's `Keyboard`, in order.",
            "",
            "- **Default** (rule `languages`, `keymanDefault.languages`): the tag of `metadata.id` up to its first singleton subtag (`-t-`, `-u-`, `-x-`, …), then each of `metadata.locales` cut the same way, without repeats.",
            "- At least one tag, each once. Each tag is made of letter subtags of 2–8 letters first, then `-` and subtags of 1–8 letters or digits.",
          ].join("\n"),
          examples: [["fo", "da"], ["fo", "fo-Latn-FO", "en"]],
          invalidExamples: [
            { json: [], error: "a Keyman package lists at least one language" },
            { json: "fo", error: "languages is an array" },
            { json: ["fo_FO"], error: "a language tag separates its subtags with -" },
            { json: ["fo", "fo"], error: "each language is listed once" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §5"],
        })
        .optional(),
      kmcVersion: z
        .string()
        .regex(/^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/u)
        .meta({
          description:
            "The version of Keyman's compiler kmc the build was tested with. A build with another kmc reports keyman.kmcVersionUntested (rule kmcVersion).",
          doc: [
            "The `kmc` version the layout was tested with, a record rather than a choice of compiler: when a build runs `kmc` and `kmc --version` says another version, it reports `keyman.kmcVersionUntested` (a warning) and builds.",
            "",
            "- **Default** (rule `kmcVersion`, `keymanDefault.kmcVersion`): `18.0.255`, the version `targets/keyman.md` was measured with.",
            "- `major.minor.patch`, three integers without leading zeros; no pre-release suffix.",
          ].join("\n"),
          examples: ["18.0.255"],
          invalidExamples: [
            { json: "19.0.326-beta", error: "a kmc version has no pre-release suffix" },
            { json: "18.0", error: "a kmc version has three parts" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §6"],
        })
        .optional(),
      route: z
        .enum(["ldml", "kmn"])
        .meta({
          description:
            "The source kind the build writes for kmc: ldml (a CLDR keyboard, desktop Keyman only) or kmn (a Keyman keyboard source with its touch layout, every Keyman platform) (rule route, targets/keyman.md §9).",
          doc: [
            "Which source the build writes for `kmc`. The package rules (ids, name, version, copyright, languages, `kmcVersion`) are the same on both routes.",
            "",
            "- `ldml`: the CLDR keyboard 3.0 file of a Keyman copy of the layout, from the hardware layers. `kmc` makes a `.kmx` and `.kvk` for Keyman for Windows, macOS and Linux only (`keyman.desktopOnly`). Touch layer sets are left out (`keyman.touchNotCompiled`), and a file without hardware layers is `keyman.noHardwareLayers` (an error). The CLDR writer's `cldr.*` losses are this build's.",
            "- `kmn`: a `.kmn` source and, with touch sets, a touch layout, as `convert -to kmn` writes them. `kmc` makes a `.kmx` and a KeymanWeb `.js` (Keyman for Android, iOS and the web). The `kmn.*` and `keymantouch.*` losses are this build's; `keyman.desktopOnly`, `keyman.touchNotCompiled` and `keyman.noHardwareLayers` are not reported.",
            "- **Default** (rule `route`, `keymanDefault.route`): `kmn` when the file has touch layer sets, else `ldml`. The command line's `-route` overrides both.",
          ].join("\n"),
          examples: ["ldml", "kmn"],
          invalidExamples: [
            { json: "cldr", error: "a Keyman route is ldml or kmn" },
            { json: "KMN", error: "route values are lower case" },
          ],
          spec: ["SPEC.md §16.10", "targets/keyman.md §0", "targets/keyman.md §1", "targets/keyman.md §9", "coverage/kmn.md §5", "coverage/keymantouch.md §5"],
        })
        .optional(),
      onLoss: OnLoss.meta({
        description: "Loss policy for the Keyman build, also deciding the cldr, kmn and keymantouch losses of its source. Its entries come before the file's onLoss (SPEC §17.2).",
        doc: [
          "The loss policy of the Keyman build (SPEC §17.2), for its `keyman.*` losses and defaulted choices `keymanDefault.*`, and for the losses of the source it writes: the CLDR writer's `cldr.*` kinds on route `ldml`, the `kmn.*` and `keymantouch.*` kinds on route `kmn`.",
          "",
          "- Precedence for a kind K (SPEC §17.2): `kinds[K]` here, then the file's `onLoss.kinds[K]`, then `<prefix>.*` here and in the file, then `default` here and in the file, then the default policy of K in SPEC §17.3. `keyman.compilerRejected` is fatal: always `error`.",
          "- Every use of a default rule is reported as `keymanDefault.<rule>` with policy `accept` by default. `\"keymanDefault.*\": \"error\"` makes the build fail unless every choice is pinned. The form (`keymanDefault.form`) is pinned in `forms` and `hardware.formId`, not here.",
          "- Kinds this target reports, with their default policies (SPEC §17.3): `keyman.noHardwareLayers` (error, route `ldml`), `keyman.compilerRejected` (fatal), `keyman.touchNotCompiled`, `keyman.positionUnreachable` and `keyman.kmcVersionUntested` (warnings), `keyman.desktopOnly` (accept, route `ldml`) and `keyman.controlKeyLeftOut` (accept).",
        ].join("\n"),
        examples: [
          { default: "warning", kinds: { "keymanDefault.*": "error", "keyman.desktopOnly": "accept", "cldr.*": "accept" } },
          { kinds: { "keyman.positionUnreachable": "error", "kmn.passThroughKeys": "accept" } },
        ],
        invalidExamples: [
          { json: { kinds: { "keyman.noSuchKind": "error" } }, error: "keyman.noSuchKind is not a loss kind" },
          { json: { default: "ignore" }, error: "a policy is error, warning or accept" },
        ],
        spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/keyman.md §0", "targets/keyman.md §2", "targets/keyman.md §3", "targets/keyman.md §9"],
      }).optional(),
    })
    .meta({
      id: "TargetsKeyman",
      description: "Keyman package build choices (SPEC §16.10, targets/keyman.md).",
      doc: "The choices of the Keyman build: one keyboard package `.kmp` with this one keyboard, compiled by Keyman's compiler `kmc` from a source the build writes (a CLDR keyboard on route `ldml`, a `.kmn` with its touch layout on route `kmn`). Every member is optional. Where one is absent, its rule in `targets/keyman.md` §1 decides and the build reports `keymanDefault.<rule>`. A pin writes every rule's choice here except the form, which goes into `forms`, `positions` and `hardware.formId`, and an empty `metadata.copyright`, which stays a default.",
      examples: [
        {
          keyboardId: "yakbd_fo_fo",
          packageId: "yakbd_fo_fo",
          name: "Nordic Latin (example)",
          version: "2.1.0",
          copyright: "© 2026 The YAKBD contributors",
          languages: ["fo", "da"],
          kmcVersion: "18.0.255",
          route: "ldml",
          onLoss: { kinds: { "keymanDefault.*": "error" } },
        },
      ],
      spec: ["SPEC.md §16.10", "targets/keyman.md §1", "targets/keyman.md §5"],
    });

// ---- the file ----

/** The format versions this source generates, oldest first: 0.12 (D334) and 0.13 (D340). Each schema accepts only its own `kbl` value. */
export const versions = ["0.12", "0.13"] as const;
export type Version = (typeof versions)[number];

/** Where the generated JSON Schema of a version lives, and its `$id`. */
export const schemaPath = (v: Version) => `schema/${v}/kbl.schema.json`;
export const schemaId = (v: Version) => `https://yakbd.github.io/kbl-spec/schema/${v}/kbl.schema.json`;

/** The modifiers of a host stroke. */
const hostModifiers = ["shift", "ctrl", "alt", "altR", "gui"] as const;

/** One key press on the host's own keyboard layout: a host key and the modifiers held with it (SPEC §16.12). */
const HostStroke = z
  .strictObject({
    position: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]{0,63}$/u)
      .meta({
        description: "The host key, by its W3C code value (as a position name). It is a key of the host, not a position of this file.",
        doc: [
          "The key of the host keyboard that types the character, named as positions are named (SPEC §6.1): the W3C `KeyboardEvent.code` value of the key (`KeyA`, `Digit5`, `IntlBackslash`). It names a key of the host's layout, not a position of this file, so it needs no entry in `positions` (SPEC §19 item 1 does not apply).",
          "",
          "- A build sends the key of the target's position table for this name (`targets/qmk-default-keycode.tsv`, `targets/kanata-default-keyname.tsv`). A name without a row there makes the character not typable (`qmk.characterNotTypable`, `kanata.characterNotTypable`).",
        ].join("\n"),
        examples: ["KeyA", "Digit5", "IntlBackslash"],
        invalidExamples: [
          { json: "1Key", error: "a host key name starts with a letter" },
          { json: "Key A", error: "a host key name has letters, digits and _ only" },
        ],
        spec: ["SPEC.md §16.12"],
      }),
    modifiers: unique(z.array(z.enum(hostModifiers).meta({ description: "A host modifier: shift, ctrl, alt, altR (AltGr) or gui." })))
      .refine((m) => !(m.includes("alt") && m.includes("altR")), { error: "alt and altR exclude each other" })
      .meta({
        description: "The host modifiers held with the key: shift, ctrl, alt, altR (right Alt, AltGr) and gui, each once; not alt with altR. Default: none.",
        doc: [
          "The modifiers the host must see held while the key is pressed. **Default**: none.",
          "",
          "- `shift`: Shift; `ctrl`: Control; `alt`: left Alt (Option on macOS); `altR`: right Alt, which is AltGr where the host layout has one; `gui`: the Windows, Command or Super key.",
          "- Each at most once. `alt` and `altR` exclude each other.",
        ].join("\n"),
        examples: [["shift"], ["altR"], ["shift", "altR"]],
        invalidExamples: [
          { json: ["shift", "shift"], error: "a modifier appears once" },
          { json: ["alt", "altR"], error: "alt and altR exclude each other" },
          { json: ["altGr"], error: "AltGr is altR" },
        ],
        spec: ["SPEC.md §16.12"],
        not: { allOf: [{ contains: { const: "alt" } }, { contains: { const: "altR" } }] },
      })
      .optional(),
  })
  .meta({
    id: "HostStroke",
    description: "One key press of the host keyboard layout: the host key and the modifiers held with it (SPEC §16.12).",
    doc: "One key press on the host: the host key `position` and the `modifiers` held with it. The character it types is the key of `hostLayout.characters` that holds it.",
    examples: [{ position: "KeyA" }, { position: "KeyE", modifiers: ["altR"] }, { position: "Digit2", modifiers: ["shift"] }],
    invalidExamples: [
      { json: { modifiers: ["shift"] }, error: "a host stroke needs position" },
      { json: { position: "KeyA", modifiers: ["alt", "altR"] }, error: "alt and altR exclude each other" },
    ],
    spec: ["SPEC.md §16.12"],
  });

/** The host table (SPEC §16.12, D323). */
const HostLayout = z
  .strictObject({
    name: z
      .string()
      .regex(/^[^\x00-\x1f\x7f]{1,128}$/u)
      .meta({
        description: "The name of the host keyboard layout the table types under, 1 to 128 characters without control characters; informative.",
        doc: "The name of the keyboard layout the host must have selected, as its source names it (`US`, `Danish`, `German (Switzerland)`). Informative: no build reads it; the Kanata output names it in its first comment line. No default: without it no name is written.",
        examples: ["US", "Danish", "German (Switzerland)"],
        invalidExamples: [
          { json: "", error: "a host layout name has at least one character" },
          { json: "US\nIntl", error: "a host layout name has no control character" },
        ],
        spec: ["SPEC.md §16.12"],
      })
      .optional(),
    characters: z
      .record(
        z
          .string()
          .regex(/^[\s\S]$/u)
          .meta({ description: "One character (one Unicode scalar value).", examples: ["a", "€", "\r"] }),
        HostStroke,
      )
      .meta({
        description: "Per character: the host key press that types it under the host layout.",
        doc: [
          "A map from one character (one Unicode scalar value, control characters included) to the key press that types it on the host. A build looks every character a binding types up here (SPEC §16.13, §16.14). A character without an entry is not typable (`qmk.characterNotTypable`, `kanata.characterNotTypable`).",
          "",
          "- One press per character: a character the host types only with a dead key or several keys has no entry.",
          "- Control characters type with the keys that send them: `\\r` with `Enter`, `\\t` with `Tab`, `\\b` (the backspace action) with `Backspace`, `\\u001b` with `Escape`.",
          "- Several characters may name one press: the table is read from character to press only.",
        ].join("\n"),
        examples: [
          { a: { position: "KeyA" }, A: { position: "KeyA", modifiers: ["shift"] }, "€": { position: "Digit5", modifiers: ["altR"] } },
          { "\r": { position: "Enter" }, " ": { position: "Space" } },
        ],
        invalidExamples: [
          { json: { ab: { position: "KeyA" } }, error: "a key of characters is one character" },
          { json: { a: "KeyA" }, error: "each character maps to a host stroke object" },
        ],
        spec: ["SPEC.md §16.12"],
      }),
  })
  .meta({
    id: "HostLayout",
    description: "The host table (SPEC §16.12): per character, the key press that types it under a named host keyboard layout.",
    doc: "The keyboard layout of the computer a programmable keyboard is plugged into (QMK, VIA, Vial; `targets.qmk`) or that runs Kanata (`targets.kanata`): for each character, the host key and modifiers that type it. Such a keyboard sends keys, not characters, so these builds type a character by sending the press this table gives (D323). The table is held in the file (SPEC §1, self-contained). A tool fills it from a layout file of the host (a `.klc`, a layout DLL, a `.keylayout` or an XKB symbols file). The builds type correctly only while the host has this layout selected.",
    examples: [
      {
        name: "US",
        characters: { a: { position: "KeyA" }, A: { position: "KeyA", modifiers: ["shift"] }, "1": { position: "Digit1" }, "!": { position: "Digit1", modifiers: ["shift"] } },
      },
    ],
    invalidExamples: [{ json: { name: "US" }, error: "a host layout needs characters" }],
    spec: ["SPEC.md §16.12"],
  });

/** A firmware or Kanata layer built for one modifier state of the hardware layers (SPEC §16.13, §16.14). */
const RemapLayer = z
  .strictObject({
    modifiers: ModifierSet.meta({
      description: "The modifier state whose bindings this layer types (SPEC §7.3).",
      doc: "The modifier state of the hardware layers this layer types: each position types its binding for this state (SPEC §9.3). With `[]` the layer types the bindings of the base layer.",
      examples: [["shift"], ["altR"], ["shift", "altR"]],
      spec: ["targets/qmk.md §4", "targets/kanata.md §3"],
    }),
    keys: unique(z.array(PositionId).min(1)).meta({
      description: "The positions whose key turns the layer on while held; at least one, each once.",
      doc: "The positions whose key turns this layer on while it is held, in place of what it does in the base layer (`qmk.layerKeyBound`, `kanata.layerKeyBound` when it has a binding there). Such a key no longer sends its own key to the host: a Shift key that is a layer key sends no Shift. Each must be a position of the file (SPEC §19 item 1).",
      examples: [["ShiftLeft", "ShiftRight"], ["AltRight"]],
      invalidExamples: [
        { json: [], error: "a layer has at least one key" },
        { json: ["AltRight", "AltRight"], error: "a key appears once" },
      ],
      spec: ["targets/qmk.md §4", "targets/kanata.md §3"],
    }),
  })
  .meta({
    id: "RemapLayer",
    description: "A layer built for one modifier state, turned on while one of its keys is held (targets/qmk.md §4, targets/kanata.md §3).",
    doc: "A layer of the firmware (QMK, VIA, Vial) or of Kanata that types one modifier state of the hardware layers: while one of `keys` is held, each position types its binding for `modifiers`, sent as the host press of `hostLayout`. A position the base layer binds and that state does not types nothing; the other positions fall through to the base layer.",
    examples: [
      { modifiers: ["altR"], keys: ["AltRight"] },
      { modifiers: ["shift"], keys: ["ShiftLeft", "ShiftRight"] },
    ],
    invalidExamples: [{ json: { modifiers: ["altR"] }, error: "a layer needs keys" }],
    spec: ["targets/qmk.md §4", "targets/kanata.md §3"],
  });

const remapLayers = (target: "qmk" | "kanata") =>
  z
    .array(RemapLayer)
    .max(15)
    .meta({
      description: `The layers built above the base layer, at most 15 (rule layers: none). Layer n of the ${target === "qmk" ? "firmware" : "Kanata file"} is entry n-1.`,
      doc: [
        `The layers built above the base layer. Entry 1 is layer 1. Each types one modifier state while one of its keys is held (\`RemapLayer\`).`,
        "",
        `- **Default** (rule \`layers\`, \`${target}Default.layers\`): none. Every modifier key stays the host's own key, and every modifier state other than the base state types what the host layout gives for the held modifiers and the base layer's press (\`${target}.stateFromHost\`, one entry per state not built).`,
        `- A state built here types its own bindings, and its keys send no modifier to the host.`,
        target === "qmk"
          ? "- At most 15: layer numbers 0–15, the layers QMK's `LT` and `LM` reach. VIA and Vial hold at most `layerCount` layers in all (`qmk.tooManyLayers`)."
          : "- At most 15, as for `targets.qmk.layers`.",
      ].join("\n"),
      examples: [[{ modifiers: ["altR"], keys: ["AltRight"] }], []],
      invalidExamples: [{ json: { modifiers: ["altR"], keys: ["AltRight"] }, error: "layers is an array" }],
      spec: [target === "qmk" ? "targets/qmk.md §4" : "targets/kanata.md §3"],
    });

/** QMK keycode text as keymap.json holds it: a name, or a name with arguments such as LSFT(KC_A) or MO(1). */
const QmkKeycode = z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*(\([A-Za-z0-9_(), |]*\))?$/u);

/** The largest unsigned 64-bit integer, for the Vial uid. */
const decimalAtMost = (max: string) => {
  const alts = ["0", `[1-9][0-9]{0,${max.length - 2}}`];
  for (let i = 0; i < max.length; i++) {
    const d = Number(max[i]);
    const low = i === 0 ? 1 : 0;
    if (d > low) alts.push(`${max.slice(0, i)}[${low}-${d - 1}][0-9]{${max.length - i - 1}}`);
  }
  alts.push(max);
  return new RegExp(`^(${alts.join("|")})$`, "u");
};

const TargetsQmk = z
  .strictObject({
    keyboard: z
      .string()
      .regex(/^[A-Za-z0-9_][A-Za-z0-9_./+-]{0,249}$/u)
      .meta({
        description: "The QMK keyboard name, as qmk_firmware's keyboards/ folder names it (keymap.json keyboard).",
        doc: [
          "The keyboard's name in QMK, its folder under `keyboards/` of `qmk_firmware` (`planck/rev6`, `crkbd/rev1`), written as `keyboard` of `keymap.json`.",
          "",
          "- No default: a `keymap.json` build without it is `qmk.boardMissing` (fatal). A tool fills it from the board's `info.json` or `keyboard.json`.",
          "- 1 to 250 characters: ASCII letters, digits, `_`, `.`, `/`, `+` and `-`.",
        ].join("\n"),
        examples: ["planck/rev6", "crkbd/rev1"],
        invalidExamples: [
          { json: "planck rev6", error: "a QMK keyboard name has no spaces" },
          { json: "", error: "a QMK keyboard name has at least one character" },
        ],
        spec: ["SPEC.md §16.13", "targets/qmk.md §3", "coverage/qmk.md §2"],
      })
      .optional(),
    layout: z
      .string()
      .regex(/^LAYOUT(_[0-9A-Za-z_]{1,240})?$/u)
      .meta({
        description: "The board's layout macro (LAYOUT or LAYOUT_<name>) whose key list keys follows (keymap.json layout).",
        doc: [
          "The layout macro of the board that `keys` follows, written as `layout` of `keymap.json`: `LAYOUT` or `LAYOUT_` and a name, one of the `layouts` of the board's `info.json`.",
          "",
          "- No default: a `keymap.json` build without it is `qmk.boardMissing` (fatal).",
        ].join("\n"),
        examples: ["LAYOUT_ortho_4x12", "LAYOUT_60_ansi", "LAYOUT"],
        invalidExamples: [{ json: "layout_60_ansi", error: "a layout macro starts with LAYOUT" }],
        spec: ["SPEC.md §16.13", "targets/qmk.md §3", "coverage/qmk.md §2"],
      })
      .optional(),
    keymap: z
      .string()
      .regex(/^[A-Za-z0-9_-]{1,64}$/u)
      .meta({
        description: "The keymap name written as keymap.json keymap (rule keymap: yakbd).",
        doc: "The keymap's name, written as `keymap` of `keymap.json`. QMK's tools name the keymap's folder after it.\n\n- **Default** (rule `keymap`, `qmkDefault.keymap`): `yakbd`.\n- 1 to 64 ASCII letters, digits, `_` and `-`.",
        examples: ["yakbd", "fo_fo"],
        invalidExamples: [{ json: "my keymap", error: "a keymap name has no spaces" }],
        spec: ["SPEC.md §16.13", "targets/qmk.md §1", "coverage/qmk.md §2"],
      })
      .optional(),
    keys: z
      .array(
        z
          .strictObject({
            position: PositionId.meta({
              description: "The position of the file this board key is; absent: the board key has none.",
              doc: "The position of the file that this key of the board is. A board key without one types what `keycode` says, else nothing (`KC_NO`) in the base layer and falls through (`KC_TRNS`) in the others. Several board keys may have one position (two Space keys), and each types it. A position of the file (SPEC §19 item 1).",
              examples: ["KeyQ", "Space"],
            }).optional(),
            matrix: z
              .array(z.int().min(0).max(255).meta({ description: "A row or column number, 0 to 255." }))
              .length(2)
              .meta({
                description: "The key's place in the board's switch matrix, [row, column], as info.json matrix gives it. The VIA and Vial outputs need it.",
                doc: "The key's place in the switch matrix of the board, `[row, column]` as the `matrix` of its `info.json` layout entry gives it. The VIA and Vial outputs hold one keycode per matrix place and need it on every key (`qmk.matrixMissing`); `keymap.json` does not read it.",
                examples: [[0, 0], [3, 11]],
                invalidExamples: [
                  { json: [0], error: "a matrix place is [row, column]" },
                  { json: [0, 256], error: "a row or column is at most 255" },
                ],
              })
              .optional(),
            keycode: QmkKeycode.meta({
              description: "A QMK keycode written for this key in the base layer as it stands, overriding its binding and rule keycode.",
              doc: "A QMK keycode the base layer holds for this key, written as it stands, in place of the key's binding and of rule `keycode` (`KC_MUTE`, `KC_F13`, `LT(1,KC_SPC)`). The VIA and Vial outputs write each name of it that `targets/qmk-default-keycode.tsv` holds in its `via` spelling, the rest as it stands. The build does not check it.",
              examples: ["KC_MUTE", "KC_F13", "LT(1,KC_SPC)"],
              invalidExamples: [{ json: "KC MUTE", error: "a keycode has no spaces" }],
            }).optional(),
          })
          .meta({ description: "One key of the board's layout macro: its position in this file, its matrix place and a pinned keycode." }),
      )
      .min(1)
      .max(1024)
      .meta({
        description: "The keys of the board's layout macro in its order: per key the position of this file, its matrix place and an optional keycode.",
        doc: [
          "The keys of the layout macro `layout`, in the order of its key list in the board's `info.json` (the order of every layer of `keymap.json`). Each says which position of this file it is.",
          "",
          "- No default in a build: without it a build is `qmk.boardMissing` (fatal).",
          "- A tool that fills it from an `info.json` assigns positions by rule `positions` (`targets/qmk.md` §3), knowingly wrong for many boards. Such keys say so in `qmkDefault.positions`.",
          "- A position bound in a built layer that no key names is left out (`qmk.positionWithoutBoardKey`).",
        ].join("\n"),
        examples: [
          [
            { position: "KeyQ", matrix: [0, 0] },
            { position: "KeyW", matrix: [0, 1] },
            { matrix: [0, 2], keycode: "KC_MUTE" },
          ],
        ],
        invalidExamples: [
          { json: [], error: "a board has at least one key" },
          { json: [{ position: "KeyQ", row: 0 }], error: "a board key has position, matrix and keycode only" },
        ],
        spec: ["SPEC.md §16.13", "targets/qmk.md §3", "coverage/qmk.md §2"],
      })
      .optional(),
    matrix: z
      .strictObject({
        rows: z.int().min(1).max(256).meta({ description: "The number of matrix rows, 1 to 256.", doc: "The number of rows of the switch matrix, 1 to 256.", examples: [4], invalidExamples: [{ json: 0, error: "a matrix has at least one row" }] }),
        cols: z.int().min(1).max(256).meta({ description: "The number of matrix columns, 1 to 256.", doc: "The number of columns of the switch matrix, 1 to 256.", examples: [12], invalidExamples: [{ json: 257, error: "a matrix has at most 256 columns" }] }),
      })
      .meta({
        description: "The size of the board's switch matrix, for the VIA and Vial outputs (rule matrix: one more than the largest row and column of keys).",
        doc: "The size of the switch matrix: VIA and Vial hold one keycode per place of it, row by row.\n\n- **Default** (rule `matrix`, `qmkDefault.matrix`): one more than the largest row and the largest column of `keys[].matrix`.\n- Places no key uses hold `KC_NO` in the VIA and Vial outputs.",
        examples: [{ rows: 4, cols: 12 }],
        invalidExamples: [{ json: { rows: 0, cols: 12 }, error: "a matrix has at least one row" }],
        spec: ["SPEC.md §16.13", "targets/qmk.md §6", "coverage/qmk.md §3"],
      })
      .optional(),
    layers: remapLayers("qmk").optional(),
    layerCount: z
      .int()
      .min(1)
      .max(32)
      .meta({
        description: "The number of layers the board's firmware holds for VIA and Vial, 1 to 32 (rule layerCount: 4).",
        doc: "The number of keymap layers the board's VIA or Vial firmware holds (QMK's `DYNAMIC_KEYMAP_LAYER_COUNT`). The VIA and Vial outputs write the built layers only; more built layers than this are `qmk.tooManyLayers`.\n\n- **Default** (rule `layerCount`, `qmkDefault.layerCount`): 4, QMK's default.",
        examples: [4, 8],
        invalidExamples: [{ json: 0, error: "a board holds at least one layer" }],
        spec: ["SPEC.md §16.13", "targets/qmk.md §6"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for the QMK keymap.json output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: [
        "The loss policy of the `keymap.json` output and import (SPEC §17.2; the VIA and Vial outputs have their own, `targets.via.onLoss` and `targets.vial.onLoss`), for its `qmk.*` losses, its defaulted choices `qmkDefault.*` and the `general.*` losses it reports.",
        "",
        "- Every use of a default rule is reported as `qmkDefault.<rule>` with policy `accept` by default. `\"qmkDefault.*\": \"error\"` makes the build fail unless every choice is pinned.",
        "- Kinds of the target with their default policies (SPEC §17.3): `qmk.boardMissing`, `qmk.matrixMissing`, `qmk.viaIdMissing` and `qmk.malformed` (fatal); `qmk.noHardwareLayers`, `qmk.hostLayoutMissing`, `qmk.characterNotTypable`, `qmk.outputNotOneCharacter` and `qmk.tooManyLayers` (errors); `qmk.positionWithoutBoardKey`, `qmk.keycodeMissing`, `qmk.deadKeyNotCompiled`, `qmk.stateFromHost`, `qmk.layerKeyBound`, `qmk.transformNotCompiled`, `qmk.keycodeNotImported` and `qmk.layerNotImported` (warnings).",
      ].join("\n"),
      examples: [
        { kinds: { "qmk.characterNotTypable": "accept", "qmk.stateFromHost": "accept" } },
        { default: "warning", kinds: { "qmkDefault.*": "error" } },
      ],
      invalidExamples: [{ json: { kinds: { "qmk.noSuchKind": "error" } }, error: "qmk.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/qmk.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsQmk",
    description: "Programmable keyboards (SPEC §16.13, targets/qmk.md): the QMK keymap.json output, and the board and layers the VIA and Vial outputs also read. Characters come from hostLayout.",
    doc: "The choices of the QMK target, which writes a QMK `keymap.json` for one board. The VIA and Vial outputs (`targets.via`, `targets.vial`) read the board and layers from here when present. The firmware sends keys, not characters: each character a binding types is sent as the host press `hostLayout` gives (D323, D324). The board (`keyboard`, `layout`, `keys`) has no default. A tool fills it from the board's `info.json`. Every other member is optional. Where one is absent, its rule in `targets/qmk.md` §1 decides and the build reports `qmkDefault.<rule>`.",
    examples: [
      {
        keyboard: "planck/rev6",
        layout: "LAYOUT_ortho_4x12",
        keys: [
          { position: "KeyQ", matrix: [0, 0] },
          { position: "KeyW", matrix: [0, 1] },
        ],
        layers: [{ modifiers: ["altR"], keys: ["AltRight"] }],
      },
    ],
    spec: ["SPEC.md §16.13", "targets/qmk.md §1", "coverage/qmk.md §2"],
  });

/** The VIA output (SPEC §16.17): the board's USB ids and the file's name; the board itself comes from targets.qmk. */
const TargetsVia = z
  .strictObject({
    name: z
      .string()
      .regex(/^[^\x00-\x1f\x7f]{1,250}$/u)
      .meta({
        description: "The name the VIA file carries (rule viaName: metadata.name).",
        doc: "The `name` of the VIA file. VIA shows it when the file belongs to another keyboard.\n\n- **Default** (rule `viaName`, `qmkDefault.viaName`): `metadata.name`, cut to 250 characters.",
        examples: ["Planck rev6"],
        invalidExamples: [{ json: "", error: "a VIA name has at least one character" }],
      })
      .optional(),
    vendorId: z
      .string()
      .regex(/^0x[0-9A-Fa-f]{4}$/u)
      .meta({
        description: "The board's USB vendor id, 0x and four hexadecimal digits (info.json usb.vid).",
        doc: "The board's USB vendor id as its `info.json` gives it (`usb.vid`): `0x` and four hexadecimal digits. VIA loads a file only on the board with this vendor and product id.",
        examples: ["0x03A8"],
        invalidExamples: [{ json: "03A8", error: "a vendor id starts with 0x" }],
      })
      .optional(),
    productId: z
      .string()
      .regex(/^0x[0-9A-Fa-f]{4}$/u)
      .meta({
        description: "The board's USB product id, 0x and four hexadecimal digits (info.json usb.pid).",
        doc: "The board's USB product id as its `info.json` gives it (`usb.pid`): `0x` and four hexadecimal digits.",
        examples: ["0xA4F9"],
        invalidExamples: [{ json: "0xA4F", error: "a product id has four hexadecimal digits" }],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for the VIA .layout.json output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: "The loss policy of the VIA `.layout.json` output (SPEC §17.2), for the `qmk.*` losses and `qmkDefault.*` choices it reports (`targets/qmk.md`) and the `general.*` losses. Looked up before the file-wide `onLoss`.",
      examples: [{ kinds: { "qmk.characterNotTypable": "accept" } }],
      invalidExamples: [{ json: { kinds: { "via.noSuchKind": "error" } }, error: "via.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/qmk.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsVia",
    description: "The VIA .layout.json output (SPEC §16.17): the board's USB vendor and product id and the file's name. The board comes from targets.qmk.",
    doc: "What the VIA `.layout.json` output needs besides the board of `targets.qmk` (`keyboard`, `layout`, `keys` with their `matrix`, `matrix`, `layerCount`, `layers`): the board's USB ids, which VIA checks before it loads the file. A VIA output without both ids is `qmk.viaIdMissing` (fatal; the way through is to give `vendorId` and `productId` here). `{}` adds the output with its default rules.",
    examples: [{ vendorId: "0x03A8", productId: "0xA4F9" }, { name: "Planck rev6", vendorId: "0x03A8", productId: "0xA4F9" }, {}],
    invalidExamples: [{ json: { vendorId: "03A8" }, error: "a vendor id starts with 0x" }],
    spec: ["SPEC.md §16.17", "targets/qmk.md §6", "coverage/qmk.md §3"],
  });

/** The Vial output (SPEC §16.18): the board's keyboard id and layout options; the board itself comes from targets.qmk. */
const TargetsVial = z
  .strictObject({
    uid: z
      .string()
      .regex(decimalAtMost("18446744073709551615"))
      .meta({
        description: "The board's Vial keyboard id as a decimal string, 0 to 18446744073709551615 (rule vialUid: 0).",
        doc: "The board's Vial keyboard id (`VIAL_KEYBOARD_UID`), the unsigned 64-bit number `uid` of a `.vil` file, held as a decimal string because it can exceed the integers JSON readers hold exactly. The output writes it as a JSON number. Vial asks before it loads a file whose `uid` is not the board's.\n\n- **Default** (rule `vialUid`, `qmkDefault.vialUid`): `0`.",
        examples: ["0", "12345678901234567890"],
        invalidExamples: [
          { json: "18446744073709551616", error: "a Vial uid is at most 18446744073709551615" },
          { json: "0x10", error: "a Vial uid is decimal" },
        ],
      })
      .optional(),
    layoutOptions: z
      .int()
      .min(0)
      .max(4294967295)
      .meta({
        description: "The Vial layout options the file sets, an unsigned 32-bit integer (rule vialLayoutOptions: 0).",
        doc: "The `layout_options` value of the `.vil` file: Vial sets the board's layout options (the choices of its VIA definition, such as a split Backspace) to it when it loads the file.\n\n- **Default** (rule `vialLayoutOptions`, `qmkDefault.vialLayoutOptions`): `0`, every option at its first choice.",
        examples: [0, 3],
        invalidExamples: [{ json: -1, error: "layout options are at least 0" }],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for the Vial .vil output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: "The loss policy of the Vial `.vil` output (SPEC §17.2), for the `qmk.*` losses and `qmkDefault.*` choices it reports (`targets/qmk.md`) and the `general.*` losses. Looked up before the file-wide `onLoss`.",
      examples: [{ kinds: { "qmk.characterNotTypable": "accept" } }],
      invalidExamples: [{ json: { kinds: { "vial.noSuchKind": "error" } }, error: "vial.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/qmk.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsVial",
    description: "The Vial .vil output (SPEC §16.18): the board's keyboard id and layout options. The board comes from targets.qmk.",
    doc: "What the Vial `.vil` output takes besides the board of `targets.qmk` (`keys` with their `matrix`, `matrix`, `layerCount`, `layers`). Every member has a default rule. `{}` adds the output with them.",
    examples: [{ uid: "12345678901234567890", layoutOptions: 0 }, {}],
    invalidExamples: [{ json: { uid: 5 }, error: "a Vial uid is a string" }],
    spec: ["SPEC.md §16.18", "targets/qmk.md §6", "coverage/qmk.md §4"],
  });

const TargetsKanata = z
  .strictObject({
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            name: z
              .string()
              .regex(/^[!#-'*-:<-~]{1,32}$/u)
              .meta({
                description: "The Kanata key name of this position's key (rule keyName).",
                doc: "The name Kanata knows the position's key by, written in `defsrc` and wherever the key is sent.\n\n- **Default** (rule `keyName`, `kanataDefault.keyName`): the name of the position in `targets/kanata-default-keyname.tsv`.\n- 1 to 32 printable ASCII characters other than space, `\"`, `(`, `)` and `;`.",
                examples: ["a", "grv", "102d"],
                invalidExamples: [
                  { json: "(a)", error: "a Kanata key name has no parentheses" },
                  { json: "", error: "a Kanata key name has at least one character" },
                ],
              }),
          })
          .meta({ description: "The Kanata key of one position." }),
      )
      .meta({
        description: "Per position: its Kanata key name. Positions left out take the table's name (rule keyName, targets/kanata-default-keyname.tsv).",
        doc: [
          "A map from position id to the Kanata name of its key. A pin overrides the position table for that position only.",
          "",
          "- **Default** (rule `keyName`, `kanataDefault.keyName`): for a position not in the map, its name in `targets/kanata-default-keyname.tsv`.",
          "- A position the build needs without a name is `kanata.keyNameMissing`. Two positions with one name are `kanata.keyNameDuplicate`. Every key of the map names a position of the file (SPEC §19 item 1).",
        ].join("\n"),
        examples: [{ IntlBackslash: { name: "102d" } }],
        invalidExamples: [{ json: { KeyA: "a" }, error: "each entry is an object with a name" }],
        spec: ["SPEC.md §16.14", "targets/kanata.md §2"],
      })
      .optional(),
    layers: remapLayers("kanata").optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for the Kanata output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: [
        "The loss policy of the Kanata build (SPEC §17.2), for its `kanata.*` losses, its defaulted choices `kanataDefault.*` and the `general.*` losses it reports.",
        "",
        "- Kinds of the target with their default policies (SPEC §17.3): `kanata.noHardwareLayers`, `kanata.hostLayoutMissing`, `kanata.characterNotTypable`, `kanata.outputNotOneCharacter`, `kanata.keyNameMissing` and `kanata.keyNameDuplicate` (errors); `kanata.deadKeyNotCompiled`, `kanata.stateFromHost`, `kanata.layerKeyBound` and `kanata.transformNotCompiled` (warnings).",
      ].join("\n"),
      examples: [{ kinds: { "kanata.characterNotTypable": "accept" } }],
      invalidExamples: [{ json: { kinds: { "kanata.noSuchKind": "error" } }, error: "kanata.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/kanata.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsKanata",
    description: "Kanata (SPEC §16.14, targets/kanata.md): one .kbd configuration file. Characters come from hostLayout.",
    doc: "The choices of the Kanata target, which writes one Kanata configuration file (`.kbd`): `defsrc` with the keys it remaps and one `deflayer` per built layer. Kanata sends keys, not characters: each character a binding types is sent as the host press `hostLayout` gives (D323, D325). Every member is optional. Where one is absent, its rule in `targets/kanata.md` §1 decides and the build reports `kanataDefault.<rule>`.",
    examples: [{ keys: { IntlBackslash: { name: "102d" } }, layers: [{ modifiers: ["altR"], keys: ["AltRight"] }] }],
    spec: ["SPEC.md §16.14", "targets/kanata.md §1"],
  });

// dof and akl.gg (D327): the two targets objects.
const cellIndex = (description: string, doc: string) =>
  z.int().min(0).max(255).meta({ description, doc, examples: [0, 3], invalidExamples: [{ json: -1, error: "a cell index is 0 or more" }] });

const TargetsDof = z
  .strictObject({
    board: z
      .xor([
        z.string().min(1).meta({ description: "A named board: ansi, iso, ortho, colstag or another name.", examples: ["ansi", "colstag"] }),
        z
          .array(z.string().meta({ description: "One row of a relative board: keys k or <width>k and gaps <width>.", examples: ["k k k 2k"] }))
          .min(1)
          .meta({ description: "A relative board: one string per row.", examples: [["k k k k k  k k k k k"]] }),
      ])
      .meta({
        description: "The .dof board when it is a name (ansi, iso, ortho, colstag, …) or a relative board, one string per row (rule board).",
        doc: [
          "The `.dof` member `board` when the file gives a named board (`ansi`, `iso`, `ortho`, `colstag`, or another name) or a relative board (one string per row, `\"k 2k 1.5k\"`: keys of width 1 or the given width, a bare number a gap). A board given key by key is `boardKeys`.",
          "",
          "- **Default** (rule `board`, `dofDefault.board`): `ansi`, when neither `board` nor `boardKeys` is given.",
          "- It chooses the position table (`targets/dof.md` §2): `ansi` and `iso` their own, every other board the ortho table.",
          "- Not together with `boardKeys`.",
        ].join("\n"),
        examples: ["ansi", "colstag", ["k k k k k  k k k k k", "k k k k k  k k k k k"]],
        invalidExamples: [{ json: "", error: "a board name is not empty" }, { json: [["0 0"]], error: "a board given key by key is boardKeys" }],
        spec: ["SPEC.md §16.15", "targets/dof.md §2"],
      })
      .optional(),
    boardKeys: z
      .array(
        z
          .array(z.string().meta({ description: "One key of the board: x y, optionally width and height.", examples: ["0 0", "1.25 0 1.5 1"] }))
          .meta({ description: "One row of the board: its keys.", examples: [["0 0", "1 0"]] }),
      )
      .min(1)
      .meta({
        description: "The .dof board when it is given key by key: rows of keys, each \"x y\" with an optional width and height.",
        doc: [
          "The `.dof` member `board` when the file gives the board key by key: rows of keys, each `\"x y\"` with an optional width and height (`\"1.25 0 1.5 1\"`). It is kept as the file gives it and written back as `board`.",
          "",
          "- The positions use the ortho table (`targets/dof.md` §2).",
          "- Not together with `board`.",
        ].join("\n"),
        examples: [[["0 0", "1 0", "2 0"], ["0 1", "1 1", "2 1"]]],
        invalidExamples: [{ json: ["k k k"], error: "a relative board is board" }],
        spec: ["SPEC.md §16.15", "targets/dof.md §2"],
      })
      .optional(),
    anchor: z
      .tuple([
        z.int().min(0).max(255).meta({ description: "The column (x) of the board where the layers' first column sits." }),
        z.int().min(0).max(255).meta({ description: "The row (y) of the board where the layers' first row sits." }),
      ])
      .meta({
        description: "The .dof anchor [x, y]: the board column and row of the layers' top left cell. Default: the board's own.",
        doc: "The `.dof` member `anchor`, `[x, y]`: the column and row of the board where the top left cell of the layers sits. Without it, the anchor is the board's own: `[1, 1]` for `ansi` and `iso`, `[0, 0]` for the others (`targets/dof.md` §2).",
        examples: [[1, 1], [0, 0]],
        invalidExamples: [{ json: [1], error: "an anchor is two integers" }],
        spec: ["SPEC.md §16.15", "targets/dof.md §2"],
      })
      .optional(),
    fingering: z
      .string()
      .min(1)
      .meta({
        description: "A named fingering (traditional, standard, angle, …), written in place of the positions' fingers.",
        doc: "A named fingering of the `.dof` format (`traditional`, `standard`, `angle`, or another name), written as the `.dof` `fingering` in place of a fingering cell by cell. An import keeps the name here. Without a named fingering, the fingers come from `positions.<p>.finger` (`targets/dof.md` §3).",
        examples: ["angle", "traditional"],
        invalidExamples: [{ json: "", error: "a fingering name is not empty" }],
        spec: ["SPEC.md §16.15", "targets/dof.md §3"],
      })
      .optional(),
    languages: z
      .record(
        z.string().min(1).meta({ description: "A language name.", examples: ["english"] }),
        z.int().min(0).max(4294967295).meta({ description: "The weight of the language.", examples: [100] }),
      )
      .meta({
        description: "The .dof languages: language names and their weights.",
        doc: "The `.dof` member `languages`: the languages the layout is made for, each with a weight (`{\"english\": 70, \"german\": 30}`). It is kept as the file gives it, and no build reads it.",
        examples: [{ english: 100 }, { english: 70, german: 30 }],
        invalidExamples: [{ json: { english: "100" }, error: "a weight is an integer" }],
        spec: ["SPEC.md §16.15", "coverage/dof.md §2"],
      })
      .optional(),
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            row: cellIndex("The row of the cell in the .dof layers, from 0 at the top.", "The row of the cell in the layers of the `.dof` file, counted from 0 at the top."),
            column: cellIndex("The column of the cell in its row, from 0 at the left.", "The column of the cell in its row of the `.dof` layers, counted from 0 at the left."),
          })
          .meta({ description: "The cell of one position in the .dof layers." }),
      )
      .meta({
        description: "Per position: its cell in the .dof layers. Positions left out take the board's position table (rule cells).",
        doc: [
          "A map from position id to the cell of that position in the layers of the `.dof` file (row and column, after the anchor). A pin overrides the position table for that position only.",
          "",
          "- **Default** (rule `cells`, `dofDefault.cells`): the cell of the board's position table minus the anchor (`targets/dof.md` §2).",
          "- An import writes a pin for every cell it gives a position of its own (`DofR<r>C<c>`).",
          "- Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).",
        ].join("\n"),
        examples: [{ ThumbLeft2: { row: 3, column: 2 } }, { DofR0C11: { row: 0, column: 11 } }],
        invalidExamples: [{ json: { KeyQ: [0, 0] }, error: "a cell is an object with row and column" }],
        spec: ["SPEC.md §16.15", "targets/dof.md §2"],
      })
      .optional(),
    year: z
      .int()
      .min(0)
      .max(9999)
      .meta({
        description: "The .dof year: the year the layout was made, 0 to 9999.",
        doc: "The `year` of the `.dof` file, the year the layout was made. No default: without it the file has no `year`. An import keeps it here (a year above 9999 is left out, `dof.memberDropped`).",
        examples: [1936, 2024],
        invalidExamples: [{ json: "2024", error: "the year is an integer" }],
        spec: ["SPEC.md §16.15", "coverage/dof.md §2"],
      })
      .optional(),
    link: z
      .string()
      .min(1)
      .meta({
        description: "The .dof link: a web page about the layout.",
        doc: "The `link` of the `.dof` file, a web page with more about the layout. No default: without it the file has no `link`.",
        examples: ["https://example.com/layouts/sample"],
        invalidExamples: [{ json: "", error: "a link is not empty" }],
        spec: ["SPEC.md §16.15", "coverage/dof.md §2"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for dof conversions, consulted before the file's onLoss at each step of SPEC §17.2.",
      doc: "The policies of the entries a dof conversion reports: its own kinds `dof.*` (SPEC §17.3), `dofDefault.<rule>` (the rules of `targets/dof.md` §1, default `accept`) and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard here then there, `default` here then there, then K's own default (SPEC §17.2).",
      examples: [{ kinds: { "dofDefault.*": "error" } }, { kinds: { "dof.outputNotExpressible": "error" } }],
      spec: ["SPEC.md §17.2", "SPEC.md §16.15"],
    }).optional(),
  })
  .refine((o) => o.board === undefined || o.boardKeys === undefined, { message: "board and boardKeys exclude each other" })
  .meta({
    id: "TargetsDof",
    not: { required: ["board", "boardKeys"] },
    description: "The dof layout file: board, anchor, named fingering, languages and the cell of each position.",
    doc: "What a `.dof` file holds that has no other home in `.kbl.json` (the board, the anchor, a named fingering, the languages) and the cell of each position. Every member is optional. The default rules of `targets/dof.md` fill the gaps, and an import fills the members from the file it reads.",
    examples: [{ board: "ansi" }, { board: "colstag", fingering: "traditional", languages: { english: 100 } }],
    invalidExamples: [
      { json: { url: "https://example.com" }, error: "the member is link, as in a .dof file" },
      { json: { board: "ansi", boardKeys: [["0 0"]] }, error: "board and boardKeys exclude each other" },
    ],
    spec: ["SPEC.md §16.15"],
  });

const aklRows = ["number", "top", "home", "bottom", "leftThumb", "rightThumb"] as const;

const TargetsAkl = z
  .strictObject({
    board: z
      .strictObject({
        alphaTopRow: z.number().meta({ description: "The akl.gg board member alphaTopRow.", doc: "The `.jsonc` `board.alphaTopRow`, kept as it is.", examples: [0] }).optional(),
        isRowStaggered: z
          .boolean()
          .meta({ description: "true: the rows are staggered; false: the columns are.", doc: "The `.jsonc` `board.isRowStaggered`: `true` for a row-staggered board, `false` for a column-staggered one.", examples: [true] })
          .optional(),
        mirrorLeftRowStagger: z
          .boolean()
          .meta({ description: "The akl.gg board member mirrorLeftRowStagger.", doc: "The `.jsonc` `board.mirrorLeftRowStagger`, kept as it is.", examples: [false] })
          .optional(),
        rowOrColumnStagger: z
          .array(z.number().meta({ description: "The stagger of one row or column, in key units.", examples: [0.25] }))
          .meta({ description: "The stagger of each row (or column), in key units.", doc: "The `.jsonc` `board.rowOrColumnStagger`: the offset of each row (or column) in key units.", examples: [[0, 0.25, 0.75]] })
          .optional(),
        splitAngle: z.number().meta({ description: "The angle of a split board.", doc: "The `.jsonc` `board.splitAngle`, kept as it is.", examples: [0] }).optional(),
      })
      .meta({
        description: "The akl.gg board: stagger and split of the physical board, for analysis. It moves no key (rule board).",
        doc: [
          "The `.jsonc` member `board`, its five members kept as the file gives them. It describes the physical board for akl.gg's analysis and moves no key: positions come from rows and columns (`targets/akl.md` §2).",
          "",
          "- **Default** (rule `board`, `aklDefault.board`): a row-staggered PC keyboard, `{\"alphaTopRow\": 0, \"isRowStaggered\": true, \"mirrorLeftRowStagger\": false, \"rowOrColumnStagger\": [0, 0.25, 0.75], \"splitAngle\": 0}`.",
        ].join("\n"),
        examples: [{ alphaTopRow: 0, isRowStaggered: true, mirrorLeftRowStagger: false, rowOrColumnStagger: [0, 0.25, 0.75], splitAngle: 0 }, { isRowStaggered: false }],
        invalidExamples: [{ json: { stagger: 0.25 }, error: "board has only the five members akl.gg writes" }],
        spec: ["SPEC.md §16.16", "targets/akl.md §3"],
      })
      .optional(),
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            row: z.enum(aklRows).meta({
              description: "The row of the cell: number, top, home, bottom, leftThumb or rightThumb.",
              doc: "The row of the cell: `number`, `top`, `home` or `bottom` (rows of `layout.fingers`), or `leftThumb` / `rightThumb` (the strings of `layout.thumbs`).",
              examples: ["home", "leftThumb"],
            }),
            column: cellIndex("The column of the cell in its row, from 0 at the left.", "The column of the cell in its row (for a thumb, its place in the thumb's string), counted from 0."),
          })
          .meta({ description: "The cell of one position in the akl.gg layout." }),
      )
      .meta({
        description: "Per position: its cell in the akl.gg layout. Positions left out take targets/akl-default-cell.tsv (rule cells).",
        doc: [
          "A map from position id to the cell of that position in the `.jsonc` layout. A pin overrides the position table for that position only.",
          "",
          "- **Default** (rule `cells`, `aklDefault.cells`): the cell of `targets/akl-default-cell.tsv`, and `leftThumb n` / `rightThumb n` for `ThumbLeft<n+1>` / `ThumbRight<n+1>` (`targets/akl.md` §2).",
          "- Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).",
        ].join("\n"),
        examples: [{ Space: { row: "leftThumb", column: 0 } }, { AklTop13: { row: "top", column: 13 } }],
        invalidExamples: [{ json: { KeyQ: { row: "upper", column: 0 } }, error: "the row is number, top, home, bottom, leftThumb or rightThumb" }],
        spec: ["SPEC.md §16.16", "targets/akl.md §2"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for akl.gg conversions, consulted before the file's onLoss at each step of SPEC §17.2.",
      doc: "The policies of the entries a akl.gg conversion reports: its own kinds `akl.*` (SPEC §17.3), `aklDefault.<rule>` (the rules of `targets/akl.md` §1, default `accept`) and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard here then there, `default` here then there, then K's own default (SPEC §17.2).",
      examples: [{ kinds: { "aklDefault.*": "error" } }, { kinds: { "akl.outputNotExpressible": "error" } }],
      spec: ["SPEC.md §17.2", "SPEC.md §16.16"],
    }).optional(),
  })
  .meta({
    id: "TargetsAkl",
    description: "The akl.gg layout .jsonc: its board and the cell of each position.",
    doc: "What an akl.gg layout `.jsonc` holds that has no other home in `.kbl.json` (its `board`) and the cell of each position. Every member is optional. The default rules of `targets/akl.md` fill the gaps.",
    examples: [{ board: { isRowStaggered: true, rowOrColumnStagger: [0, 0.25, 0.75] } }, {}],
    invalidExamples: [{ json: { fingermap: ["0 1 2 3 3 6 6 7 8 9"] }, error: "fingers are positions.<p>.finger" }],
    spec: ["SPEC.md §16.16"],
  });


/** The kbdgen bundle output (SPEC §16.19, coverage/kbdgen.md): the bundle data a .kbl.json file keeps. */
const TargetsKbdgen = z
  .strictObject({
    android: z
      .strictObject({
        packageId: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/u)
          .max(255)
          .meta({
            description: "The packageId of the bundle's targets/android.yaml, an Android package name.",
            doc: "The `packageId` of `targets/android.yaml` in the bundle, the package of kbdgen's Android keyboard: two or more segments of letters, digits and `_`, each starting with a letter, at most 255 characters. No default: a bundle written without it has no `targets/android.yaml`. An import keeps a bundle's `packageId` here when no segment is a Java or Kotlin keyword (else `kbdgen.bundleDataDropped`).",
            examples: ["org.example.keyboard.fo"],
            invalidExamples: [{ json: "keyboard", error: "a package name has at least two segments joined by dots" }],
            spec: ["SPEC.md §16.19", "coverage/kbdgen.md §2"],
          })
          .optional(),
      })
      .meta({
        description: "The bundle's targets/android.yaml: its packageId.",
        doc: "What the bundle's `targets/android.yaml` holds that the file keeps: `packageId`. The writer writes the file when `packageId` is given, with `version` `1.0.0` and `build` 1 (the app's version is the developer's).",
        examples: [{ packageId: "org.example.keyboard.fo" }],
        spec: ["SPEC.md §16.19", "coverage/kbdgen.md §5"],
      })
      .optional(),
    macos: z
      .strictObject({
        packageId: MacosReverseDns.meta({
          description: "The packageId of the bundle's targets/macos.yaml, a reverse-DNS name.",
          doc: "The `packageId` of `targets/macos.yaml` in the bundle: two or more dot-separated labels of ASCII letters, digits and `-`, at most 255 characters. No default.",
          examples: ["org.example.keyboardlayout.fo"],
          invalidExamples: [{ json: "layout", error: "a package id has at least two dot-separated labels" }],
          spec: ["SPEC.md §16.19", "coverage/kbdgen.md §2"],
        }).optional(),
        bundleName: MacosFileName.meta({
          description: "The bundleName of the bundle's targets/macos.yaml.",
          doc: "The `bundleName` of `targets/macos.yaml` in the bundle: 1–128 characters, no `/`, `:` or control character. No default.",
          examples: ["Faroese"],
          invalidExamples: [{ json: "a/b", error: "a bundle name holds no slash" }],
          spec: ["SPEC.md §16.19", "coverage/kbdgen.md §2"],
        }).optional(),
        version: z
          .string()
          .regex(/^[0-9]{1,9}(\.[0-9]{1,9}){0,2}$/u)
          .meta({
            description: "The version of the bundle's targets/macos.yaml: a, a.b or a.b.c in digits.",
            doc: "The `version` of `targets/macos.yaml` in the bundle: one to three dot-separated numbers of up to 9 digits. No default.",
            examples: ["1.0.0"],
            invalidExamples: [{ json: "1.0-beta", error: "a version holds only digits and dots" }],
            spec: ["SPEC.md §16.19", "coverage/kbdgen.md §2"],
          })
          .optional(),
      })
      .meta({
        description: "The bundle's targets/macos.yaml: packageId, bundleName and version.",
        doc: "What the bundle's `targets/macos.yaml` holds that the file keeps. The writer writes the file when any member is given.",
        examples: [{ packageId: "org.example.keyboardlayout.fo", bundleName: "Faroese", version: "1.0.0" }],
        spec: ["SPEC.md §16.19", "coverage/kbdgen.md §5"],
      })
      .optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for the kbdgen output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: "The loss policy of writing and reading a kbdgen bundle (SPEC §17.2), for the `kbdgen.*` losses and the `general.*` losses they report. Looked up before the file-wide `onLoss`.",
      examples: [{ kinds: { "kbdgen.geometryDropped": "accept" } }],
      invalidExamples: [{ json: { kinds: { "kbdgen.noSuchKind": "error" } }, error: "kbdgen.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "coverage/kbdgen.md §5"],
    }).optional(),
  })
  .meta({
    id: "TargetsKbdgen",
    description: "The kbdgen bundle output (SPEC §16.19): the bundle data of targets/android.yaml and targets/macos.yaml.",
    doc: "The kbdgen bundle (`.kbdgen` folder) output, one layout per bundle (`coverage/kbdgen.md`). It holds the bundle data that has a home in the file: `android` and `macos`, written to `targets/android.yaml` and `targets/macos.yaml`. The rest of a bundle is written from the core. `{}` adds the output, and a bundle written from it has no `targets/*.yaml`.",
    examples: [{}, { macos: { packageId: "org.example.keyboardlayout.fo", bundleName: "Faroese", version: "1.0.0" }, android: { packageId: "org.example.keyboard.fo" } }],
    invalidExamples: [{ json: { ios: { packageId: "org.example.fo" } }, error: "the iOS app data is the developer's: members are android and macos" }],
    spec: ["SPEC.md §16.19", "coverage/kbdgen.md §2", "coverage/kbdgen.md §5"],
  });

const Targets = z
  .strictObject({
    windows: TargetsWindows.optional().meta({
      doc: "Windows: a keyboard layout DLL per build and one installer per platform. Every member overrides one default rule of `targets/windows.md` or `targets/windows-install.md`. What it leaves out comes from those rules and is reported as `windowsDefault.<rule>`. `registration.langId` has no default: an installer without it uses the installing user's keyboard language, and only a bare DLL build needs it (D284). The `.klc` export also takes its values from here (`klc`).",
      examples: [
        { registration: { langId: "0438" } },
        { dllName: "kbldoc", builds: ["x64", "wow64"], registration: { langId: "0438" }, install: { enableForUser: true } },
      ],
      invalidExamples: [
        { json: { install: { enableForSignInAndNewUsers: "yes" } }, error: "enableForSignInAndNewUsers is a boolean." },
        { json: { dllName: "kbl.doc" }, error: "A DLL name is a letter and up to 7 letters, digits or underscores, without .dll." },
      ],
      spec: ["SPEC.md §16.1", "targets/windows.md §1", "targets/windows-install.md §1"],
    }),
    klc: z
      .strictObject({
        msklcEditorCompatible: z
          .boolean()
          .meta({
            description:
              "Write only what the MSKLC editor keeps, reporting the rest as klc.editorDropped (default false).",
            doc: "`true`: the `.klc` writer keeps to what the MSKLC editor itself keeps, and reports everything else (chained dead keys, E0 scan codes, 5-unit ligatures, keywords in texts) as `klc.editorDropped` (warning by default). **Default** `false`: no such restriction.",
            examples: [true, false],
            invalidExamples: [{ json: "true", error: "A boolean, not a string." }],
            spec: ["SPEC.md §16.2", "SPEC.md §17.3", "coverage/windows.md §7"],
          })
          .optional(),
        versionLine: z
          .string()
          .meta({
            description: "The text of the .klc VERSION line, kept from a read file so that a round trip writes it back.",
            doc: "The text after the `VERSION` keyword, kept as it was read from a `.klc` file. When it parses as a version, the importer also writes it to `metadata.version`. The `.klc` writer writes it as the `VERSION` line unchanged. Without it, the line is `VERSION 1.0` (D282).",
            examples: ["1.0", "1.2"],
            invalidExamples: [{ json: 1.0, error: "The line's text is a string." }],
            spec: ["SPEC.md §16.2", "coverage/windows.md §7"],
          })
          .optional(),
        onLoss: OnLoss.meta({
          description: "Loss policy for the .klc conversion: per klc.* kind or wildcard, before the file's own onLoss.",
          doc: "Loss policy for writing a `.klc` file, looked up before the file-wide `onLoss` (SPEC §17.2). The kinds that concern it are the `klc` family: `klc.nameTooLong` and `klc.notRepresentable` (error by default), `klc.editorDropped` and `klc.importPinsDropped` (warning), `klc.impliedRows` (accept). `klc.*` sets them all. A kind no conversion knows fails the schema.",
          examples: [
            { kinds: { "klc.editorDropped": "error" } },
            { default: "warning", kinds: { "klc.impliedRows": "accept" } },
          ],
          invalidExamples: [
            { json: { kinds: { "klc.dropped": "error" } }, error: "Not a loss kind of SPEC §17.3." },
            { json: { default: "ignore" }, error: "A policy is error, warning or accept." },
          ],
          spec: ["SPEC.md §16.2", "SPEC.md §17.2", "SPEC.md §17.3"],
        }).optional(),
      })
      .meta({
        id: "TargetsKlc",
        description:
          "Choices for writing an MSKLC .klc source file (SPEC §16.2). Every other .klc value comes from targets.windows and its default rules.",
        doc: "A `.klc` file describes a Windows layout, so the writer takes every value it needs (DLL name, LANGID, strings, modifiers, keys) from `targets.windows` and the Windows default rules. This object holds only what is particular to the `.klc` form: the MSKLC-editor mode, the `VERSION` line and a loss policy.",
        examples: [{ msklcEditorCompatible: true }, { versionLine: "1.0", onLoss: { kinds: { "klc.*": "error" } } }],
        invalidExamples: [{ json: { dllName: "kbldoc" }, error: "Unknown member: the DLL name is targets.windows.dllName." }],
        spec: ["SPEC.md §16.2", "coverage/windows.md §7"],
      })
      .optional(),
    cldr: z
      .strictObject({
        conformsTo: z
          .int()
          .min(45)
          .max(999)
          .meta({
            description:
              "The CLDR version written as keyboard3/@conformsTo, 45 to 999. Default: the lowest version that supports the data.",
            doc: "The CLDR release the written keyboard file says it conforms to (`keyboard3/@conformsTo`). The writer derives the namespace and the DTD version from it. **Default**: the lowest value that supports the data, at least 45. When a CLDR file is read, its value goes to `metadata.provenance.cldrConformsTo`, not here.",
            examples: [45, 46],
            invalidExamples: [
              { json: 44, error: "CLDR keyboard 3.0 starts at 45." },
              { json: "45", error: "An integer, not a string." },
              { json: 1000, error: "at most 999" },
            ],
            spec: ["SPEC.md §16.3", "coverage/cldr-keyboard3.md §2.1"],
          })
          .optional(),
        locale: z
          .string()
          .meta({
            description: "The keyboard3/@locale to write when it must differ from metadata.id (default: metadata.id).",
            doc: "The BCP 47 id written as `keyboard3/@locale`, primary language first. **Default**: `metadata.id`. Set it only when a CLDR export needs another id than the file's own.",
            examples: ["fo-t-k0-kbldoc", "fo"],
            spec: ["SPEC.md §16.3", "coverage/cldr-keyboard3.md §2.1"],
          })
          .optional(),
        carryInSpecial: z
          .boolean()
          .meta({
            description:
              "Write kbl-only data into a root <special> element so that a round trip loses nothing (default true).",
            doc: "`true` (**default**): what CLDR elements cannot hold (custom modifiers, CodeUnits outputs, position names, `targets`, `extensions`, touch data a CLDR key has no attribute for, …) is written as JSON into one root-level `<special>` element in the kbl namespace, and a reader of such files restores it. The losses are still reported (`cldr.windowsOnlyDropped`, `cldr.touchDataDropped`, …). `false`: no such element is written.",
            examples: [true, false],
            invalidExamples: [{ json: "false", error: "A boolean, not a string." }],
            spec: ["SPEC.md §16.3", "coverage/cldr-keyboard3.md §4"],
          })
          .optional(),
        onLoss: OnLoss.meta({
          description: "Loss policy for the CLDR conversion: per cldr.* kind or wildcard, before the file's own onLoss.",
          doc: "Loss policy for writing a CLDR keyboard file, looked up before the file-wide `onLoss` (SPEC §17.2). The kinds that concern it are the `cldr` family: `cldr.customModifierDropped` and `cldr.positionNotInForm` (error by default), `cldr.windowsOnlyDropped`, `cldr.customForm` and `cldr.touchDataDropped` (warning), `cldr.capsFallbackExpanded` and `cldr.keyIdGenerated` (accept). `cldr.*` sets them all.",
          examples: [
            { kinds: { "cldr.windowsOnlyDropped": "accept" } },
            { default: "error", kinds: { "cldr.keyIdGenerated": "accept" } },
          ],
          invalidExamples: [
            { json: { kinds: { "cldr.specialDropped": "warning" } }, error: "Not a loss kind of SPEC §17.3." },
            { json: { kinds: { "cldr.*": "ignore" } }, error: "A policy is error, warning or accept." },
          ],
          spec: ["SPEC.md §16.3", "SPEC.md §17.2", "SPEC.md §17.3"],
        }).optional(),
      })
      .meta({
        id: "TargetsCldr",
        description:
          "Choices for writing a CLDR keyboard 3.0 file (SPEC §16.3): conformsTo, locale, the <special> carrier and a loss policy.",
        doc: "Choices for the CLDR keyboard 3.0 writer. The keyboard data itself comes from the rest of the file. This object picks the CLDR version, the locale id, whether kbl-only data travels in a `<special>` element, and the loss policy.",
        examples: [{ conformsTo: 45 }, { conformsTo: 46, locale: "fo", carryInSpecial: false }],
        invalidExamples: [{ json: { version: 46 }, error: "Unknown member: the CLDR version is conformsTo." }],
        spec: ["SPEC.md §16.3", "coverage/cldr-keyboard3.md §4"],
      })
      .optional(),
    macos: TargetsMacos.optional().meta({
      doc: "macOS: a `.keylayout` file in a `.bundle`. Every member overrides one default rule of `targets/macos.md`. Each default used is reported as `macosDefault.<rule>`.",
      examples: [{ layoutName: "Faroese (example)", bundleId: "org.example.keyboards.fo", language: "fo" }],
      invalidExamples: [{ json: { layoutName: "Faroese/Example" }, error: "A layout name has no / or : or control character." }],
      spec: ["SPEC.md §16.4", "targets/macos.md §1"],
    }),
    xkb: TargetsXkb.optional().meta({
      doc: "Linux (XKB, Wayland and X11): a symbols file, a registry entry and a Compose file. Every member overrides one default rule of `targets/xkb.md`. Each default used is reported as `xkbDefault.<rule>`.",
      examples: [{ symbolsName: "fo_example", description: "Faroese (example)", languages: ["fao"] }],
      invalidExamples: [{ json: { symbolsName: "Fo_Example" }, error: "A symbols name is lower case." }],
      spec: ["SPEC.md §16.5", "targets/xkb.md §1"],
    }),
    android: TargetsAndroid.optional().meta({
      doc: "Android physical keyboards: a `.kcm` key character map and its resources, for a developer's own app. Every member overrides one default rule of `targets/android.md`. Each default used is reported as `androidDefault.<rule>`. Its `keys` pins also serve `androidime` for a physical keyboard.",
      examples: [
        { packageName: "org.example.keyboards", label: "Faroese (example)", layoutName: "faroese_example", keyboardLocale: ["fo"] },
      ],
      invalidExamples: [{ json: { versionCode: 1 }, error: "Unknown member: the app's version is the developer's, not the file's." }],
      spec: ["SPEC.md §16.6", "targets/android.md §1"],
    }),
    androidime: TargetsAndroidime.optional().meta({
      doc: "An Android on-screen keyboard: the sources of one input method, built from the touch layers. Every member overrides one default rule of `targets/androidime.md`. Each default used is reported as `androidimeDefault.<rule>`. No position table and no `keys` member.",
      examples: [{ packageName: "org.example.keyboards.fo", language: "fo", popupColumns: 5 }],
      invalidExamples: [{ json: { appName: "Faroese" }, error: "Unknown member: the app and its name are the developer's." }],
      spec: ["SPEC.md §16.7", "targets/androidime.md §1"],
    }),
    ios: TargetsIos.optional().meta({
      doc: "An iOS on-screen keyboard: the sources of one keyboard extension, built from the touch layers. Every member overrides one default rule of `targets/ios.md`. Each default used is reported as `iosDefault.<rule>`. No position table and no `keys` member.",
      examples: [{ language: "fo", popupColumns: 5, returnKeyLabels: { default: "Enter" } }],
      invalidExamples: [{ json: { bundleId: "org.example.fo" }, error: "Unknown member: bundle ids are the developer's." }],
      spec: ["SPEC.md §16.8", "targets/ios.md §1"],
    }),
    chromeos: TargetsChromeos.optional().meta({
      doc: "ChromeOS: one Manifest V3 input-method extension, built from the hardware layers by DOM `code`. Every member overrides one default rule of `targets/chromeos.md`. Each default used is reported as `chromeosDefault.<rule>`.",
      examples: [{ name: "Faroese (example)", engineId: "fo-example", version: "1.0", language: "fo" }],
      invalidExamples: [{ json: { version: "1.0.0.0.1" }, error: "A version has one to four parts." }],
      spec: ["SPEC.md §16.9", "targets/chromeos.md §1"],
    }),
    keyman: TargetsKeyman.optional().meta({
      doc: "Keyman: a keyboard package (`.kmp`) compiled by `kmc` from a source the build writes. Every member overrides one default rule of `targets/keyman.md`. Each default used is reported as `keymanDefault.<rule>`.",
      examples: [{ keyboardId: "fo_example", name: "Faroese (example)", version: "1.0.0", languages: ["fo"], route: "ldml" }],
      invalidExamples: [{ json: { keyboardId: "fo-example" }, error: "A keyboard id has only lower-case letters, digits and underscores." }],
      spec: ["SPEC.md §16.10", "targets/keyman.md §1"],
    }),
    qmk: TargetsQmk.optional().meta({
      doc: "Programmable keyboards: a QMK `keymap.json` for one board, whose board and layers the VIA and Vial outputs also read. Every member but the board overrides one default rule of `targets/qmk.md`. Each default used is reported as `qmkDefault.<rule>`.",
      examples: [{ keyboard: "planck/rev6", layout: "LAYOUT_ortho_4x12", keys: [{ position: "KeyQ" }, { position: "KeyW" }] }],
      spec: ["SPEC.md §16.13", "targets/qmk.md §1"],
    }),
    via: TargetsVia.optional(),
    vial: TargetsVial.optional(),
    kanata: TargetsKanata.optional().meta({
      doc: "Kanata: one `.kbd` configuration file. Every member overrides one default rule of `targets/kanata.md`. Each default used is reported as `kanataDefault.<rule>`.",
      examples: [{ layers: [{ modifiers: ["altR"], keys: ["AltRight"] }] }],
      spec: ["SPEC.md §16.14", "targets/kanata.md §1"],
    }),
    dof: TargetsDof.optional(),
    akl: TargetsAkl.optional(),
    kbdgen: TargetsKbdgen.optional(),
  })
  .meta({
    id: "Targets",
    description:
      "The outputs added to the file (SPEC §16): one member per output. An output can be built or written only when its member is present ({} = added with the default rules).",
    doc: "One member per output: the build targets `windows`, `macos`, `xkb`, `android`, `androidime`, `ios`, `chromeos`, `keyman`, `qmk`, `kanata` and the formats `klc`, `cldr`, `via`, `vial`, `dof`, `akl`, `kbdgen`. An output is **added** when its member is present, and only an added output can be built or written: any other is refused as `target.notAdded` (fatal; the way through is to add the member). `{}` adds an output with its default rules. Each output is a translation of the core that loses what the output cannot express. Its member holds the settings only that output needs. Where a member is silent, the output's default rules apply, and each use of one is reported as `<target>Default.<rule>` (accept by default). **Pinning** writes those defaults into the file (`yakbd pin`). An output's own `onLoss` is looked up before the file-wide `onLoss` (SPEC §17.2).",
    examples: [
      { windows: { registration: { langId: "0438" } } },
      { macos: {}, xkb: {} },
      { windows: { dllName: "kbldoc", registration: { langId: "0438" } }, klc: { versionLine: "1.0" }, cldr: { conformsTo: 45 } },
    ],
    invalidExamples: [
      { json: { notATarget: {} }, error: "Unknown target: the members are the outputs of SPEC §16." },
      { json: { hostLayout: { characters: {} } }, error: "The host table is shared data at the top level, not an output." },
      { json: { Windows: { registration: { langId: "0438" } } }, error: "Target names are lower case." },
    ],
    spec: ["SPEC.md §16", "SPEC.md §17.2"],
  });


/** The schema of a 0.12 file. Frozen (v0.12.1): tools/check pins the SHA-256 of its generated JSON Schema. */
const KblFile12 = z
  .strictObject({
    $schema: z
      .string()
      .meta({
        description: "The URL of the schema the file follows, informative; SHOULD be the $id of the version kbl names.",
        doc: "The URL of the JSON Schema the file follows. Informative: readers go by `kbl`. When present it SHOULD be the `$id` of the version `kbl` names: for 0.12 `https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json`.",
        examples: [schemaId("0.12")],
        spec: ["SPEC.md §1.1", "SPEC.md §3"],
      })
      .optional(),
    kbl: z.literal("0.12").meta({
      description: "The format version, \"0.12\".",
      doc: 'The format version of the file, `"0.12"`. Required. A reader rejects a file whose version it does not implement. It never guesses. 0.12 is a reset: files of the earlier versions 0.4 to 0.8 are not 0.12 files, and no reader of 0.12 reads them (SPEC §1.1).',
      examples: ["0.12"],
      invalidExamples: [
        { json: "0.8", error: "a 0.12 reader reads only 0.12 files" },
        { json: 0.12, error: "kbl is a string" },
      ],
      spec: ["SPEC.md §1.1"],
    }),
    metadata: Metadata,
    settings: Settings.optional(),
    positions: Positions.optional(),
    forms: Forms.optional(),
    customModifiers: CustomModifiers.optional(),
    keys: Keys.optional(),
    hardware: Hardware.optional(),
    touch: z
      .array(Touch)
      .meta({
        description: "Touch layouts (SPEC §9.4), one layer set per device width and orientation.",
        doc: "The touch layouts, an array of TouchLayerSet (CLDR `layers formId=\"touch\"`). At most one set per combination of `minDeviceWidth` (or none) and `orientation` (or none). The set for the current screen is chosen as SPEC §14.4 step 1 says. Each set has a layer `base`. A file needs `hardware` or `touch` to describe a usable layout.",
        examples: [[{ layers: [{ id: "base", rows: [["q", "w", "e"], ["space"]] }] }]],
        invalidExamples: [{ json: { layers: [] }, error: "touch is an array of layer sets" }],
        spec: ["SPEC.md §9.4", "SPEC.md §14.4"],
      })
      .optional(),
    deadKeys: DeadKeys.optional(),
    flicks: Flicks.optional(),
    displays: Displays.optional(),
    variables: z
      .array(
        z
          .strictObject({
            id: VariableId.meta({
              description: "The variable's id, unique across all types (CLDR variable/@id).",
              doc: "The variable's id: 1–32 ASCII letters, digits or underscores, unique across all types (`general.duplicateVariableId`, fatal). Patterns refer to it with the `${…}` and `$[…]` forms of CLDR syntax. A MarkedText refers to it with `{\"variable\": id}`.",
              examples: ["vowels", "virama"],
              spec: ["SPEC.md §13.1"],
            }),
            type: z.enum(["string", "set", "uset"]).meta({
              description: "string, set (whitespace-separated strings) or uset (a UnicodeSet).",
              doc: "`string`: a string usable in patterns, key outputs and displays; `set`: a whitespace-separated list of strings; `uset`: a UnicodeSet (CLDR's subset: no properties, no multi-character strings).",
              examples: ["string", "set", "uset"],
              invalidExamples: [{ json: "unicodeSet", error: "the types are string, set and uset" }],
              spec: ["SPEC.md §13.1"],
            }),
            value: Pattern.meta({
              description: "The value in CLDR syntax. It may refer only to variables earlier in the array.",
              doc: "The value in CLDR syntax (a Pattern). It may refer only to variables earlier in the array.",
              examples: ["\\u{94D}", "a e i o u", "[aeiou]"],
              spec: ["SPEC.md §13.1", "SPEC.md §2.4"],
            }),
          })
          .meta({
            id: "Variable",
            description: "A CLDR variable (SPEC §13.1): an id, a type and a value.",
            doc: "One CLDR variable: a `string`, a `set` of strings or a `uset` (UnicodeSet), by id.",
            examples: [{ id: "virama", type: "string", value: "\\u{94D}" }, { id: "vowels", type: "uset", value: "[aeiou]" }],
            invalidExamples: [{ json: { id: "vowels", value: "[aeiou]" }, error: "a variable needs a type" }],
            spec: ["SPEC.md §13.1"],
          }),
      )
      .meta({
        description: "CLDR variables in order (SPEC §13.1). A value refers only to earlier ones.",
        doc: "CLDR's variables, in order: a value may refer only to variables earlier in the array. Transforms, reorders, key outputs and displays use them.",
        examples: [[{ id: "consonants", type: "uset", value: "[क-ह]" }, { id: "virama", type: "string", value: "\\u{94D}" }]],
        invalidExamples: [{ json: { virama: "\\u{94D}" }, error: "variables is an array of {id, type, value}" }],
        spec: ["SPEC.md §13.1"],
      })
      .optional(),
    transforms: Transforms.optional(),
    tests: z
      .array(Tests)
      .meta({
        description: "Test files (SPEC §15), CLDR keyboard tests held in the layout.",
        doc: "CLDR keyboard test files held in the layout they test, extended with hardware keystrokes (SPEC §15).\n\n**Which tools run them**: a Windows, macOS or XKB build reports `general.testsDropped`, and a CLDR export writes them out. `yakbd validate` (with or without `-target`) runs them on the format's model (SPEC §14), not on a target build: a check that does not hold is the error `kbl.testFailed` at that step, a test that needs something the tool does not model is `kbl.testNotRun` (info, never a pass), and `kbl.tests` (info) gives the counts. These are diagnostics of the tool (SPEC §17.1), not loss kinds, so `onLoss` cannot accept a failing test. `compile`, `installer` and `pin` do not run them. Until a tool has run them, a file that validates is not a tested file.",
        examples: [[{ info: { name: "smoke" }, suites: [{ name: "letters", tests: [{ name: "a", steps: [{ keystroke: { position: "KeyA" } }, { check: "a" }] }] }] }]],
        invalidExamples: [{ json: { info: { name: "smoke" } }, error: "tests is an array of test files" }],
        spec: ["SPEC.md §15"],
      })
      .optional(),
    hostLayout: HostLayout.optional().meta({
      doc: "The host table: per character, the host key and modifiers that type it under a named host layout. It is shared data, not an output: the `qmk`, `via`, `vial` and `kanata` outputs read it (SPEC §16.12, D323).",
      examples: [{ name: "US", characters: { a: { position: "KeyA" }, A: { position: "KeyA", modifiers: ["shift"] } } }],
      spec: ["SPEC.md §16.12"],
    }),
    targets: Targets.optional(),
    onLoss: OnLoss.meta({
      description: "Loss policy for every output (SPEC §17.2). An output's own onLoss comes first.",
      doc: "The file's loss policy for every build and conversion. A target's own `targets.<target>.onLoss` is consulted first, kind by kind (SPEC §17.2). Kinds marked fatal stay errors.",
      examples: [{ default: "warning" }, { kinds: { "general.metadataDropped": "accept", "windowsDefault.*": "error" } }],
      spec: ["SPEC.md §17.2"],
    }).optional(),
    extensions: z
      .record(
        z
          .string()
          .regex(/^([a-z][a-z0-9+.-]*:.+|[a-z0-9-]+(\.[a-z0-9-]+)+)$/u)
          .meta({
            description: "An absolute URI or a reverse-DNS name owned by the writer.",
            examples: ["org.example.mytool", "https://example.org/kbl-ext"],
            invalidExamples: [
              { json: "mytool", error: "an extension name is an absolute URI or a reverse-DNS name with a dot" },
              { json: "Org.Example", error: "a reverse-DNS name is lower case" },
            ],
          }),
        z.unknown(),
      )
      .meta({
        description: "Members this specification does not define, each named by an absolute URI or a reverse-DNS name (SPEC §18).",
        doc: "The one place where members this specification does not define are allowed. Each name is an absolute URI or a reverse-DNS name owned by the writer (`org.example.mytool`), with any JSON value. Readers keep it on round trips through `.kbl.json`; other outputs report `general.extensionDropped`.",
        examples: [{ "org.example.mytool": { colour: "blue", rev: 3 } }],
        invalidExamples: [{ json: { mytool: {} }, error: "an extension name is an absolute URI or a reverse-DNS name" }],
        spec: ["SPEC.md §18"],
      })
      .optional(),
    cldrSpecial: cldrSpecial("keyboard3 (and keys, flicks, variables with a kbl:parent comment)")
      .meta({
        doc: "The CLDR `<special>` elements of the root element `keyboard3`, each as its complete XML text, in document order. The `special` children of `keys`, `flicks`, `forms` and `variables`, which have no object of their own here, are kept here too, each string beginning with the XML comment `<!--kbl:parent=keys-->` (or `flicks`, `forms`, `variables`). The CLDR writer puts every one back in place; other outputs report `general.extensionDropped`.",
        examples: [['<!--kbl:parent=keys--><special xmlns:ex="https://example.org/ns"><ex:note>kept verbatim</ex:note></special>']],
      })
      .optional(),
  })
  .meta({
    $id: schemaId("0.12"),
    title: ".kbl.json keyboard layout, version 0.12",
    description:
      "A YAKBD keyboard-layout file. Normative text: SPEC.md. This schema checks structure only (SPEC §19 lists further rules).",
  });

// ---- 0.13: what it adds (D340) ----
// 0.13 is 0.12 with the output `targets.keyd`, its loss kinds and the provenance format `keyd` (D340, D341). The
// 0.12 objects stay as they are (frozen); each object on a path to a new member or to an `onLoss` (whose kind list
// grows) is extended as a copy that keeps its metadata, `$defs` name included.

/** The keyd target (targets/keyd.md, D341 to D346): its loss kinds, new in 0.13. */
const lossKindsKeyd = [
  "keyd.*",
  "keyd.capsLockFromHost",
  "keyd.characterNotTypable",
  "keyd.deadKeyCapsLock",
  "keyd.deadKeyFallback",
  "keyd.deadKeyNotBuilt",
  "keyd.entryDropped",
  "keyd.fileTooLarge",
  "keyd.includeDropped",
  "keyd.keyNameDuplicate",
  "keyd.keyNameMissing",
  "keyd.layerNotBuilt",
  "keyd.malformed",
  "keyd.markerNotCompiled",
  "keyd.memberDropped",
  "keyd.noHardwareLayers",
  "keyd.numLockKeyNotBuilt",
  "keyd.outputTooLong",
  "keyd.sectionDropped",
  "keyd.settingNotCompiled",
  "keyd.syntaxDetailsIgnored",
  "keyd.tooManyLayers",
  "keyd.tooManyMacros",
  "keyd.transformNotCompiled",
  "keyd.unicodeNeedsCompose",
  "keydDefault.*",
  "keydDefault.capsLock",
  "keydDefault.deadKeys",
  "keydDefault.ids",
  "keydDefault.keyName",
  "keydDefault.name",
] as const;

/** The loss kinds of 0.13: those of 0.12 with the `keyd` family after `kanata` (SPEC §17.3). */
const lossKinds13 = (() => {
  const at = lossKinds.lastIndexOf("kanataDefault.layers") + 1;
  return [...lossKinds.slice(0, at), ...lossKindsKeyd, ...lossKinds.slice(at)] as unknown as readonly [string, ...string[]];
})();

const onLossKinds12 = OnLoss.shape.kinds.unwrap();
const OnLoss13 = OnLoss.safeExtend({
  kinds: z
    .partialRecord(z.enum(lossKinds13).meta({ ...onLossKinds12.keyType.meta() }), Policy)
    .meta({ ...onLossKinds12.meta() })
    .optional(),
}).meta({ ...OnLoss.meta() });

/** An object's `onLoss` replaced by OnLoss13, with that use's metadata. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onLoss13 = (s: any) => OnLoss13.meta({ ...s.shape.onLoss.unwrap().meta() }).optional();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const withOnLoss13 = <T extends z.ZodObject<any>>(s: T) => s.safeExtend({ onLoss: onLoss13(s) }).meta({ ...s.meta() });
/** A member of `targets` (an optional object) with OnLoss13, keeping the member's own metadata. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const member13 = (m: any) => {
  const meta = m.meta();
  const inner = withOnLoss13(m.unwrap()).optional();
  return meta ? inner.meta({ ...meta }) : inner;
};

/** keyd's own layer names (targets/keyd.md §1, rule `name`): a layout named so would change that layer. */
const keydBuiltinLayers = ["main", "control", "shift", "meta", "alt", "altgr"];

/** The keyd target (SPEC §16.20, targets/keyd.md, D341 to D346). New in 0.13. */
const TargetsKeyd = z
  .strictObject({
    ids: unique(
      z
        .array(
          z
            .string()
            .regex(/^(\*|(-|k:)?[0-9a-f]{4}:[0-9a-f]{4}(:[0-9a-f]{8})?)$/u)
            .meta({
              description: "One line of the [ids] section: *, a device id vendor:product[:extra] in lower-case hex, or such an id after - (left out) or k: (keyboards only).",
              doc: "One line of keyd's `[ids]` section **[KEYD]**: `*` (every keyboard), a device id as `keyd monitor` prints it (`vendor:product`, four lower-case hex digits each, optionally `:` and eight more), the same id after `-` (that device is left out, with `*`) or after `k:` (only the device's keyboard part).",
              examples: ["*", "-046d:c52b", "k:0001:0001", "0001:0001:09b4e68d"],
              invalidExamples: [
                { json: "m:046d:c52b", error: "a mouse id (m:) has no place in a layout" },
                { json: "046D:C52B", error: "the hex digits of a device id are lower case" },
                { json: "hello", error: "a device id is vendor:product in hex" },
              ],
            }),
        )
        .min(1)
        .max(64),
    )
      .meta({
        description: "The [ids] section: which keyboards the configuration applies to (rule ids: [\"*\"]).",
        doc: [
          "The lines of the configuration's `[ids]` section, in order: which keyboards keyd remaps with this layout **[KEYD]**. keyd checks nothing here (an id it does not know matches no device), so the schema does: 1 to 64 lines, each once.",
          "",
          "- **Default** (rule `ids`, `keydDefault.ids`): `[\"*\"]`, every keyboard.",
          "- A device id may be in only one of the configurations keyd loads **[KEYD]**: the installer of a tool decides how a second layout file meets that.",
        ].join("\n"),
        examples: [["*"], ["*", "-046d:c52b"], ["0001:0001:09b4e68d"]],
        invalidExamples: [{ json: [], error: "the section has at least one line" }, { json: ["*", "*"], error: "each line once" }],
        spec: ["SPEC.md §16.20", "targets/keyd.md §1"],
      })
      .optional(),
    name: z
      .string()
      .regex(/^[a-z0-9][a-z0-9_]{0,14}$/u)
      .refine((v) => !keydBuiltinLayers.includes(v), { error: "a name of keyd's own layers cannot be the layout's name" })
      .meta({
        not: { enum: keydBuiltinLayers },
        description: "The layout's section name and the prefix of its other sections: 1 to 15 lower-case letters, digits and _, not a keyd layer name (rule name).",
        doc: [
          "The name of the layout section `[<name>:layout]`, the prefix of every other section the build writes (`<name>_shift`, `<name>_d1`, …) and the value of `default_layout`.",
          "",
          "- **Default** (rule `name`, `keydDefault.name`): the slug of `metadata.id` with `_` (`fo-t-k0-keyd` → `fo_t_k0_keyd`), cut to 15 characters.",
          "- 1 to 15 characters `a`–`z`, `0`–`9`, `_`, the first a letter or digit: the longest section name, `[<name>_caps+<name>_altgr+<name>_shift]`, then stays within keyd's 64 characters. Not `main`, `control`, `shift`, `meta`, `alt` or `altgr`, keyd's own layers **[KEYD]**.",
        ].join("\n"),
        examples: ["fo_t_k0_keyd", "de"],
        invalidExamples: [
          { json: "shift", error: "a name of keyd's own layers cannot be the layout's name" },
          { json: "fo-keyd", error: "a name has lower-case letters, digits and _ only" },
          { json: "faroese_with_dead_keys", error: "a name has at most 15 characters" },
        ],
        spec: ["SPEC.md §16.20", "targets/keyd.md §1"],
      })
      .optional(),
    keys: z
      .record(
        PositionId,
        z
          .strictObject({
            name: z
              .string()
              .regex(/^[a-z0-9][a-z0-9-]{0,31}$/u)
              .meta({
                description: "The keyd key name of this position's key (rule keyName).",
                doc: "The name keyd knows the position's key by, written on the left of an entry.\n\n- **Default** (rule `keyName`, `keydDefault.keyName`): the name of the position in `targets/keyd-default-keyname.tsv`.\n- 1 to 32 lower-case letters, digits and `-`, the first a letter or digit: keyd's names and alternative names of its keys, without the eleven punctuation names (`'` is `apostrophe`).",
                examples: ["apostrophe", "102nd", "f13"],
                invalidExamples: [
                  { json: "'", error: "a punctuation key goes by its alternative name (apostrophe)" },
                  { json: "A", error: "keyd's key names are lower case" },
                ],
              }),
          })
          .meta({ description: "The keyd key of one position." }),
      )
      .meta({
        description: "Per position: its keyd key name. Positions left out take the table's name (rule keyName, targets/keyd-default-keyname.tsv).",
        doc: [
          "A map from position id to the keyd name of its key. A pin overrides the position table for that position only.",
          "",
          "- **Default** (rule `keyName`, `keydDefault.keyName`): for a position not in the map, its name in `targets/keyd-default-keyname.tsv`.",
          "- A position the build writes without a name is `keyd.keyNameMissing`. Two positions with one name are `keyd.keyNameDuplicate`. Every key of the map names a position of the file (SPEC §19 item 1).",
        ].join("\n"),
        examples: [{ IntlBackslash: { name: "102nd" } }],
        invalidExamples: [{ json: { KeyA: "a" }, error: "each entry is an object with a name" }],
        spec: ["SPEC.md §16.20", "targets/keyd.md §2"],
      })
      .optional(),
    capsLock: z
      .enum(["layer", "host"])
      .meta({
        description: "layer: Caps Lock toggles a keyd layer with the file's Caps Lock outputs; host: Caps Lock reaches the host (rule capsLock).",
        doc: [
          "Who handles Caps Lock.",
          "",
          "- `layer`: keyd keeps Caps Lock to itself (`capslock = toggle(<name>_caps)`) and types the file's Caps Lock outputs from its own sections. The host never sees Caps Lock on.",
          "- `host`: keyd passes Caps Lock to the host, whose US layout capitalises the ASCII letters keyd sends. keyd's sequences for other characters then type nothing or the lower case (measured), reported as `keyd.capsLockFromHost` where the file says otherwise.",
          "- **Default** (rule `capsLock`, `keydDefault.capsLock`): `layer` when an output of the layout has a character U+0080 or above, or a position's output with Caps Lock differs from its output without Caps Lock with its ASCII letters' case swapped; otherwise `host`.",
        ].join("\n"),
        examples: ["layer", "host"],
        invalidExamples: [{ json: "toggle", error: "capsLock is layer or host" }],
        spec: ["SPEC.md §16.20", "targets/keyd.md §3"],
      })
      .optional(),
    deadKeys: unique(
      z
        .array(Id.meta({ description: "The DeadKeyId of a dead key of `deadKeys`." }))
        .max(26),
    )
      .meta({
        description: "The dead keys built as keyd oneshot layers, in the order their layers are numbered (rule deadKeys).",
        doc: [
          "The dead keys the build writes as `oneshot` layers (`<name>_d1`, `<name>_d2`, … in this order). A dead key left out of the list is not built: its keys type nothing (`keyd.deadKeyNotBuilt`). The list is the way through keyd's limits (26 layers, 256 macros): fewer dead keys, fewer layers and macros.",
          "",
          "- **Default** (rule `deadKeys`, `keydDefault.deadKeys`): every dead key that a binding of the build types or an entry's result reaches, in code-point order of their ids.",
          "- Every item names a dead key of `deadKeys` (SPEC §19 item 1).",
        ].join("\n"),
        examples: [["acute", "grave"], []],
        invalidExamples: [{ json: ["acute", "acute"], error: "each dead key once" }],
        spec: ["SPEC.md §16.20", "targets/keyd.md §5"],
      })
      .optional(),
    onLoss: OnLoss13.meta({
      description: "Loss policy for the keyd output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).",
      doc: [
        "The loss policy of the keyd build and import (SPEC §17.2), for its `keyd.*` losses, its defaulted choices `keydDefault.*` and the `general.*` losses it reports.",
        "",
        "- Export kinds of the target with their default policies (SPEC §17.3): `keyd.noHardwareLayers`, `keyd.keyNameMissing`, `keyd.keyNameDuplicate`, `keyd.characterNotTypable`, `keyd.outputTooLong`, `keyd.tooManyLayers` and `keyd.tooManyMacros` (errors); `keyd.fileTooLarge` (fatal); the others warnings.",
      ].join("\n"),
      examples: [{ kinds: { "keyd.characterNotTypable": "accept" } }, { kinds: { "keyd.unicodeNeedsCompose": "accept", "keydDefault.*": "error" } }],
      invalidExamples: [{ json: { kinds: { "keyd.noSuchKind": "error" } }, error: "keyd.noSuchKind is not a loss kind" }],
      spec: ["SPEC.md §17.2", "SPEC.md §17.3", "targets/keyd.md §0"],
    }).optional(),
  })
  .meta({
    id: "TargetsKeyd",
    description: "keyd (SPEC §16.20, targets/keyd.md): one keyd configuration file (.conf) in the shape of keyd's layouts, and the compose lines its characters need. New in 0.13.",
    doc: "The choices of the keyd target, which writes one keyd configuration file (`.conf`): a layout section with Shift, AltGr and Caps Lock sections, a `oneshot` layer per dead key, and the lines of keyd's compose file that its characters need. keyd remaps the keys below the display server, so the layout works under X11, Wayland and the text console. Characters U+0080 and above type only where the display server reads keyd's compose sequences and its layout is US (`keyd.unicodeNeedsCompose`). Every member is optional. Where one is absent, its rule in `targets/keyd.md` §1 decides and the build reports `keydDefault.<rule>`.",
    examples: [{}, { ids: ["*", "-046d:c52b"], name: "fo_demo", capsLock: "layer", deadKeys: ["acute"], keys: { IntlBackslash: { name: "102nd" } } }],
    invalidExamples: [{ json: { hostLayout: "us" }, error: "keyd sends its characters through its own compose sequences: there is no host layout member" }],
    spec: ["SPEC.md §16.20", "targets/keyd.md §1"],
  });

/** 0.13 adds the provenance format `keyd` (D341). */
const formats13 = [...formats.slice(0, formats.indexOf("other")), "keyd", "other"] as const;
const provenanceFormat12 = MetadataProvenance.shape.format.unwrap();
const MetadataProvenance13 = MetadataProvenance.extend({
  format: z
    .enum(formats13)
    .meta({
      ...provenanceFormat12.meta(),
      description: "The format of the source: cldr, klc, windowsDll, kbl, keylayout, xkb, kcm, kbdgen, kmn, keymantouch, qmk, dof, akl, keyd or other.",
      doc: "The format of the source: `cldr` (CLDR Keyboard 3.0), `klc`, `windowsDll`, `kbl`, `keylayout` (macOS), `xkb`, `kcm` (Android), `kbdgen`, `kmn` (Keyman), `keymantouch` (Keyman touch layout), `qmk` (QMK `keymap.json`), `dof`, `akl` (akl.gg layout `.jsonc`), `keyd` (keyd `.conf` or layout snippet, 0.13) or `other`. Informative only.",
      examples: ["cldr", "klc", "qmk", "dof", "akl", "keyd", "other"],
    })
    .optional(),
}).meta({ ...MetadataProvenance.meta() });
const Metadata13 = Metadata.extend({ provenance: MetadataProvenance13.optional() }).meta({ ...Metadata.meta() });

const Targets13 = Targets.safeExtend({
  ...Object.fromEntries(Object.entries(Targets.shape).map(([k, m]) => [k, member13(m)])),
  keyd: TargetsKeyd.optional().meta({
    since: "0.13",
    doc: "keyd: one `.conf` file for keyd, the Linux key remapping daemon, and the compose lines its characters need. Every member overrides one default rule of `targets/keyd.md`. Each default used is reported as `keydDefault.<rule>`. New in 0.13.",
    examples: [{}, { name: "fo_demo", capsLock: "layer" }],
    spec: ["SPEC.md §16.20", "targets/keyd.md §1"],
  }),
}).meta({
  ...Targets.meta(),
  doc: (Targets.meta()!.doc as string).replace("`qmk`, `kanata` and", "`qmk`, `kanata`, `keyd` and"),
});

const KblFile13 = KblFile12.extend({
  $schema: KblFile12.shape.$schema.unwrap().meta({
    doc: "The URL of the JSON Schema the file follows. Informative: readers go by `kbl`. When present it SHOULD be the `$id` of the version `kbl` names: for 0.13 `https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json`, for 0.12 `https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json`.",
    examples: [schemaId("0.13")],
  }).optional(),
  kbl: z.literal("0.13").meta({
    description: "The format version, \"0.13\".",
    doc: 'The format version of the file, `"0.13"`. Required. A reader rejects a file whose version it does not implement. It never guesses. 0.13 is 0.12 with the output `targets.keyd` and its loss kinds (SPEC §1.1): a 0.12 file becomes a 0.13 file by changing `kbl` to `"0.13"` and `$schema` to the 0.13 `$id`, and means what it meant. A file that uses nothing new in 0.13 may stay a 0.12 file.',
    examples: ["0.13"],
    invalidExamples: [
      { json: "0.12", error: "the 0.13 schema reads only 0.13 files; a 0.12 file is checked against the 0.12 schema" },
      { json: 0.13, error: "kbl is a string" },
    ],
    spec: ["SPEC.md §1.1"],
  }),
  targets: Targets13.optional(),
  metadata: Metadata13,
  onLoss: onLoss13(KblFile12),
}).meta({
  $id: schemaId("0.13"),
  title: ".kbl.json keyboard layout, version 0.13",
  description:
    "A YAKBD keyboard-layout file. Normative text: SPEC.md. This schema checks structure only (SPEC §19 lists further rules).",
});

/** The schema of each version. */
export const schemas = { "0.12": KblFile12, "0.13": KblFile13 } as const;

/** The newest version's schema. */
export const KblFile = KblFile13;
