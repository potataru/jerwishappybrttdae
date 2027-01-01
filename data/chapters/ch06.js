window.JERVIS.chapters.ch06 = {
  "id": "ch06",
  "title": "Свет",
  "number": "6",
  "start": "ch06.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Свет"
  },
  "scenes": {
    "ch06.intro": {
      "id": "ch06.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты устроился за столом. На кровати и возле неё наконец было тихо — редкое и приятное событие за сегодняшний день.",
          "id": "ch06.intro.l01",
          "choices": [
            {
              "id": "Открыть_справочник_о_магических_кри",
              "text": "Открыть справочник о магических кристаллах.",
              "next": "ch06.crystal_book"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "bedroom_night"
    },
    "ch06.crystal_book": {
      "id": "ch06.crystal_book",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На одной из страниц ты обнаружил изображение камня, по форме очень похожего на гнездо в арке.",
          "id": "ch06.crystal_book.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Некоторые зачарованные минералы способны накапливать и удерживать лунный свет. После длительного истощения камень тускнеет и временно утрачивает свои магические свойства.",
          "id": "ch06.crystal_book.l03",
          "bookPage": true,
          "bookSection": "Магические минералы",
          "bookTitle": "Лунные кристаллы"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Это он. Просто разрядился.",
          "id": "ch06.crystal_book.l04",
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
          "text": "Теперь я хотя бы знаю, что искать. Если камень выпал из арки, он должен быть где-то неподалёку.",
          "id": "ch06.crystal_book.l05",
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
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ты пока отдыхай. Я скоро вернусь.",
          "id": "ch06.crystal_book.l06",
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
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Дождусь луны и попробую. Лишь бы не устроить себе ещё одну проблему.",
          "id": "ch06.crystal_book.l07"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Для восстановления используют концентрированный свет луны. С помощью нескольких направленных отражающих поверхностей луч последовательно проводят к кристаллу, усиливая его действие. При правильном расположении зеркал камень приобретает мягкое серебристое сияние.",
          "id": "ch06.crystal_book.l04",
          "choices": [
            {
              "id": "Закрыть_книгу",
              "text": "Закрыть книгу.",
              "next": "ch06.check_crystal"
            }
          ],
          "bookPage": true,
          "bookSection": "Магические минералы",
          "bookTitle": "Лунные кристаллы"
        }
      ],
      "title": "Свет",
      "background": "bedroom_night",
      "effects": [
        {
          "set": "flags.crystal_book_read",
          "value": true
        },
        {
          "add": "journal",
          "value": "Лунный кристалл заряжается концентрированным лунным светом через три зеркала"
        }
      ]
    },
    "ch06.check_crystal": {
      "id": "ch06.check_crystal",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "…",
          "id": "ch06.check_crystal.l01"
        }
      ],
      "title": "Свет",
      "redirects": [
        {
          "conditions": {
            "eq": [
              "flags.crystal_found",
              true
            ]
          },
          "next": "ch06.moon"
        },
        {
          "next": "ch06.find_crystal"
        }
      ]
    },
    "ch06.find_crystal": {
      "id": "ch06.find_crystal",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Арка всё так же стояла среди елей. Без малыша здесь казалось особенно пусто.",
          "id": "ch06.find_crystal.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты обошёл правую опору. В углублении по-прежнему лежал только снег.",
          "id": "ch06.find_crystal.l02"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Если камень выпал из арки во время бури, он должен быть где-то поблизости. Стоит попробовать Ревелио.",
          "id": "ch06.find_crystal.l03",
          "choices": [
            {
              "id": "Ревелио",
              "text": "Ревелио.",
              "next": "ch06.find_glow"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "hidden_clearing_day"
    },
    "ch06.find_glow": {
      "id": "ch06.find_glow",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В снегу у подножия арки замерцала крошечная серебристая точка.",
          "id": "ch06.find_glow.l01",
          "choices": [
            {
              "id": "Подобрать_кристалл",
              "text": "Подобрать кристалл.",
              "next": "ch06.find_take"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "hidden_clearing_day"
    },
    "ch06.find_take": {
      "id": "ch06.find_take",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Камень точно подходил по форме к гнезду. Сейчас он выглядел почти как обычный минерал.",
          "id": "ch06.find_take.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну вот ты где.",
          "id": "ch06.find_take.l02",
          "choices": [
            {
              "id": "Вернуться_в_спальню",
              "text": "Вернуться в спальню.",
              "next": "ch06.moon"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "hidden_clearing_day",
      "effects": [
        {
          "set": "flags.crystal_found",
          "value": true
        },
        {
          "add": "inventory",
          "value": "crystal_uncharged"
        }
      ]
    },
    "ch06.moon": {
      "id": "ch06.moon",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "За окном постепенно стемнело. Снег на подоконнике теперь казался голубоватым, а в комнату через круглое окно проникал холодный лунный свет.",
          "id": "ch06.moon.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш успел сменить лежанку на более удобное место. На твоей кровати, разумеется.",
          "id": "ch06.moon.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Серьёзно?",
          "id": "ch06.moon.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок посмотрел на тебя из-под края пледа, как будто никакого другого места в комнате вообще не существовало.",
          "id": "ch06.moon.l04"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ладно. Один раз.",
          "id": "ch06.moon.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты передвинул три зеркала к окну и устроил кристалл на столе.",
          "id": "ch06.moon.l06"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Сейчас узнаем, получится ли у меня что-нибудь с этим светом.",
          "id": "ch06.moon.l07",
          "choices": [
            {
              "id": "Зарядить_кристалл",
              "text": "Зарядить кристалл.",
              "next": "ch06.mirrors"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "bedroom_night"
    },
    "ch06.mirrors": {
      "id": "ch06.mirrors",
      "type": "hub",
      "title": "Свет",
      "text": "Направь лунный луч через три зеркала к кристаллу.",
      "actions": [
        {
          "id": "Повернуть_зеркало_1",
          "text": "Повернуть зеркало 1",
          "next": "ch06.mirrors",
          "effects": [
            {
              "toggle": "puzzles.mirror1"
            }
          ]
        },
        {
          "id": "Повернуть_зеркало_2",
          "text": "Повернуть зеркало 2",
          "next": "ch06.mirrors",
          "effects": [
            {
              "toggle": "puzzles.mirror2"
            }
          ]
        },
        {
          "id": "Повернуть_зеркало_3",
          "text": "Повернуть зеркало 3",
          "next": "ch06.mirrors",
          "effects": [
            {
              "toggle": "puzzles.mirror3"
            }
          ]
        },
        {
          "id": "Направить_луч_на_кристалл",
          "text": "Направить луч на кристалл",
          "next": "ch06.mirror_success",
          "conditions": {
            "all": [
              {
                "eq": [
                  "puzzles.mirror1",
                  true
                ]
              },
              {
                "eq": [
                  "puzzles.mirror2",
                  true
                ]
              },
              {
                "eq": [
                  "puzzles.mirror3",
                  true
                ]
              }
            ]
          }
        },
        {
          "id": "Подсказка",
          "text": "Подсказка",
          "next": "ch06.mirror_hint"
        },
        {
          "id": "Отойти_от_стола",
          "text": "Отойти от стола",
          "next": "ch06.mirror_pause"
        }
      ],
      "background": "bedroom_night"
    },
    "ch06.mirror_hint": {
      "id": "ch06.mirror_hint",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Луч теряется вот здесь. Попробую повернуть это зеркало.",
          "id": "ch06.mirror_hint.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Нужно, чтобы свет шёл от одного зеркала к другому, и в конце попал на камень.",
          "id": "ch06.mirror_hint.l02"
        }
      ],
      "title": "Свет",
      "next": "ch06.mirrors",
      "background": "bedroom_night"
    },
    "ch06.mirror_pause": {
      "id": "ch06.mirror_pause",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты отошёл от стола. Положения зеркал сохранились.",
          "id": "ch06.mirror_pause.l01",
          "choices": [
            {
              "id": "Вернуться_к_зеркалам",
              "text": "Вернуться к зеркалам.",
              "next": "ch06.mirrors"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "bedroom_night"
    },
    "ch06.mirror_success": {
      "id": "ch06.mirror_success",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Свет отразился в последнем зеркале и тонким серебристым лучом лёг на поверхность кристалла. На мгновение ничего не произошло.",
          "id": "ch06.mirror_success.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Потом внутри камня появилась светлая точка. Она становилась всё ярче, пока весь кристалл не засиял мягким лунным светом.",
          "id": "ch06.mirror_success.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Получилось!",
          "id": "ch06.mirror_success.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты поднял камень и повертел его в пальцах.",
          "id": "ch06.mirror_success.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш поднял голову. В свете кристалла его огромные глаза заблестели. Он вытянул шею к твоей ладони и тихо фыркнул.",
          "id": "ch06.mirror_success.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да, кажется, это твоё. Только пока ещё рано.",
          "id": "ch06.mirror_success.l06",
          "choices": [
            {
              "id": "Лечь_спать",
              "text": "Лечь спать.",
              "next": "ch06.night"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "bedroom_night",
      "effects": [
        {
          "set": "flags.crystal_charged",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "crystal_uncharged"
        },
        {
          "add": "inventory",
          "value": "crystal_charged"
        },
        {
          "add": "journal",
          "value": "Источник Света восстановлен"
        }
      ]
    },
    "ch06.night": {
      "id": "ch06.night",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты убрал кристалл в сумку, сложил записи и наконец смог нормально выдохнуть. Лунтелёнок, похоже, уже считал твою комнату своей собственной.",
          "id": "ch06.night.l01",
          "choices": [
            {
              "id": "Погладить_малыша",
              "text": "Погладить малыша.",
              "next": "ch06.night_pet"
            },
            {
              "id": "Пожелать_спокойной_ночи",
              "text": "Пожелать спокойной ночи.",
              "next": "ch06.night_wish"
            },
            {
              "id": "Посмотреть_в_окно",
              "text": "Посмотреть в окно.",
              "next": "ch06.night_window"
            },
            {
              "id": "Лечь_спать",
              "text": "Лечь спать.",
              "next": "ch06.sleep"
            }
          ]
        }
      ],
      "title": "Свет",
      "background": "bedroom_night"
    },
    "ch06.night_pet": {
      "id": "ch06.night_pet",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На этот раз он не отстранился от руки. Несколько секунд он довольно жмурился, пока ты перебирал пальцами мягкую шерсть на его голове.",
          "id": "ch06.night_pet.l01"
        }
      ],
      "title": "Свет",
      "next": "ch06.night",
      "background": "bedroom_night"
    },
    "ch06.night_wish": {
      "id": "ch06.night_wish",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Спокойной ночи. Надеюсь, завтра мы вернём тебя домой.",
          "id": "ch06.night_wish.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он приоткрыл глаза и снова устроился поудобнее.",
          "id": "ch06.night_wish.l02"
        }
      ],
      "title": "Свет",
      "next": "ch06.night",
      "background": "bedroom_night"
    },
    "ch06.night_window": {
      "id": "ch06.night_window",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Луна освещала занесённый снегом двор. Завтра нужно будет найти способ вырастить флюкс.",
          "id": "ch06.night_window.l01"
        }
      ],
      "title": "Свет",
      "next": "ch06.night",
      "background": "bedroom_night"
    },
    "ch06.sleep": {
      "id": "ch06.sleep",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты наконец устроился на кровати, осторожно подвинув малыша, который, казалось, был совершенно не согласен уступать тебе место.",
          "id": "ch06.sleep.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Какой необычный день. И это я ещё не знаю, что находится за аркой.",
          "id": "ch06.sleep.l02"
        }
      ],
      "title": "Свет",
      "next": "ch07.intro",
      "background": "bedroom_night",
      "effects": [
        {
          "set": "flags.slept",
          "value": true
        }
      ]
    }
  }
};
