window.JERVIS.chapters.ch03 = {
  "id": "ch03",
  "title": "Маленький секрет",
  "number": "3",
  "start": "ch03.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Маленький секрет"
  },
  "scenes": {
    "ch03.intro": {
      "id": "ch03.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Дверь в спальню наконец закрылась. Ты выдохнул и осторожно опустил малыша на пол.",
          "id": "ch03.intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он несколько секунд рассматривал незнакомую комнату, после чего без всякого предупреждения юркнул под кровать.",
          "id": "ch03.intro.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Прекрасно.",
          "id": "ch03.intro.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Из-под кровати выглянули два огромных глаза.",
          "id": "ch03.intro.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "И что мне теперь с тобой делать? Если кто-нибудь узнает, меня убьют.",
          "id": "ch03.intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты не торопился вытаскивать его из укрытия. Здесь, по крайней мере, не было снега.",
          "id": "ch03.intro.l06"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.bed",
      "background": "bedroom_day",
      "enterEffects": [
        {
          "set": "flags.baby_at_bedroom",
          "value": true
        },
        {
          "set": "flags.baby_under_cloak",
          "value": false
        }
      ]
    },
    "ch03.bed": {
      "id": "ch03.bed",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты сложил мягкие вещи в углу у кровати, поправил плед и поставил рядом миску с чистой водой.",
          "id": "ch03.bed.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок осторожно высунул нос. Ему явно понравилось, что больше не нужно стоять на холодном снегу.",
          "id": "ch03.bed.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вот, смотри. Это для тебя. Никаких претензий к интерьеру я не принимаю.",
          "id": "ch03.bed.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты присел у кровати и раскрыл блокнот.",
          "id": "ch03.bed.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Я понятия не имею, что означают эти знаки. Надо с кем-нибудь посоветоваться. Только сначала важно решить, кому вообще можно показывать моего нового соседа.",
          "id": "ch03.bed.l05"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day",
      "effects": [
        {
          "set": "flags.baby_bed_ready",
          "value": true
        },
        {
          "add": "journal",
          "value": "У малыша есть лежанка и чистая вода"
        }
      ]
    },
    "ch03.consult_hub": {
      "id": "ch03.consult_hub",
      "type": "hub",
      "title": "Маленький секрет",
      "text": "К кому обратиться за помощью с зарисовкой арки?",
      "actions": [
        {
          "id": "Поговорить_с_Аделин",
          "text": "Поговорить с Аделин",
          "next": "ch03.adi_first_seek",
          "conditions": {
            "eq": [
              "firstHelper",
              null
            ]
          },
          "effects": [
            {
              "set": "firstHelper",
              "value": "adi"
            },
            {
              "set": "flags.adi_knows_baby",
              "value": true
            }
          ]
        },
        {
          "id": "Посоветоваться_с_Аделин",
          "text": "Посоветоваться с Аделин",
          "next": "ch03.adi_extra_seek",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    null
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "adi"
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.extra_adi",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.extra_adi",
              "value": true
            }
          ]
        },
        {
          "id": "Поговорить_с_Элейн",
          "text": "Поговорить с Элейн",
          "next": "ch03.eli_first_seek",
          "conditions": {
            "eq": [
              "firstHelper",
              null
            ]
          },
          "effects": [
            {
              "set": "firstHelper",
              "value": "eli"
            },
            {
              "set": "flags.eli_knows_baby",
              "value": true
            }
          ]
        },
        {
          "id": "Посоветоваться_с_Элейн",
          "text": "Посоветоваться с Элейн",
          "next": "ch03.eli_extra_seek",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    null
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "eli"
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.extra_eli",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.extra_eli",
              "value": true
            }
          ]
        },
        {
          "id": "Поговорить_с_Сесилио",
          "text": "Поговорить с Сесилио",
          "next": "ch03.ses_first_seek",
          "conditions": {
            "eq": [
              "firstHelper",
              null
            ]
          },
          "effects": [
            {
              "set": "firstHelper",
              "value": "ses"
            },
            {
              "set": "flags.ses_knows_baby",
              "value": true
            }
          ]
        },
        {
          "id": "Посоветоваться_с_Сесилио",
          "text": "Посоветоваться с Сесилио",
          "next": "ch03.ses_extra_seek",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    null
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "ses"
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.extra_ses",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.extra_ses",
              "value": true
            }
          ]
        },
        {
          "id": "Поговорить_с_Линой",
          "text": "Поговорить с Линой",
          "next": "ch03.lina_first_seek",
          "conditions": {
            "eq": [
              "firstHelper",
              null
            ]
          },
          "effects": [
            {
              "set": "firstHelper",
              "value": "lina"
            },
            {
              "set": "flags.lina_knows_baby",
              "value": true
            }
          ]
        },
        {
          "id": "Посоветоваться_с_Линой",
          "text": "Посоветоваться с Линой",
          "next": "ch03.lina_extra_seek",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    null
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "lina"
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.extra_lina",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.extra_lina",
              "value": true
            }
          ]
        },
        {
          "id": "Отдать_морозник_Сесилио",
          "text": "Отдать морозник Сесилио",
          "next": "ch03.handoff_ses",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.flower3",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.hellebore_delivered",
                    true
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "Исследовать_книги_самостоятельно",
          "text": "Исследовать книги самостоятельно",
          "next": "ch04.intro"
        },
        {
          "id": "Посмотреть__как_малыш",
          "text": "Посмотреть, как малыш",
          "next": "ch03.baby_check"
        }
      ],
      "background": "bedroom_day",
      "allowMap": true
    },
    "ch03.baby_check": {
      "id": "ch03.baby_check",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Надеюсь, ты не умеешь открывать двери.",
          "id": "ch03.baby_check.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш тихонько фыркнул.",
          "id": "ch03.baby_check.l02"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day"
    },
    "ch03.adi_first": {
      "id": "ch03.adi_first",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "А, Джервис. Что у тебя?",
          "id": "ch03.adi_first.l01",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Можешь кое-что посмотреть? У меня в комнате.",
          "id": "ch03.adi_first.l02",
          "background": "corridor_day"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Сейчас?",
          "id": "ch03.adi_first.l03",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да. И желательно никому не говорить.",
          "id": "ch03.adi_first.l04",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин несколько мгновений смотрела на тебя.",
          "id": "ch03.adi_first.l05",
          "background": "corridor_day"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "После такого вступления я, конечно, обязана пойти.",
          "id": "ch03.adi_first.l06",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вы вместе прошли по коридорам до гостиной Пуффендуя и поднялись в твою спальню. Аделин вошла, огляделась и заметила огромные глаза, выглядывающие из-под кровати. Наступила тишина. Девушка посмотрела на тебя. Потом на малыша. Потом снова на тебя.",
          "id": "ch03.adi_first.l07"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ты же понимаешь, что ты труп?",
          "id": "ch03.adi_first.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты не ответил.",
          "id": "ch03.adi_first.l09"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Это вообще что? Точнее, кто? И где ты его взял?",
          "id": "ch03.adi_first.l10"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Лунтелёнок. Нашёл его на опушке, когда собирал морозник для Сеса.",
          "id": "ch03.adi_first.l11"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Разумеется, для Сеса.",
          "id": "ch03.adi_first.l12"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Не он его туда посадил.",
          "id": "ch03.adi_first.l13"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Я пока ни в чём его не обвиняла. Рассказывай.",
          "id": "ch03.adi_first.l14"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты объяснил, как нашёл следы, каменную арку и малыша, который всё время оглядывался на неё.",
          "id": "ch03.adi_first.l15"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин присела, чтобы рассмотреть существо, но не стала протягивать к нему руку.",
          "id": "ch03.adi_first.l16"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Один? И других следов не было?",
          "id": "ch03.adi_first.l17"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Не заметил. Он замёрз, поэтому я принёс его сюда.",
          "id": "ch03.adi_first.l18"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Хорошо. Покажи, что там за арка.",
          "id": "ch03.adi_first.l19"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты протянул ей блокнот. Аделин подвинула его к свету и некоторое время изучала рисунок.",
          "id": "ch03.adi_first.l20"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Вот это узнаю. Руна Жизни, мы её проходили. И посмотри: с этой стороны у тебя чаша с растением, с противоположной — пустое гнездо.",
          "id": "ch03.adi_first.l21",
          "choices": [
            {
              "id": "Как_думаешь__куда_она_ведёт",
              "text": "Как думаешь, куда она ведёт?",
              "next": "ch03.adi_choice1",
              "effects": [
                {
                  "set": "decisions.consult_adi",
                  "value": 1
                }
              ]
            },
            {
              "id": "Может__её_просто_починить",
              "text": "Может, её просто починить?",
              "next": "ch03.adi_choice2",
              "effects": [
                {
                  "set": "decisions.consult_adi",
                  "value": 2
                }
              ]
            },
            {
              "id": "Ты_можешь_прочитать_надписи",
              "text": "Ты можешь прочитать надписи?",
              "next": "ch03.adi_choice3",
              "effects": [
                {
                  "set": "decisions.consult_adi",
                  "value": 3
                }
              ]
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "background": "bedroom_day"
    },
    "ch03.adi_choice1": {
      "id": "ch03.adi_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Понятия не имею. Но зачем строить арку посреди леса, если за ней ничего нет? Видимо, открывается проход. Вопрос — при каких условиях.",
          "id": "ch03.adi_choice1.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.adi_common",
      "background": "bedroom_day"
    },
    "ch03.adi_choice2": {
      "id": "ch03.adi_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Камни почти целы. Сломалось, скорее всего, не само сооружение, а то, что заставляло его работать. Репаро тут вряд ли поможет.",
          "id": "ch03.adi_choice2.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.adi_common",
      "background": "bedroom_day"
    },
    "ch03.adi_choice3": {
      "id": "ch03.adi_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Одну руну я узнала. Превращаться за секунду в профессора древних рун, прости, не умею.",
          "id": "ch03.adi_choice3.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.adi_common",
      "background": "bedroom_day"
    },
    "ch03.adi_common": {
      "id": "ch03.adi_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин снова посмотрела на рисунок.",
          "id": "ch03.adi_common.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Думаю, надписи объясняют, как открыть проход. И малыш почему-то очень хотел остаться возле арки. Возможно, там его дом.",
          "id": "ch03.adi_common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Значит, нужно разобраться со знаками.",
          "id": "ch03.adi_common.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ага. В библиотеке должен быть справочник. Или поймай Эли. Это даже быстрее, если она не сбежала греться в гостиную.",
          "id": "ch03.adi_common.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она закрыла блокнот и ещё раз присела у кровати.",
          "id": "ch03.adi_common.l05"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "А кормить ты его чем собираешься?",
          "id": "ch03.adi_common.l06"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вот это хороший вопрос.",
          "id": "ch03.adi_common.l07"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ну так выясни. Только не экспериментируй с едой из Большого зала.",
          "id": "ch03.adi_common.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш выглянул чуть дальше. Аделин еле заметно улыбнулась.",
          "id": "ch03.adi_common.l09"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Какой он маленький всё-таки… Ладно. Если что, зови.",
          "id": "ch03.adi_common.l10"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Спасибо, Ади.",
          "id": "ch03.adi_common.l11"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Если его обнаружат, я тебя не знаю.",
          "id": "ch03.adi_common.l12"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она уже взялась за дверную ручку, затем обернулась.",
          "id": "ch03.adi_common.l13"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Шучу. Просто будь осторожен.",
          "id": "ch03.adi_common.l14"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        }
      ]
    },
    "ch03.eli_first": {
      "id": "ch03.eli_first",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "О, привет! Ты откуда такой загадочный?",
          "id": "ch03.eli_first.l01",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Мне надо тебе кое-что показать. В моей спальне.",
          "id": "ch03.eli_first.l02",
          "background": "corridor_day"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Что-то случилось?",
          "id": "ch03.eli_first.l03",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ничего страшного. Просто лучше сама посмотри.",
          "id": "ch03.eli_first.l04",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли с любопытством прищурилась.",
          "id": "ch03.eli_first.l05",
          "background": "corridor_day"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ну всё, теперь ты обязан показать. Идём.",
          "id": "ch03.eli_first.l06",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вы вместе прошли по коридорам до гостиной Пуффендуя и поднялись в твою спальню. Элейн огляделась: «Так, ну и где…»",
          "id": "ch03.eli_first.l07",
          "portraitActor": "eli"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она увидела малыша.",
          "id": "ch03.eli_first.l08"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "ААА!",
          "id": "ch03.eli_first.l09"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок мгновенно скрылся под кроватью.",
          "id": "ch03.eli_first.l10"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Тише!",
          "id": "ch03.eli_first.l11"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли прикрыла рот ладонью.",
          "id": "ch03.eli_first.l12"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ой. Ой, прости, малыш. Господи, какой же он хорошенький!",
          "id": "ch03.eli_first.l13"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Девушка опустилась на пол и заглянула под кровать.",
          "id": "ch03.eli_first.l14"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Привет! Я Эли. Выходи, я больше не буду кричать.",
          "id": "ch03.eli_first.l15"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок только моргнул.",
          "id": "ch03.eli_first.l16"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Джервис, ОТКУДА?",
          "id": "ch03.eli_first.l17"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Собирал морозник для Сеса. Нашёл следы, а за ними — поляну и какую-то арку.",
          "id": "ch03.eli_first.l18"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Я один раз попросила его принести мне что-нибудь из теплицы. Мне принесли листик. Ты сходил за цветами и вернулся с животным.",
          "id": "ch03.eli_first.l19"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты рассказал ей всё, что видел, и протянул блокнот.",
          "id": "ch03.eli_first.l20"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли взяла его обеими руками, наклонила голову вправо, потом влево. Наконец перевернула блокнот.",
          "id": "ch03.eli_first.l21"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Он вообще-то правильно лежал.",
          "id": "ch03.eli_first.l22"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Знаю я!",
          "id": "ch03.eli_first.l23"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она вновь развернула его к себе.",
          "id": "ch03.eli_first.l24"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Так. Вот это Жизнь. Это Свет. А вверху… Связь. Знакомые символы.",
          "id": "ch03.eli_first.l25"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ты и это знаешь?",
          "id": "ch03.eli_first.l26"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "А ты думал, я только в пледе лежать умею?",
          "id": "ch03.eli_first.l27"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она ткнула пальцем в строчки вдоль арки.",
          "id": "ch03.eli_first.l28"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Вот надписи я тебе на глаз не переведу. У меня есть подозрения, но не хочется ошибиться. В библиотеке есть справочник. Мы можем всё сверить.",
          "id": "ch03.eli_first.l29",
          "choices": [
            {
              "id": "Пойдём_вместе",
              "text": "Пойдём вместе.",
              "next": "ch03.eli_choice1",
              "effects": [
                {
                  "set": "decisions.consult_eli",
                  "value": 1
                }
              ]
            },
            {
              "id": "Я_сам_схожу__спасибо",
              "text": "Я сам схожу, спасибо.",
              "next": "ch03.eli_choice2",
              "effects": [
                {
                  "set": "decisions.consult_eli",
                  "value": 2
                }
              ]
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "background": "bedroom_day"
    },
    "ch03.eli_choice1": {
      "id": "ch03.eli_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Отлично! Только сначала я попрощаюсь с этим маленьким чудом.",
          "id": "ch03.eli_choice1.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли снова заглянула под кровать.",
          "id": "ch03.eli_choice1.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сиди тут, пожалуйста. Мы скоро вернёмся.",
          "id": "ch03.eli_choice1.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни. Вместе с Элейн вы отправились в библиотеку.",
          "id": "ch03.eli_choice1.l04",
          "background": "corridor_day"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch04.intro",
      "background": "bedroom_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "knowledge",
          "value": "light"
        },
        {
          "add": "knowledge",
          "value": "bond"
        },
        {
          "set": "flags.eli_with_library",
          "value": true
        }
      ]
    },
    "ch03.eli_choice2": {
      "id": "ch03.eli_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Хорошо. Только перепроверь всё, ладно? И не забудь узнать, чем его кормить.",
          "id": "ch03.eli_choice2.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Девушка поднялась и, прежде чем выйти, ещё раз оглянулась на кровать.",
          "id": "ch03.eli_choice2.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Вот же мне теперь весь день хотелось его потискать…",
          "id": "ch03.eli_choice2.l03"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.eli_common",
      "background": "bedroom_day"
    },
    "ch03.eli_common": {
      "id": "ch03.eli_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты проводил Элейн и вернулся к малышу.",
          "id": "ch03.eli_common.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "knowledge",
          "value": "light"
        },
        {
          "add": "knowledge",
          "value": "bond"
        }
      ]
    },
    "ch03.ses_first": {
      "id": "ch03.ses_first",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ты ко мне? Какая приятная традиция.",
          "id": "ch03.ses_first.l01",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Мне нужно кое-что тебе показать.",
          "id": "ch03.ses_first.l02",
          "background": "corridor_day"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, неужели твоя мантия наконец решила со мной познакомиться?",
          "id": "ch03.ses_first.l03",
          "conditions": {
            "eq": [
              "flags.ses_noticed_cloak",
              true
            ]
          },
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Почти.",
          "id": "ch03.ses_first.l04",
          "conditions": {
            "eq": [
              "flags.ses_noticed_cloak",
              true
            ]
          },
          "background": "corridor_day"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Заинтриговал. И где же?",
          "id": "ch03.ses_first.l05",
          "conditions": {
            "not": {
              "eq": [
                "flags.ses_noticed_cloak",
                true
              ]
            }
          },
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "В моей спальне. Это ненадолго.",
          "id": "ch03.ses_first.l06",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио задумчиво посмотрел в сторону теплиц.",
          "id": "ch03.ses_first.l07",
          "background": "corridor_day"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну ладно. Уделю тебе минутку, дорогой.",
          "id": "ch03.ses_first.l08",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вы вместе прошли по коридорам до гостиной Пуффендуя и поднялись в твою спальню. Сес остановился посреди комнаты. Малыш выглянул из-за кровати.",
          "id": "ch03.ses_first.l09"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ох! Да какой красавец!",
          "id": "ch03.ses_first.l10"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он опустился на корточки.",
          "id": "ch03.ses_first.l11"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну здравствуй. Вот кого от меня прятали?",
          "id": "ch03.ses_first.l12"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Так ВОТ кто у тебя там сидел. А я уже почти поверил в живую мантию.",
          "id": "ch03.ses_first.l13",
          "conditions": {
            "eq": [
              "flags.ses_noticed_cloak",
              true
            ]
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ты хоть представляешь, что будет, если его здесь кто-нибудь найдёт?",
          "id": "ch03.ses_first.l14"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "В том-то и дело. Не мог же я оставить его на морозе.",
          "id": "ch03.ses_first.l15"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И где же ты умудрился его раздобыть?",
          "id": "ch03.ses_first.l16"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Возле опушки. Пошёл за твоим морозником, увидел следы…",
          "id": "ch03.ses_first.l17"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты рассказал Сесу о поляне и арке. Тот слушал, всё ещё наблюдая за малышом.",
          "id": "ch03.ses_first.l18"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну ты и хреновый авантюрист, Джервис. Пошёл за тремя цветочками, вернулся с лунтелёнком и загадочной древней аркой.",
          "id": "ch03.ses_first.l19"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Спасибо. Очень помог.",
          "id": "ch03.ses_first.l20"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Всегда пожалуйста.",
          "id": "ch03.ses_first.l21"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты протянул ему блокнот с зарисовками. Сес перевёл взгляд с него на тебя.",
          "id": "ch03.ses_first.l22"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А от меня ты чего хочешь?",
          "id": "ch03.ses_first.l23"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Может, знаешь, что это за символы?",
          "id": "ch03.ses_first.l24"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сес задумчиво нахмурился, провёл пальцем над нарисованной аркой.",
          "id": "ch03.ses_first.l25"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Красиво нарисовано.",
          "id": "ch03.ses_first.l26"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сес.",
          "id": "ch03.ses_first.l27"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Что, серьёзно? Я вообще без понятия. Сходи к Эли. Эли умная.",
          "id": "ch03.ses_first.l28",
          "choices": [
            {
              "id": "Я_передам_ей__что_ты_так_сказал",
              "text": "Я передам ей, что ты так сказал.",
              "next": "ch03.ses_choice1",
              "effects": [
                {
                  "set": "decisions.consult_ses",
                  "value": 1
                }
              ]
            },
            {
              "id": "Ну_хоть_тебе_малыш_понравился",
              "text": "Ну хоть тебе малыш понравился.",
              "next": "ch03.ses_choice2",
              "effects": [
                {
                  "set": "decisions.consult_ses",
                  "value": 2
                }
              ]
            },
            {
              "id": "Ладно__сам_разберусь",
              "text": "Ладно, сам разберусь.",
              "next": "ch03.ses_choice3",
              "effects": [
                {
                  "set": "decisions.consult_ses",
                  "value": 3
                }
              ]
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "background": "bedroom_day"
    },
    "ch03.ses_choice1": {
      "id": "ch03.ses_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Только передай дословно. Я не стесняюсь делать комплименты.",
          "id": "ch03.ses_choice1.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.ses_common",
      "background": "bedroom_day"
    },
    "ch03.ses_choice2": {
      "id": "ch03.ses_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Очень. Но учти, второй раз сегодня животное в теплицы приносить не надо.",
          "id": "ch03.ses_choice2.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.ses_common",
      "background": "bedroom_day"
    },
    "ch03.ses_choice3": {
      "id": "ch03.ses_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Если выяснишь что-нибудь интересное, расскажешь? Теперь мне тоже любопытно.",
          "id": "ch03.ses_choice3.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.ses_common",
      "background": "bedroom_day"
    },
    "ch03.ses_common": {
      "id": "ch03.ses_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сес на прощание помахал лунтелёнку.",
          "id": "ch03.ses_common.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Веди себя прилично, красавчик. С Джервиса пример не бери.",
          "id": "ch03.ses_common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Иди уже в свои теплицы.",
          "id": "ch03.ses_common.l03"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day"
    },
    "ch03.lina_first": {
      "id": "ch03.lina_first",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Джервис? Ты кого-то ищешь?",
          "id": "ch03.lina_first.l01",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Тебя, собственно. У меня возникла небольшая проблема.",
          "id": "ch03.lina_first.l02",
          "background": "corridor_day"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Насколько небольшая?",
          "id": "ch03.lina_first.l03",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Приблизительно настолько.",
          "id": "ch03.lina_first.l04",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты развёл руки, показывая размер.",
          "id": "ch03.lina_first.l05",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина озадаченно посмотрела на тебя.",
          "id": "ch03.lina_first.l06",
          "background": "corridor_day"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Звучит довольно необычно. Пойдём, покажешь мне в своей спальне?",
          "id": "ch03.lina_first.l07",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вы вместе прошли по коридорам до гостиной Пуффендуя и поднялись в твою спальню. Лина заметила малыша и остановилась у двери.",
          "id": "ch03.lina_first.l08"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ой…",
          "id": "ch03.lina_first.l09"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она неожиданно перешла на шёпот.",
          "id": "ch03.lina_first.l10"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Он не пострадал? Бедняжка. Откуда он здесь?",
          "id": "ch03.lina_first.l11"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Нашёл у арки на опушке. Он замёрз, но вроде бы цел.",
          "id": "ch03.lina_first.l12"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Совсем один?",
          "id": "ch03.lina_first.l13"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да. Всё время смотрел на арку. Как будто ждал, что кто-то оттуда выйдет.",
          "id": "ch03.lina_first.l14"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина присела чуть поодаль, чтобы он сам мог решить, подходить ли ближе.",
          "id": "ch03.lina_first.l15"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Наверное, ему очень страшно. Хорошо, что ты его заметил.",
          "id": "ch03.lina_first.l16"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты показал ей зарисовку. Она внимательно рассмотрела символы.",
          "id": "ch03.lina_first.l17"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Это Жизнь. А вот здесь Свет, над пустым гнездом. Подожди…",
          "id": "ch03.lina_first.l18"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина поднесла блокнот ближе к окну.",
          "id": "ch03.lina_first.l19"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Кажется, тут написано что-то о луне. Остальные слова я не уверена, что разобрала правильно.",
          "id": "ch03.lina_first.l20"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Значит, камень связан с лунным светом?",
          "id": "ch03.lina_first.l21"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Вполне возможно. Но я не стала бы полагаться только на догадку. Лучше свериться со справочником.",
          "id": "ch03.lina_first.l22",
          "choices": [
            {
              "id": "Спасибо__этого_уже_достаточно_для_н",
              "text": "Спасибо, этого уже достаточно для начала.",
              "next": "ch03.lina_choice1",
              "effects": [
                {
                  "set": "decisions.consult_lina",
                  "value": 1
                }
              ]
            },
            {
              "id": "Как_думаешь__он_сможет_вернуться_до",
              "text": "Как думаешь, он сможет вернуться домой?",
              "next": "ch03.lina_choice2",
              "effects": [
                {
                  "set": "decisions.consult_lina",
                  "value": 2
                }
              ]
            },
            {
              "id": "Карамелька_бы_его_не_испугалась",
              "text": "Карамелька бы его не испугалась?",
              "next": "ch03.lina_choice3",
              "effects": [
                {
                  "set": "decisions.consult_lina",
                  "value": 3
                }
              ]
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "background": "bedroom_day"
    },
    "ch03.lina_choice1": {
      "id": "ch03.lina_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Не за что. Если узнаешь, что было за аркой, мне будет интересно послушать.",
          "id": "ch03.lina_choice1.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.lina_common",
      "background": "bedroom_day"
    },
    "ch03.lina_choice2": {
      "id": "ch03.lina_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина взглянула на малыша.",
          "id": "ch03.lina_choice2.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Надеюсь. Я думаю, ты сделаешь всё возможное, чтобы ему помочь.",
          "id": "ch03.lina_choice2.l02"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.lina_common",
      "background": "bedroom_day"
    },
    "ch03.lina_choice3": {
      "id": "ch03.lina_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Скорее уж он бы испугался Карамельку. Она бесстрашная, особенно если речь идёт о попытке сбежать.",
          "id": "ch03.lina_choice3.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.lina_common",
      "background": "bedroom_day"
    },
    "ch03.lina_common": {
      "id": "ch03.lina_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина улыбнулась.",
          "id": "ch03.lina_common.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Я пойду. Не хочу тревожить его лишним присутствием. Джервис, если нужно будет ещё что-нибудь посмотреть, найди меня в коридоре.",
          "id": "ch03.lina_common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Хорошо. Спасибо, Лина.",
          "id": "ch03.lina_common.l03"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "bedroom_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "knowledge",
          "value": "light"
        }
      ]
    },
    "ch03.adi_extra": {
      "id": "ch03.adi_extra",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ади, смотри, можешь что-нибудь сказать про этот рисунок?",
          "id": "ch03.adi_extra.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "А где ты это нашёл?",
          "id": "ch03.adi_extra.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Недалеко от леса. Пытаюсь понять, что это.",
          "id": "ch03.adi_extra.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ну, вот Жизнь. Остальное без справочника я не рискну угадывать. Похоже на какой-то проход с условиями открытия.",
          "id": "ch03.adi_extra.l04"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Уже неплохо.",
          "id": "ch03.adi_extra.l05"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Попробуй Эли или библиотеку. И не лезь туда, пока не поймёшь, что за чары.",
          "id": "ch03.adi_extra.l06"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "corridor_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        }
      ]
    },
    "ch03.eli_extra": {
      "id": "ch03.eli_extra",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Эли, это тебе о чём-нибудь говорит?",
          "id": "ch03.eli_extra.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли внимательно вгляделась в блокнот.",
          "id": "ch03.eli_extra.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "О! Жизнь, Свет и Связь. А надписи… нет, так я их не переведу. Где-то в библиотеке был нужный справочник.",
          "id": "ch03.eli_extra.l03"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Уже знаешь, где искать?",
          "id": "ch03.eli_extra.l04"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Приблизительно. Если Иззи не переставила мысленно всю библиотеку по своему новому плану.",
          "id": "ch03.eli_extra.l05"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Хочешь, сходим вместе?",
          "id": "ch03.eli_extra.l06",
          "choices": [
            {
              "id": "Пойдём_вместе",
              "text": "Пойдём вместе.",
              "next": "ch04.intro",
              "effects": [
                {
                  "set": "flags.eli_with_library",
                  "value": true
                }
              ]
            },
            {
              "id": "Я_сам_схожу",
              "text": "Я сам схожу.",
              "next": "ch03.consult_hub"
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "corridor_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "knowledge",
          "value": "light"
        },
        {
          "add": "knowledge",
          "value": "bond"
        }
      ]
    },
    "ch03.ses_extra": {
      "id": "ch03.ses_extra",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сес, посмотри. Ты случайно не знаешь, что это?",
          "id": "ch03.ses_extra.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Джервис, это очень красивый блокнот.",
          "id": "ch03.ses_extra.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "А символы?",
          "id": "ch03.ses_extra.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио покачал головой.",
          "id": "ch03.ses_extra.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Понятия не имею. Сходи к Эли. Эли умная — если уж она не знает, то я тем более.",
          "id": "ch03.ses_extra.l05"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "corridor_day"
    },
    "ch03.lina_extra": {
      "id": "ch03.lina_extra",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Лина, можешь взглянуть на эти знаки?",
          "id": "ch03.lina_extra.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Да, конечно. Жизнь и Свет… а рядом со Светом я, кажется, вижу слово «луна». Может быть, здесь речь о каком-то камне.",
          "id": "ch03.lina_extra.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Поищу в справочнике.",
          "id": "ch03.lina_extra.l03"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Хорошая мысль. Надписи стоит перевести полностью, чтобы не ошибиться.",
          "id": "ch03.lina_extra.l04"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "corridor_day",
      "effects": [
        {
          "add": "knowledge",
          "value": "life"
        },
        {
          "add": "knowledge",
          "value": "light"
        }
      ]
    },
    "ch03.handoff_ses": {
      "id": "ch03.handoff_ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио бережно принял собранные цветы, пересчитал их и поместил возле своего пергамента.",
          "id": "ch03.handoff_ses.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, прекрасно! Все три. Спасибо, Джервис. Ты даже не представляешь, сколько времени мне сэкономил.",
          "id": "ch03.handoff_ses.l02",
          "choices": [
            {
              "id": "Не_за_что",
              "text": "Не за что.",
              "next": "ch03.handoff_choice1"
            },
            {
              "id": "Вот_теперь_мне_точно_положен_поцелу",
              "text": "Вот теперь мне точно положен поцелуй.",
              "next": "ch03.handoff_choice2"
            },
            {
              "id": "В_следующий_раз_сам",
              "text": "В следующий раз сам.",
              "next": "ch03.handoff_choice3"
            }
          ]
        }
      ],
      "title": "Маленький секрет",
      "background": "greenhouse_dialogue",
      "effects": [
        {
          "set": "flags.hellebore_delivered",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "helleboreA"
        },
        {
          "remove": "inventory",
          "value": "helleboreB"
        },
        {
          "remove": "inventory",
          "value": "hellebore3"
        }
      ]
    },
    "ch03.handoff_choice1": {
      "id": "ch03.handoff_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Какая скромность. Даже не похвастаешься?",
          "id": "ch03.handoff_choice1.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "greenhouse_dialogue"
    },
    "ch03.handoff_choice2": {
      "id": "ch03.handoff_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, так всё-таки передумал? Иди сюда.",
          "id": "ch03.handoff_choice2.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "greenhouse_dialogue"
    },
    "ch03.handoff_choice3": {
      "id": "ch03.handoff_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "В следующий раз я придумаю ещё более убедительную просьбу.",
          "id": "ch03.handoff_choice3.l01"
        }
      ],
      "title": "Маленький секрет",
      "next": "ch03.consult_hub",
      "background": "greenhouse_dialogue"
    },
    "ch03.adi_first_seek": {
      "id": "ch03.adi_first_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.adi_first_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Аделин."
        },
        {
          "id": "ch03.adi_first_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты встретил Аделин у лестницы — она как раз собиралась идти дальше.",
          "portraitActor": "adi"
        }
      ],
      "next": "ch03.adi_first"
    },
    "ch03.adi_extra_seek": {
      "id": "ch03.adi_extra_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.adi_extra_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Аделин."
        },
        {
          "id": "ch03.adi_extra_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты встретил Аделин у лестницы — она как раз собиралась идти дальше.",
          "portraitActor": "adi"
        }
      ],
      "next": "ch03.adi_extra"
    },
    "ch03.eli_first_seek": {
      "id": "ch03.eli_first_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.eli_first_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Элейн."
        },
        {
          "id": "ch03.eli_first_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты нашёл Элейн в коридоре неподалёку от гостиной. Она остановилась, заметив тебя.",
          "portraitActor": "eli"
        }
      ],
      "next": "ch03.eli_first"
    },
    "ch03.eli_extra_seek": {
      "id": "ch03.eli_extra_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.eli_extra_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Элейн."
        },
        {
          "id": "ch03.eli_extra_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты нашёл Элейн в коридоре неподалёку от гостиной. Она остановилась, заметив тебя.",
          "portraitActor": "eli"
        }
      ],
      "next": "ch03.eli_extra"
    },
    "ch03.ses_first_seek": {
      "id": "ch03.ses_first_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.ses_first_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Сесилио."
        },
        {
          "id": "ch03.ses_first_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На пути к теплицам ты заметил Сесилио. Он остановился, увидев тебя.",
          "portraitActor": "ses"
        }
      ],
      "next": "ch03.ses_first"
    },
    "ch03.ses_extra_seek": {
      "id": "ch03.ses_extra_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.ses_extra_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Сесилио."
        },
        {
          "id": "ch03.ses_extra_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На пути к теплицам ты заметил Сесилио. Он остановился, увидев тебя.",
          "portraitActor": "ses"
        }
      ],
      "next": "ch03.ses_extra"
    },
    "ch03.lina_first_seek": {
      "id": "ch03.lina_first_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.lina_first_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Лину."
        },
        {
          "id": "ch03.lina_first_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В коридоре возле библиотеки ты увидел Лину с книгой в руках.",
          "portraitActor": "lina"
        }
      ],
      "next": "ch03.lina_first"
    },
    "ch03.lina_extra_seek": {
      "id": "ch03.lina_extra_seek",
      "type": "dialogue",
      "title": "Маленький секрет",
      "background": "corridor_day",
      "lines": [
        {
          "id": "ch03.lina_extra_seek.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты тихо прикрыл дверь спальни и отправился искать Лину."
        },
        {
          "id": "ch03.lina_extra_seek.l02",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В коридоре возле библиотеки ты увидел Лину с книгой в руках.",
          "portraitActor": "lina"
        }
      ],
      "next": "ch03.lina_extra"
    }
  }
};
