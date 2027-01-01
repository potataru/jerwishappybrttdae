window.JERVIS.chapters.ch04 = {
  "id": "ch04",
  "title": "Расследование тайны арки",
  "number": "4",
  "start": "ch04.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Расследование тайны арки"
  },
  "scenes": {
    "ch04.intro": {
      "id": "ch04.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Тебя вновь встретила тишина. После прогулки по лесу, неожиданного соседства и всех этих попыток что-либо объяснить друзьям мир между книжными шкафами казался удивительно спокойным.",
          "id": "ch04.intro.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Сначала надо выяснить, чем накормить малыша. А потом уже выяснять, что именно сломалось в лесу.",
          "id": "ch04.intro.l02",
          "conditions": {
            "not": {
              "eq": [
                "flags.eli_with_library",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Так. Что первым делом ищем? Руны?",
          "id": "ch04.intro.l03",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сначала что-нибудь о лунтелятах. Надо понять, чем его кормить.",
          "id": "ch04.intro.l04",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Вот, действительно. А то мы с тобой так увлечёмся переводом, что бедный малыш останется голодным.",
          "id": "ch04.intro.l05",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сначала хочу найти кое-что о лунтелятах. Мне нужно проверить одну догадку.",
          "id": "ch04.intro.l06",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Хорошо, давай посмотрим. Потом расскажешь, что за догадка?",
          "id": "ch04.intro.l07",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты разложил на столе блокнот с зарисовкой арки.",
          "id": "ch04.intro.l02",
          "choices": [
            {
              "id": "Найти_книгу_о_магических_существах",
              "text": "Найти книгу о магических существах.",
              "next": "ch04.creatures_book"
            }
          ]
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue"
    },
    "ch04.creatures_book": {
      "id": "ch04.creatures_book",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты нашёл нужный раздел довольно быстро — рисунок огромных глаз невозможно было перепутать с кем-либо другим.",
          "id": "ch04.creatures_book.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Робкие ночные существа, предпочитающие тишину и спокойное окружение. В незнакомом месте их легко напугать резкими движениями и громкими звуками. К детёнышу следует приближаться постепенно, позволяя ему привыкнуть к присутствию человека.",
          "id": "ch04.creatures_book.l03",
          "bookPage": true,
          "bookSection": "Магические существа",
          "bookTitle": "Лунтелята"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Оставшемуся без семьи детёнышу необходимы укрытие, чистая вода и подходящая пища. В условиях ухода используют растительные кормовые смеси для травоядных магических существ.",
          "id": "ch04.creatures_book.l04",
          "bookPage": true,
          "bookSection": "Магические существа",
          "bookTitle": "Лунтелята"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В лунном свете лунтелята могут собираться вместе и оставлять необычные следы. Их серебристый помёт, собранный до восхода солнца, обладает ценным свойством ускорять рост магических растений.",
          "id": "ch04.creatures_book.l04b",
          "bookPage": true,
          "bookSection": "Магические существа",
          "bookTitle": "Лунтелята"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Значит, та растительная смесь, которая лежит у меня на полке, должна подойти.",
          "id": "ch04.creatures_book.l05",
          "conditions": {
            "not": {
              "eq": [
                "flags.eli_with_library",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "О, вот тут! Растительная смесь для травоядных. Главное, не перепутать с чем-нибудь другим.",
          "id": "ch04.creatures_book.l06",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ты вообще представляешь, сколько тут всего? Ещё чуть-чуть, и я найду книгу, которую давно хотела прочитать.",
          "id": "ch04.creatures_book.l07",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Эли, мы за рунами.",
          "id": "ch04.creatures_book.l08",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Тс-с…",
          "id": "ch04.creatures_book.l09",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Хорошо, значит, не придётся выяснять, как он относится к тостам.",
          "id": "ch04.creatures_book.l10",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Значит, именно такой корм и должен подойти. Хорошо, что не стал экспериментировать с тостами.",
          "id": "ch04.creatures_book.l11",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "set": "flags.creatures_book_read",
          "value": true
        },
        {
          "add": "journal",
          "value": "Лунтелята: укрытие, вода, растительный корм; серебристый помёт ускоряет рост растений"
        }
      ],
      "next": "ch04.runes_intro"
    },
    "ch04.runes_intro": {
      "id": "ch04.runes_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "С символами уже разобрались. Остались надписи.",
          "id": "ch04.runes_intro.l01",
          "conditions": {
            "all": [
              {
                "includes": [
                  "knowledge",
                  "life"
                ]
              },
              {
                "includes": [
                  "knowledge",
                  "light"
                ]
              },
              {
                "includes": [
                  "knowledge",
                  "bond"
                ]
              }
            ]
          }
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Нужно сопоставить каждый знак с тем, что написано в справочнике.",
          "id": "ch04.runes_intro.l02",
          "conditions": {
            "not": {
              "all": [
                {
                  "includes": [
                    "knowledge",
                    "life"
                  ]
                },
                {
                  "includes": [
                    "knowledge",
                    "light"
                  ]
                },
                {
                  "includes": [
                    "knowledge",
                    "bond"
                  ]
                }
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Вот, видишь? Я не придумала.",
          "id": "ch04.runes_intro.l03",
          "conditions": {
            "all": [
              {
                "all": [
                  {
                    "includes": [
                      "knowledge",
                      "life"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "light"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "bond"
                    ]
                  }
                ]
              },
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              }
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "А я разве говорил, что придумала?",
          "id": "ch04.runes_intro.l04",
          "conditions": {
            "all": [
              {
                "all": [
                  {
                    "includes": [
                      "knowledge",
                      "life"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "light"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "bond"
                    ]
                  }
                ]
              },
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Нет. Но мне всё равно приятно.",
          "id": "ch04.runes_intro.l05",
          "conditions": {
            "all": [
              {
                "all": [
                  {
                    "includes": [
                      "knowledge",
                      "life"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "light"
                    ]
                  },
                  {
                    "includes": [
                      "knowledge",
                      "bond"
                    ]
                  }
                ]
              },
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              }
            ]
          }
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты перелистнул несколько страниц, отыскал раздел со знакомыми по рисунку символами и придвинул блокнот ближе.",
          "id": "ch04.runes_intro.l01",
          "choices": [
            {
              "id": "Открыть_справочник_рун",
              "text": "Открыть справочник рун.",
              "next": "ch04.rune_hub"
            }
          ]
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue"
    },
    "ch04.rune_hub": {
      "id": "ch04.rune_hub",
      "type": "hub",
      "title": "Расследование тайны арки",
      "text": "Выбери знак из зарисовки, чтобы отыскать его значение в справочнике.",
      "actions": [
        {
          "id": "Определить_знак_слева",
          "text": "Определить знак слева",
          "next": "ch04.rune_life",
          "conditions": {
            "not": {
              "includes": [
                "knowledge",
                "life"
              ]
            }
          }
        },
        {
          "id": "Определить_знак_справа",
          "text": "Определить знак справа",
          "next": "ch04.rune_light",
          "conditions": {
            "not": {
              "includes": [
                "knowledge",
                "light"
              ]
            }
          }
        },
        {
          "id": "Определить_знак_наверху",
          "text": "Определить знак наверху",
          "next": "ch04.rune_bond",
          "conditions": {
            "not": {
              "includes": [
                "knowledge",
                "bond"
              ]
            }
          }
        },
        {
          "id": "Показать_подсказку",
          "text": "Показать подсказку",
          "next": "ch04.rune_hint",
          "conditions": {
            "not": {
              "all": [
                {
                  "includes": [
                    "knowledge",
                    "life"
                  ]
                },
                {
                  "includes": [
                    "knowledge",
                    "light"
                  ]
                },
                {
                  "includes": [
                    "knowledge",
                    "bond"
                  ]
                }
              ]
            }
          }
        },
        {
          "id": "Перейти_к_переводу",
          "text": "Перейти к переводу",
          "next": "ch04.rune_complete",
          "conditions": {
            "all": [
              {
                "includes": [
                  "knowledge",
                  "life"
                ]
              },
              {
                "includes": [
                  "knowledge",
                  "light"
                ]
              },
              {
                "includes": [
                  "knowledge",
                  "bond"
                ]
              }
            ]
          }
        }
      ],
      "background": "library_dialogue",
      "bookSection": "Древние руны",
      "bookTitle": "Знаки с арки"
    },
    "ch04.rune_life": {
      "id": "ch04.rune_life",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Знак с левой стороны арки. Сверь его очертания с таблицей в справочнике.",
          "id": "ch04.rune_life.l01",
          "choices": [
            {
              "id": "Жизнь",
              "text": "Жизнь",
              "next": "ch04.rune_correct_life"
            },
            {
              "id": "Свет",
              "text": "Свет",
              "next": "ch04.rune_wrong"
            },
            {
              "id": "Связь",
              "text": "Связь",
              "next": "ch04.rune_wrong"
            }
          ],
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Знак слева"
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue"
    },
    "ch04.rune_correct_life": {
      "id": "ch04.rune_correct_life",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Руна Жизни — верное совпадение. Ты аккуратно подписал значение рядом со знаком в блокноте.",
          "id": "ch04.rune_correct_life.l01",
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Руна Жизни"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.rune_hub",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "journal",
          "value": "Руна Жизнь"
        }
      ]
    },
    "ch04.rune_light": {
      "id": "ch04.rune_light",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Знак с правой стороны арки. Сверь его очертания с таблицей в справочнике.",
          "id": "ch04.rune_light.l01",
          "choices": [
            {
              "id": "Жизнь",
              "text": "Жизнь",
              "next": "ch04.rune_wrong"
            },
            {
              "id": "Свет",
              "text": "Свет",
              "next": "ch04.rune_correct_light"
            },
            {
              "id": "Связь",
              "text": "Связь",
              "next": "ch04.rune_wrong"
            }
          ],
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Знак справа"
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue"
    },
    "ch04.rune_correct_light": {
      "id": "ch04.rune_correct_light",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Руна Света — верное совпадение. Ты аккуратно подписал значение рядом со знаком в блокноте.",
          "id": "ch04.rune_correct_light.l01",
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Руна Света"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.rune_hub",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "knowledge",
          "value": "light"
        },
        {
          "add": "journal",
          "value": "Руна Свет"
        }
      ]
    },
    "ch04.rune_bond": {
      "id": "ch04.rune_bond",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Знак на вершине арки. Сверь его очертания с таблицей в справочнике.",
          "id": "ch04.rune_bond.l01",
          "choices": [
            {
              "id": "Жизнь",
              "text": "Жизнь",
              "next": "ch04.rune_wrong"
            },
            {
              "id": "Свет",
              "text": "Свет",
              "next": "ch04.rune_wrong"
            },
            {
              "id": "Связь",
              "text": "Связь",
              "next": "ch04.rune_correct_bond"
            }
          ],
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Знак наверху"
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue"
    },
    "ch04.rune_correct_bond": {
      "id": "ch04.rune_correct_bond",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Руна Связи — верное совпадение. Ты аккуратно подписал значение рядом со знаком в блокноте.",
          "id": "ch04.rune_correct_bond.l01",
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Руна Связи"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.rune_hub",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "knowledge",
          "value": "bond"
        },
        {
          "add": "journal",
          "value": "Руна Связь"
        }
      ]
    },
    "ch04.rune_wrong": {
      "id": "ch04.rune_wrong",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Нет, очертания не сходятся — стоит ещё раз свериться с таблицей.",
          "id": "ch04.rune_wrong.l01",
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Сверка знака"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Почему я не попросил Эли помочь?.. Хотя здесь же есть все нужные знаки.",
          "id": "ch04.rune_wrong.l02",
          "conditions": {
            "all": [
              {
                "gte": [
                  "puzzles.rune_errors",
                  2
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.rune_hub",
      "background": "library_dialogue",
      "enterEffects": [
        {
          "increment": "puzzles.rune_errors"
        }
      ]
    },
    "ch04.rune_hint": {
      "id": "ch04.rune_hint",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сравни форму знака с рисунком и значением в справочнике.",
          "id": "ch04.rune_hint.l01",
          "bookPage": true,
          "bookSection": "Древние руны",
          "bookTitle": "Подсказка"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.rune_hub",
      "background": "library_dialogue"
    },
    "ch04.rune_complete": {
      "id": "ch04.rune_complete",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Жизнь, Свет и Связь. Теперь понятно, почему они расположены именно так.",
          "id": "ch04.rune_complete.l01"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.translation_intro",
      "background": "library_dialogue"
    },
    "ch04.translation_intro": {
      "id": "ch04.translation_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты снова раскрыл зарисовку арки и справочник.",
          "id": "ch04.translation_intro.l01"
        }
      ],
      "title": "Расследование тайны арки",
      "next": "ch04.translation_general",
      "background": "library_dialogue"
    },
    "ch04.translation_general": {
      "id": "ch04.translation_general",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "По изгибу арки тянулась самая длинная строка. Ты несколько раз сверился с записями, пока её смысл наконец не стал понятен.",
          "id": "ch04.translation_general.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Да обретут здесь убежище те, кому нет покоя за его пределами.",
          "id": "ch04.translation_general.quote",
          "bookPage": true,
          "bookQuote": true,
          "bookSection": "Перевод надписи",
          "bookTitle": "Надпись по изгибу арки"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Убежище… Значит, за ней действительно что-то есть.",
          "id": "ch04.translation_general.l02",
          "conditions": {
            "not": {
              "eq": [
                "flags.eli_with_library",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Убежище? О! Может, это не просто проход, а какое-то скрытое место.",
          "id": "ch04.translation_general.l03",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "И наш малыш оттуда выбрался!",
          "id": "ch04.translation_general.l04",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "journal",
          "value": "Да обретут здесь убежище те, кому нет покоя за его пределами."
        }
      ],
      "next": "ch04.translation_life"
    },
    "ch04.translation_life": {
      "id": "ch04.translation_life",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты нашёл похожее сочетание слов в справочнике и вернулся к левой части рисунка.",
          "id": "ch04.translation_life.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Жизнь проходу дарует трава, собранная под полной луной.",
          "id": "ch04.translation_life.quote",
          "bookPage": true,
          "bookQuote": true,
          "bookSection": "Перевод надписи",
          "bookTitle": "Надпись у руны Жизни"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Трава. В чаше остался засохший стебель. Надо узнать, что там росло.",
          "id": "ch04.translation_life.l02",
          "conditions": {
            "not": {
              "eq": [
                "flags.eli_with_library",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "О, а это уже к Сесу. Хотя лучше сначала самим выяснить, какую траву они имели в виду.",
          "id": "ch04.translation_life.l03",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "journal",
          "value": "Жизнь проходу дарует трава, собранная под полной луной."
        }
      ],
      "next": "ch04.translation_light"
    },
    "ch04.translation_light": {
      "id": "ch04.translation_light",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Некоторые слова удалось разобрать лишь после нескольких перелистываний.",
          "id": "ch04.translation_light.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Свет луны, заключённый в камне, укажет путь.",
          "id": "ch04.translation_light.quote",
          "bookPage": true,
          "bookQuote": true,
          "bookSection": "Перевод надписи",
          "bookTitle": "Надпись у руны Света"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Так вот зачем такое гнездо. Но в камне сейчас почти нет света.",
          "id": "ch04.translation_light.l02",
          "conditions": {
            "eq": [
              "flags.crystal_found",
              true
            ]
          }
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Углубление было пустым. Камень, наверное, выпал. Нужно поискать его рядом с аркой.",
          "id": "ch04.translation_light.l03",
          "conditions": {
            "not": {
              "eq": [
                "flags.crystal_found",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Похож на то, что сюда вставляют, да? Осталось придумать, как сделать его светящимся.",
          "id": "ch04.translation_light.l04",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.crystal_found",
                  true
                ]
              },
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Если он куда-то закатился под снег, можно попробовать Ревелио, когда вернёшься.",
          "id": "ch04.translation_light.l05",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.crystal_found",
                    true
                  ]
                }
              },
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              }
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "journal",
          "value": "Свет луны, заключённый в камне, укажет путь."
        }
      ],
      "next": "ch04.translation_bond"
    },
    "ch04.translation_bond": {
      "id": "ch04.translation_bond",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Последняя строка была короче остальных, но ты несколько раз перечитал перевод.",
          "id": "ch04.translation_bond.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лишь по воле живого существа откроется проход.",
          "id": "ch04.translation_bond.quote",
          "bookPage": true,
          "bookQuote": true,
          "bookSection": "Перевод надписи",
          "bookTitle": "Надпись у руны Связи"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "По воле… Малыш ждал возле арки. Возможно, он сам должен подойти к ней, чтобы открыть проход.",
          "id": "ch04.translation_bond.l02",
          "conditions": {
            "not": {
              "eq": [
                "flags.eli_with_library",
                true
              ]
            }
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "По воле живого существа. То есть не просто притащить кого-нибудь туда. Оно должно захотеть.",
          "id": "ch04.translation_bond.l03",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Как наш малыш.",
          "id": "ch04.translation_bond.l04",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Тогда тем более нужно сначала дать ему привыкнуть к тебе.",
          "id": "ch04.translation_bond.l05",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Как наш малыш.",
          "id": "ch04.translation_bond.l06",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Интересно. Значит, магия арки устроена совсем не так, как обычный замок.",
          "id": "ch04.translation_bond.l07",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "journal",
          "value": "Лишь по воле живого существа откроется проход."
        }
      ],
      "next": "ch04.herbology_book"
    },
    "ch04.herbology_book": {
      "id": "ch04.herbology_book",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "После перевода надписи ты вернулся к зарисовке чаши. Хорошо ещё, что удалось изобразить остатки стебля и листьев.",
          "id": "ch04.herbology_book.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Почти половину книги пришлось перелистать, прежде чем на странице обнаружилось знакомое растение.",
          "id": "ch04.herbology_book.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Магическая трава, узнаваемая по тонкому стеблю и характерной форме листьев. Для ряда магических применений зрелое растение собирают при свете полной луны. Молодые экземпляры не обладают необходимыми свойствами.",
          "id": "ch04.herbology_book.l04",
          "bookPage": true,
          "bookSection": "Травология",
          "bookTitle": "Флюкс (Fluxweed)"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Нашли! А мне уже начинали сниться эти страницы.",
          "id": "ch04.herbology_book.l05",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Осталось найти живой экземпляр.",
          "id": "ch04.herbology_book.l06",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сес, наверное, там уже пустил корни. Вот теперь точно пригодится его внезапное трудолюбие.",
          "id": "ch04.herbology_book.l07",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Вот оно. Похоже на те остатки в чаше. Сес, надеюсь, у тебя есть флюкс.",
          "id": "ch04.herbology_book.l05",
          "choices": [
            {
              "id": "Взять_справочник_о_магических_крист",
              "text": "Взять справочник о магических кристаллах с собой.",
              "next": "ch04.book_take"
            }
          ]
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "set": "flags.fluxweed_known",
          "value": true
        },
        {
          "add": "journal",
          "value": "Флюкс: зрелое растение собирают при полной луне"
        }
      ]
    },
    "ch04.book_take": {
      "id": "ch04.book_take",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ладно, я пойду. Ты если что — зови, хорошо?",
          "id": "ch04.book_take.l01",
          "conditions": {
            "eq": [
              "flags.eli_with_library",
              true
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "И передай малышу привет!",
          "id": "ch04.book_take.l02",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Обязательно.",
          "id": "ch04.book_take.l03",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Только не ори ему «привет», как я.",
          "id": "ch04.book_take.l04",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "eq": [
                  "firstHelper",
                  "eli"
                ]
              }
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "В следующий раз, когда найдёшь странные письмена, зови сразу. Мне самой теперь любопытно, что там.",
          "id": "ch04.book_take.l05",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Хорошо. Спасибо за помощь.",
          "id": "ch04.book_take.l06",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.eli_with_library",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты нашёл ещё одну небольшую книгу о магических кристаллах и убрал её в сумку, чтобы разобраться с камнем позже, в спокойной обстановке.",
          "id": "ch04.book_take.l01",
          "choices": [
            {
              "id": "Отправиться_в_теплицы",
              "text": "Отправиться в теплицы.",
              "next": "ch05.intro"
            }
          ]
        }
      ],
      "title": "Расследование тайны арки",
      "background": "library_dialogue",
      "effects": [
        {
          "add": "inventory",
          "value": "crystal_book"
        }
      ]
    }
  }
};
