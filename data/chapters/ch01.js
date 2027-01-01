window.JERVIS.chapters = window.JERVIS.chapters || {};
window.JERVIS.chapters.ch01 = {
  "id": "ch01",
  "title": "Обычное утро",
  "start": "ch01.intro",
  "number": "I",
  "initialPhase": "morning",
  "phaseLabels": {
    "morning": "УТРО",
    "breakfast": "ЗАВТРАК",
    "chapter_complete": "ЗАВЕРШЕНА"
  },
  "scenes": {
    "ch01.intro": {
      "id": "ch01.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "За круглыми окнами медленно падал снег. На подоконнике выросли небольшие сугробы, а редкие лучи зимнего солнца пробивались сквозь облака.",
          "id": "ch01.intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Где-то за дверью уже слышались голоса проснувшихся студентов. Как и всегда, тебя ожидает очередной сложный день. Зимой покидать кровать вообще хотелось крайне редко.",
          "id": "ch01.intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "До завтрака оставалось достаточно времени.",
          "id": "ch01.intro.l03"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Надо бы вставать",
          "id": "ch01.intro.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты спокойно собираешься. И откуда только привычка просыпаться в такую рань?",
          "choices": [
            {
              "id": "leave",
              "text": "Выйти в гостиную.",
              "next": "ch01.common_room_arrival"
            }
          ],
          "id": "ch01.intro.l05"
        }
      ],
      "background": "bedroom_day",
      "title": "Пробуждение"
    },
    "ch01.common_room_arrival": {
      "id": "ch01.common_room_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В камине уютно потрескивали дрова. Иззи расположилась в кресле с блокнотом на коленях, а Эли, закутавшись в плед, устроилась неподалёку. Ты привык видеть пустую гостиную по утрам, но похоже, сегодня ты не единственная ранняя пташка",
          "id": "ch01.common_room_arrival.l01"
        }
      ],
      "background": "common_room_overview",
      "backgroundFit": "contain",
      "title": "Гостиная Пуффендуя",
      "next": "ch01.common_room",
      "effects": [
        {
          "set": "flags.map_unlocked",
          "value": true
        }
      ]
    },
    "ch01.common_room": {
      "id": "ch01.common_room",
      "type": "overview",
      "location": "common_room"
    },
    "ch01.stadium": {
      "id": "ch01.stadium",
      "type": "overview",
      "location": "stadium",
      "redirects": [
        {
          "conditions": {
            "not": {
              "eq": [
                "flags.intro_stadium",
                true
              ]
            }
          },
          "next": "ch01.stadium_arrival"
        }
      ]
    },
    "ch01.library": {
      "id": "ch01.library",
      "type": "overview",
      "location": "library",
      "redirects": [
        {
          "conditions": {
            "not": {
              "eq": [
                "flags.intro_library",
                true
              ]
            }
          },
          "next": "ch01.library_arrival"
        }
      ]
    },
    "ch01.courtyard": {
      "id": "ch01.courtyard",
      "type": "overview",
      "location": "courtyard",
      "redirects": [
        {
          "conditions": {
            "not": {
              "eq": [
                "flags.intro_courtyard",
                true
              ]
            }
          },
          "next": "ch01.courtyard_arrival"
        }
      ]
    },
    "ch01.greenhouse": {
      "id": "ch01.greenhouse",
      "type": "overview",
      "location": "greenhouse",
      "enterEffects": [
        {
          "set": "flags.visited_greenhouse",
          "value": true
        }
      ],
      "redirects": [
        {
          "conditions": {
            "not": {
              "eq": [
                "flags.intro_greenhouse",
                true
              ]
            }
          },
          "next": "ch01.greenhouse_arrival"
        }
      ]
    },
    "ch01.eli.choice1": {
      "id": "ch01.eli.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "surprise",
          "text": "Не порть мне утро, пожалуйста.",
          "id": "ch01.eli.choice1.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.eli.common"
    },
    "ch01.eli.choice2": {
      "id": "ch01.eli.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "smile",
          "text": "Было бы славно. Тебе не сложно? Хотя… я сама, а то за новогодние праздники совсем разучилась ходить.",
          "id": "ch01.eli.choice2.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.eli.common"
    },
    "ch01.eli.choice3": {
      "id": "ch01.eli.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "surprise",
          "text": "Ади наверняка на стадионе, свист мётел слышно отсюда. Спортсмены…",
          "id": "ch01.eli.choice3.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она закатила глаза.",
          "id": "ch01.eli.choice3.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Не поверишь, но когда я вышла в гостиную, мимо как раз бежал Сес. Сказал, что в теплицы. Ты время вообще видел? Какие странные у нас друзья, ты не находишь?",
          "id": "ch01.eli.choice3.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли хмыкнула.",
          "id": "ch01.eli.choice3.l04"
        }
      ],
      "location": "common_room",
      "next": "ch01.eli.common"
    },
    "ch01.eli": {
      "id": "ch01.eli",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "smile",
          "text": "Доброе утро, Джервис.",
          "id": "ch01.eli.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "smile",
          "text": "Собираешься на завтрак?",
          "id": "ch01.eli.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Собираюсь, в первую очередь морально.",
          "id": "ch01.eli.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Девушка поплотнее закуталась в плед.",
          "id": "ch01.eli.l04"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Я выглянула в окно и решила, что сегодня никуда не пойду.",
          "choices": [
            {
              "id": "1",
              "text": "А что насчёт занятий?",
              "next": "ch01.eli.choice1",
              "effects": [
                {
                  "set": "decisions.eli",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Тебе принести завтрак сюда?",
              "next": "ch01.eli.choice2",
              "effects": [
                {
                  "set": "decisions.eli",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Кто-нибудь еще проснулся?",
              "next": "ch01.eli.choice3",
              "effects": [
                {
                  "set": "decisions.eli",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.eli.l05"
        }
      ],
      "location": "common_room"
    },
    "ch01.eli.common": {
      "id": "ch01.eli.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "smile",
          "text": "Ладно, увидимся в Большом зале. Мне ещё предстоит совершить героический подвиг и вылезти из-под пледа.",
          "id": "ch01.eli.common.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.common_room",
      "effects": [
        {
          "set": "visits.eli",
          "value": true
        }
      ]
    },
    "ch01.eli_repeat": {
      "id": "ch01.eli_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "smile",
          "text": "Нет, я всё ещё не готова. Не смотри на меня так.",
          "id": "ch01.eli_repeat.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.common_room"
    },
    "ch01.izzy.choice1": {
      "id": "ch01.izzy.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "izzy",
          "emotion": "neutral",
          "text": "Я еще пишу.",
          "id": "ch01.izzy.choice1.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.izzy.common"
    },
    "ch01.izzy.choice2": {
      "id": "ch01.izzy.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Иззи задумчиво посмотрела в блокнот.",
          "id": "ch01.izzy.choice2.l01"
        },
        {
          "speaker": "izzy",
          "emotion": "neutral",
          "text": "Можно вписать между обедом и библиотекой.",
          "id": "ch01.izzy.choice2.l02"
        }
      ],
      "location": "common_room",
      "next": "ch01.izzy.common"
    },
    "ch01.izzy.choice3": {
      "id": "ch01.izzy.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "izzy",
          "emotion": "neutral",
          "text": "Почти. Осталось предусмотреть то, чего я не предусмотрела.",
          "id": "ch01.izzy.choice3.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.izzy.common"
    },
    "ch01.izzy": {
      "id": "ch01.izzy",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Белла что-то сосредоточенно записывала, время от времени постукивая карандашом по краю блокнота.",
          "id": "ch01.izzy.l01"
        },
        {
          "speaker": "izzy",
          "emotion": "thoughtful",
          "text": "Если поменять это местами… Нет, тогда не хватит времени…",
          "id": "ch01.izzy.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "thoughtful",
          "text": "Доброе утро.",
          "id": "ch01.izzy.l03"
        },
        {
          "speaker": "izzy",
          "emotion": "surprise",
          "text": "А? О, привет!",
          "id": "ch01.izzy.l04"
        },
        {
          "speaker": "jervis",
          "emotion": "thoughtful",
          "text": "Что записываешь?",
          "id": "ch01.izzy.l05"
        },
        {
          "speaker": "izzy",
          "emotion": "thoughtful",
          "text": "План на сегодня. Хотя я уже в третий раз его переделываю.",
          "choices": [
            {
              "id": "1",
              "text": "Покажешь?",
              "next": "ch01.izzy.choice1",
              "effects": [
                {
                  "set": "decisions.izzy",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "А просто отдохнуть в планах есть?",
              "next": "ch01.izzy.choice2",
              "effects": [
                {
                  "set": "decisions.izzy",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Всё предусмотрела?",
              "next": "ch01.izzy.choice3",
              "effects": [
                {
                  "set": "decisions.izzy",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.izzy.l06"
        }
      ],
      "location": "common_room"
    },
    "ch01.izzy.common": {
      "id": "ch01.izzy.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Иззи перелистнула страницу.",
          "id": "ch01.izzy.common.l01"
        },
        {
          "speaker": "izzy",
          "emotion": "thoughtful",
          "text": "Кстати, если встретишь Ади, передай, что мне нужно будет с ней поговорить.",
          "effects": [
            {
              "set": "flags.izzy_request",
              "value": true
            }
          ],
          "id": "ch01.izzy.common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Хорошо?… Увидимся.",
          "id": "ch01.izzy.common.l03"
        }
      ],
      "location": "common_room",
      "next": "ch01.common_room",
      "effects": [
        {
          "set": "visits.izzy",
          "value": true
        }
      ]
    },
    "ch01.izzy_repeat": {
      "id": "ch01.izzy_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "izzy",
          "emotion": "surprise",
          "text": "Подожди, у меня только что появилась ещё одна идея…",
          "id": "ch01.izzy_repeat.l01"
        }
      ],
      "location": "common_room",
      "next": "ch01.common_room"
    },
    "ch01.map_intro": {
      "id": "ch01.map_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "До завтрака ещё есть время. Можно заглянуть к остальным. Я бы посмотрел на Сеса в теплицах под первыми лучами солнца.",
          "id": "ch01.map_intro.l01"
        }
      ],
      "background": "interlude",
      "effects": [
        {
          "set": "flags.map_intro_seen",
          "value": true
        }
      ],
      "next": "$flags.map_origin"
    },
    "ch01.adi.choice1": {
      "id": "ch01.adi.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Если в день матча будет такая же холодина, то пальцы точно отпадут и снитч я не поймаю.",
          "id": "ch01.adi.choice1.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.adi.message_gate"
    },
    "ch01.adi.choice2": {
      "id": "ch01.adi.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин посмотрела на Джервиса.",
          "id": "ch01.adi.choice2.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Нет. Именно поэтому я сейчас похожа на сосульку.",
          "id": "ch01.adi.choice2.l02"
        }
      ],
      "location": "stadium",
      "next": "ch01.adi.message_gate"
    },
    "ch01.adi.choice3": {
      "id": "ch01.adi.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Когда-нибудь обязательно это сделаю.",
          "id": "ch01.adi.choice3.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.adi.message_gate"
    },
    "ch01.adi": {
      "id": "ch01.adi",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Заметив Джервиса, Аделин приспустила шарф, который закрывал нижнюю часть лица.",
          "id": "ch01.adi.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Доброе утро. Не наступай туда, под снегом лёд.",
          "id": "ch01.adi.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ты чего тут так рано?",
          "id": "ch01.adi.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Матч на носу. Я уже пальцы не чувствую…",
          "choices": [
            {
              "id": "1",
              "text": "Как успехи?",
              "next": "ch01.adi.choice1",
              "effects": [
                {
                  "set": "decisions.adi",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Не холодно?",
              "next": "ch01.adi.choice2",
              "effects": [
                {
                  "set": "decisions.adi",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Ты вообще когда-нибудь отдыхаешь?",
              "next": "ch01.adi.choice3",
              "effects": [
                {
                  "set": "decisions.adi",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.adi.l04"
        }
      ],
      "location": "stadium"
    },
    "ch01.adi.message_gate": {
      "id": "ch01.adi.message_gate",
      "type": "dialogue",
      "lines": [],
      "redirects": [
        {
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.izzy_request",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.message_delivered",
                    true
                  ]
                }
              }
            ]
          },
          "next": "ch01.adi.message"
        },
        {
          "next": "ch01.adi.common"
        }
      ]
    },
    "ch01.adi.message": {
      "id": "ch01.adi.message",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я тут чтобы сказать, что тебя Иззи ищет.",
          "id": "ch01.adi.repeat_message.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ади рассеянно моргнула.",
          "id": "ch01.adi.repeat_message.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ты шел в такую даль ради этого?",
          "id": "ch01.adi.repeat_message.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты насупился.",
          "id": "ch01.adi.repeat_message.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Мерлин всемогущий… Эм… ладно, передай ей что увидимся на завтраке.",
          "id": "ch01.adi.repeat_message.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я вам не сова.",
          "id": "ch01.adi.repeat_message.l06"
        }
      ],
      "location": "stadium",
      "next": "ch01.adi.common",
      "effects": [
        {
          "set": "flags.message_delivered",
          "value": true
        }
      ]
    },
    "ch01.adi.common": {
      "id": "ch01.adi.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин поправила перчатки и вновь взялась за метлу.",
          "id": "ch01.adi.common.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ещё пара кругов, и пойду завтракать. Увидимся.",
          "id": "ch01.adi.common.l02"
        }
      ],
      "location": "stadium",
      "next": "ch01.stadium",
      "effects": [
        {
          "set": "visits.adi",
          "value": true
        }
      ]
    },
    "ch01.adi_repeat": {
      "id": "ch01.adi_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Джервис, если ты пришёл проверить, не примерзла ли я к метле, то пока всё в порядке.",
          "id": "ch01.adi_repeat.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.stadium",
      "redirects": [
        {
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.izzy_request",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.message_delivered",
                    true
                  ]
                }
              }
            ]
          },
          "next": "ch01.adi.repeat_message"
        }
      ]
    },
    "ch01.adi.repeat_message": {
      "id": "ch01.adi.repeat_message",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я тут чтобы сказать, что тебя Иззи ищет.",
          "id": "ch01.adi.repeat_message.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ади рассеянно моргнула.",
          "id": "ch01.adi.repeat_message.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ты шел в такую даль ради этого?",
          "id": "ch01.adi.repeat_message.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты насупился.",
          "id": "ch01.adi.repeat_message.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Мерлин всемогущий… Эм… ладно, передай ей что увидимся на завтраке.",
          "id": "ch01.adi.repeat_message.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я вам не сова.",
          "id": "ch01.adi.repeat_message.l06"
        }
      ],
      "location": "stadium",
      "next": "ch01.adi_repeat",
      "effects": [
        {
          "set": "flags.message_delivered",
          "value": true
        }
      ]
    },
    "ch01.wendy.choice1": {
      "id": "ch01.wendy.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "wendy",
          "emotion": "surprise",
          "text": "Правда? В такие дни хочется взять альбом и рисовать ещё до завтрака.",
          "id": "ch01.wendy.choice1.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.wendy.common"
    },
    "ch01.wendy.choice2": {
      "id": "ch01.wendy.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Думаю, сначала дождусь, когда Ади закончит.",
          "id": "ch01.wendy.choice2.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.wendy.common"
    },
    "ch01.wendy": {
      "id": "ch01.wendy",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Джервис! Доброе утро!",
          "id": "ch01.wendy.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "smile",
          "text": "Тоже тренируешься?",
          "id": "ch01.wendy.l02"
        },
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Пока наблюдаю за Ади. Говорят, если потереть её макушку, то тоже можно поймать снитч…",
          "id": "ch01.wendy.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она хмыкнула.",
          "id": "ch01.wendy.l04"
        },
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Знаешь, мне нравится стадион именно зимой. Особенно когда здесь никого нет. Посмотри, какой красивый лес отсюда видно.",
          "id": "ch01.wendy.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вдали за заснеженными холмами темнели верхушки деревьев.",
          "choices": [
            {
              "id": "1",
              "text": "Действительно красиво.",
              "next": "ch01.wendy.choice1",
              "effects": [
                {
                  "set": "decisions.wendy",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Почему бы тебе тоже не полетать?",
              "next": "ch01.wendy.choice2",
              "effects": [
                {
                  "set": "decisions.wendy",
                  "value": "2"
                }
              ]
            }
          ],
          "id": "ch01.wendy.l06"
        }
      ],
      "location": "stadium"
    },
    "ch01.wendy.common": {
      "id": "ch01.wendy.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "wendy",
          "emotion": "smile",
          "text": "Кстати, после сегодняшнего снегопада, наверное, на земле будет столько разных следов животных! Было бы интересно посмотреть.",
          "id": "ch01.wendy.common.l01"
        },
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Но сначала всё-таки завтрак.",
          "id": "ch01.wendy.common.l02"
        }
      ],
      "location": "stadium",
      "next": "ch01.stadium",
      "effects": [
        {
          "set": "visits.wendy",
          "value": true
        }
      ]
    },
    "ch01.wendy_repeat": {
      "id": "ch01.wendy_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "wendy",
          "emotion": "smile",
          "text": "Кажется, Ади скоро закончит. Пойдём в замок, пока окончательно не замёрзли.",
          "id": "ch01.wendy_repeat.l01"
        }
      ],
      "location": "stadium",
      "next": "ch01.stadium"
    },
    "ch01.lina.choice1": {
      "id": "ch01.lina.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Прекрасно. Утром опять пыталась выбраться из террариума.",
          "id": "ch01.lina.choice1.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Иногда мне кажется, что у неё гораздо более насыщенная жизнь, чем у меня.",
          "id": "ch01.lina.choice1.l02"
        }
      ],
      "location": "library",
      "next": "ch01.lina.common"
    },
    "ch01.lina.choice2": {
      "id": "ch01.lina.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ты нисколько не мешаешь, правда.",
          "id": "ch01.lina.choice2.l01"
        }
      ],
      "location": "library",
      "next": "ch01.lina.common"
    },
    "ch01.lina.choice3": {
      "id": "ch01.lina.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Да, осталось дочитать несколько страниц. Хотя обычно после нескольких появляются ещё несколько…",
          "id": "ch01.lina.choice3.l01"
        }
      ],
      "location": "library",
      "next": "ch01.lina.common"
    },
    "ch01.lina": {
      "id": "ch01.lina",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина оторвалась от книги, заложив страницу закладкой.",
          "id": "ch01.lina.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Доброе утро, Джервис. Не ожидала встретить тебя здесь так рано.",
          "id": "ch01.lina.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "smile",
          "text": "Что читаешь?",
          "id": "ch01.lina.l03"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ничего, что связано с сегодняшними занятиями.",
          "id": "ch01.lina.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она с улыбкой посмотрела на раскрытую книгу.",
          "id": "ch01.lina.l05"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Решила воспользоваться моментом, пока в библиотеке тихо.",
          "choices": [
            {
              "id": "1",
              "text": "Как поживает Карамелька?",
              "next": "ch01.lina.choice1",
              "effects": [
                {
                  "set": "decisions.lina",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Не буду отвлекать.",
              "next": "ch01.lina.choice2",
              "effects": [
                {
                  "set": "decisions.lina",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Скоро пойдёшь завтракать?",
              "next": "ch01.lina.choice3",
              "effects": [
                {
                  "set": "decisions.lina",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.lina.l06"
        }
      ],
      "location": "library"
    },
    "ch01.lina.common": {
      "id": "ch01.lina.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Увидимся в Большом зале, Джервис.",
          "id": "ch01.lina.common.l01"
        }
      ],
      "location": "library",
      "next": "ch01.library",
      "effects": [
        {
          "set": "visits.lina",
          "value": true
        }
      ]
    },
    "ch01.lina_repeat": {
      "id": "ch01.lina_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ещё буквально одна страница. Теперь точно.",
          "id": "ch01.lina_repeat.l01"
        }
      ],
      "location": "library",
      "next": "ch01.library"
    },
    "ch01.ses.choice1": {
      "id": "ch01.ses.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, как мило с твоей стороны. Запомню это предложение.",
          "id": "ch01.ses.choice1.l01"
        }
      ],
      "location": "greenhouse",
      "next": "ch01.ses.common",
      "effects": [
        {
          "set": "flags.offered_ses_help",
          "value": true
        }
      ]
    },
    "ch01.ses.choice2": {
      "id": "ch01.ses.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Стоило мне однажды проявить трудолюбие, как меня перестали узнавать. Это я, дорогой. Поцеловать, чтобы напомнить?",
          "id": "ch01.ses.choice2.l01"
        }
      ],
      "location": "greenhouse",
      "next": "ch01.ses.common"
    },
    "ch01.ses.choice3": {
      "id": "ch01.ses.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Дорогой, во мне ещё много нераскрытых талантов.",
          "id": "ch01.ses.choice3.l01"
        }
      ],
      "location": "greenhouse",
      "next": "ch01.ses.common"
    },
    "ch01.ses": {
      "id": "ch01.ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Какие люди! Ради меня в такую рань встал?",
          "id": "ch01.ses.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я вообще-то пришёл убедиться, что это действительно ты, а не боггарт. А то люди разное говорят.",
          "id": "ch01.ses.l02"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И как? Не разочарован?",
          "id": "ch01.ses.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он довольно усмехнулся и отложил садовые ножницы.",
          "id": "ch01.ses.l04"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Давно ты здесь?",
          "id": "ch01.ses.l05"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Не напоминай. У меня столько работы, что я скоро начну здороваться с растениями чаще, чем с людьми.",
          "id": "ch01.ses.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На краю стола стояло несколько горшков, рядом лежали исписанные листы пергамента.",
          "choices": [
            {
              "id": "1",
              "text": "Тебе помочь?",
              "next": "ch01.ses.choice1",
              "effects": [
                {
                  "set": "decisions.ses",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Кто ты и куда дел Сеса?",
              "next": "ch01.ses.choice2",
              "effects": [
                {
                  "set": "decisions.ses",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Не знал, что ты умеешь так рано вставать.",
              "next": "ch01.ses.choice3",
              "effects": [
                {
                  "set": "decisions.ses",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.ses.l07"
        }
      ],
      "location": "greenhouse"
    },
    "ch01.ses.common": {
      "id": "ch01.ses.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио окинул взглядом стол, тяжело вздохнул и принялся снимать перчатки.",
          "id": "ch01.ses.common.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Пошел я.",
          "id": "ch01.ses.common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Так ты идёшь завтракать?",
          "id": "ch01.ses.common.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А ты меня приглашаешь?",
          "id": "ch01.ses.common.l04"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Уже жалею, что спросил.",
          "id": "ch01.ses.common.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио рассмеялся.",
          "id": "ch01.ses.common.l06"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Увидимся в зале!",
          "id": "ch01.ses.common.l07"
        }
      ],
      "location": "greenhouse",
      "next": "ch01.greenhouse",
      "effects": [
        {
          "set": "visits.ses",
          "value": true
        }
      ]
    },
    "ch01.ses_repeat": {
      "id": "ch01.ses_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "smile",
          "text": "Да иду я, иду! Соскучился уже?",
          "id": "ch01.ses_repeat.l01"
        }
      ],
      "location": "greenhouse",
      "next": "ch01.greenhouse"
    },
    "ch01.stadium_arrival": {
      "id": "ch01.stadium_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На стадионе было значительно холоднее, чем в замке. Свежий снег укрывал трибуны, а над полем мелькала одинокая фигура на метле.",
          "id": "ch01.stadium_arrival.l01"
        }
      ],
      "background": "stadium_overview",
      "backgroundFit": "contain",
      "title": "Стадион",
      "next": "ch01.stadium",
      "effects": [
        {
          "set": "flags.intro_stadium",
          "value": true
        }
      ]
    },
    "ch01.library_arrival": {
      "id": "ch01.library_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В библиотеке царила привычная тишина. Между высоких книжных шкафов пробивался мягкий утренний свет.",
          "id": "ch01.library_arrival.l01"
        }
      ],
      "background": "library_overview",
      "backgroundFit": "contain",
      "title": "Библиотека",
      "next": "ch01.library",
      "effects": [
        {
          "set": "flags.intro_library",
          "value": true
        }
      ]
    },
    "ch01.courtyard_arrival": {
      "id": "ch01.courtyard_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Свежий снег хрустел под ногами. Во дворе почти не было студентов, но кое-где уже лежали следы утренних снежных баталий.",
          "id": "ch01.courtyard_arrival.l01"
        }
      ],
      "background": "courtyard_overview",
      "backgroundFit": "contain",
      "title": "Школьный двор",
      "next": "ch01.courtyard",
      "effects": [
        {
          "set": "flags.intro_courtyard",
          "value": true
        }
      ]
    },
    "ch01.greenhouse_arrival": {
      "id": "ch01.greenhouse_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Стёкла теплицы запотели изнутри. После прогулки по заснеженной территории тепло и запах влажной земли были особенно приятны.",
          "id": "ch01.greenhouse_arrival.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Среди многочисленных горшков обнаружился Сесилио с закатанными рукавами и подозрительно довольным лицом. Похоже, здесь он уже довольно давно, что еще страннее.",
          "id": "ch01.greenhouse_arrival.l02"
        }
      ],
      "background": "greenhouse_overview_day",
      "backgroundFit": "contain",
      "title": "Теплицы",
      "next": "ch01.greenhouse",
      "effects": [
        {
          "set": "flags.intro_greenhouse",
          "value": true
        }
      ]
    },
    "ch01.thea.choice1": {
      "id": "ch01.thea.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Снежок рассыпался прямо в руках.",
          "id": "ch01.thea.choice1.l01"
        },
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Неплохо!",
          "id": "ch01.thea.choice1.l02"
        }
      ],
      "location": "courtyard",
      "next": "ch01.thea.middle"
    },
    "ch01.thea.choice2": {
      "id": "ch01.thea.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Снежок пролетел мимо и угодил в каменную стену.",
          "id": "ch01.thea.choice2.l01"
        },
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Ого. А реакция-то какая!",
          "id": "ch01.thea.choice2.l02"
        }
      ],
      "location": "courtyard",
      "next": "ch01.thea.middle"
    },
    "ch01.thea": {
      "id": "ch01.thea",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Джервис! Лови!",
          "choices": [
            {
              "id": "1",
              "text": "Поймать снежок.",
              "next": "ch01.thea.choice1",
              "effects": [
                {
                  "set": "decisions.thea",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Увернуться.",
              "next": "ch01.thea.choice2",
              "effects": [
                {
                  "set": "decisions.thea",
                  "value": "2"
                }
              ]
            }
          ],
          "id": "ch01.thea.l01"
        }
      ],
      "location": "courtyard"
    },
    "ch01.thea.second.choice1": {
      "id": "ch01.thea.second.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "После занятий! Только если оживёт, разбираться будем вместе.",
          "id": "ch01.thea.second.choice1.l01"
        }
      ],
      "location": "courtyard",
      "next": "ch01.thea.common"
    },
    "ch01.thea.second.choice2": {
      "id": "ch01.thea.second.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Ладно, ладно. Никаких снеговиков до завтрака.",
          "id": "ch01.thea.second.choice2.l01"
        }
      ],
      "location": "courtyard",
      "next": "ch01.thea.common"
    },
    "ch01.thea.middle": {
      "id": "ch01.thea.middle",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "smile",
          "text": "Ну что, прекрасное утро?",
          "id": "ch01.thea.middle.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ты давно здесь?",
          "id": "ch01.thea.middle.l02"
        },
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Достаточно давно, чтобы проголодаться. Но недостаточно, чтобы захотеть уйти. У меня занятия только с обеда.",
          "id": "ch01.thea.middle.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она покосилась на снеговика.",
          "id": "ch01.thea.middle.l04"
        },
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "После того случая со злобным снеговиком я вообще отношусь к снеговикам с некоторым подозрением.",
          "choices": [
            {
              "id": "1",
              "text": "Может, слепим одного?",
              "next": "ch01.thea.second.choice1",
              "effects": [
                {
                  "set": "decisions.thea.second",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Не провоцируй судьбу.",
              "next": "ch01.thea.second.choice2",
              "effects": [
                {
                  "set": "decisions.thea.second",
                  "value": "2"
                }
              ]
            }
          ],
          "id": "ch01.thea.middle.l05"
        }
      ],
      "location": "courtyard"
    },
    "ch01.thea.common": {
      "id": "ch01.thea.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Увидимся в зале!",
          "id": "ch01.thea.common.l01"
        }
      ],
      "location": "courtyard",
      "next": "ch01.courtyard",
      "effects": [
        {
          "set": "visits.thea",
          "value": true
        }
      ]
    },
    "ch01.thea_repeat": {
      "id": "ch01.thea_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "smile",
          "text": "Что, реванш? Не боишься проиграть?",
          "id": "ch01.thea_repeat.l01"
        }
      ],
      "location": "courtyard",
      "next": "ch01.courtyard"
    },
    "ch01.hall": {
      "id": "ch01.hall",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Большой зал встретил Джервиса теплом, шумными разговорами и ароматом свежей выпечки. Под зачарованным потолком медленно кружились снежинки, исчезая высоко над головами студентов.",
          "id": "ch01.hall.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Похоже, и без твоей помощи подруги нашлись. Ади, Белла и Лина сидели за столом Слизерина.",
          "id": "ch01.hall.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "За Пуффендуйским, ближе ко входу сидели Венди и Тея, а дальше расположились Эли и Сес. Уже о чем-то спорят.",
          "id": "ch01.hall.l03"
        },
        {
          "speaker": "wendy",
          "emotion": "neutral",
          "text": "Джервис! Приятного аппетита!",
          "id": "ch01.hall.l04"
        },
        {
          "speaker": "thea",
          "emotion": "neutral",
          "text": "Если найдёшь что-нибудь вкусное, не забудь поделиться!",
          "choices": [
            {
              "id": "1",
              "text": "Подсесть к Эли и Сесу.",
              "next": "ch01.group_a",
              "effects": [
                {
                  "set": "decisions.breakfast",
                  "value": "group_a"
                }
              ]
            },
            {
              "id": "2",
              "text": "Подсесть к Ади, Лине и Иззи.",
              "next": "ch01.group_b",
              "effects": [
                {
                  "set": "decisions.breakfast",
                  "value": "group_b"
                }
              ]
            },
            {
              "id": "3",
              "text": "Позавтракать в одиночестве.",
              "next": "ch01.alone",
              "effects": [
                {
                  "set": "decisions.breakfast",
                  "value": "alone"
                }
              ]
            }
          ],
          "id": "ch01.hall.l05"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак",
      "enterEffects": [
        {
          "set": "phase",
          "value": "breakfast"
        }
      ]
    },
    "ch01.group_a.choice1": {
      "id": "ch01.group_a.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Всегда к твоим услугам.",
          "id": "ch01.group_a.choice1.l01"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "А мне почему нельзя так красиво налить чай?",
          "id": "ch01.group_a.choice1.l02"
        }
      ],
      "location": "",
      "next": "ch01.group_a.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_a.choice2": {
      "id": "ch01.group_a.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Наконец-то ты начал замечать мои достоинства.",
          "id": "ch01.group_a.choice2.l01"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Не поощряй его, умоляю.",
          "id": "ch01.group_a.choice2.l02"
        }
      ],
      "location": "",
      "next": "ch01.group_a.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_a.choice3": {
      "id": "ch01.group_a.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Жестокий отказ. Прямо за завтраком.",
          "id": "ch01.group_a.choice3.l01"
        }
      ],
      "location": "",
      "next": "ch01.group_a.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_a": {
      "id": "ch01.group_a",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Джервис! Садись. Скажи ему, что нормальные люди не едят столько сладкого на завтрак.",
          "id": "ch01.group_a.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Она говорит это уже пять минут, при этом сама съела половину моих блинчиков.",
          "id": "ch01.group_a.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Это другое.",
          "id": "ch01.group_a.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Разумеется.",
          "id": "ch01.group_a.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он подвинул тарелку поближе к девушке.",
          "id": "ch01.group_a.l05"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Держи, обжора.",
          "id": "ch01.group_a.l06"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Спасибо!",
          "id": "ch01.group_a.l07"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты устроился напротив них. Сесилио тут же потянулся за ещё одной тарелкой.",
          "id": "ch01.group_a.l08"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А для тебя, Джервис, что угодно. Только попроси.",
          "choices": [
            {
              "id": "1",
              "text": "Чашку чая, пожалуйста.",
              "next": "ch01.group_a.choice1",
              "effects": [
                {
                  "set": "decisions.group_a",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Какой заботливый.",
              "next": "ch01.group_a.choice2",
              "effects": [
                {
                  "set": "decisions.group_a",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Я и сам справлюсь.",
              "next": "ch01.group_a.choice3",
              "effects": [
                {
                  "set": "decisions.group_a",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.group_a.l09"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак"
    },
    "ch01.group_a.common": {
      "id": "ch01.group_a.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "surprise",
          "text": "Кстати, Сес, что ты вообще забыл в теплицах так рано?",
          "id": "ch01.group_a.common.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Работал.",
          "id": "ch01.group_a.common.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Элейн перестала жевать.",
          "id": "ch01.group_a.common.l03"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Добровольно?",
          "id": "ch01.group_a.common.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Да что с вами сегодня?!",
          "id": "ch01.group_a.common.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Подтверждаю. Сам видел.",
          "conditions": {
            "eq": [
              "flags.visited_greenhouse",
              true
            ]
          },
          "id": "ch01.group_a.common.l06"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Мерлин, неужели мы дожили до этого дня?",
          "conditions": {
            "eq": [
              "flags.visited_greenhouse",
              true
            ]
          },
          "id": "ch01.group_a.common.l07"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Какие же вы противные.",
          "conditions": {
            "eq": [
              "flags.visited_greenhouse",
              true
            ]
          },
          "id": "ch01.group_a.common.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Пока Элейн смеялась, Сесилио стащил с её тарелки последний кусочек блинчика.",
          "id": "ch01.group_a.common.l09"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "ЭЙ!",
          "id": "ch01.group_a.common.l10"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Судя по всему, спокойно позавтракать в этой компании было невозможно.",
          "choices": [
            {
              "id": "finish",
              "text": "Закончить завтрак.",
              "next": "ch01.closing"
            }
          ],
          "id": "ch01.group_a.common.l11"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак"
    },
    "ch01.group_b.choice1": {
      "id": "ch01.group_b.choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин медленно повернула голову в твою сторону.",
          "id": "ch01.group_b.choice1.l01"
        },
        {
          "speaker": "adi",
          "emotion": "smile",
          "text": "Ещё один.",
          "id": "ch01.group_b.choice1.l02"
        },
        {
          "speaker": "izzy",
          "emotion": "smile",
          "text": "Конечно! Я тебя внесу в список.",
          "id": "ch01.group_b.choice1.l03"
        }
      ],
      "location": "",
      "next": "ch01.group_b.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_b.choice2": {
      "id": "ch01.group_b.choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "smile",
          "text": "Вот! Наконец-то кто-то заинтересовался!",
          "id": "ch01.group_b.choice2.l01"
        },
        {
          "speaker": "adi",
          "emotion": "surprise",
          "text": "Помяните мое слово…",
          "id": "ch01.group_b.choice2.l02"
        }
      ],
      "location": "",
      "next": "ch01.group_b.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_b.choice3": {
      "id": "ch01.group_b.choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин одобрительно кивнула тебе.",
          "id": "ch01.group_b.choice3.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Вот с кого вам всем стоит брать пример.",
          "id": "ch01.group_b.choice3.l02"
        }
      ],
      "location": "",
      "next": "ch01.group_b.common",
      "background": "great_hall_dialogue"
    },
    "ch01.group_b": {
      "id": "ch01.group_b",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "izzy",
          "emotion": "neutral",
          "text": "О, Джервис! Иди к нам!",
          "id": "ch01.group_b.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Изабелла подвинулась, освобождая место рядом с собой.",
          "id": "ch01.group_b.l02"
        },
        {
          "speaker": "lina",
          "emotion": "smile",
          "text": "Привет.",
          "id": "ch01.group_b.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин сидела, обхватив горячую кружку обеими руками.",
          "id": "ch01.group_b.l04"
        },
        {
          "speaker": "lina",
          "emotion": "surprise",
          "text": "Ади, ты меня вообще слушаешь?",
          "id": "ch01.group_b.l05"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "К сожалению.",
          "id": "ch01.group_b.l06"
        },
        {
          "speaker": "lina",
          "emotion": "smile",
          "text": "Так вот, я всё ещё считаю, что на вашей с Эдрианом свадьбе…",
          "id": "ch01.group_b.l07"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Лина.",
          "id": "ch01.group_b.l08"
        },
        {
          "speaker": "izzy",
          "emotion": "surprise",
          "text": "Подожди, мне тоже интересно.",
          "id": "ch01.group_b.l09"
        },
        {
          "speaker": "adi",
          "emotion": "surprise",
          "text": "Закройте рот.",
          "id": "ch01.group_b.l10"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Изабелла виновато улыбнулась.",
          "id": "ch01.group_b.l11"
        },
        {
          "speaker": "lina",
          "emotion": "smile",
          "text": "Я всего лишь хотела обсудить цветы.",
          "id": "ch01.group_b.l12"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Обсуди. Мысленно. Очень далеко от меня.",
          "choices": [
            {
              "id": "1",
              "text": "А меня пригласят?",
              "next": "ch01.group_b.choice1",
              "effects": [
                {
                  "set": "decisions.group_b",
                  "value": "1"
                }
              ]
            },
            {
              "id": "2",
              "text": "Какие цветы?",
              "next": "ch01.group_b.choice2",
              "effects": [
                {
                  "set": "decisions.group_b",
                  "value": "2"
                }
              ]
            },
            {
              "id": "3",
              "text": "Молча продолжить завтракать.",
              "next": "ch01.group_b.choice3",
              "effects": [
                {
                  "set": "decisions.group_b",
                  "value": "3"
                }
              ]
            }
          ],
          "id": "ch01.group_b.l13"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак"
    },
    "ch01.group_b.common": {
      "id": "ch01.group_b.common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Изабелла раскрыла свой блокнот.",
          "id": "ch01.group_b.common.l01"
        },
        {
          "speaker": "izzy",
          "emotion": "thoughtful",
          "text": "Кстати, Ади, мне нужно будет поговорить с тобой после занятий.",
          "id": "ch01.group_b.common.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин с подозрением покосилась на блокнот.",
          "id": "ch01.group_b.common.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Это не связано со свадьбой?",
          "id": "ch01.group_b.common.l04"
        },
        {
          "speaker": "izzy",
          "emotion": "surprise",
          "text": "Нет!",
          "id": "ch01.group_b.common.l05"
        },
        {
          "speaker": "adi",
          "emotion": "smile",
          "text": "Уже хорошо.",
          "id": "ch01.group_b.common.l06"
        },
        {
          "speaker": "lina",
          "emotion": "surprise",
          "text": "А платье мы когда выбирать будем?",
          "id": "ch01.group_b.common.l07"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин молча откусила тост.",
          "id": "ch01.group_b.common.l08"
        },
        {
          "speaker": "lina",
          "emotion": "surprise",
          "text": "Ади?",
          "id": "ch01.group_b.common.l09"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Я завтракаю.",
          "id": "ch01.group_b.common.l10"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Похоже, в это утро лучшее решение Аделин заключалось в том, чтобы не выпускать еду изо рта.",
          "choices": [
            {
              "id": "finish",
              "text": "Закончить завтрак.",
              "next": "ch01.closing"
            }
          ],
          "id": "ch01.group_b.common.l11"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак"
    },
    "ch01.alone": {
      "id": "ch01.alone",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты выбрал свободное место у края стола и принялся за завтрак.",
          "id": "ch01.alone.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Где-то неподалёку Эли возмущённо воскликнула, а со стороны слизеринского стола послышался смех Лины. Мимо прошла сова, едва не задев чью-то кружку крылом.",
          "id": "ch01.alone.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "За высокими окнами всё ещё падал снег.",
          "id": "ch01.alone.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Впереди был целый день занятий, но хотя бы сейчас можно было никуда не торопиться.",
          "choices": [
            {
              "id": "finish",
              "text": "Закончить завтрак.",
              "next": "ch01.closing"
            }
          ],
          "id": "ch01.alone.l04"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "Завтрак"
    },
    "ch01.closing": {
      "id": "ch01.closing",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Постепенно Большой зал начал пустеть. Студенты допивали чай, собирали учебники и нехотя отправлялись на занятия.",
          "id": "ch01.closing.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "До начала трансфигурации оставалось совсем немного времени.",
          "id": "ch01.closing.l02"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Ну что, пора на занятия.",
          "choices": [
            {
              "id": "class",
              "text": "Отправиться на трансфигурацию.",
              "next": "ch01.end"
            }
          ],
          "id": "ch01.closing.l03"
        }
      ],
      "background": "great_hall_dialogue",
      "title": "После завтрака"
    },
    "ch01.end": {
      "id": "ch01.end",
      "type": "end",
      "title": "Продолжение следует",
      "subtitle": "Глава I завершена",
      "enterEffects": [
        {
          "set": "flags.chapter_complete",
          "value": true
        },
        {
          "set": "phase",
          "value": "chapter_complete"
        }
      ]
    }
  }
};
