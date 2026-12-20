# Example files

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification, [SPEC.md](../SPEC.md), is the normative text: where the two differ, the specification wins.

The complete sample layouts of the specification, each one valid.

## `akl-lyng.kbl.json`

**lyng.**

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und-x-lyng",
    "name": "lyng",
    "provenance": {
      "source": "lyng.jsonc",
      "format": "akl"
    }
  },
  "positions": {
    "Comma": {
      "scanCode": "33",
      "finger": "RM"
    },
    "KeyA": {
      "scanCode": "1E",
      "finger": "LP"
    },
    "KeyB": {
      "scanCode": "30",
      "finger": "LI"
    },
    "KeyC": {
      "scanCode": "2E",
      "finger": "LM"
    },
    "KeyD": {
      "scanCode": "20",
      "finger": "LM"
    },
    "KeyE": {
      "scanCode": "12",
      "finger": "LM"
    },
    "KeyF": {
      "scanCode": "21",
      "finger": "LI"
    },
    "KeyG": {
      "scanCode": "22",
      "finger": "LI"
    },
    "KeyH": {
      "scanCode": "23",
      "finger": "RI"
    },
    "KeyI": {
      "scanCode": "17",
      "finger": "RM"
    },
    "KeyJ": {
      "scanCode": "24",
      "finger": "RI"
    },
    "KeyK": {
      "scanCode": "25",
      "finger": "RM"
    },
    "KeyL": {
      "scanCode": "26",
      "finger": "RR"
    },
    "KeyM": {
      "scanCode": "32",
      "finger": "RI"
    },
    "KeyN": {
      "scanCode": "31",
      "finger": "RI"
    },
    "KeyO": {
      "scanCode": "18",
      "finger": "RR"
    },
    "KeyP": {
      "scanCode": "19",
      "finger": "RP"
    },
    "KeyQ": {
      "scanCode": "10",
      "finger": "LP"
    },
    "KeyR": {
      "scanCode": "13",
      "finger": "LI"
    },
    "KeyS": {
      "scanCode": "1F",
      "finger": "LR"
    },
    "KeyT": {
      "scanCode": "14",
      "finger": "LI"
    },
    "KeyU": {
      "scanCode": "16",
      "finger": "RI"
    },
    "KeyV": {
      "scanCode": "2F",
      "finger": "LI"
    },
    "KeyW": {
      "scanCode": "11",
      "finger": "LR"
    },
    "KeyX": {
      "scanCode": "2D",
      "finger": "LR"
    },
    "KeyY": {
      "scanCode": "15",
      "finger": "RI"
    },
    "KeyZ": {
      "scanCode": "2C",
      "finger": "LP"
    },
    "Period": {
      "scanCode": "34",
      "finger": "RR"
    },
    "Quote": {
      "scanCode": "28",
      "finger": "RP"
    },
    "Semicolon": {
      "scanCode": "27",
      "finger": "RP"
    },
    "Slash": {
      "scanCode": "35",
      "finger": "RP"
    },
    "Space": {
      "scanCode": "39",
      "finger": "RT"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "l",
          "KeyE": "d",
          "KeyR": "w",
          "KeyT": "z",
          "KeyY": "j",
          "KeyU": "f",
          "KeyI": "o",
          "KeyO": "u",
          "KeyP": ",",
          "KeyA": "n",
          "KeyS": "r",
          "KeyD": "t",
          "KeyF": "s",
          "KeyG": "g",
          "KeyH": "y",
          "KeyJ": "h",
          "KeyK": "e",
          "KeyL": "i",
          "Semicolon": "a",
          "Quote": "'",
          "KeyZ": "x",
          "KeyX": "m",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "k",
          "KeyM": "p",
          "Comma": "*",
          "Period": ";",
          "Slash": ".",
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "L",
          "KeyE": "D",
          "KeyR": "W",
          "KeyT": "Z",
          "KeyY": "J",
          "KeyU": "F",
          "KeyI": "O",
          "KeyO": "U",
          "KeyP": "<",
          "KeyA": "N",
          "KeyS": "R",
          "KeyD": "T",
          "KeyF": "S",
          "KeyG": "G",
          "KeyH": "Y",
          "KeyJ": "H",
          "KeyK": "E",
          "KeyL": "I",
          "Semicolon": "A",
          "Quote": "\"",
          "KeyZ": "X",
          "KeyX": "M",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "K",
          "KeyM": "P",
          "Comma": "*",
          "Period": ":",
          "Slash": ">",
          "Space": " "
        }
      }
    ]
  },
  "transforms": {
    "simple": [
      {
        "transforms": [
          {
            "from": "a\\u{2a}",
            "to": "ao"
          },
          {
            "from": "e\\u{2a}",
            "to": "ee"
          }
        ]
      }
    ]
  },
  "targets": {
    "akl": {
      "board": {
        "alphaTopRow": 0,
        "isRowStaggered": true,
        "mirrorLeftRowStagger": false,
        "rowOrColumnStagger": [
          0,
          0.25,
          0.75
        ],
        "splitAngle": 0
      },
      "keys": {
        "Space": {
          "row": "rightThumb",
          "column": 0
        }
      }
    }
  }
}
```

## `cldr-pt-abnt2.kbl.json`

**Portuguese (Brazil) (ABNT2).** Example (c): CLDR release-49 keyboards/3.0/pt-t-k0-abnt2.xml converted by hand, with its imports keys-Zyyy-punctuation.xml and keys-Zyyy-currency.xml inlined (only the keys are kept; implied keys are not repeated), the implied form abnt2 inlined, and its test file pt-t-k0-abnt2-test.xml converted. The five dead keys are CLDR markers without transforms, as in the source (which has a TODO for them); they are kept as markers, not converted to deadKeys. A Windows build needs targets.windows.registration.langId (D30) and a virtual key for IntlRo, which has no default (D29); the source gives neither. Data under the Unicode License v3 (see NOTICE).

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "pt-t-k0-abnt2",
    "locales": [
      "pt"
    ],
    "name": "Portuguese (Brazil) (ABNT2)",
    "version": "0.0.0",
    "license": "Unicode-3.0",
    "description": "Example (c): CLDR release-49 keyboards/3.0/pt-t-k0-abnt2.xml converted by hand, with its imports keys-Zyyy-punctuation.xml and keys-Zyyy-currency.xml inlined (only the keys are kept; implied keys are not repeated), the implied form abnt2 inlined, and its test file pt-t-k0-abnt2-test.xml converted. The five dead keys are CLDR markers without transforms, as in the source (which has a TODO for them); they are kept as markers, not converted to deadKeys. A Windows build needs targets.windows.registration.langId (D30) and a virtual key for IntlRo, which has no default (D29); the source gives neither. Data under the Unicode License v3 (see NOTICE).",
    "copyright": "Copyright © 1991-2026 Unicode, Inc.",
    "provenance": {
      "source": "keyboards/3.0/pt-t-k0-abnt2.xml (CLDR release-49)",
      "format": "cldr",
      "cldrConformsTo": 45,
      "cldrImports": [
        "cldr:45/keys-Zyyy-punctuation.xml",
        "cldr:45/keys-Zyyy-currency.xml"
      ]
    }
  },
  "settings": {
    "capsLockFallback": false
  },
  "positions": {
    "Backquote": {
      "scanCode": "29"
    },
    "Digit1": {
      "scanCode": "02"
    },
    "Digit2": {
      "scanCode": "03"
    },
    "Digit3": {
      "scanCode": "04"
    },
    "Digit4": {
      "scanCode": "05"
    },
    "Digit5": {
      "scanCode": "06"
    },
    "Digit6": {
      "scanCode": "07"
    },
    "Digit7": {
      "scanCode": "08"
    },
    "Digit8": {
      "scanCode": "09"
    },
    "Digit9": {
      "scanCode": "0A"
    },
    "Digit0": {
      "scanCode": "0B"
    },
    "Minus": {
      "scanCode": "0C"
    },
    "Equal": {
      "scanCode": "0D"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyR": {
      "scanCode": "13"
    },
    "KeyT": {
      "scanCode": "14"
    },
    "KeyY": {
      "scanCode": "15"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "KeyI": {
      "scanCode": "17"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyP": {
      "scanCode": "19"
    },
    "BracketLeft": {
      "scanCode": "1A"
    },
    "BracketRight": {
      "scanCode": "1B"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "KeyF": {
      "scanCode": "21"
    },
    "KeyG": {
      "scanCode": "22"
    },
    "KeyH": {
      "scanCode": "23"
    },
    "KeyJ": {
      "scanCode": "24"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "KeyL": {
      "scanCode": "26"
    },
    "Semicolon": {
      "scanCode": "27"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Backslash": {
      "scanCode": "2B"
    },
    "IntlBackslash": {
      "scanCode": "56"
    },
    "KeyZ": {
      "scanCode": "2C"
    },
    "KeyX": {
      "scanCode": "2D"
    },
    "KeyC": {
      "scanCode": "2E"
    },
    "KeyV": {
      "scanCode": "2F"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "KeyN": {
      "scanCode": "31"
    },
    "KeyM": {
      "scanCode": "32"
    },
    "Comma": {
      "scanCode": "33"
    },
    "Period": {
      "scanCode": "34"
    },
    "Slash": {
      "scanCode": "35"
    },
    "IntlRo": {
      "scanCode": "73"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "forms": {
    "abnt2": {
      "rows": [
        [
          "Backquote",
          "Digit1",
          "Digit2",
          "Digit3",
          "Digit4",
          "Digit5",
          "Digit6",
          "Digit7",
          "Digit8",
          "Digit9",
          "Digit0",
          "Minus",
          "Equal"
        ],
        [
          "KeyQ",
          "KeyW",
          "KeyE",
          "KeyR",
          "KeyT",
          "KeyY",
          "KeyU",
          "KeyI",
          "KeyO",
          "KeyP",
          "BracketLeft",
          "BracketRight"
        ],
        [
          "KeyA",
          "KeyS",
          "KeyD",
          "KeyF",
          "KeyG",
          "KeyH",
          "KeyJ",
          "KeyK",
          "KeyL",
          "Semicolon",
          "Quote",
          "Backslash"
        ],
        [
          "IntlBackslash",
          "KeyZ",
          "KeyX",
          "KeyC",
          "KeyV",
          "KeyB",
          "KeyN",
          "KeyM",
          "Comma",
          "Period",
          "Slash",
          "IntlRo"
        ],
        [
          "Space"
        ]
      ]
    }
  },
  "displays": {
    "entries": [
      {
        "output": [
          {
            "marker": "acute"
          }
        ],
        "display": "´"
      },
      {
        "output": [
          {
            "marker": "grave"
          }
        ],
        "display": "`"
      },
      {
        "output": [
          {
            "marker": "umlaut"
          }
        ],
        "display": "¨"
      },
      {
        "output": [
          {
            "marker": "caret"
          }
        ],
        "display": "^"
      },
      {
        "output": [
          {
            "marker": "tilde"
          }
        ],
        "display": "~"
      }
    ]
  },
  "keys": {
    "amp": {
      "output": "&"
    },
    "apos": {
      "output": "'"
    },
    "asterisk": {
      "output": "*"
    },
    "at": {
      "output": "@"
    },
    "backslash": {
      "output": "\\"
    },
    "bang": {
      "output": "!"
    },
    "caret": {
      "output": "^"
    },
    "close-angle": {
      "output": ">"
    },
    "close-curly": {
      "output": "}"
    },
    "close-paren": {
      "output": ")"
    },
    "close-square": {
      "output": "]"
    },
    "colon": {
      "output": ":"
    },
    "comma": {
      "output": ","
    },
    "degree": {
      "output": "°"
    },
    "double-quote": {
      "output": "\""
    },
    "equal": {
      "output": "="
    },
    "grave": {
      "output": "`"
    },
    "hash": {
      "output": "#"
    },
    "hyphen": {
      "output": "-"
    },
    "micro": {
      "output": "µ"
    },
    "not": {
      "output": "¬"
    },
    "open-angle": {
      "output": "<"
    },
    "open-curly": {
      "output": "{"
    },
    "open-paren": {
      "output": "("
    },
    "open-square": {
      "output": "["
    },
    "percent": {
      "output": "%"
    },
    "period": {
      "output": "."
    },
    "pipe": {
      "output": "|"
    },
    "plus": {
      "output": "+"
    },
    "question": {
      "output": "?"
    },
    "section": {
      "output": "§"
    },
    "semi-colon": {
      "output": ";"
    },
    "slash": {
      "output": "/"
    },
    "tilde": {
      "output": "~"
    },
    "underscore": {
      "output": "_"
    },
    "dollar": {
      "output": "$"
    },
    "euro": {
      "output": "€"
    },
    "pound": {
      "output": "£"
    },
    "yen": {
      "output": "¥"
    },
    "cruzeiro": {
      "output": "₢"
    },
    "cent": {
      "output": "¢"
    },
    "d-acute": {
      "output": [
        {
          "marker": "acute"
        }
      ]
    },
    "d-grave": {
      "output": [
        {
          "marker": "grave"
        }
      ]
    },
    "d-umlaut": {
      "output": [
        {
          "marker": "umlaut"
        }
      ]
    },
    "d-caret": {
      "output": [
        {
          "marker": "caret"
        }
      ]
    },
    "d-tilde": {
      "output": [
        {
          "marker": "tilde"
        }
      ]
    },
    "c-cedilla": {
      "output": "ç"
    },
    "C-cedilla": {
      "output": "Ç"
    },
    "super-1": {
      "output": "¹"
    },
    "super-2": {
      "output": "²"
    },
    "super-3": {
      "output": "³"
    },
    "ordinal-feminine": {
      "output": "ª"
    },
    "ordinal-masculine": {
      "output": "º"
    }
  },
  "hardware": {
    "formId": "abnt2",
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "Backquote": {
            "key": "apos"
          },
          "Digit1": "1",
          "Digit2": "2",
          "Digit3": "3",
          "Digit4": "4",
          "Digit5": "5",
          "Digit6": "6",
          "Digit7": "7",
          "Digit8": "8",
          "Digit9": "9",
          "Digit0": "0",
          "Minus": {
            "key": "hyphen"
          },
          "Equal": {
            "key": "equal"
          },
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "BracketLeft": {
            "key": "d-acute"
          },
          "BracketRight": {
            "key": "open-square"
          },
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "Semicolon": {
            "key": "c-cedilla"
          },
          "Quote": {
            "key": "d-tilde"
          },
          "Backslash": {
            "key": "close-square"
          },
          "IntlBackslash": {
            "key": "backslash"
          },
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m",
          "Comma": {
            "key": "comma"
          },
          "Period": {
            "key": "period"
          },
          "Slash": {
            "key": "semi-colon"
          },
          "IntlRo": {
            "key": "slash"
          },
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "Backquote": {
            "key": "double-quote"
          },
          "Digit1": {
            "key": "bang"
          },
          "Digit2": {
            "key": "at"
          },
          "Digit3": {
            "key": "hash"
          },
          "Digit4": {
            "key": "dollar"
          },
          "Digit5": {
            "key": "percent"
          },
          "Digit6": {
            "key": "d-umlaut"
          },
          "Digit7": {
            "key": "amp"
          },
          "Digit8": {
            "key": "asterisk"
          },
          "Digit9": {
            "key": "open-paren"
          },
          "Digit0": {
            "key": "close-paren"
          },
          "Minus": {
            "key": "underscore"
          },
          "Equal": {
            "key": "plus"
          },
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "BracketLeft": {
            "key": "d-grave"
          },
          "BracketRight": {
            "key": "open-curly"
          },
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "Semicolon": {
            "key": "C-cedilla"
          },
          "Quote": {
            "key": "d-caret"
          },
          "Backslash": {
            "key": "close-curly"
          },
          "IntlBackslash": {
            "key": "pipe"
          },
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M",
          "Comma": {
            "key": "open-angle"
          },
          "Period": {
            "key": "close-angle"
          },
          "Slash": {
            "key": "colon"
          },
          "IntlRo": {
            "key": "question"
          },
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "Digit1": {
            "key": "super-1"
          },
          "Digit2": {
            "key": "super-2"
          },
          "Digit3": {
            "key": "super-3"
          },
          "Digit4": {
            "key": "pound"
          },
          "Digit5": {
            "key": "cent"
          },
          "Digit6": {
            "key": "not"
          },
          "Equal": {
            "key": "section"
          },
          "KeyQ": {
            "key": "slash"
          },
          "KeyW": {
            "key": "question"
          },
          "KeyE": {
            "key": "degree"
          },
          "BracketRight": {
            "key": "ordinal-feminine"
          },
          "Backslash": {
            "key": "ordinal-masculine"
          },
          "KeyC": {
            "key": "cruzeiro"
          },
          "IntlRo": {
            "key": "degree"
          },
          "Space": " "
        }
      }
    ]
  },
  "tests": [
    {
      "info": {
        "name": "pt-test",
        "author": "Team Keyboard",
        "keyboard": "pt-t-k0-abnt2.xml"
      },
      "repertoires": [
        {
          "name": "latn-repertoire",
          "chars": "[a-z A-Z 0-9 !\\u0022#$%\\u0026\\[\\]\\{\\}=\\-|~_\\u0020\\u003c>,./?`@\\+\\*çÇ]",
          "type": "simple"
        },
        {
          "name": "currency-and-symbols",
          "chars": "[₢ ° ¹²³ § ¬ ªº]"
        }
      ],
      "suites": [
        {
          "name": "tests",
          "tests": [
            {
              "name": "test1",
              "startContext": "",
              "steps": [
                {
                  "keystroke": {
                    "key": "n"
                  }
                },
                {
                  "keystroke": {
                    "key": "m"
                  }
                },
                {
                  "keystroke": {
                    "key": "comma"
                  }
                },
                {
                  "keystroke": {
                    "key": "period"
                  }
                },
                {
                  "keystroke": {
                    "key": "slash"
                  }
                },
                {
                  "check": "nm,./"
                }
              ]
            },
            {
              "name": "test2",
              "startContext": "",
              "steps": [
                {
                  "keystroke": {
                    "key": "open-square"
                  }
                },
                {
                  "keystroke": {
                    "key": "8"
                  }
                },
                {
                  "keystroke": {
                    "key": "9"
                  }
                },
                {
                  "keystroke": {
                    "key": "0"
                  }
                },
                {
                  "keystroke": {
                    "key": "pipe"
                  }
                },
                {
                  "check": "[890|"
                }
              ]
            },
            {
              "name": "test3",
              "startContext": "",
              "steps": [
                {
                  "keystroke": {
                    "key": "slash"
                  }
                },
                {
                  "keystroke": {
                    "key": "semi-colon"
                  }
                },
                {
                  "keystroke": {
                    "key": "backslash"
                  }
                },
                {
                  "keystroke": {
                    "key": "C-cedilla"
                  }
                },
                {
                  "keystroke": {
                    "key": "c-cedilla"
                  }
                },
                {
                  "keystroke": {
                    "key": "8"
                  }
                },
                {
                  "keystroke": {
                    "key": "ordinal-feminine"
                  }
                },
                {
                  "check": "/;\\Çç8ª"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "targets": {
    "cldr": {
      "conformsTo": 45
    }
  }
}
```

## `dll-import-shape.kbl.json`

**DLL import shape (example).** Example (e): the shape the DLL importer writes (section 11 of the Windows coverage document): useTableA false with every VK pinned, a scan code mapped to _none_ with flags, an extra modifier bit 40 (component bit40), a Kana lock from KANALOK rows, two pinned tables of the same width and an extra row of null cells, CompanyName kept as attribution only, no registration but the LANGID given to the importer. Not a usable layout.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und",
    "name": "DLL import shape (example)",
    "attribution": "Example Vendor",
    "copyright": "(c) 2026 The YAKBD contributors",
    "description": "Example (e): the shape the DLL importer writes (section 11 of the Windows coverage document): useTableA false with every VK pinned, a scan code mapped to _none_ with flags, an extra modifier bit 40 (component bit40), a Kana lock from KANALOK rows, two pinned tables of the same width and an extra row of null cells, CompanyName kept as attribution only, no registration but the LANGID given to the importer. Not a usable layout.",
    "provenance": {
      "format": "windowsDll",
      "source": "kbdshape.dll"
    }
  },
  "positions": {
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "sc59": {
      "scanCode": "59"
    },
    "sc5A": {
      "scanCode": "5A"
    },
    "KanaMode": {
      "scanCode": "70"
    }
  },
  "customModifiers": {
    "bit40": {
      "kind": "held",
      "positions": [
        "sc5A"
      ]
    },
    "kana": {
      "kind": "held",
      "positions": [
        "KanaMode"
      ]
    },
    "kanaLock": {
      "kind": "lock",
      "positions": [
        "KanaMode"
      ]
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "s0",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a",
          "KeyB": "b"
        }
      },
      {
        "id": "s1",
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
        "id": "s64",
        "modifiers": [
          [
            "bit40"
          ]
        ],
        "bindings": {
          "KeyA": "æ"
        }
      },
      {
        "id": "s8",
        "modifiers": [
          [
            "kana"
          ]
        ],
        "bindings": {
          "KeyB": "コ"
        }
      },
      {
        "id": "kanaLock",
        "modifiers": [
          [
            "kanaLock"
          ]
        ],
        "bindings": {
          "KeyB": "コ"
        }
      }
    ]
  },
  "targets": {
    "windows": {
      "dllName": "kbdshape",
      "useTableA": false,
      "localeFlags": {
        "altGr": false,
        "shiftLock": false,
        "lrmRlm": false
      },
      "kbdVersion": 1,
      "modifiers": {
        "bits": [
          {
            "vk": "SHIFT",
            "bit": 1,
            "component": "shift"
          },
          {
            "vk": "KANA",
            "bit": 8,
            "component": "kana"
          },
          {
            "vk": "OEM_8",
            "bit": 64,
            "component": "bit40"
          }
        ],
        "modNumber": [
          0,
          1,
          null,
          null,
          null,
          null,
          null,
          null,
          3,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          2
        ],
        "kanaLockComponent": "kanaLock"
      },
      "keys": {
        "ShiftLeft": {
          "vk": "LSHIFT",
          "scanCodeFlags": []
        },
        "KeyA": {
          "vk": "A",
          "scanCodeFlags": [],
          "attributes": [
            "CAPLOK"
          ],
          "name": "A"
        },
        "KeyB": {
          "vk": "B",
          "scanCodeFlags": [],
          "attributes": [
            "KANALOK"
          ]
        },
        "sc59": {
          "vk": "_none_",
          "scanCodeFlags": [
            "ext"
          ]
        },
        "sc5A": {
          "vk": "OEM_8",
          "scanCodeFlags": []
        },
        "KanaMode": {
          "vk": "KANA",
          "scanCodeFlags": []
        }
      },
      "scanCodeTableSize": 127,
      "tables": [
        {
          "width": 4,
          "rows": [
            "KeyB"
          ]
        },
        {
          "width": 2,
          "rows": [
            {
              "vk": "OEM_1"
            }
          ]
        },
        {
          "width": 2,
          "rows": [
            {
              "vk": "OEM_2"
            }
          ]
        },
        {
          "width": 3,
          "rows": [
            "KeyA"
          ]
        }
      ],
      "extraRows": [
        {
          "vk": "OEM_1",
          "cells": [
            null,
            null
          ]
        },
        {
          "vk": "OEM_2",
          "cells": [
            "/",
            "?"
          ]
        }
      ],
      "strings": {
        "layoutName": {
          "0409": "DLL import shape (example)"
        },
        "languageName": {
          "0409": "English"
        },
        "localeName": "en-US"
      },
      "versionInfo": {
        "fileVersion": "1.0.0.0",
        "productVersion": "1.0.0.0",
        "legalCopyright": "(c) 2026 The YAKBD contributors",
        "fileDescription": "DLL import shape (example)"
      },
      "registration": {
        "langId": "0409"
      }
    }
  }
}
```

## `dof-lyng.kbl.json`

**Lyng.** A made-up layout for the conversion tests of the .kbl.json specification.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und-x-lyng",
    "name": "Lyng",
    "description": "A made-up layout for the conversion tests of the .kbl.json specification.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ],
    "provenance": {
      "source": "lyng.dof",
      "format": "dof"
    }
  },
  "positions": {
    "Comma": {
      "scanCode": "33",
      "finger": "RM"
    },
    "KeyA": {
      "scanCode": "1E",
      "finger": "LP"
    },
    "KeyB": {
      "scanCode": "30",
      "finger": "LI"
    },
    "KeyC": {
      "scanCode": "2E",
      "finger": "LM"
    },
    "KeyD": {
      "scanCode": "20",
      "finger": "LM"
    },
    "KeyE": {
      "scanCode": "12",
      "finger": "LM"
    },
    "KeyF": {
      "scanCode": "21",
      "finger": "LI"
    },
    "KeyG": {
      "scanCode": "22",
      "finger": "LI"
    },
    "KeyH": {
      "scanCode": "23",
      "finger": "RI"
    },
    "KeyI": {
      "scanCode": "17",
      "finger": "RM"
    },
    "KeyJ": {
      "scanCode": "24",
      "finger": "RI"
    },
    "KeyK": {
      "scanCode": "25",
      "finger": "RM"
    },
    "KeyL": {
      "scanCode": "26",
      "finger": "RR"
    },
    "KeyM": {
      "scanCode": "32",
      "finger": "RI"
    },
    "KeyN": {
      "scanCode": "31",
      "finger": "RI"
    },
    "KeyO": {
      "scanCode": "18",
      "finger": "RR"
    },
    "KeyP": {
      "scanCode": "19",
      "finger": "RP"
    },
    "KeyQ": {
      "scanCode": "10",
      "finger": "LP"
    },
    "KeyR": {
      "scanCode": "13",
      "finger": "LI"
    },
    "KeyS": {
      "scanCode": "1F",
      "finger": "LR"
    },
    "KeyT": {
      "scanCode": "14",
      "finger": "LI"
    },
    "KeyU": {
      "scanCode": "16",
      "finger": "RI"
    },
    "KeyV": {
      "scanCode": "2F",
      "finger": "LI"
    },
    "KeyW": {
      "scanCode": "11",
      "finger": "LR"
    },
    "KeyX": {
      "scanCode": "2D",
      "finger": "LR"
    },
    "KeyY": {
      "scanCode": "15",
      "finger": "RI"
    },
    "KeyZ": {
      "scanCode": "2C",
      "finger": "LP"
    },
    "Period": {
      "scanCode": "34",
      "finger": "RR"
    },
    "Semicolon": {
      "scanCode": "27",
      "finger": "RP"
    },
    "Slash": {
      "scanCode": "35",
      "finger": "RP"
    },
    "Space": {
      "scanCode": "39",
      "finger": "LT"
    },
    "ThumbLeft2": {
      "finger": "LT"
    },
    "ThumbRight1": {
      "finger": "RT"
    },
    "ThumbRight2": {
      "finger": "RT"
    }
  },
  "customModifiers": {
    "sym": {
      "kind": "held",
      "positions": [
        "ThumbLeft2"
      ]
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "main",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "l",
          "KeyE": "d",
          "KeyR": "w",
          "KeyT": "z",
          "KeyY": "j",
          "KeyU": "f",
          "KeyI": "o",
          "KeyO": "u",
          "KeyP": ",",
          "KeyA": "n",
          "KeyS": "r",
          "KeyD": "t",
          "KeyF": "s",
          "KeyG": "g",
          "KeyH": "y",
          "KeyJ": "h",
          "KeyK": "e",
          "KeyL": "i",
          "Semicolon": "a",
          "KeyZ": "x",
          "KeyX": "m",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "k",
          "KeyM": "p",
          "Comma": "'",
          "Period": ";",
          "Slash": ".",
          "Space": " ",
          "ThumbRight1": {
            "output": [
              {
                "marker": "mgc"
              }
            ]
          },
          "ThumbRight2": {
            "output": [
              {
                "marker": "repeat"
              }
            ]
          }
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "L",
          "KeyE": "D",
          "KeyR": "W",
          "KeyT": "Z",
          "KeyY": "J",
          "KeyU": "F",
          "KeyI": "O",
          "KeyO": "U",
          "KeyP": "<",
          "KeyA": "N",
          "KeyS": "R",
          "KeyD": "T",
          "KeyF": "S",
          "KeyG": "G",
          "KeyH": "Y",
          "KeyJ": "H",
          "KeyK": "E",
          "KeyL": "I",
          "Semicolon": "A",
          "KeyZ": "X",
          "KeyX": "M",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "K",
          "KeyM": "P",
          "Comma": "\"",
          "Period": ":",
          "Slash": ">",
          "Space": " ",
          "ThumbRight1": {
            "output": [
              {
                "marker": "mgc"
              }
            ]
          },
          "ThumbRight2": {
            "output": [
              {
                "marker": "repeat"
              }
            ]
          }
        }
      },
      {
        "id": "sym",
        "modifiers": [
          [
            "sym"
          ]
        ],
        "bindings": {
          "KeyQ": "1",
          "KeyW": "2",
          "KeyE": "3",
          "KeyR": "4",
          "KeyT": "5",
          "KeyY": "6",
          "KeyU": "7",
          "KeyI": "8",
          "KeyO": "9",
          "KeyP": "0",
          "KeyA": "!",
          "KeyS": "?",
          "KeyD": "#",
          "KeyF": "$",
          "KeyG": "%",
          "KeyH": "^",
          "KeyJ": "&",
          "KeyK": "*",
          "KeyL": "(",
          "Semicolon": ")",
          "KeyZ": "[",
          "KeyX": "]",
          "KeyC": "{",
          "KeyV": "}",
          "KeyB": "-",
          "KeyN": "_",
          "KeyM": "=",
          "Comma": "+",
          "Period": "/",
          "Slash": "\\",
          "Space": " ",
          "ThumbRight1": {
            "output": [
              {
                "marker": "mgc"
              }
            ]
          },
          "ThumbRight2": {
            "output": [
              {
                "marker": "repeat"
              }
            ]
          }
        }
      }
    ]
  },
  "transforms": {
    "simple": [
      {
        "transforms": [
          {
            "from": "th\\m{mgc}",
            "to": "the"
          },
          {
            "from": "a\\m{mgc}",
            "to": "ao"
          },
          {
            "from": "\\m{mgc}"
          },
          {
            "from": "([\\u{20}\\u{21}\\u{22}\\u{23}\\u{24}\\u{25}\\u{26}\\u{27}\\u{28}\\u{29}\\u{2a}\\u{2b}\\u{2c}\\u{2d}\\u{2e}\\u{2f}0123456789\\u{3a}\\u{3b}\\u{3c}\\u{3d}\\u{3e}\\u{3f}ABCDEFGHIJKLMNOPQRSTUVWXYZ\\u{5b}\\u{5c}\\u{5d}\\u{5e}\\u{5f}abcdefghijklmnopqrstuvwxyz\\u{7b}\\u{7d}])\\m{repeat}",
            "to": "$1$1"
          },
          {
            "from": "\\m{repeat}"
          }
        ]
      }
    ]
  },
  "targets": {
    "dof": {
      "board": "colstag",
      "languages": {
        "english": 100
      },
      "keys": {
        "Space": {
          "row": 3,
          "column": 2
        }
      },
      "year": 2026,
      "link": "https://yakbd.github.io/"
    }
  }
}
```

## `keyd-latin-deadkey.kbl.json`

**keyd demo (example).** Example for the keyd target (0.13): a small Latin layout with Shift, AltGr and Shift+AltGr outputs, Caps Lock layers, a dead acute that composes in the base, Shift, AltGr and Shift+AltGr states, and an AltGr key that types two characters. targets.keyd is empty, so every choice comes from the default rules of the keyd target.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-keyd",
    "name": "keyd demo (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Example for the keyd target (0.13): a small Latin layout with Shift, AltGr and Shift+AltGr outputs, Caps Lock layers, a dead acute that composes in the base, Shift, AltGr and Shift+AltGr states, and an AltGr key that types two characters. targets.keyd is empty, so every choice comes from the default rules of the keyd target.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Digit2": {
      "scanCode": "03"
    },
    "Equal": {
      "scanCode": "0D"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyY": {
      "scanCode": "15"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "Semicolon": {
      "scanCode": "27"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
    },
    "AltRight": {
      "scanCode": "E038"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "Digit2": "2",
          "Equal": {
            "deadKey": "acute"
          },
          "KeyE": "e",
          "KeyY": "y",
          "KeyO": "o",
          "KeyA": "a",
          "KeyD": "ð",
          "Semicolon": "æ",
          "Quote": "ø",
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "Digit2": "\"",
          "Equal": "`",
          "KeyE": "E",
          "KeyY": "Y",
          "KeyO": "O",
          "KeyA": "A",
          "KeyD": "Ð",
          "Semicolon": "Æ",
          "Quote": "Ø",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyE": "E",
          "KeyY": "Y",
          "KeyO": "O",
          "KeyA": "A",
          "KeyD": "Ð",
          "Semicolon": "Æ",
          "Quote": "Ø"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyE": "e",
          "KeyY": "y",
          "KeyO": "o",
          "KeyA": "a",
          "KeyD": "ð",
          "Semicolon": "æ",
          "Quote": "ø"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "Digit2": "@",
          "KeyE": "€",
          "KeyA": "å",
          "Semicolon": "«»"
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyA": "Å"
        }
      }
    ]
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": "y",
          "result": "ý"
        },
        {
          "base": "ø",
          "result": "ǿ"
        },
        {
          "base": "å",
          "result": "ǻ"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": "O",
          "result": "Ó"
        },
        {
          "base": "Y",
          "result": "Ý"
        },
        {
          "base": "Ø",
          "result": "Ǿ"
        },
        {
          "base": "Å",
          "result": "Ǻ"
        },
        {
          "base": " ",
          "result": "´"
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": "´"
        }
      ]
    }
  },
  "targets": {
    "keyd": {}
  }
}
```

## `latin-altgr-deadkeys.kbl.json`

**Latin AltGr demo (example).** Example (b): QWERTY letters and digits (the punctuation positions are in the form but unbound) with an AltGr layer, dead keys, a chained dead key on AltGr+6 to AltGr+0 (circumflex then dot below, or the reverse, gives a third dead key), a dead key with noMatch emitText, multi-unit outputs (AltGr+Q gives a + combining acute; AltGr+M a supplementary character) and a multi-unit dead-key result (diaeresis then AltGr+Q gives ä + combining acute, compiled for Windows by the multi-unit recipe). Normalisation is disabled (settings.normalization, D75): the multi-unit recipe works on exact code points, and NFC would turn a + combining acute into one character.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und-Latn-t-k0-kbldemo",
    "locales": [
      "en",
      "vi"
    ],
    "name": "Latin AltGr demo (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Example (b): QWERTY letters and digits (the punctuation positions are in the form but unbound) with an AltGr layer, dead keys, a chained dead key on AltGr+6 to AltGr+0 (circumflex then dot below, or the reverse, gives a third dead key), a dead key with noMatch emitText, multi-unit outputs (AltGr+Q gives a + combining acute; AltGr+M a supplementary character) and a multi-unit dead-key result (diaeresis then AltGr+Q gives ä + combining acute, compiled for Windows by the multi-unit recipe). Normalisation is disabled (settings.normalization, D75): the multi-unit recipe works on exact code points, and NFC would turn a + combining acute into one character.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "settings": {
    "normalization": "disabled"
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Digit1": {
      "scanCode": "02"
    },
    "Digit2": {
      "scanCode": "03"
    },
    "Digit3": {
      "scanCode": "04"
    },
    "Digit4": {
      "scanCode": "05"
    },
    "Digit5": {
      "scanCode": "06"
    },
    "Digit6": {
      "scanCode": "07"
    },
    "Digit7": {
      "scanCode": "08"
    },
    "Digit8": {
      "scanCode": "09"
    },
    "Digit9": {
      "scanCode": "0A"
    },
    "Digit0": {
      "scanCode": "0B"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyR": {
      "scanCode": "13"
    },
    "KeyT": {
      "scanCode": "14"
    },
    "KeyY": {
      "scanCode": "15"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "KeyI": {
      "scanCode": "17"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyP": {
      "scanCode": "19"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "KeyF": {
      "scanCode": "21"
    },
    "KeyG": {
      "scanCode": "22"
    },
    "KeyH": {
      "scanCode": "23"
    },
    "KeyJ": {
      "scanCode": "24"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "KeyL": {
      "scanCode": "26"
    },
    "KeyZ": {
      "scanCode": "2C"
    },
    "KeyX": {
      "scanCode": "2D"
    },
    "KeyC": {
      "scanCode": "2E"
    },
    "KeyV": {
      "scanCode": "2F"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "KeyN": {
      "scanCode": "31"
    },
    "KeyM": {
      "scanCode": "32"
    },
    "Space": {
      "scanCode": "39"
    },
    "Minus": {
      "scanCode": "0C"
    },
    "Equal": {
      "scanCode": "0D"
    },
    "Semicolon": {
      "scanCode": "27"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Backquote": {
      "scanCode": "29"
    },
    "BracketLeft": {
      "scanCode": "1A"
    },
    "BracketRight": {
      "scanCode": "1B"
    },
    "Comma": {
      "scanCode": "33"
    },
    "Period": {
      "scanCode": "34"
    },
    "Slash": {
      "scanCode": "35"
    },
    "AltRight": {
      "scanCode": "E038"
    },
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "ShiftRight": {
      "scanCode": "36"
    },
    "CapsLock": {
      "scanCode": "3A"
    },
    "Backslash": {
      "scanCode": "2B"
    }
  },
  "hardware": {
    "formId": "us",
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "Digit1": "1",
          "Digit2": "2",
          "Digit3": "3",
          "Digit4": "4",
          "Digit5": "5",
          "Digit6": "6",
          "Digit7": "7",
          "Digit8": "8",
          "Digit9": "9",
          "Digit0": "0",
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m",
          "Space": " ",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b"
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "Digit1": "!",
          "Digit2": "@",
          "Digit3": "#",
          "Digit4": "$",
          "Digit5": "%",
          "Digit6": "^",
          "Digit7": "&",
          "Digit8": "*",
          "Digit9": "(",
          "Digit0": ")",
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M",
          "Space": " ",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b"
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€",
          "KeyS": "ß",
          "KeyN": "ŋ",
          "KeyO": "ø",
          "KeyA": "æ",
          "KeyQ": "a\u0301",
          "KeyM": "𝔪",
          "Digit6": {
            "deadKey": "circumflex"
          },
          "Digit7": {
            "deadKey": "acute"
          },
          "Digit8": {
            "deadKey": "grave"
          },
          "Digit9": {
            "deadKey": "diaeresis"
          },
          "Digit0": {
            "deadKey": "dotBelow"
          }
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "¢",
          "KeyS": "ẞ",
          "KeyN": "Ŋ",
          "KeyO": "Ø",
          "KeyA": "Æ",
          "KeyQ": "A\u0301",
          "KeyM": "𝔐"
        }
      },
      {
        "id": "capsAltgr",
        "modifiers": [
          [
            "caps",
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "¢",
          "KeyS": "ẞ",
          "KeyN": "Ŋ",
          "KeyO": "Ø",
          "KeyA": "Æ",
          "KeyQ": "A\u0301",
          "KeyM": "𝔐"
        }
      },
      {
        "id": "capsAltgrShift",
        "modifiers": [
          [
            "caps",
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€",
          "KeyS": "ß",
          "KeyN": "ŋ",
          "KeyO": "ø",
          "KeyA": "æ",
          "KeyQ": "a\u0301",
          "KeyM": "𝔪"
        }
      }
    ]
  },
  "forms": {
    "us": {
      "rows": [
        [
          "Backquote",
          "Digit1",
          "Digit2",
          "Digit3",
          "Digit4",
          "Digit5",
          "Digit6",
          "Digit7",
          "Digit8",
          "Digit9",
          "Digit0",
          "Minus",
          "Equal"
        ],
        [
          "KeyQ",
          "KeyW",
          "KeyE",
          "KeyR",
          "KeyT",
          "KeyY",
          "KeyU",
          "KeyI",
          "KeyO",
          "KeyP",
          "BracketLeft",
          "BracketRight",
          "Backslash"
        ],
        [
          "KeyA",
          "KeyS",
          "KeyD",
          "KeyF",
          "KeyG",
          "KeyH",
          "KeyJ",
          "KeyK",
          "KeyL",
          "Semicolon",
          "Quote"
        ],
        [
          "KeyZ",
          "KeyX",
          "KeyC",
          "KeyV",
          "KeyB",
          "KeyN",
          "KeyM",
          "Comma",
          "Period",
          "Slash"
        ],
        [
          "Space"
        ]
      ]
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "name": "ACUTE ACCENT",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "i",
          "result": "í"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": "u",
          "result": "ú"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
    },
    "grave": {
      "spacing": "`",
      "name": "GRAVE ACCENT",
      "entries": [
        {
          "base": "a",
          "result": "à"
        },
        {
          "base": "e",
          "result": "è"
        },
        {
          "base": "o",
          "result": "ò"
        },
        {
          "base": "A",
          "result": "À"
        },
        {
          "base": " ",
          "result": "`"
        }
      ]
    },
    "diaeresis": {
      "spacing": "¨",
      "name": "DIAERESIS",
      "entries": [
        {
          "base": "a",
          "result": "ä"
        },
        {
          "base": "o",
          "result": "ö"
        },
        {
          "base": "u",
          "result": "ü"
        },
        {
          "base": "A",
          "result": "Ä"
        },
        {
          "base": " ",
          "result": "¨"
        },
        {
          "base": "a\u0301",
          "result": "ä\u0301"
        },
        {
          "base": "A\u0301",
          "result": "Ä\u0301"
        }
      ]
    },
    "circumflex": {
      "spacing": "^",
      "name": "CIRCUMFLEX ACCENT",
      "entries": [
        {
          "base": "a",
          "result": "â"
        },
        {
          "base": "e",
          "result": "ê"
        },
        {
          "base": "o",
          "result": "ô"
        },
        {
          "base": " ",
          "result": "^"
        },
        {
          "base": {
            "deadKey": "dotBelow"
          },
          "result": {
            "deadKey": "circumflexDotBelow"
          }
        }
      ]
    },
    "dotBelow": {
      "spacing": "\u0323",
      "name": "COMBINING DOT BELOW",
      "noMatch": "emitText",
      "entries": [
        {
          "base": "a",
          "result": "ạ"
        },
        {
          "base": "e",
          "result": "ẹ"
        },
        {
          "base": "o",
          "result": "ọ"
        },
        {
          "base": " ",
          "result": "."
        },
        {
          "base": {
            "deadKey": "circumflex"
          },
          "result": {
            "deadKey": "circumflexDotBelow"
          }
        }
      ]
    },
    "circumflexDotBelow": {
      "spacing": "ˆ",
      "name": "CIRCUMFLEX AND DOT BELOW",
      "entries": [
        {
          "base": "a",
          "result": "ậ"
        },
        {
          "base": "e",
          "result": "ệ"
        },
        {
          "base": "o",
          "result": "ộ"
        }
      ]
    }
  },
  "tests": [
    {
      "info": {
        "name": "kbldemo-test"
      },
      "suites": [
        {
          "name": "dead-keys",
          "tests": [
            {
              "name": "acute",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit7",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyE"
                  }
                },
                {
                  "check": "é"
                }
              ]
            },
            {
              "name": "no-match-both",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit7",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyX"
                  }
                },
                {
                  "check": "´x"
                }
              ]
            },
            {
              "name": "chain",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit6",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit0",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyA"
                  }
                },
                {
                  "check": "ậ"
                }
              ]
            },
            {
              "name": "no-match-text",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit0",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyX"
                  }
                },
                {
                  "check": "x"
                }
              ]
            },
            {
              "name": "multi-unit",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit9",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyQ",
                    "modifiers": [
                      "altR"
                    ]
                  }
                },
                {
                  "check": "ä\u0301"
                }
              ]
            },
            {
              "name": "caps-altgr",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyS",
                    "modifiers": [
                      "altR"
                    ],
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "ẞ"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "targets": {
    "windows": {
      "dllName": "kbldemo",
      "registration": {
        "langId": "0409"
      },
      "keys": {
        "Escape": {
          "name": "Esc"
        },
        "Backspace": {
          "name": "Backspace"
        },
        "Tab": {
          "name": "Tab"
        },
        "Enter": {
          "name": "Enter"
        },
        "Space": {
          "name": "Space"
        },
        "AltRight": {
          "name": "Right Alt"
        },
        "ShiftLeft": {
          "name": "Shift"
        },
        "ShiftRight": {
          "name": "Right Shift"
        },
        "CapsLock": {
          "name": "Caps Lock"
        }
      }
    }
  }
}
```

## `macos-option-deadkeys.kbl.json`

**macOS demo (example).** Example (f): an ISO layout (IntlBackslash bound, so rule isoKeys swaps the codes of Backquote and IntlBackslash) with an Option layer (alt), a Caps Lock layer that differs per key (the letters are capitals, Backquote is not), a multi-character output (KeyQ gives ng), dead keys reached with Option, a chained dead key (acute then circumflex), a Command component and a few targets.macos pins; everything else comes from the default rules of the macOS target.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und-Latn-t-k0-macdemo",
    "name": "macOS demo (example)",
    "version": "0.2.0",
    "license": "MIT-0",
    "localizedNames": {
      "fo": "macOS dømi (dømi)"
    },
    "description": "Example (f): an ISO layout (IntlBackslash bound, so rule isoKeys swaps the codes of Backquote and IntlBackslash) with an Option layer (alt), a Caps Lock layer that differs per key (the letters are capitals, Backquote is not), a multi-character output (KeyQ gives ng), dead keys reached with Option, a chained dead key (acute then circumflex), a Command component and a few targets.macos pins; everything else comes from the default rules of the macOS target.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "settings": {
    "capsLockFallback": false
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "Backquote": {
      "scanCode": "29"
    },
    "IntlBackslash": {
      "scanCode": "56"
    },
    "Digit6": {
      "scanCode": "07"
    },
    "Space": {
      "scanCode": "39"
    },
    "MetaLeft": {
      "scanCode": "E05B"
    },
    "MetaRight": {
      "scanCode": "E05C"
    }
  },
  "customModifiers": {
    "cmd": {
      "kind": "held",
      "positions": [
        "MetaLeft",
        "MetaRight"
      ]
    }
  },
  "hardware": {
    "formId": "isoDemo",
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "ng",
          "KeyW": "w",
          "KeyE": "e",
          "KeyA": "a",
          "KeyS": "s",
          "KeyO": "o",
          "KeyU": "u",
          "Backquote": "§",
          "IntlBackslash": "<",
          "Digit6": "6",
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ],
          [
            "shift",
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "NG",
          "KeyW": "W",
          "KeyE": "E",
          "KeyA": "A",
          "KeyS": "S",
          "KeyO": "O",
          "KeyU": "U",
          "Backquote": "±",
          "IntlBackslash": ">",
          "Digit6": "&",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "NG",
          "KeyW": "W",
          "KeyE": "E",
          "KeyA": "A",
          "KeyS": "S",
          "KeyO": "O",
          "KeyU": "U",
          "Backquote": "§",
          "IntlBackslash": "<",
          "Digit6": "6",
          "Space": " "
        }
      },
      {
        "id": "option",
        "modifiers": [
          [
            "alt"
          ],
          [
            "alt",
            "caps"
          ]
        ],
        "bindings": {
          "KeyE": {
            "deadKey": "acute"
          },
          "KeyU": {
            "deadKey": "diaeresis"
          },
          "Digit6": {
            "deadKey": "circumflex"
          },
          "KeyA": "æ",
          "KeyO": "ø",
          "Space": "\u00a0"
        }
      },
      {
        "id": "command",
        "modifiers": [
          [
            "cmd"
          ],
          [
            "cmd",
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyA": "a",
          "KeyS": "s",
          "KeyO": "o",
          "KeyU": "u"
        }
      }
    ]
  },
  "forms": {
    "isoDemo": {
      "rows": [
        [
          "Backquote",
          "Digit6"
        ],
        [
          "KeyQ",
          "KeyW",
          "KeyE",
          "KeyU",
          "KeyO"
        ],
        [
          "KeyA",
          "KeyS"
        ],
        [
          "IntlBackslash"
        ],
        [
          "Space"
        ]
      ]
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": "u",
          "result": "ú"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": {
            "deadKey": "circumflex"
          },
          "result": {
            "deadKey": "acuteCircumflex"
          }
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
    },
    "circumflex": {
      "spacing": "^",
      "entries": [
        {
          "base": "a",
          "result": "â"
        },
        {
          "base": "e",
          "result": "ê"
        },
        {
          "base": "o",
          "result": "ô"
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": {
            "deadKey": "acuteCircumflex"
          }
        }
      ]
    },
    "acuteCircumflex": {
      "spacing": "^´",
      "noMatch": "emitText",
      "entries": [
        {
          "base": "e",
          "result": "ế"
        },
        {
          "base": "o",
          "result": "ố"
        },
        {
          "base": "a",
          "result": "ấ"
        }
      ]
    },
    "diaeresis": {
      "spacing": "¨",
      "entries": [
        {
          "base": "a",
          "result": "ä"
        },
        {
          "base": "o",
          "result": "ö"
        },
        {
          "base": "u",
          "result": "ü"
        }
      ]
    }
  },
  "targets": {
    "macos": {
      "bundleId": "org.example.keyboardlayout.macdemo",
      "modifiers": {
        "command": "cmd"
      },
      "deadKeys": {
        "acuteCircumflex": {
          "state": "acute-circumflex"
        }
      },
      "onLoss": {
        "kinds": {
          "macos.sideModifierWidened": "error"
        }
      }
    }
  }
}
```

## `minimal-qwerty.kbl.json`

**Minimal QWERTY (example).** Example (a): a minimal US-QWERTY-like layout with one output, Windows. Caps Lock changes only the letters (settings.capsLockFallback). Everything targets.windows does not give comes from the Windows default rules, except the LANGID, which has no default (D30).

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kblmin",
    "name": "Minimal QWERTY (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Example (a): a minimal US-QWERTY-like layout with one output, Windows. Caps Lock changes only the letters (settings.capsLockFallback). Everything targets.windows does not give comes from the Windows default rules, except the LANGID, which has no default (D30).",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Digit1": {
      "scanCode": "02"
    },
    "Digit2": {
      "scanCode": "03"
    },
    "Digit3": {
      "scanCode": "04"
    },
    "Digit4": {
      "scanCode": "05"
    },
    "Digit5": {
      "scanCode": "06"
    },
    "Digit6": {
      "scanCode": "07"
    },
    "Digit7": {
      "scanCode": "08"
    },
    "Digit8": {
      "scanCode": "09"
    },
    "Digit9": {
      "scanCode": "0A"
    },
    "Digit0": {
      "scanCode": "0B"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyR": {
      "scanCode": "13"
    },
    "KeyT": {
      "scanCode": "14"
    },
    "KeyY": {
      "scanCode": "15"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "KeyI": {
      "scanCode": "17"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyP": {
      "scanCode": "19"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "KeyF": {
      "scanCode": "21"
    },
    "KeyG": {
      "scanCode": "22"
    },
    "KeyH": {
      "scanCode": "23"
    },
    "KeyJ": {
      "scanCode": "24"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "KeyL": {
      "scanCode": "26"
    },
    "KeyZ": {
      "scanCode": "2C"
    },
    "KeyX": {
      "scanCode": "2D"
    },
    "KeyC": {
      "scanCode": "2E"
    },
    "KeyV": {
      "scanCode": "2F"
    },
    "KeyB": {
      "scanCode": "30"
    },
    "KeyN": {
      "scanCode": "31"
    },
    "KeyM": {
      "scanCode": "32"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "Digit1": "1",
          "Digit2": "2",
          "Digit3": "3",
          "Digit4": "4",
          "Digit5": "5",
          "Digit6": "6",
          "Digit7": "7",
          "Digit8": "8",
          "Digit9": "9",
          "Digit0": "0",
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m",
          "Space": " ",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b"
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "Digit1": "!",
          "Digit2": "@",
          "Digit3": "#",
          "Digit4": "$",
          "Digit5": "%",
          "Digit6": "^",
          "Digit7": "&",
          "Digit8": "*",
          "Digit9": "(",
          "Digit0": ")",
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M",
          "Space": " ",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b"
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m"
        }
      }
    ]
  },
  "targets": {
    "windows": {
      "registration": {
        "langId": "0409"
      },
      "keys": {
        "Escape": {
          "name": "Esc"
        },
        "Backspace": {
          "name": "Backspace"
        },
        "Tab": {
          "name": "Tab"
        },
        "Enter": {
          "name": "Enter"
        },
        "Space": {
          "name": "Space"
        }
      }
    }
  }
}
```

## `qmk-ansi-colemak.kbl.json`

**Colemak on a 60 % board (example).** A 60 % ANSI board typing Colemak on a host set to US, as a QMK keymap.json and a VIA file: the base layer is remapped, Shift and the other modifiers stay the host's.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-colemak",
    "name": "Colemak on a 60 % board (example)",
    "version": "1.0.0",
    "license": "MIT-0",
    "description": "A 60 % ANSI board typing Colemak on a host set to US, as a QMK keymap.json and a VIA file: the base layer is remapped, Shift and the other modifiers stay the host's.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Escape": {},
    "Digit1": {},
    "Digit2": {},
    "Digit3": {},
    "Digit4": {},
    "Digit5": {},
    "Digit6": {},
    "Digit7": {},
    "Digit8": {},
    "Digit9": {},
    "Digit0": {},
    "Minus": {},
    "Equal": {},
    "Backspace": {},
    "Tab": {},
    "KeyQ": {},
    "KeyW": {},
    "KeyE": {},
    "KeyR": {},
    "KeyT": {},
    "KeyY": {},
    "KeyU": {},
    "KeyI": {},
    "KeyO": {},
    "KeyP": {},
    "BracketLeft": {},
    "BracketRight": {},
    "Backslash": {},
    "CapsLock": {},
    "KeyA": {},
    "KeyS": {},
    "KeyD": {},
    "KeyF": {},
    "KeyG": {},
    "KeyH": {},
    "KeyJ": {},
    "KeyK": {},
    "KeyL": {},
    "Semicolon": {},
    "Quote": {},
    "Enter": {},
    "ShiftLeft": {},
    "KeyZ": {},
    "KeyX": {},
    "KeyC": {},
    "KeyV": {},
    "KeyB": {},
    "KeyN": {},
    "KeyM": {},
    "Comma": {},
    "Period": {},
    "Slash": {},
    "ShiftRight": {},
    "ControlLeft": {},
    "MetaLeft": {},
    "AltLeft": {},
    "Space": {},
    "AltRight": {},
    "MetaRight": {},
    "ContextMenu": {},
    "ControlRight": {}
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "f",
          "KeyR": "p",
          "KeyT": "g",
          "KeyY": "j",
          "KeyU": "l",
          "KeyI": "u",
          "KeyO": "y",
          "KeyP": ";",
          "KeyA": "a",
          "KeyS": "r",
          "KeyD": "s",
          "KeyF": "t",
          "KeyG": "d",
          "KeyH": "h",
          "KeyJ": "n",
          "KeyK": "e",
          "KeyL": "i",
          "Semicolon": "o",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "k",
          "KeyM": "m",
          "Digit1": "1",
          "Digit2": "2",
          "Digit3": "3",
          "Digit4": "4",
          "Digit5": "5",
          "Digit6": "6",
          "Digit7": "7",
          "Digit8": "8",
          "Digit9": "9",
          "Digit0": "0",
          "Space": " ",
          "Comma": ",",
          "Period": ".",
          "Slash": "/",
          "Quote": "'",
          "Minus": "-",
          "Equal": "="
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "F",
          "KeyR": "P",
          "KeyT": "G",
          "KeyY": "J",
          "KeyU": "L",
          "KeyI": "U",
          "KeyO": "Y",
          "KeyP": ":",
          "KeyA": "A",
          "KeyS": "R",
          "KeyD": "S",
          "KeyF": "T",
          "KeyG": "D",
          "KeyH": "H",
          "KeyJ": "N",
          "KeyK": "E",
          "KeyL": "I",
          "Semicolon": "O",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "K",
          "KeyM": "M",
          "Digit1": "!",
          "Digit2": "@",
          "Digit3": "#",
          "Digit4": "$",
          "Digit5": "%",
          "Digit6": "^",
          "Digit7": "&",
          "Digit8": "*",
          "Digit9": "(",
          "Digit0": ")",
          "Space": " ",
          "Comma": "<",
          "Period": ">",
          "Slash": "?",
          "Quote": "\"",
          "Minus": "_",
          "Equal": "+"
        }
      }
    ]
  },
  "hostLayout": {
    "name": "US",
    "characters": {
      "0": {
        "position": "Digit0"
      },
      "1": {
        "position": "Digit1"
      },
      "2": {
        "position": "Digit2"
      },
      "3": {
        "position": "Digit3"
      },
      "4": {
        "position": "Digit4"
      },
      "5": {
        "position": "Digit5"
      },
      "6": {
        "position": "Digit6"
      },
      "7": {
        "position": "Digit7"
      },
      "8": {
        "position": "Digit8"
      },
      "9": {
        "position": "Digit9"
      },
      "\b": {
        "position": "Backspace"
      },
      "\t": {
        "position": "Tab"
      },
      "\r": {
        "position": "Enter"
      },
      "\u001b": {
        "position": "Escape"
      },
      " ": {
        "position": "Space"
      },
      "!": {
        "position": "Digit1",
        "modifiers": [
          "shift"
        ]
      },
      "\"": {
        "position": "Quote",
        "modifiers": [
          "shift"
        ]
      },
      "#": {
        "position": "Digit3",
        "modifiers": [
          "shift"
        ]
      },
      "$": {
        "position": "Digit4",
        "modifiers": [
          "shift"
        ]
      },
      "%": {
        "position": "Digit5",
        "modifiers": [
          "shift"
        ]
      },
      "&": {
        "position": "Digit7",
        "modifiers": [
          "shift"
        ]
      },
      "'": {
        "position": "Quote"
      },
      "(": {
        "position": "Digit9",
        "modifiers": [
          "shift"
        ]
      },
      ")": {
        "position": "Digit0",
        "modifiers": [
          "shift"
        ]
      },
      "*": {
        "position": "Digit8",
        "modifiers": [
          "shift"
        ]
      },
      "+": {
        "position": "Equal",
        "modifiers": [
          "shift"
        ]
      },
      ",": {
        "position": "Comma"
      },
      "-": {
        "position": "Minus"
      },
      ".": {
        "position": "Period"
      },
      "/": {
        "position": "Slash"
      },
      ":": {
        "position": "Semicolon",
        "modifiers": [
          "shift"
        ]
      },
      ";": {
        "position": "Semicolon"
      },
      "<": {
        "position": "Comma",
        "modifiers": [
          "shift"
        ]
      },
      "=": {
        "position": "Equal"
      },
      ">": {
        "position": "Period",
        "modifiers": [
          "shift"
        ]
      },
      "?": {
        "position": "Slash",
        "modifiers": [
          "shift"
        ]
      },
      "@": {
        "position": "Digit2",
        "modifiers": [
          "shift"
        ]
      },
      "A": {
        "position": "KeyA",
        "modifiers": [
          "shift"
        ]
      },
      "B": {
        "position": "KeyB",
        "modifiers": [
          "shift"
        ]
      },
      "C": {
        "position": "KeyC",
        "modifiers": [
          "shift"
        ]
      },
      "D": {
        "position": "KeyD",
        "modifiers": [
          "shift"
        ]
      },
      "E": {
        "position": "KeyE",
        "modifiers": [
          "shift"
        ]
      },
      "F": {
        "position": "KeyF",
        "modifiers": [
          "shift"
        ]
      },
      "G": {
        "position": "KeyG",
        "modifiers": [
          "shift"
        ]
      },
      "H": {
        "position": "KeyH",
        "modifiers": [
          "shift"
        ]
      },
      "I": {
        "position": "KeyI",
        "modifiers": [
          "shift"
        ]
      },
      "J": {
        "position": "KeyJ",
        "modifiers": [
          "shift"
        ]
      },
      "K": {
        "position": "KeyK",
        "modifiers": [
          "shift"
        ]
      },
      "L": {
        "position": "KeyL",
        "modifiers": [
          "shift"
        ]
      },
      "M": {
        "position": "KeyM",
        "modifiers": [
          "shift"
        ]
      },
      "N": {
        "position": "KeyN",
        "modifiers": [
          "shift"
        ]
      },
      "O": {
        "position": "KeyO",
        "modifiers": [
          "shift"
        ]
      },
      "P": {
        "position": "KeyP",
        "modifiers": [
          "shift"
        ]
      },
      "Q": {
        "position": "KeyQ",
        "modifiers": [
          "shift"
        ]
      },
      "R": {
        "position": "KeyR",
        "modifiers": [
          "shift"
        ]
      },
      "S": {
        "position": "KeyS",
        "modifiers": [
          "shift"
        ]
      },
      "T": {
        "position": "KeyT",
        "modifiers": [
          "shift"
        ]
      },
      "U": {
        "position": "KeyU",
        "modifiers": [
          "shift"
        ]
      },
      "V": {
        "position": "KeyV",
        "modifiers": [
          "shift"
        ]
      },
      "W": {
        "position": "KeyW",
        "modifiers": [
          "shift"
        ]
      },
      "X": {
        "position": "KeyX",
        "modifiers": [
          "shift"
        ]
      },
      "Y": {
        "position": "KeyY",
        "modifiers": [
          "shift"
        ]
      },
      "Z": {
        "position": "KeyZ",
        "modifiers": [
          "shift"
        ]
      },
      "[": {
        "position": "BracketLeft"
      },
      "\\": {
        "position": "Backslash"
      },
      "]": {
        "position": "BracketRight"
      },
      "^": {
        "position": "Digit6",
        "modifiers": [
          "shift"
        ]
      },
      "_": {
        "position": "Minus",
        "modifiers": [
          "shift"
        ]
      },
      "`": {
        "position": "Backquote"
      },
      "a": {
        "position": "KeyA"
      },
      "b": {
        "position": "KeyB"
      },
      "c": {
        "position": "KeyC"
      },
      "d": {
        "position": "KeyD"
      },
      "e": {
        "position": "KeyE"
      },
      "f": {
        "position": "KeyF"
      },
      "g": {
        "position": "KeyG"
      },
      "h": {
        "position": "KeyH"
      },
      "i": {
        "position": "KeyI"
      },
      "j": {
        "position": "KeyJ"
      },
      "k": {
        "position": "KeyK"
      },
      "l": {
        "position": "KeyL"
      },
      "m": {
        "position": "KeyM"
      },
      "n": {
        "position": "KeyN"
      },
      "o": {
        "position": "KeyO"
      },
      "p": {
        "position": "KeyP"
      },
      "q": {
        "position": "KeyQ"
      },
      "r": {
        "position": "KeyR"
      },
      "s": {
        "position": "KeyS"
      },
      "t": {
        "position": "KeyT"
      },
      "u": {
        "position": "KeyU"
      },
      "v": {
        "position": "KeyV"
      },
      "w": {
        "position": "KeyW"
      },
      "x": {
        "position": "KeyX"
      },
      "y": {
        "position": "KeyY"
      },
      "z": {
        "position": "KeyZ"
      },
      "{": {
        "position": "BracketLeft",
        "modifiers": [
          "shift"
        ]
      },
      "|": {
        "position": "Backslash",
        "modifiers": [
          "shift"
        ]
      },
      "}": {
        "position": "BracketRight",
        "modifiers": [
          "shift"
        ]
      },
      "~": {
        "position": "Backquote",
        "modifiers": [
          "shift"
        ]
      }
    }
  },
  "targets": {
    "qmk": {
      "keyboard": "example/ansi60",
      "layout": "LAYOUT_60_ansi",
      "keys": [
        {
          "position": "Escape",
          "matrix": [
            0,
            0
          ]
        },
        {
          "position": "Digit1",
          "matrix": [
            0,
            1
          ]
        },
        {
          "position": "Digit2",
          "matrix": [
            0,
            2
          ]
        },
        {
          "position": "Digit3",
          "matrix": [
            0,
            3
          ]
        },
        {
          "position": "Digit4",
          "matrix": [
            0,
            4
          ]
        },
        {
          "position": "Digit5",
          "matrix": [
            0,
            5
          ]
        },
        {
          "position": "Digit6",
          "matrix": [
            0,
            6
          ]
        },
        {
          "position": "Digit7",
          "matrix": [
            0,
            7
          ]
        },
        {
          "position": "Digit8",
          "matrix": [
            0,
            8
          ]
        },
        {
          "position": "Digit9",
          "matrix": [
            0,
            9
          ]
        },
        {
          "position": "Digit0",
          "matrix": [
            0,
            10
          ]
        },
        {
          "position": "Minus",
          "matrix": [
            0,
            11
          ]
        },
        {
          "position": "Equal",
          "matrix": [
            0,
            12
          ]
        },
        {
          "position": "Backspace",
          "matrix": [
            0,
            13
          ]
        },
        {
          "position": "Tab",
          "matrix": [
            1,
            0
          ]
        },
        {
          "position": "KeyQ",
          "matrix": [
            1,
            1
          ]
        },
        {
          "position": "KeyW",
          "matrix": [
            1,
            2
          ]
        },
        {
          "position": "KeyE",
          "matrix": [
            1,
            3
          ]
        },
        {
          "position": "KeyR",
          "matrix": [
            1,
            4
          ]
        },
        {
          "position": "KeyT",
          "matrix": [
            1,
            5
          ]
        },
        {
          "position": "KeyY",
          "matrix": [
            1,
            6
          ]
        },
        {
          "position": "KeyU",
          "matrix": [
            1,
            7
          ]
        },
        {
          "position": "KeyI",
          "matrix": [
            1,
            8
          ]
        },
        {
          "position": "KeyO",
          "matrix": [
            1,
            9
          ]
        },
        {
          "position": "KeyP",
          "matrix": [
            1,
            10
          ]
        },
        {
          "position": "BracketLeft",
          "matrix": [
            1,
            11
          ]
        },
        {
          "position": "BracketRight",
          "matrix": [
            1,
            12
          ]
        },
        {
          "position": "Backslash",
          "matrix": [
            1,
            13
          ]
        },
        {
          "position": "CapsLock",
          "matrix": [
            2,
            0
          ]
        },
        {
          "position": "KeyA",
          "matrix": [
            2,
            1
          ]
        },
        {
          "position": "KeyS",
          "matrix": [
            2,
            2
          ]
        },
        {
          "position": "KeyD",
          "matrix": [
            2,
            3
          ]
        },
        {
          "position": "KeyF",
          "matrix": [
            2,
            4
          ]
        },
        {
          "position": "KeyG",
          "matrix": [
            2,
            5
          ]
        },
        {
          "position": "KeyH",
          "matrix": [
            2,
            6
          ]
        },
        {
          "position": "KeyJ",
          "matrix": [
            2,
            7
          ]
        },
        {
          "position": "KeyK",
          "matrix": [
            2,
            8
          ]
        },
        {
          "position": "KeyL",
          "matrix": [
            2,
            9
          ]
        },
        {
          "position": "Semicolon",
          "matrix": [
            2,
            10
          ]
        },
        {
          "position": "Quote",
          "matrix": [
            2,
            11
          ]
        },
        {
          "position": "Enter",
          "matrix": [
            2,
            12
          ]
        },
        {
          "position": "ShiftLeft",
          "matrix": [
            3,
            0
          ]
        },
        {
          "position": "KeyZ",
          "matrix": [
            3,
            1
          ]
        },
        {
          "position": "KeyX",
          "matrix": [
            3,
            2
          ]
        },
        {
          "position": "KeyC",
          "matrix": [
            3,
            3
          ]
        },
        {
          "position": "KeyV",
          "matrix": [
            3,
            4
          ]
        },
        {
          "position": "KeyB",
          "matrix": [
            3,
            5
          ]
        },
        {
          "position": "KeyN",
          "matrix": [
            3,
            6
          ]
        },
        {
          "position": "KeyM",
          "matrix": [
            3,
            7
          ]
        },
        {
          "position": "Comma",
          "matrix": [
            3,
            8
          ]
        },
        {
          "position": "Period",
          "matrix": [
            3,
            9
          ]
        },
        {
          "position": "Slash",
          "matrix": [
            3,
            10
          ]
        },
        {
          "position": "ShiftRight",
          "matrix": [
            3,
            11
          ]
        },
        {
          "position": "ControlLeft",
          "matrix": [
            4,
            0
          ]
        },
        {
          "position": "MetaLeft",
          "matrix": [
            4,
            1
          ]
        },
        {
          "position": "AltLeft",
          "matrix": [
            4,
            2
          ]
        },
        {
          "position": "Space",
          "matrix": [
            4,
            3
          ]
        },
        {
          "position": "AltRight",
          "matrix": [
            4,
            4
          ]
        },
        {
          "position": "MetaRight",
          "matrix": [
            4,
            5
          ]
        },
        {
          "position": "ContextMenu",
          "matrix": [
            4,
            6
          ]
        },
        {
          "position": "ControlRight",
          "matrix": [
            4,
            7
          ]
        }
      ]
    },
    "via": {
      "vendorId": "0xFEED",
      "productId": "0x6060"
    }
  }
}
```

## `qmk-ortho-altgr-layer.kbl.json`

**QWERTY with a symbol layer on a 4 x 12 board (example).** A 4 x 12 board without a number row: the digits and symbols are on AltRight, built as a firmware layer (targets.qmk.layers) and as a Kanata layer, typed on a host set to US. Two board keys have no position: one pins KC_SPC, one KC_MUTE.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-ortho",
    "name": "QWERTY with a symbol layer on a 4 x 12 board (example)",
    "version": "1.0.0",
    "license": "MIT-0",
    "description": "A 4 x 12 board without a number row: the digits and symbols are on AltRight, built as a firmware layer (targets.qmk.layers) and as a Kanata layer, typed on a host set to US. Two board keys have no position: one pins KC_SPC, one KC_MUTE.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "Tab": {},
    "KeyQ": {},
    "KeyW": {},
    "KeyE": {},
    "KeyR": {},
    "KeyT": {},
    "KeyY": {},
    "KeyU": {},
    "KeyI": {},
    "KeyO": {},
    "KeyP": {},
    "Backspace": {},
    "Escape": {},
    "KeyA": {},
    "KeyS": {},
    "KeyD": {},
    "KeyF": {},
    "KeyG": {},
    "KeyH": {},
    "KeyJ": {},
    "KeyK": {},
    "KeyL": {},
    "Semicolon": {},
    "Quote": {},
    "ShiftLeft": {},
    "KeyZ": {},
    "KeyX": {},
    "KeyC": {},
    "KeyV": {},
    "KeyB": {},
    "KeyN": {},
    "KeyM": {},
    "Comma": {},
    "Period": {},
    "Slash": {},
    "Enter": {},
    "ControlLeft": {},
    "AltLeft": {},
    "MetaLeft": {},
    "AltRight": {},
    "Space": {},
    "ArrowLeft": {},
    "ArrowDown": {},
    "ArrowUp": {},
    "ArrowRight": {}
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e",
          "KeyR": "r",
          "KeyT": "t",
          "KeyY": "y",
          "KeyU": "u",
          "KeyI": "i",
          "KeyO": "o",
          "KeyP": "p",
          "KeyA": "a",
          "KeyS": "s",
          "KeyD": "d",
          "KeyF": "f",
          "KeyG": "g",
          "KeyH": "h",
          "KeyJ": "j",
          "KeyK": "k",
          "KeyL": "l",
          "KeyZ": "z",
          "KeyX": "x",
          "KeyC": "c",
          "KeyV": "v",
          "KeyB": "b",
          "KeyN": "n",
          "KeyM": "m",
          "Semicolon": ";",
          "Quote": "'",
          "Comma": ",",
          "Period": ".",
          "Slash": "/",
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyW": "W",
          "KeyE": "E",
          "KeyR": "R",
          "KeyT": "T",
          "KeyY": "Y",
          "KeyU": "U",
          "KeyI": "I",
          "KeyO": "O",
          "KeyP": "P",
          "KeyA": "A",
          "KeyS": "S",
          "KeyD": "D",
          "KeyF": "F",
          "KeyG": "G",
          "KeyH": "H",
          "KeyJ": "J",
          "KeyK": "K",
          "KeyL": "L",
          "KeyZ": "Z",
          "KeyX": "X",
          "KeyC": "C",
          "KeyV": "V",
          "KeyB": "B",
          "KeyN": "N",
          "KeyM": "M",
          "Semicolon": ":",
          "Quote": "\"",
          "Comma": "<",
          "Period": ">",
          "Slash": "?",
          "Space": " "
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyQ": "1",
          "KeyW": "2",
          "KeyE": "3",
          "KeyR": "4",
          "KeyT": "5",
          "KeyY": "6",
          "KeyU": "7",
          "KeyI": "8",
          "KeyO": "9",
          "KeyP": "0",
          "KeyA": "!",
          "KeyS": "@",
          "KeyD": "#",
          "KeyF": "$",
          "KeyG": "%",
          "KeyH": "^",
          "KeyJ": "&",
          "KeyK": "*",
          "KeyL": "(",
          "Semicolon": ")",
          "KeyZ": "-",
          "KeyX": "=",
          "KeyC": "[",
          "KeyV": "]",
          "KeyB": "\\",
          "KeyN": "`",
          "KeyM": "~"
        }
      }
    ]
  },
  "hostLayout": {
    "name": "US",
    "characters": {
      "0": {
        "position": "Digit0"
      },
      "1": {
        "position": "Digit1"
      },
      "2": {
        "position": "Digit2"
      },
      "3": {
        "position": "Digit3"
      },
      "4": {
        "position": "Digit4"
      },
      "5": {
        "position": "Digit5"
      },
      "6": {
        "position": "Digit6"
      },
      "7": {
        "position": "Digit7"
      },
      "8": {
        "position": "Digit8"
      },
      "9": {
        "position": "Digit9"
      },
      "\b": {
        "position": "Backspace"
      },
      "\t": {
        "position": "Tab"
      },
      "\r": {
        "position": "Enter"
      },
      "\u001b": {
        "position": "Escape"
      },
      " ": {
        "position": "Space"
      },
      "!": {
        "position": "Digit1",
        "modifiers": [
          "shift"
        ]
      },
      "\"": {
        "position": "Quote",
        "modifiers": [
          "shift"
        ]
      },
      "#": {
        "position": "Digit3",
        "modifiers": [
          "shift"
        ]
      },
      "$": {
        "position": "Digit4",
        "modifiers": [
          "shift"
        ]
      },
      "%": {
        "position": "Digit5",
        "modifiers": [
          "shift"
        ]
      },
      "&": {
        "position": "Digit7",
        "modifiers": [
          "shift"
        ]
      },
      "'": {
        "position": "Quote"
      },
      "(": {
        "position": "Digit9",
        "modifiers": [
          "shift"
        ]
      },
      ")": {
        "position": "Digit0",
        "modifiers": [
          "shift"
        ]
      },
      "*": {
        "position": "Digit8",
        "modifiers": [
          "shift"
        ]
      },
      "+": {
        "position": "Equal",
        "modifiers": [
          "shift"
        ]
      },
      ",": {
        "position": "Comma"
      },
      "-": {
        "position": "Minus"
      },
      ".": {
        "position": "Period"
      },
      "/": {
        "position": "Slash"
      },
      ":": {
        "position": "Semicolon",
        "modifiers": [
          "shift"
        ]
      },
      ";": {
        "position": "Semicolon"
      },
      "<": {
        "position": "Comma",
        "modifiers": [
          "shift"
        ]
      },
      "=": {
        "position": "Equal"
      },
      ">": {
        "position": "Period",
        "modifiers": [
          "shift"
        ]
      },
      "?": {
        "position": "Slash",
        "modifiers": [
          "shift"
        ]
      },
      "@": {
        "position": "Digit2",
        "modifiers": [
          "shift"
        ]
      },
      "A": {
        "position": "KeyA",
        "modifiers": [
          "shift"
        ]
      },
      "B": {
        "position": "KeyB",
        "modifiers": [
          "shift"
        ]
      },
      "C": {
        "position": "KeyC",
        "modifiers": [
          "shift"
        ]
      },
      "D": {
        "position": "KeyD",
        "modifiers": [
          "shift"
        ]
      },
      "E": {
        "position": "KeyE",
        "modifiers": [
          "shift"
        ]
      },
      "F": {
        "position": "KeyF",
        "modifiers": [
          "shift"
        ]
      },
      "G": {
        "position": "KeyG",
        "modifiers": [
          "shift"
        ]
      },
      "H": {
        "position": "KeyH",
        "modifiers": [
          "shift"
        ]
      },
      "I": {
        "position": "KeyI",
        "modifiers": [
          "shift"
        ]
      },
      "J": {
        "position": "KeyJ",
        "modifiers": [
          "shift"
        ]
      },
      "K": {
        "position": "KeyK",
        "modifiers": [
          "shift"
        ]
      },
      "L": {
        "position": "KeyL",
        "modifiers": [
          "shift"
        ]
      },
      "M": {
        "position": "KeyM",
        "modifiers": [
          "shift"
        ]
      },
      "N": {
        "position": "KeyN",
        "modifiers": [
          "shift"
        ]
      },
      "O": {
        "position": "KeyO",
        "modifiers": [
          "shift"
        ]
      },
      "P": {
        "position": "KeyP",
        "modifiers": [
          "shift"
        ]
      },
      "Q": {
        "position": "KeyQ",
        "modifiers": [
          "shift"
        ]
      },
      "R": {
        "position": "KeyR",
        "modifiers": [
          "shift"
        ]
      },
      "S": {
        "position": "KeyS",
        "modifiers": [
          "shift"
        ]
      },
      "T": {
        "position": "KeyT",
        "modifiers": [
          "shift"
        ]
      },
      "U": {
        "position": "KeyU",
        "modifiers": [
          "shift"
        ]
      },
      "V": {
        "position": "KeyV",
        "modifiers": [
          "shift"
        ]
      },
      "W": {
        "position": "KeyW",
        "modifiers": [
          "shift"
        ]
      },
      "X": {
        "position": "KeyX",
        "modifiers": [
          "shift"
        ]
      },
      "Y": {
        "position": "KeyY",
        "modifiers": [
          "shift"
        ]
      },
      "Z": {
        "position": "KeyZ",
        "modifiers": [
          "shift"
        ]
      },
      "[": {
        "position": "BracketLeft"
      },
      "\\": {
        "position": "Backslash"
      },
      "]": {
        "position": "BracketRight"
      },
      "^": {
        "position": "Digit6",
        "modifiers": [
          "shift"
        ]
      },
      "_": {
        "position": "Minus",
        "modifiers": [
          "shift"
        ]
      },
      "`": {
        "position": "Backquote"
      },
      "a": {
        "position": "KeyA"
      },
      "b": {
        "position": "KeyB"
      },
      "c": {
        "position": "KeyC"
      },
      "d": {
        "position": "KeyD"
      },
      "e": {
        "position": "KeyE"
      },
      "f": {
        "position": "KeyF"
      },
      "g": {
        "position": "KeyG"
      },
      "h": {
        "position": "KeyH"
      },
      "i": {
        "position": "KeyI"
      },
      "j": {
        "position": "KeyJ"
      },
      "k": {
        "position": "KeyK"
      },
      "l": {
        "position": "KeyL"
      },
      "m": {
        "position": "KeyM"
      },
      "n": {
        "position": "KeyN"
      },
      "o": {
        "position": "KeyO"
      },
      "p": {
        "position": "KeyP"
      },
      "q": {
        "position": "KeyQ"
      },
      "r": {
        "position": "KeyR"
      },
      "s": {
        "position": "KeyS"
      },
      "t": {
        "position": "KeyT"
      },
      "u": {
        "position": "KeyU"
      },
      "v": {
        "position": "KeyV"
      },
      "w": {
        "position": "KeyW"
      },
      "x": {
        "position": "KeyX"
      },
      "y": {
        "position": "KeyY"
      },
      "z": {
        "position": "KeyZ"
      },
      "{": {
        "position": "BracketLeft",
        "modifiers": [
          "shift"
        ]
      },
      "|": {
        "position": "Backslash",
        "modifiers": [
          "shift"
        ]
      },
      "}": {
        "position": "BracketRight",
        "modifiers": [
          "shift"
        ]
      },
      "~": {
        "position": "Backquote",
        "modifiers": [
          "shift"
        ]
      }
    }
  },
  "targets": {
    "qmk": {
      "keyboard": "example/ortho4x12",
      "layout": "LAYOUT_ortho_4x12",
      "keys": [
        {
          "position": "Tab",
          "matrix": [
            0,
            0
          ]
        },
        {
          "position": "KeyQ",
          "matrix": [
            0,
            1
          ]
        },
        {
          "position": "KeyW",
          "matrix": [
            0,
            2
          ]
        },
        {
          "position": "KeyE",
          "matrix": [
            0,
            3
          ]
        },
        {
          "position": "KeyR",
          "matrix": [
            0,
            4
          ]
        },
        {
          "position": "KeyT",
          "matrix": [
            0,
            5
          ]
        },
        {
          "position": "KeyY",
          "matrix": [
            0,
            6
          ]
        },
        {
          "position": "KeyU",
          "matrix": [
            0,
            7
          ]
        },
        {
          "position": "KeyI",
          "matrix": [
            0,
            8
          ]
        },
        {
          "position": "KeyO",
          "matrix": [
            0,
            9
          ]
        },
        {
          "position": "KeyP",
          "matrix": [
            0,
            10
          ]
        },
        {
          "position": "Backspace",
          "matrix": [
            0,
            11
          ]
        },
        {
          "position": "Escape",
          "matrix": [
            1,
            0
          ]
        },
        {
          "position": "KeyA",
          "matrix": [
            1,
            1
          ]
        },
        {
          "position": "KeyS",
          "matrix": [
            1,
            2
          ]
        },
        {
          "position": "KeyD",
          "matrix": [
            1,
            3
          ]
        },
        {
          "position": "KeyF",
          "matrix": [
            1,
            4
          ]
        },
        {
          "position": "KeyG",
          "matrix": [
            1,
            5
          ]
        },
        {
          "position": "KeyH",
          "matrix": [
            1,
            6
          ]
        },
        {
          "position": "KeyJ",
          "matrix": [
            1,
            7
          ]
        },
        {
          "position": "KeyK",
          "matrix": [
            1,
            8
          ]
        },
        {
          "position": "KeyL",
          "matrix": [
            1,
            9
          ]
        },
        {
          "position": "Semicolon",
          "matrix": [
            1,
            10
          ]
        },
        {
          "position": "Quote",
          "matrix": [
            1,
            11
          ]
        },
        {
          "position": "ShiftLeft",
          "matrix": [
            2,
            0
          ]
        },
        {
          "position": "KeyZ",
          "matrix": [
            2,
            1
          ]
        },
        {
          "position": "KeyX",
          "matrix": [
            2,
            2
          ]
        },
        {
          "position": "KeyC",
          "matrix": [
            2,
            3
          ]
        },
        {
          "position": "KeyV",
          "matrix": [
            2,
            4
          ]
        },
        {
          "position": "KeyB",
          "matrix": [
            2,
            5
          ]
        },
        {
          "position": "KeyN",
          "matrix": [
            2,
            6
          ]
        },
        {
          "position": "KeyM",
          "matrix": [
            2,
            7
          ]
        },
        {
          "position": "Comma",
          "matrix": [
            2,
            8
          ]
        },
        {
          "position": "Period",
          "matrix": [
            2,
            9
          ]
        },
        {
          "position": "Slash",
          "matrix": [
            2,
            10
          ]
        },
        {
          "position": "Enter",
          "matrix": [
            2,
            11
          ]
        },
        {
          "matrix": [
            3,
            0
          ],
          "keycode": "KC_MUTE"
        },
        {
          "position": "ControlLeft",
          "matrix": [
            3,
            1
          ]
        },
        {
          "position": "AltLeft",
          "matrix": [
            3,
            2
          ]
        },
        {
          "position": "MetaLeft",
          "matrix": [
            3,
            3
          ]
        },
        {
          "position": "AltRight",
          "matrix": [
            3,
            4
          ]
        },
        {
          "position": "Space",
          "matrix": [
            3,
            5
          ]
        },
        {
          "matrix": [
            3,
            6
          ],
          "keycode": "KC_SPC"
        },
        {
          "position": "ArrowLeft",
          "matrix": [
            3,
            7
          ]
        },
        {
          "position": "ArrowDown",
          "matrix": [
            3,
            8
          ]
        },
        {
          "position": "ArrowUp",
          "matrix": [
            3,
            9
          ]
        },
        {
          "position": "ArrowRight",
          "matrix": [
            3,
            10
          ]
        },
        {
          "matrix": [
            3,
            11
          ]
        }
      ],
      "layers": [
        {
          "modifiers": [
            "altR"
          ],
          "keys": [
            "AltRight"
          ]
        }
      ],
      "onLoss": {
        "kinds": {
          "qmk.stateFromHost": "accept"
        }
      }
    },
    "kanata": {
      "layers": [
        {
          "modifiers": [
            "altR"
          ],
          "keys": [
            "AltRight"
          ]
        }
      ],
      "onLoss": {
        "kinds": {
          "kanata.stateFromHost": "accept"
        }
      }
    }
  }
}
```

## `touch-onscreen-targets.kbl.json`

**Danish touch (example).** Example (i): an on-screen keyboard for both touch targets: a phone set whose bottom row the target adds (systemRow, targets.*.systemRow) and a tablet set with its own bottom row and taller last row, a dead key usable on touch and on a physical keyboard, long-press lists with hints, one-shot shift with caps lock on a double tap, hardware layers for Android's physical-key mode, and targets.androidime and targets.ios pins (package name, bundle ids, return-key labels).

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "da-t-k0-kbltouch",
    "name": "Danish touch (example)",
    "version": "0.2.1",
    "license": "MIT-0",
    "description": "Example (i): an on-screen keyboard for both touch targets: a phone set whose bottom row the target adds (systemRow, targets.*.systemRow) and a tablet set with its own bottom row and taller last row, a dead key usable on touch and on a physical keyboard, long-press lists with hints, one-shot shift with caps lock on a double tap, hardware layers for Android's physical-key mode, and targets.androidime and targets.ios pins (package name, bundle ids, return-key labels).",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "Semicolon": {
      "scanCode": "27"
    },
    "Quote": {
      "scanCode": "28"
    },
    "BracketLeft": {
      "scanCode": "1A"
    },
    "Equal": {
      "scanCode": "0D"
    }
  },
  "keys": {
    "shift": {
      "function": "shift",
      "layerId": "shift",
      "multiTapKeyIds": [
        "capsLock"
      ],
      "width": 1.5
    },
    "capsLock": {
      "function": "capsLock",
      "layerId": "caps"
    },
    "unshift": {
      "function": "shift",
      "layerId": "base",
      "width": 1.5
    },
    "bksp": {
      "function": "backspace",
      "width": 1.5
    },
    "acute": {
      "deadKey": "acute"
    },
    "a": {
      "output": "a",
      "longPressKeyIds": [
        "aRing",
        "aeLig"
      ],
      "longPressDefaultKeyId": "aRing",
      "hint": "å"
    },
    "aRing": {
      "output": "å"
    },
    "aeLig": {
      "output": "æ"
    },
    "A": {
      "output": "A",
      "longPressKeyIds": [
        "ARing"
      ]
    },
    "ARing": {
      "output": "Å"
    },
    "oSlash": {
      "output": "ø"
    },
    "OSlash": {
      "output": "Ø"
    },
    "toSymbols": {
      "layerId": "symbols",
      "width": 1.5
    },
    "toLetters": {
      "layerId": "base",
      "width": 1.5
    },
    "enter": {
      "function": "enter",
      "width": 2
    },
    "globe": {
      "function": "nextKeyboard"
    }
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        }
      ]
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
          "KeyE": "e",
          "Semicolon": "æ",
          "Quote": "ø",
          "BracketLeft": "å",
          "Equal": {
            "deadKey": "acute"
          }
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
          "KeyE": "E",
          "Semicolon": "Æ",
          "Quote": "Ø",
          "BracketLeft": "Å"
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
          "KeyE": "E",
          "Semicolon": "Æ",
          "Quote": "Ø",
          "BracketLeft": "Å"
        }
      }
    ]
  },
  "touch": [
    {
      "deviceClass": "phone",
      "systemRow": true,
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p"
            ],
            [
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "oSlash"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "shift",
          "returnLayerId": "base",
          "modifiers": [
            [
              "shift"
            ]
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OSlash"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "caps",
          "modifiers": [
            [
              "caps"
            ]
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OSlash"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "bksp"
            ]
          ]
        },
        {
          "id": "symbols",
          "rows": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "0"
            ],
            [
              "toLetters",
              "bksp"
            ]
          ]
        }
      ]
    },
    {
      "deviceClass": "tablet",
      "minDeviceWidth": 100,
      "layers": [
        {
          "id": "base",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p",
              "bksp"
            ],
            [
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "oSlash",
              "enter"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "acute",
              "shift"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "toSymbols"
            ]
          ]
        },
        {
          "id": "shift",
          "returnLayerId": "base",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "bksp"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OSlash",
              "enter"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "unshift"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "toSymbols"
            ]
          ]
        },
        {
          "id": "caps",
          "rowHeights": [
            1,
            1,
            1,
            1.2
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "bksp"
            ],
            [
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "OSlash",
              "enter"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "acute",
              "unshift"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "toSymbols"
            ]
          ]
        },
        {
          "id": "symbols",
          "rowHeights": [
            1,
            1.2
          ],
          "rows": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "0",
              "bksp"
            ],
            [
              "toLetters",
              "globe",
              "space",
              "enter"
            ]
          ]
        }
      ]
    }
  ],
  "targets": {
    "androidime": {
      "packageName": "org.example.keyboards.da_touch",
      "language": "da",
      "physicalKeys": true,
      "returnKeyLabels": {
        "default": "↵",
        "go": "Gå",
        "search": "Søg",
        "send": "Send",
        "next": "Næste",
        "done": "Færdig",
        "previous": "Forrige"
      },
      "popupColumns": 6,
      "systemRow": [
        "layerSwitch",
        "nextKeyboard",
        {
          "keyId": "space"
        },
        "enter"
      ]
    },
    "ios": {
      "language": "da",
      "returnKeyLabels": {
        "default": "↵",
        "go": "Gå",
        "search": "Søg",
        "send": "Send",
        "next": "Næste",
        "done": "Færdig",
        "continue": "Fortsæt"
      },
      "popupColumns": 6
    }
  }
}
```

## `touch-qwerty.kbl.json`

**Touch QWERTY (example).** Example (h): a touch-only QWERTY layout using the touch core: a phone set and a tablet set, relative row heights, a one-shot shift layer (returnLayerId) with caps lock on a double tap (multi-tap on the shift key), a next-keyboard key, hints over long-press keys, and a tablet set whose bottom row the target supplies (systemRow).

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kbltouch",
    "name": "Touch QWERTY (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    "description": "Example (h): a touch-only QWERTY layout using the touch core: a phone set and a tablet set, relative row heights, a one-shot shift layer (returnLayerId) with caps lock on a double tap (multi-tap on the shift key), a next-keyboard key, hints over long-press keys, and a tablet set whose bottom row the target supplies (systemRow).",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "keys": {
    "shift": {
      "function": "shift",
      "layerId": "shift",
      "multiTapKeyIds": [
        "capsLock"
      ]
    },
    "unshift": {
      "function": "shift",
      "layerId": "base"
    },
    "capsLock": {
      "function": "capsLock",
      "layerId": "caps"
    },
    "capsOff": {
      "function": "capsLock",
      "layerId": "base"
    },
    "bksp": {
      "function": "backspace",
      "width": 1.5
    },
    "enter": {
      "function": "enter",
      "width": 2
    },
    "globe": {
      "function": "nextKeyboard"
    },
    "toSymbols": {
      "layerId": "symbols",
      "width": 1.5
    },
    "toLetters": {
      "layerId": "base",
      "width": 1.5
    },
    "space": {
      "output": " ",
      "stretch": true,
      "width": 5
    },
    "period": {
      "output": "."
    },
    "comma": {
      "output": ","
    },
    "e": {
      "output": "e",
      "hint": "é",
      "longPressKeyIds": [
        "eAcute",
        "eGrave"
      ],
      "longPressDefaultKeyId": "eAcute"
    },
    "eAcute": {
      "output": "é"
    },
    "eGrave": {
      "output": "è"
    },
    "E": {
      "output": "E",
      "hint": "É",
      "longPressKeyIds": [
        "EAcute"
      ]
    },
    "EAcute": {
      "output": "É"
    },
    "halfGap": {
      "gap": true,
      "width": 0.5
    },
    "d1": {
      "output": "1"
    },
    "d2": {
      "output": "2"
    },
    "d3": {
      "output": "3"
    },
    "d4": {
      "output": "4"
    },
    "d5": {
      "output": "5"
    },
    "d6": {
      "output": "6"
    },
    "d7": {
      "output": "7"
    },
    "d8": {
      "output": "8"
    },
    "d9": {
      "output": "9"
    },
    "d0": {
      "output": "0"
    }
  },
  "touch": [
    {
      "deviceClass": "phone",
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p"
            ],
            [
              "halfGap",
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "halfGap"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "period",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1,
            1.1
          ]
        },
        {
          "id": "shift",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P"
            ],
            [
              "halfGap",
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "halfGap"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "period",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1,
            1.1
          ],
          "modifiers": [
            [
              "shift"
            ]
          ],
          "returnLayerId": "base"
        },
        {
          "id": "caps",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P"
            ],
            [
              "halfGap",
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "halfGap"
            ],
            [
              "capsOff",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "bksp"
            ],
            [
              "toSymbols",
              "globe",
              "space",
              "period",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1,
            1.1
          ],
          "modifiers": [
            [
              "caps"
            ]
          ]
        },
        {
          "id": "symbols",
          "rows": [
            [
              "d1",
              "d2",
              "d3",
              "d4",
              "d5",
              "d6",
              "d7",
              "d8",
              "d9",
              "d0"
            ],
            [
              "comma",
              "period"
            ],
            [
              "toLetters",
              "globe",
              "space",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1.1
          ]
        }
      ]
    },
    {
      "minDeviceWidth": 90,
      "deviceClass": "tablet",
      "orientation": "landscape",
      "systemRow": true,
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "t",
              "y",
              "u",
              "i",
              "o",
              "p",
              "bksp"
            ],
            [
              "halfGap",
              "a",
              "s",
              "d",
              "f",
              "g",
              "h",
              "j",
              "k",
              "l",
              "enter"
            ],
            [
              "shift",
              "z",
              "x",
              "c",
              "v",
              "b",
              "n",
              "m",
              "comma",
              "period",
              "shift"
            ]
          ]
        },
        {
          "id": "shift",
          "modifiers": [
            [
              "shift"
            ]
          ],
          "returnLayerId": "base",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "bksp"
            ],
            [
              "halfGap",
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "enter"
            ],
            [
              "unshift",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "comma",
              "period",
              "unshift"
            ]
          ]
        },
        {
          "id": "caps",
          "modifiers": [
            [
              "caps"
            ]
          ],
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "T",
              "Y",
              "U",
              "I",
              "O",
              "P",
              "bksp"
            ],
            [
              "halfGap",
              "A",
              "S",
              "D",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
              "enter"
            ],
            [
              "capsOff",
              "Z",
              "X",
              "C",
              "V",
              "B",
              "N",
              "M",
              "comma",
              "period",
              "capsOff"
            ]
          ]
        }
      ]
    }
  ],
  "displays": {
    "entries": [
      {
        "keyId": "toSymbols",
        "display": "123"
      },
      {
        "keyId": "toLetters",
        "display": "ABC"
      },
      {
        "keyId": "shift",
        "display": "⇧"
      },
      {
        "keyId": "unshift",
        "display": "⇧"
      },
      {
        "keyId": "capsLock",
        "display": "⇪"
      },
      {
        "keyId": "capsOff",
        "display": "⇪"
      }
    ]
  }
}
```

## `windows-features.kbl.json`

**Windows feature tour (example).** Example (d): a synthetic layout that uses every Windows-only feature the format holds: Shift Lock, LRM/RLM on Shift+Backspace, an extra AltGr-like modifier on right Ctrl (VK OEM_8), a Kana modifier and Kana lock (KANALOK), CAPLOK, SGCAPS, CAPLOKALTGR and GRPSELTAP, an Alt-only column, a Ctrl column, E0 and E1 scan codes, a Num Lock key, key names and dead-key names, a ligature, chained dead keys, CodeUnits outputs (a lone surrogate, a marker value), extra rows, a fully pinned targets.windows (modifier bits, ModNumber, tables, flags, keyboard type, version word, strings in two languages, version resource, registration), and NLS and dispatcher data that are carried but not compiled. Not a usable layout.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-kblwin",
    "locales": [
      "fo",
      "ja"
    ],
    "name": "Windows feature tour (example)",
    "localizedNames": {
      "fo": "Windows-eginleikar (dømi)"
    },
    "description": "Example (d): a synthetic layout that uses every Windows-only feature the format holds: Shift Lock, LRM/RLM on Shift+Backspace, an extra AltGr-like modifier on right Ctrl (VK OEM_8), a Kana modifier and Kana lock (KANALOK), CAPLOK, SGCAPS, CAPLOKALTGR and GRPSELTAP, an Alt-only column, a Ctrl column, E0 and E1 scan codes, a Num Lock key, key names and dead-key names, a ligature, chained dead keys, CodeUnits outputs (a lone surrogate, a marker value), extra rows, a fully pinned targets.windows (modifier bits, ModNumber, tables, flags, keyboard type, version word, strings in two languages, version resource, registration), and NLS and dispatcher data that are carried but not compiled. Not a usable layout.",
    "authors": [
      {
        "name": "The YAKBD contributors",
        "url": "https://github.com/yakbd"
      }
    ],
    "attribution": "YAKBD",
    "layoutPattern": "QWERTY",
    "indicator": "FO",
    "version": "1.2.3",
    "license": "MIT-0",
    "copyright": "Copyright 2026 The YAKBD contributors",
    "organization": "The YAKBD contributors",
    "draft": "unconfirmed"
  },
  "settings": {
    "capsLockOffBy": "shift",
    "bidiMarksOnShiftBackspace": true
  },
  "positions": {
    "Escape": {
      "scanCode": "01"
    },
    "Digit1": {
      "scanCode": "02"
    },
    "Digit2": {
      "scanCode": "03"
    },
    "Backspace": {
      "scanCode": "0E"
    },
    "Tab": {
      "scanCode": "0F"
    },
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyO": {
      "scanCode": "18"
    },
    "KeyU": {
      "scanCode": "16"
    },
    "KeyG": {
      "scanCode": "22"
    },
    "KeyK": {
      "scanCode": "25"
    },
    "KeyL": {
      "scanCode": "26"
    },
    "Enter": {
      "scanCode": "1C"
    },
    "ControlLeft": {
      "scanCode": "1D"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "ShiftLeft": {
      "scanCode": "2A"
    },
    "ShiftRight": {
      "scanCode": "36"
    },
    "AltLeft": {
      "scanCode": "38"
    },
    "Space": {
      "scanCode": "39"
    },
    "CapsLock": {
      "scanCode": "3A"
    },
    "KanaMode": {
      "scanCode": "70"
    },
    "NumpadEnter": {
      "scanCode": "E01C"
    },
    "ControlRight": {
      "scanCode": "E01D"
    },
    "AltRight": {
      "scanCode": "E038"
    },
    "Pause": {
      "scanCode": "E11D"
    },
    "Numpad7": {
      "scanCode": "47",
      "numLock": true
    }
  },
  "customModifiers": {
    "level3": {
      "kind": "held",
      "positions": [
        "ControlRight"
      ],
      "description": "Extra AltGr-style modifier on right Ctrl"
    },
    "kana": {
      "kind": "held",
      "positions": [
        "KanaMode"
      ]
    },
    "kanaLock": {
      "kind": "lock",
      "positions": [
        "KanaMode"
      ]
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyE": "e",
          "KeyO": "o",
          "KeyU": "u",
          "KeyG": "g",
          "KeyK": "k",
          "KeyL": "l",
          "KeyA": "a",
          "Digit1": "1",
          "Space": " ",
          "Numpad7": "7",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b",
          "NumpadEnter": "\r",
          "Digit2": {
            "deadKey": "acute"
          }
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyE": "E",
          "KeyO": "O",
          "KeyU": "U",
          "KeyG": "G",
          "KeyK": "K",
          "KeyL": "L",
          "KeyA": "A",
          "Digit1": "!",
          "Space": " ",
          "Enter": "\r",
          "Backspace": "\b",
          "Tab": "\t",
          "Escape": "\u001b",
          "NumpadEnter": "\r",
          "Digit2": {
            "deadKey": "doubleAcute"
          }
        }
      },
      {
        "id": "ctrl",
        "modifiers": [
          [
            "ctrl"
          ]
        ],
        "bindings": {
          "Backspace": "\u007f",
          "Enter": "\n",
          "NumpadEnter": "\n",
          "Escape": "\u001b"
        }
      },
      {
        "id": "altOnly",
        "modifiers": [
          [
            "altL"
          ]
        ],
        "bindings": {
          "KeyA": "ª"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyO": "ø",
          "KeyE": "ę",
          "KeyL": "ł",
          "KeyU": {
            "utf16": [
              "D800"
            ]
          },
          "Digit1": "¡"
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyO": "Ø",
          "KeyE": "Ę",
          "KeyL": "Ł",
          "Digit1": "¹"
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyQ": "Q",
          "KeyE": "€",
          "KeyO": "O",
          "KeyU": "U",
          "KeyG": "G",
          "KeyK": "K",
          "KeyL": "L",
          "KeyA": "A"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyE": "£",
          "KeyO": "o",
          "KeyU": "u",
          "KeyG": "g",
          "KeyK": "k",
          "KeyL": "l",
          "KeyA": "a"
        }
      },
      {
        "id": "capsAltgr",
        "modifiers": [
          [
            "caps",
            "altR"
          ]
        ],
        "bindings": {
          "KeyO": "Ø"
        }
      },
      {
        "id": "capsAltgrShift",
        "modifiers": [
          [
            "caps",
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyO": "ø"
        }
      },
      {
        "id": "level3",
        "modifiers": [
          [
            "level3"
          ]
        ],
        "bindings": {
          "KeyA": "ə",
          "KeyQ": "ʔ",
          "KeyE": "ɛ"
        }
      },
      {
        "id": "kana",
        "modifiers": [
          [
            "kana"
          ]
        ],
        "bindings": {
          "KeyA": "ち",
          "KeyQ": "た",
          "KeyE": "い",
          "KeyK": "の",
          "KeyL": "きゃ"
        }
      },
      {
        "id": "kanaShift",
        "modifiers": [
          [
            "kana",
            "shift"
          ]
        ],
        "bindings": {
          "KeyE": "ぃ"
        }
      },
      {
        "id": "kanaLock",
        "modifiers": [
          [
            "kanaLock"
          ]
        ],
        "bindings": {
          "KeyK": "の"
        }
      }
    ]
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "name": "ACUTE ACCENT",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "o",
          "result": "ó"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": {
            "deadKey": "doubleAcute"
          }
        },
        {
          "base": "u",
          "result": {
            "utf16": [
              "F002"
            ]
          }
        }
      ]
    },
    "doubleAcute": {
      "spacing": "˝",
      "name": "DOUBLE ACUTE ACCENT",
      "noMatch": "emitText",
      "entries": [
        {
          "base": "o",
          "result": "ő"
        },
        {
          "base": "u",
          "result": "ű"
        },
        {
          "base": " ",
          "result": "˝"
        }
      ]
    }
  },
  "tests": [
    {
      "info": {
        "name": "kblwin-test"
      },
      "suites": [
        {
          "name": "windows-features",
          "tests": [
            {
              "name": "kana-lock",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyK",
                    "locks": [
                      "kanaLock"
                    ]
                  }
                },
                {
                  "check": "の"
                }
              ]
            },
            {
              "name": "level3",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyA",
                    "modifiers": [
                      "level3"
                    ]
                  }
                },
                {
                  "check": "ə"
                }
              ]
            },
            {
              "name": "sgcaps",
              "steps": [
                {
                  "keystroke": {
                    "position": "KeyE",
                    "locks": [
                      "caps"
                    ]
                  }
                },
                {
                  "check": "€"
                }
              ]
            },
            {
              "name": "bidi-marks",
              "steps": [
                {
                  "keystroke": {
                    "position": "Backspace",
                    "modifiers": [
                      "shiftR"
                    ]
                  }
                },
                {
                  "check": "\u200f"
                }
              ]
            },
            {
              "name": "chain",
              "steps": [
                {
                  "keystroke": {
                    "position": "Digit2"
                  }
                },
                {
                  "keystroke": {
                    "position": "Digit2"
                  }
                },
                {
                  "keystroke": {
                    "position": "KeyO"
                  }
                },
                {
                  "check": "ő"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "targets": {
    "windows": {
      "dllName": "kblwin",
      "builds": [
        "x64",
        "wow64",
        "x86"
      ],
      "localeFlags": {
        "altGr": true,
        "shiftLock": true,
        "lrmRlm": true
      },
      "kbdVersion": 1,
      "keyboardType": {
        "type": 4,
        "subType": 1
      },
      "modifiers": {
        "bits": [
          {
            "vk": "SHIFT",
            "bit": 1,
            "component": "shift"
          },
          {
            "vk": "CONTROL",
            "bit": 2,
            "component": "ctrl"
          },
          {
            "vk": "MENU",
            "bit": 4,
            "component": "alt"
          },
          {
            "vk": "KANA",
            "bit": 8,
            "component": "kana"
          },
          {
            "vk": "OEM_8",
            "bit": 16,
            "component": "level3"
          }
        ],
        "modNumber": [
          0,
          1,
          2,
          null,
          3,
          null,
          4,
          5,
          6,
          7,
          null,
          null,
          null,
          null,
          null,
          null,
          8
        ],
        "kanaLockComponent": "kanaLock"
      },
      "keys": {
        "Escape": {
          "vk": "ESCAPE",
          "name": "Esc"
        },
        "Digit1": {
          "vk": "1"
        },
        "Digit2": {
          "vk": "2"
        },
        "Backspace": {
          "vk": "BACK",
          "name": "Backspace"
        },
        "Tab": {
          "vk": "TAB",
          "name": "Tab"
        },
        "KeyQ": {
          "vk": "Q",
          "attributes": [
            "CAPLOK"
          ]
        },
        "KeyE": {
          "vk": "E",
          "attributes": [
            "SGCAPS"
          ]
        },
        "KeyO": {
          "vk": "O",
          "attributes": [
            "CAPLOK",
            "CAPLOKALTGR"
          ]
        },
        "KeyU": {
          "vk": "U",
          "attributes": [
            "CAPLOK"
          ]
        },
        "KeyG": {
          "vk": "G",
          "attributes": [
            "CAPLOK",
            "GRPSELTAP"
          ]
        },
        "KeyK": {
          "vk": "K",
          "attributes": [
            "CAPLOK",
            "KANALOK"
          ]
        },
        "KeyL": {
          "vk": "L",
          "attributes": [
            "CAPLOK"
          ]
        },
        "Enter": {
          "vk": "RETURN",
          "name": "Enter"
        },
        "ControlLeft": {
          "vk": "LCONTROL",
          "name": "Ctrl"
        },
        "KeyA": {
          "vk": "A",
          "attributes": [
            "CAPLOK"
          ]
        },
        "ShiftLeft": {
          "vk": "LSHIFT",
          "name": "Shift"
        },
        "ShiftRight": {
          "vk": "RSHIFT",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Right Shift"
        },
        "AltLeft": {
          "vk": "LMENU",
          "name": "Alt"
        },
        "Space": {
          "vk": "SPACE",
          "name": "Space"
        },
        "CapsLock": {
          "vk": "CAPITAL",
          "name": "Caps Lock"
        },
        "KanaMode": {
          "vk": "KANA",
          "name": "Kana"
        },
        "NumpadEnter": {
          "vk": "RETURN",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Num Enter"
        },
        "ControlRight": {
          "vk": "OEM_8",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Right Ctrl"
        },
        "AltRight": {
          "vk": "RMENU",
          "scanCodeFlags": [
            "ext"
          ],
          "name": "Right Alt"
        },
        "Pause": {
          "vk": "PAUSE",
          "name": "Pause"
        },
        "Numpad7": {
          "vk": "HOME",
          "scanCodeFlags": [
            "numpad",
            "special"
          ],
          "name": "Num 7"
        }
      },
      "scanCodeTableSize": 127,
      "tables": [
        {
          "width": 9,
          "rows": [
            "Escape",
            "Digit1",
            "Digit2",
            "Backspace",
            "Tab",
            "KeyQ",
            "KeyE",
            "KeyU",
            "KeyO",
            "Enter",
            "KeyA",
            "KeyG",
            "KeyK",
            "KeyL",
            "Space",
            "Numpad7"
          ]
        },
        {
          "width": 1,
          "rows": [
            {
              "vk": "SEPARATOR"
            }
          ]
        }
      ],
      "extraRows": [
        {
          "vk": "SEPARATOR",
          "cells": [
            ","
          ]
        }
      ],
      "deadKeys": {
        "acute": {
          "character": "´"
        },
        "doubleAcute": {
          "character": "˝"
        }
      },
      "strings": {
        "layoutName": {
          "0409": "Windows feature tour (example)",
          "0438": "Windows-eginleikar (dømi)"
        },
        "languageName": {
          "0409": "Faroese",
          "0438": "Føroyskt"
        },
        "localeName": "fo-FO"
      },
      "versionInfo": {
        "fileVersion": "1.2.3.0",
        "productVersion": "1.2.3.0",
        "companyName": "The YAKBD contributors",
        "legalCopyright": "Copyright 2026 The YAKBD contributors",
        "fileDescription": "Windows feature tour (example)"
      },
      "registration": {
        "klid": "a0000438",
        "langId": "0438",
        "layoutId": "00ff",
        "layoutText": "Windows feature tour (example)",
        "productCode": "{6F1C2A55-0B7E-4C1D-9E39-5A2D8C7B3F10}"
      },
      "install": {
        "enableForUser": false,
        "productName": "Windows feature tour (example)",
        "productVersion": "0.1.0",
        "publisher": "The YAKBD contributors"
      },
      "nls": {
        "oemIdentifier": 0,
        "layoutInformation": 0,
        "vkToF": [
          {
            "vk": "CAPITAL",
            "procType": 1,
            "procCurrent": 0,
            "procSwitch": 0,
            "proc": [
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              }
            ],
            "procAlt": [
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              },
              {
                "index": 0,
                "param": 0
              }
            ]
          }
        ],
        "mouseVKeys": []
      },
      "dispatcher": {
        "tables": [
          {
            "dllName": "kblwin1.dll",
            "type": 4,
            "subType": 0
          }
        ],
        "realDllFile": "kblwin1.dll"
      },
      "onLoss": {
        "kinds": {
          "windows.altOnlyLayer": "accept",
          "windows.nlsNotCompiled": "accept",
          "windows.dispatcherNotCompiled": "accept",
          "windowsDefault.*": "warning"
        }
      }
    }
  },
  "onLoss": {
    "default": "warning",
    "kinds": {
      "cldr.customModifierDropped": "accept"
    }
  },
  "extensions": {
    "org.example.notes": {
      "reviewed": false
    }
  }
}
```

## `xkb-caps-deadkeys.kbl.json`

**XKB demo (example).** Example (g), for the Linux XKB target: Caps Lock that capitalises the letters of levels 1 and 2 but leaves the AltGr level of KeyT alone (no stock key type can, so the file asks for yakbd key types), a dead key with a sequence for itself, and a few targets.xkb pins; everything else comes from the default rules of the XKB target.

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "fo-t-k0-xkbdemo",
    "name": "XKB demo (example)",
    "version": "0.2.0",
    "license": "MIT-0",
    "description": "Example (g), for the Linux XKB target: Caps Lock that capitalises the letters of levels 1 and 2 but leaves the AltGr level of KeyT alone (no stock key type can, so the file asks for yakbd key types), a dead key with a sequence for itself, and a few targets.xkb pins; everything else comes from the default rules of the XKB target.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyE": {
      "scanCode": "12"
    },
    "KeyT": {
      "scanCode": "14"
    },
    "KeyD": {
      "scanCode": "20"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
    },
    "AltRight": {
      "scanCode": "E038"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyA": "a",
          "KeyE": "e",
          "KeyT": "t",
          "KeyD": "ð",
          "Quote": {
            "deadKey": "acute"
          },
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyE": "E",
          "KeyT": "T",
          "KeyD": "Ð",
          "Quote": "\"",
          "Space": " "
        }
      },
      {
        "id": "caps",
        "modifiers": [
          [
            "caps"
          ]
        ],
        "bindings": {
          "KeyA": "A",
          "KeyE": "E",
          "KeyT": "T",
          "KeyD": "Ð"
        }
      },
      {
        "id": "capsShift",
        "modifiers": [
          [
            "caps",
            "shift"
          ]
        ],
        "bindings": {
          "KeyA": "a",
          "KeyE": "e",
          "KeyT": "t",
          "KeyD": "ð"
        }
      },
      {
        "id": "altgr",
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyT": "þ",
          "KeyE": "€"
        }
      },
      {
        "id": "altgrShift",
        "modifiers": [
          [
            "shift",
            "altR"
          ]
        ],
        "bindings": {
          "KeyT": "Þ"
        }
      }
    ]
  },
  "deadKeys": {
    "acute": {
      "spacing": "´",
      "entries": [
        {
          "base": "a",
          "result": "á"
        },
        {
          "base": "e",
          "result": "é"
        },
        {
          "base": "A",
          "result": "Á"
        },
        {
          "base": "E",
          "result": "É"
        },
        {
          "base": " ",
          "result": "´"
        },
        {
          "base": {
            "deadKey": "acute"
          },
          "result": "´"
        }
      ]
    }
  },
  "targets": {
    "xkb": {
      "symbolsName": "yakbd-fo-xkbdemo",
      "description": "Faroese XKB demo (example)",
      "languages": [
        "fao"
      ],
      "customTypes": true,
      "onLoss": {
        "kinds": {
          "xkb.customKeyType": "accept"
        }
      }
    }
  }
}
```

## Examples on the reference pages

- [`examples/reference/metadata.kbl.json`](../examples/reference/metadata.kbl.json): [`metadata`](metadata.md#example)
- [`examples/reference/settings.kbl.json`](../examples/reference/settings.kbl.json): [`settings`](settings.md#example)
- [`examples/reference/positions-forms.kbl.json`](../examples/reference/positions-forms.kbl.json): [`positions` and `forms`](positions-forms.md#example)
- [`examples/reference/modifiers.kbl.json`](../examples/reference/modifiers.kbl.json): [`customModifiers`](modifiers.md#example)
- [`examples/reference/keys.kbl.json`](../examples/reference/keys.kbl.json): [`keys`](keys.md#examples)
- [`examples/reference/keys-ligature.kbl.json`](../examples/reference/keys-ligature.kbl.json): [`keys`](keys.md#examples)
- [`examples/reference/hardware.kbl.json`](../examples/reference/hardware.kbl.json): [`hardware`](hardware.md#examples)
- [`examples/reference/hardware-altgr-letters.kbl.json`](../examples/reference/hardware-altgr-letters.kbl.json): [`hardware`](hardware.md#examples)
- [`examples/reference/touch.kbl.json`](../examples/reference/touch.kbl.json): [`touch`](touch.md#example)
- [`examples/reference/dead-keys.kbl.json`](../examples/reference/dead-keys.kbl.json): [`deadKeys`](dead-keys.md#examples)
- [`examples/reference/dead-keys-number-row.kbl.json`](../examples/reference/dead-keys-number-row.kbl.json): [`deadKeys`](dead-keys.md#examples)
- [`examples/reference/gestures.kbl.json`](../examples/reference/gestures.kbl.json): [`flicks`](gestures.md#example)
- [`examples/reference/displays.kbl.json`](../examples/reference/displays.kbl.json): [`displays`](displays.md#example)
- [`examples/reference/variables-transforms.kbl.json`](../examples/reference/variables-transforms.kbl.json): [`variables` and `transforms`](variables-transforms.md#example)
- [`examples/reference/tests.kbl.json`](../examples/reference/tests.kbl.json): [`tests`](tests.md#example)
- [`examples/reference/targets-windows.kbl.json`](../examples/reference/targets-windows.kbl.json): [`targets.windows`](targets-windows.md#examples)
- [`examples/reference/targets-windows-install.kbl.json`](../examples/reference/targets-windows-install.kbl.json): [`targets.windows`](targets-windows.md#examples)
- [`examples/reference/targets-klc.kbl.json`](../examples/reference/targets-klc.kbl.json): [`targets.klc`](targets-klc.md#example)
- [`examples/reference/targets-cldr.kbl.json`](../examples/reference/targets-cldr.kbl.json): [`targets.cldr`](targets-cldr.md#example)
- [`examples/reference/targets-macos.kbl.json`](../examples/reference/targets-macos.kbl.json): [`targets.macos`](targets-macos.md#example)
- [`examples/reference/targets-xkb.kbl.json`](../examples/reference/targets-xkb.kbl.json): [`targets.xkb`](targets-xkb.md#example)
- [`examples/reference/targets-android.kbl.json`](../examples/reference/targets-android.kbl.json): [`targets.android`](targets-android.md#example)
- [`examples/reference/targets-androidime.kbl.json`](../examples/reference/targets-androidime.kbl.json): [`targets.androidime`](targets-androidime.md#example)
- [`examples/reference/targets-ios.kbl.json`](../examples/reference/targets-ios.kbl.json): [`targets.ios`](targets-ios.md#example)
- [`examples/reference/targets-chromeos.kbl.json`](../examples/reference/targets-chromeos.kbl.json): [`targets.chromeos`](targets-chromeos.md#example)
- [`examples/reference/targets-keyman.kbl.json`](../examples/reference/targets-keyman.kbl.json): [`targets.keyman`](targets-keyman.md#example)
- [`examples/reference/targets-qmk.kbl.json`](../examples/reference/targets-qmk.kbl.json): [`hostLayout`, `targets.qmk`, `targets.via` and `targets.vial`](targets-qmk.md#example)
- [`examples/reference/targets-kanata.kbl.json`](../examples/reference/targets-kanata.kbl.json): [`targets.kanata`](targets-kanata.md#example)
- [`examples/reference/targets-keyd.kbl.json`](../examples/reference/targets-keyd.kbl.json): [`targets.keyd`](targets-keyd.md#example)
- [`examples/reference/targets-dof.kbl.json`](../examples/reference/targets-dof.kbl.json): [`targets.dof`](targets-dof.md#example)
- [`examples/reference/targets-akl.kbl.json`](../examples/reference/targets-akl.kbl.json): [`targets.akl`](targets-akl.md#example)
- [`examples/reference/targets-kbdgen.kbl.json`](../examples/reference/targets-kbdgen.kbl.json): [`targets.kbdgen`](targets-kbdgen.md#example)
- [`examples/reference/on-loss.kbl.json`](../examples/reference/on-loss.kbl.json): [`onLoss` and loss kinds](on-loss.md#example)
- [`examples/reference/extensions.kbl.json`](../examples/reference/extensions.kbl.json): [`extensions` and `cldrSpecial`](extensions.md#example)
