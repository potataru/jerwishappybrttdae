window.JERVIS.chapters.ch09 = {
  "id": "ch09",
  "title": "Сюрприз",
  "number": "9",
  "start": "ch09.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Сюрприз"
  },
  "scenes": {
    "ch09.intro": {
      "id": "ch09.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Холодный воздух напомнил о том, что за пределами долины всё ещё была зима. Ты на мгновение обернулся на светящуюся арку.",
          "id": "ch09.intro.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ну наконец-то.",
          "id": "ch09.intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты резко повернулся.",
          "id": "ch09.intro.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Чуть поодаль, закутавшись в шарф, стояла Аделин.",
          "id": "ch09.intro.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ты где весь день пропадал?",
          "id": "ch09.intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты удивлённо посмотрел на неё.",
          "id": "ch09.intro.l06"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я?! Это вы все с утра куда-то пропали. Я никого на карте не видел.",
          "id": "ch09.intro.l07"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ади как ни в чём не бывало поправила шарф.",
          "id": "ch09.intro.l08"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ну, были дела.",
          "id": "ch09.intro.l09"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Серьёзно?",
          "id": "ch09.intro.l10"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Да.",
          "id": "ch09.intro.l11"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_gate",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_gate": {
      "id": "ch09.adi_gate",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "…",
          "id": "ch09.adi_gate.l01"
        }
      ],
      "title": "Сюрприз",
      "redirects": [
        {
          "conditions": {
            "eq": [
              "firstHelper",
              "adi"
            ]
          },
          "next": "ch09.adi_knows"
        },
        {
          "conditions": {
            "eq": [
              "flags.extra_adi",
              true
            ]
          },
          "next": "ch09.adi_sketch"
        },
        {
          "next": "ch09.adi_unaware"
        }
      ]
    },
    "ch09.adi_knows": {
      "id": "ch09.adi_knows",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она заметила свет за твоей спиной.",
          "id": "ch09.adi_knows.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Подожди. Ты всё-таки открыл арку?",
          "id": "ch09.adi_knows.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да. Малыш вернулся к семье. Там целый заповедник.",
          "id": "ch09.adi_knows.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин удивлённо посмотрела на проход.",
          "id": "ch09.adi_knows.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Правда?.. Ничего себе.",
          "id": "ch09.adi_knows.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она чуть улыбнулась.",
          "id": "ch09.adi_knows.l06"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Ну, я рада. И за тебя, и за него. Потом расскажешь всё подробно, хорошо?",
          "id": "ch09.adi_knows.l07"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_common",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_sketch": {
      "id": "ch09.adi_sketch",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Это та самая арка с рисунка?",
          "id": "ch09.adi_sketch.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да. Удалось открыть. За ней заповедник.",
          "id": "ch09.adi_sketch.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Надо же. Вот уж точно потом расскажешь, как у тебя это получилось.",
          "id": "ch09.adi_sketch.l03"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_common",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_unaware": {
      "id": "ch09.adi_unaware",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она с интересом покосилась на свет за твоей спиной, но не стала расспрашивать.",
          "id": "ch09.adi_unaware.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "У тебя, судя по всему, тоже насыщенный день.",
          "id": "ch09.adi_unaware.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Даже не представляешь насколько.",
          "id": "ch09.adi_unaware.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Прекрасно. Значит, будет что рассказать.",
          "id": "ch09.adi_unaware.l04"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_common",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_common": {
      "id": "ch09.adi_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин снова посмотрела на тебя.",
          "id": "ch09.adi_common.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Давай, идём. Мне надо кое-куда тебя отвести.",
          "id": "ch09.adi_common.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "И куда?",
          "id": "ch09.adi_common.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Куда надо.",
          "id": "ch09.adi_common.l04",
          "choices": [
            {
              "id": "Вы_все_сегодня_очень_подозрительные",
              "text": "Вы все сегодня очень подозрительные.",
              "next": "ch09.adi_intro_choice1"
            },
            {
              "id": "Если_это_ещё_одна_просьба_кого_нибу",
              "text": "Если это ещё одна просьба кого-нибудь спасти…",
              "next": "ch09.adi_intro_choice2"
            },
            {
              "id": "Ладно__веди",
              "text": "Ладно, веди.",
              "next": "ch09.adi_intro_choice3"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_intro_choice1": {
      "id": "ch09.adi_intro_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Спасибо, мне приятно.",
          "id": "ch09.adi_intro_choice1.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_after",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_intro_choice2": {
      "id": "ch09.adi_intro_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Нет. Хотя, возможно, меня. Я уже замёрзла.",
          "id": "ch09.adi_intro_choice2.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_after",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_intro_choice3": {
      "id": "ch09.adi_intro_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Вот и прекрасно. Только давай быстрее.",
          "id": "ch09.adi_intro_choice3.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.adi_after",
      "background": "hidden_clearing_night"
    },
    "ch09.adi_after": {
      "id": "ch09.adi_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ади развернулась в сторону замка.",
          "id": "ch09.adi_after.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "И никаких дополнительных вопросов. По крайней мере, пока мы не зайдём внутрь.",
          "id": "ch09.adi_after.l02",
          "choices": [
            {
              "id": "Пойти_с_Аделин",
              "text": "Пойти с Аделин.",
              "next": "ch09.party_intro"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "hidden_clearing_night"
    },
    "ch09.party_intro": {
      "id": "ch09.party_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин остановилась у двери одного из помещений.",
          "id": "ch09.party_intro.l01",
          "background": "corridor_day"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Всё, заходи.",
          "id": "ch09.party_intro.l02",
          "background": "corridor_day"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Может, хотя бы теперь скажешь…",
          "id": "ch09.party_intro.l03",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она открыла дверь.",
          "id": "ch09.party_intro.l04",
          "background": "corridor_day"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Тёплый свет, разноцветные украшения, стол с угощением — и все знакомые лица, которых ты не мог найти весь день.",
          "id": "ch09.party_intro.l05"
        },
        {
          "speaker": "everyone",
          "emotion": "neutral",
          "text": "С ДНЁМ РОЖДЕНИЯ!",
          "id": "ch09.party_intro.l06"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "УРА! Наконец-то!",
          "id": "ch09.party_intro.l07"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Мы думали, что уже состаримся, пока ты придёшь!",
          "id": "ch09.party_intro.l08"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Мой дорогой именинник!",
          "id": "ch09.party_intro.l09"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио распахнул руки.",
          "id": "ch09.party_intro.l10"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Иди ко мне, сегодня тебя даже никто не осудит.",
          "id": "ch09.party_intro.l11"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сес, дай человеку хотя бы мантию снять!",
          "id": "ch09.party_intro.l12"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "И пройти. Вы все в дверях стоите.",
          "id": "ch09.party_intro.l13"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ади, кстати, мы так вчера и не договорили…",
          "id": "ch09.party_intro.l14"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "У нас сегодня день рождения Джервиса. Вот его и обсуждай.",
          "id": "ch09.party_intro.l15"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Так, кажется, теперь можно поздравлять именинника!",
          "id": "ch09.party_intro.l16"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "А чем мы, по-твоему, занимаемся?",
          "id": "ch09.party_intro.l17"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Джервис, с днём рождения! Мы очень надеемся, что тебе понравится.",
          "id": "ch09.party_intro.l18"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она улыбнулась и указала на украшения.",
          "id": "ch09.party_intro.l19"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Так вы весь день были здесь?",
          "id": "ch09.party_intro.l20"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ну, не буквально весь. Пришлось ещё тебя искать.",
          "id": "ch09.party_intro.l21"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Да. В основном.",
          "id": "ch09.party_intro.l22"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Я даже сегодня в пледе почти не сидела. Представляешь масштаб моей жертвы?",
          "id": "ch09.party_intro.l23",
          "choices": [
            {
              "id": "Я_думал__вы_про_меня_забыли",
              "text": "Я думал, вы про меня забыли.",
              "next": "ch09.party_choice1"
            },
            {
              "id": "Так_вот_зачем_было_прятаться",
              "text": "Так вот зачем было прятаться.",
              "next": "ch09.party_choice2"
            },
            {
              "id": "Спасибо__ребята",
              "text": "Спасибо, ребята.",
              "next": "ch09.party_choice3"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening",
      "enterEffects": [
        {
          "set": "flags.party_started",
          "value": true
        }
      ]
    },
    "ch09.party_choice1": {
      "id": "ch09.party_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эли тут же возмущённо посмотрела на тебя.",
          "id": "ch09.party_choice1.l01"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ну ты что!",
          "id": "ch09.party_choice1.l02"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ни за что! Просто хотели, чтобы всё получилось сюрпризом.",
          "id": "ch09.party_choice1.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Красноречивый сюрприз получился, да. Тебя потом ещё и искать пришлось.",
          "id": "ch09.party_choice1.l04"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_after",
      "background": "birthday_room_evening"
    },
    "ch09.party_choice2": {
      "id": "ch09.party_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "У нас был замечательный план. Правда, пришлось немножко его перестроить.",
          "id": "ch09.party_choice2.l01"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Немножко?!",
          "id": "ch09.party_choice2.l02"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Главное, что получилось!",
          "id": "ch09.party_choice2.l03"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_after",
      "background": "birthday_room_evening"
    },
    "ch09.party_choice3": {
      "id": "ch09.party_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Не за что. Мы рады, что ты здесь.",
          "id": "ch09.party_choice3.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Сейчас, кажется, у меня слезинка навернулась.",
          "id": "ch09.party_choice3.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Не драматизируй.",
          "id": "ch09.party_choice3.l03"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_after",
      "background": "birthday_room_evening"
    },
    "ch09.party_after": {
      "id": "ch09.party_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ну всё, хватит стоять в дверях. У нас тут праздник вообще-то!",
          "id": "ch09.party_after.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Да, иди посмотри, сколько всего мы приготовили.",
          "id": "ch09.party_after.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "И никуда больше сегодня не убегай. Пожалуйста.",
          "id": "ch09.party_after.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Или убегай исключительно вместе со мной.",
          "id": "ch09.party_after.l04"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "СЕС.",
          "id": "ch09.party_after.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Все засмеялись.",
          "id": "ch09.party_after.l06"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_evening"
    },
    "ch09.party_hub": {
      "id": "ch09.party_hub",
      "type": "hub",
      "title": "Сюрприз",
      "text": "Друзья рядом. Можно поговорить с каждым или подойти к торту.",
      "actions": [
        {
          "id": "Подойти_к_торту",
          "text": "Подойти к торту.",
          "next": "ch09.cake_intro",
          "conditions": {
            "not": {
              "eq": [
                "flags.candles_out",
                true
              ]
            }
          }
        },
        {
          "id": "Посмотреть_праздничное_фото",
          "text": "Сделать праздничное фото.",
          "next": "ch09.photo",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.candles_out",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.photo_seen",
                    true
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "Завершить_историю",
          "text": "Завершить историю.",
          "next": "ch09.photo",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.candles_out",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.photo_seen",
                    true
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "Завершить_историю",
          "text": "Завершить историю.",
          "next": "ch09.credits",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.candles_out",
                  true
                ]
              },
              {
                "eq": [
                  "flags.photo_seen",
                  true
                ]
              }
            ]
          }
        },
        {
          "id": "Поговорить__Ретея_Хьюз",
          "text": "Поговорить: Ретея Хьюз",
          "next": "ch09.talk_thea",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_thea",
                true
              ]
            }
          }
        },
        {
          "id": "Поговорить__Изабелла_Моррей",
          "text": "Поговорить: Изабелла Моррей",
          "next": "ch09.talk_izzy",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_izzy",
                true
              ]
            }
          }
        },
        {
          "id": "Поговорить__Аделин_Эйвери",
          "text": "Поговорить: Аделин Эйвери",
          "next": "ch09.talk_adi",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_adi",
                true
              ]
            }
          }
        },
        {
          "id": "Ещё_раз_поговорить__Аделин_Эйвери",
          "text": "Ещё раз поговорить: Аделин Эйвери",
          "next": "ch09.repeat_adi",
          "conditions": {
            "eq": [
              "flags.party_talk_adi",
              true
            ]
          }
        },
        {
          "id": "Поговорить__Элейн_Тодд",
          "text": "Поговорить: Элейн Тодд",
          "next": "ch09.talk_eli",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_eli",
                true
              ]
            }
          }
        },
        {
          "id": "Ещё_раз_поговорить__Элейн_Тодд",
          "text": "Ещё раз поговорить: Элейн Тодд",
          "next": "ch09.repeat_eli",
          "conditions": {
            "eq": [
              "flags.party_talk_eli",
              true
            ]
          }
        },
        {
          "id": "Поговорить__Сесилио_Пирас",
          "text": "Поговорить: Сесилио Пирас",
          "next": "ch09.talk_ses",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_ses",
                true
              ]
            }
          }
        },
        {
          "id": "Ещё_раз_поговорить__Сесилио_Пирас",
          "text": "Ещё раз поговорить: Сесилио Пирас",
          "next": "ch09.repeat_ses",
          "conditions": {
            "eq": [
              "flags.party_talk_ses",
              true
            ]
          }
        },
        {
          "id": "Поговорить__Лина_Скотт",
          "text": "Поговорить: Лина Скотт",
          "next": "ch09.talk_lina",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_lina",
                true
              ]
            }
          }
        },
        {
          "id": "Ещё_раз_поговорить__Лина_Скотт",
          "text": "Ещё раз поговорить: Лина Скотт",
          "next": "ch09.repeat_lina",
          "conditions": {
            "eq": [
              "flags.party_talk_lina",
              true
            ]
          }
        },
        {
          "id": "Поговорить__Венди_Гренуй",
          "text": "Поговорить: Венди Гренуй",
          "next": "ch09.talk_wendy",
          "conditions": {
            "not": {
              "eq": [
                "flags.party_talk_wendy",
                true
              ]
            }
          }
        },
        {
          "id": "Ещё_раз_поговорить__Венди_Гренуй",
          "text": "Ещё раз поговорить: Венди Гренуй",
          "next": "ch09.repeat_wendy",
          "conditions": {
            "eq": [
              "flags.party_talk_wendy",
              true
            ]
          }
        }
      ],
      "background": "birthday_room_evening"
    },
    "ch09.talk_adi": {
      "id": "ch09.talk_adi",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин стояла чуть в стороне от самой шумной части компании и наконец выглядела так, будто отогрелась.",
          "id": "ch09.talk_adi.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ади.",
          "id": "ch09.talk_adi.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "М?",
          "id": "ch09.talk_adi.l03"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Серьёзно, как вы меня нашли?",
          "id": "ch09.talk_adi.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Я бы хотела сказать, что всё было под контролем. Но нет. Ты исчез, Эли уже собиралась идти в лес, а Сес предложил искать тебя по всему замку. В итоге я пошла сама.",
          "id": "ch09.talk_adi.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она хмыкнула.",
          "id": "ch09.talk_adi.l06"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "С днём рождения, Джервис. Желаю тебе, чтобы эти твои приключения заканчивались хорошо. И чтобы у тебя хватало нервов на окружающих.",
          "id": "ch09.talk_adi.l07"
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_dialogue_evening",
      "next": "ch09.talk_adi_choice"
    },
    "ch09.adi_choice1": {
      "id": "ch09.adi_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Вот именно эта фраза меня и беспокоит.",
          "id": "ch09.adi_choice1.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_adi_after",
      "background": "birthday_room_evening"
    },
    "ch09.adi_choice2": {
      "id": "ch09.adi_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин улыбнулась.",
          "id": "ch09.adi_choice2.l01"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Взаимно.",
          "id": "ch09.adi_choice2.l02"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_adi_after",
      "background": "birthday_room_evening"
    },
    "ch09.talk_adi_choice": {
      "id": "ch09.talk_adi_choice",
      "type": "hub",
      "title": "Сюрприз",
      "text": "",
      "actions": [
        {
          "id": "Ты_можешь_не_волноваться_обо_мне",
          "text": "Ты можешь не волноваться обо мне.",
          "next": "ch09.adi_choice1"
        },
        {
          "id": "Без_тебя_было_бы_скучно",
          "text": "Без тебя было бы скучно.",
          "next": "ch09.adi_choice2"
        }
      ],
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_adi_after": {
      "id": "ch09.talk_adi_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "А если серьёзно, не пропадай в одиночку, ладно? Радуйся, отдыхай и делай то, что тебе интересно. Только иногда вообще отдыхай.",
          "id": "ch09.talk_adi_after.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "От тебя это особенно интересно слышать.",
          "id": "ch09.talk_adi_after.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Аделин несколько секунд молча смотрела на тебя.",
          "id": "ch09.talk_adi_after.l03"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Иди уже.",
          "id": "ch09.talk_adi_after.l04"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "И не вздумай сегодня опять заводить разговор о моей свадьбе. Это твой день, воспользуйся ситуацией.",
          "id": "ch09.talk_adi_after.l05",
          "conditions": {
            "eq": [
              "decisions.group_b",
              "1"
            ]
          }
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_adi",
          "value": true
        }
      ]
    },
    "ch09.repeat_adi": {
      "id": "ch09.repeat_adi",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Что ещё? Иди празднуй. Я никуда не денусь.",
          "id": "ch09.repeat_adi.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_eli": {
      "id": "ch09.talk_eli",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Джервис! Ну наконец-то до меня добрался.",
          "id": "ch09.talk_eli.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она улыбнулась так широко, что сразу захотелось улыбнуться в ответ.",
          "id": "ch09.talk_eli.l02"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "С днём рождения, вредный и саркастичный! Не знаю как сложилась бы моя жизнь в хоге без твоего чувства юмора, твоих историй и, конечно же, твоей поддержки.",
          "id": "ch09.talk_eli.l03.g1"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Хотела бы тебе пожелать не терять того задора, интереса к жизни, мотивации, что ты нам всем даешь. Да, в некоторых моментах ты даже можешь поворчать, но искренне ценно, как ты желаешь всем нам только лучшего!",
          "id": "ch09.talk_eli.l03.g2"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Что, в свою очередь, я хотела бы пожелать и тебе: только лучшего, только самого-самого, только вперед! А мы всегда поддержим любую твою идею, затею, авантюру.",
          "id": "ch09.talk_eli.l03.g3"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "И помни, ты самый крутецкий ахах\nЛюблю-обнимаю!!! ❤️",
          "id": "ch09.talk_eli.l03.g4"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Кстати, как маленький красавчик?",
          "id": "ch09.talk_eli.l04",
          "conditions": {
            "eq": [
              "firstHelper",
              "eli"
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вернулся домой. Там его семья.",
          "id": "ch09.talk_eli.l05",
          "conditions": {
            "eq": [
              "firstHelper",
              "eli"
            ]
          }
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "А-а! Серьёзно?! Как же здорово! Вот, отличный подарок ему и тебе.",
          "id": "ch09.talk_eli.l06",
          "conditions": {
            "eq": [
              "firstHelper",
              "eli"
            ]
          }
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_dialogue_evening",
      "next": "ch09.talk_eli_choice",
      "legacyLineMap": [
        0,
        1,
        2,
        6,
        7,
        8
      ]
    },
    "ch09.eli_choice1": {
      "id": "ch09.eli_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сначала в пледе, потом приключения! Это называется правильно расставлять приоритеты.",
          "id": "ch09.eli_choice1.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_eli_after",
      "background": "birthday_room_evening"
    },
    "ch09.eli_choice2": {
      "id": "ch09.eli_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Да не за что. Правда, очень рада, что мы здесь все вместе.",
          "id": "ch09.eli_choice2.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_eli_after",
      "background": "birthday_room_evening"
    },
    "ch09.talk_eli_choice": {
      "id": "ch09.talk_eli_choice",
      "type": "hub",
      "title": "Сюрприз",
      "text": "",
      "actions": [
        {
          "id": "А_как_насчёт_приключений_в_пледе",
          "text": "А как насчёт приключений в пледе?",
          "next": "ch09.eli_choice1"
        },
        {
          "id": "Спасибо__Эли",
          "text": "Спасибо, Эли.",
          "next": "ch09.eli_choice2"
        }
      ],
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_eli_after": {
      "id": "ch09.talk_eli_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Ну, всё. Если сегодня будешь грустить, я лично приду и заставлю тебя съесть кусок торта. Или два.",
          "id": "ch09.talk_eli_after.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_eli",
          "value": true
        }
      ]
    },
    "ch09.repeat_eli": {
      "id": "ch09.repeat_eli",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сладкое уже видел? Только не оставляй всё Сесу. Он ненасытный.",
          "id": "ch09.repeat_eli.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_ses": {
      "id": "ch09.talk_ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Именинник! Наконец-то я могу поздравить тебя лично, а то делить твоё внимание со всеми просто невыносимо.",
          "id": "ch09.talk_ses.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Как ты только пережил?",
          "id": "ch09.talk_ses.l02"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "С трудом, дорогой.",
          "id": "ch09.talk_ses.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он рассмеялся.",
          "id": "ch09.talk_ses.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "С днем рождения, мелкий!\nС самого первого дня я увидел в тебе эту искру, сквозь текст и аватарку кудрявого мальчишки в твоем профиле. Я почувствовал, что ты свой слон: справедливый, честный, обладающий прекрасным чувством юмора и добрым сердцем!",
          "id": "ch09.talk_ses.l05.g1"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "В этот день я желаю тебе оставаться таким, какой ты есть, не смотря на то, что происходит вокруг. Я желаю тебе быть счастливым даже тогда, когда другие не могут найти лучик света в непроглядной тьме!",
          "id": "ch09.talk_ses.l05.g2"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А так - же желаю тебе помнить, что в случае чего, твои товарищи из Хогвартса всегда придут на помощь, хоть словом, хоть делом!\nЗдоровья тебе и сил, для будущих начинаний! Schiaffo!",
          "id": "ch09.talk_ses.l05.g3"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну, рассказывай. Как там наш маленький красавец?",
          "id": "ch09.talk_ses.l06",
          "conditions": {
            "eq": [
              "firstHelper",
              "ses"
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "У себя дома, с семьёй.",
          "id": "ch09.talk_ses.l07",
          "conditions": {
            "eq": [
              "firstHelper",
              "ses"
            ]
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну вот, молодец. А вчера я подумал, что скоро у тебя в комнате будет целый зверинец.",
          "id": "ch09.talk_ses.l08",
          "conditions": {
            "eq": [
              "firstHelper",
              "ses"
            ]
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И это, кстати, не потому, что ты принёс мне морозник. Хотя я до сих пор очень благодарен.",
          "id": "ch09.talk_ses.l09",
          "conditions": {
            "eq": [
              "flags.hellebore_delivered",
              true
            ]
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И не думай сегодня о моём морознике. Сегодня работа отменяется.",
          "id": "ch09.talk_ses.l10",
          "conditions": {
            "not": {
              "eq": [
                "flags.hellebore_delivered",
                true
              ]
            }
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Кстати, твой вчерашний секрет больше не шевелится под мантией?",
          "id": "ch09.talk_ses.l11",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.ses_noticed_cloak",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "ses"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Всё в порядке.",
          "id": "ch09.talk_ses.l12",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.ses_noticed_cloak",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "ses"
                  ]
                }
              }
            ]
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ладно. Не буду допытываться.",
          "id": "ch09.talk_ses.l13",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.ses_noticed_cloak",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "firstHelper",
                    "ses"
                  ]
                }
              }
            ]
          }
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_dialogue_evening",
      "next": "ch09.talk_ses_choice",
      "legacyLineMap": [
        0,
        1,
        2,
        3,
        4,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14
      ]
    },
    "ch09.ses_choice1": {
      "id": "ch09.ses_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Я вообще полон сюрпризов. Неужели ты ещё не заметил?",
          "id": "ch09.ses_choice1.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_ses_after",
      "background": "birthday_room_evening"
    },
    "ch09.ses_choice2": {
      "id": "ch09.ses_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О! Слышали все? Так и запишем: Джервис Уоттс добровольно попросил объятия.",
          "id": "ch09.ses_choice2.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио обнял тебя.",
          "id": "ch09.ses_choice2.l02"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_ses_after",
      "background": "birthday_room_evening"
    },
    "ch09.ses_choice3": {
      "id": "ch09.ses_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Всегда пожалуйста, мой дорогой.",
          "id": "ch09.ses_choice3.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_ses_after",
      "background": "birthday_room_evening"
    },
    "ch09.talk_ses_choice": {
      "id": "ch09.talk_ses_choice",
      "type": "hub",
      "title": "Сюрприз",
      "text": "",
      "actions": [
        {
          "id": "Ну_вот__и_без_шуток_умеешь",
          "text": "Ну вот, и без шуток умеешь.",
          "next": "ch09.ses_choice1"
        },
        {
          "id": "Принимаю_поздравления__И_объятия",
          "text": "Принимаю поздравления. И объятия.",
          "next": "ch09.ses_choice2"
        },
        {
          "id": "Спасибо__Сес",
          "text": "Спасибо, Сес.",
          "next": "ch09.ses_choice3"
        }
      ],
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_ses_after": {
      "id": "ch09.talk_ses_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А теперь иди, пока тебя не начали у меня отбирать. Наслаждайся праздником.",
          "id": "ch09.talk_ses_after.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_ses",
          "value": true
        }
      ]
    },
    "ch09.repeat_ses": {
      "id": "ch09.repeat_ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Соскучился? Ну, вполне понимаю.",
          "id": "ch09.repeat_ses.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_lina": {
      "id": "ch09.talk_lina",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Джервис, с днём рождения.",
          "id": "ch09.talk_lina.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Она тепло улыбнулась.",
          "id": "ch09.talk_lina.l02"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Джер, поздравляю тебя с днём рождения!!\nНе верится, что мы знакомы уже целый год, а дальше только больше.",
          "id": "ch09.talk_lina.l03.g1"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Хочу отдельно отметить, что мне очень нравятся твои шутки (да, да), нравится твой сарказм и я вижу тебя тем, кто всегда подумает, прежде чем соглашаться на какие-то спонтанные идеи.",
          "id": "ch09.talk_lina.l03.g2"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Оставайся таким же смешным, таким же интересным и просто моим другом! С днём рождения 💜",
          "id": "ch09.talk_lina.l03.g3"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Спасибо, Лина.",
          "id": "ch09.talk_lina.l04"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Знаешь, мне кажется, что иногда самые хорошие вещи происходят тогда, когда мы их совсем не планируем.",
          "id": "ch09.talk_lina.l05"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Я весь день думала о малыше. Надеюсь, у него теперь всё хорошо?",
          "id": "ch09.talk_lina.l06",
          "conditions": {
            "eq": [
              "firstHelper",
              "lina"
            ]
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да, я нашёл его семью.",
          "id": "ch09.talk_lina.l07",
          "conditions": {
            "eq": [
              "firstHelper",
              "lina"
            ]
          }
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина заметно обрадовалась.",
          "id": "ch09.talk_lina.l08",
          "conditions": {
            "eq": [
              "firstHelper",
              "lina"
            ]
          }
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Как замечательно. Я очень рада.",
          "id": "ch09.talk_lina.l09",
          "conditions": {
            "eq": [
              "firstHelper",
              "lina"
            ]
          }
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_dialogue_evening",
      "next": "ch09.talk_lina_choice",
      "legacyLineMap": [
        0,
        1,
        2,
        5,
        6,
        7,
        8,
        9,
        10
      ]
    },
    "ch09.lina_choice1": {
      "id": "ch09.lina_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Тогда пусть их станет больше.",
          "id": "ch09.lina_choice1.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_lina_after",
      "background": "birthday_room_evening"
    },
    "ch09.lina_choice2": {
      "id": "ch09.lina_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина тихо рассмеялась.",
          "id": "ch09.lina_choice2.l01"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Думаю, она найдёт для этого свободное окошко.",
          "id": "ch09.lina_choice2.l02"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.talk_lina_after",
      "background": "birthday_room_evening"
    },
    "ch09.talk_lina_choice": {
      "id": "ch09.talk_lina_choice",
      "type": "hub",
      "title": "Сюрприз",
      "text": "",
      "actions": [
        {
          "id": "Спасибо__Сегодня_у_меня_как_раз_так",
          "text": "Спасибо. Сегодня у меня как раз такой день.",
          "next": "ch09.lina_choice1"
        },
        {
          "id": "Главное__чтобы_планы_Иззи_это_позво",
          "text": "Главное, чтобы планы Иззи это позволяли.",
          "next": "ch09.lina_choice2"
        }
      ],
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_lina_after": {
      "id": "ch09.talk_lina_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Хорошо, что сегодня мы все здесь. Отдыхай, Джервис.",
          "id": "ch09.talk_lina_after.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_lina",
          "value": true
        }
      ]
    },
    "ch09.repeat_lina": {
      "id": "ch09.repeat_lina",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Надеюсь, тебе всё нравится. Если захочешь, мы ещё посидим вместе.",
          "id": "ch09.repeat_lina.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening"
    },
    "ch09.talk_izzy": {
      "id": "ch09.talk_izzy",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "izzy",
          "emotion": "smile",
          "text": "С днём рождения, Джер!  Желаю тебе побольше счастливых моментов, приятных неожиданностей, верных людей рядом и исполнения даже самых безумных желаний. Оставайся собой и береги себя! 🎂🎉🎉🍻",
          "id": "ch09.talk_izzy.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_izzy",
          "value": true
        }
      ]
    },
    "ch09.izzy_choice1": {
      "id": "ch09.izzy_choice1",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.izzy_choice1.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.izzy_choice2": {
      "id": "ch09.izzy_choice2",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.izzy_choice2.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_izzy_choice": {
      "id": "ch09.talk_izzy_choice",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_izzy_choice.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_izzy_after": {
      "id": "ch09.talk_izzy_after",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_izzy_after.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.repeat_izzy": {
      "id": "ch09.repeat_izzy",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.repeat_izzy.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_wendy": {
      "id": "ch09.talk_wendy",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_wendy.l01",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Венди стояла чуть в стороне с тёплой улыбкой и кружкой горячего какао в руках."
        },
        {
          "id": "ch09.talk_wendy.l02",
          "speaker": "wendy",
          "emotion": "smile",
          "text": "С днём рождения, Джервис! Тихих вечеров и весёлых приключений иногда, чтобы совсем не заскучал."
        },
        {
          "id": "ch09.talk_wendy.l03",
          "speaker": "jervis",
          "emotion": "smile",
          "text": "Спасибо, Венди. Звучит как идеальный баланс."
        }
      ],
      "effects": [
        {
          "set": "flags.party_talk_wendy",
          "value": true
        }
      ],
      "next": "ch09.party_hub"
    },
    "ch09.wendy_choice1": {
      "id": "ch09.wendy_choice1",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.wendy_choice1.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.wendy_choice2": {
      "id": "ch09.wendy_choice2",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.wendy_choice2.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_wendy_choice": {
      "id": "ch09.talk_wendy_choice",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_wendy_choice.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_wendy_after": {
      "id": "ch09.talk_wendy_after",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_wendy_after.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.repeat_wendy": {
      "id": "ch09.repeat_wendy",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.repeat_wendy.l01",
          "speaker": "wendy",
          "emotion": "smile",
          "text": "Сегодня точно можно никуда не спешить. Отдыхай, именинник."
        }
      ],
      "next": "ch09.party_hub"
    },
    "ch09.talk_thea": {
      "id": "ch09.talk_thea",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thea",
          "emotion": "smile",
          "text": "Дорогой Джервис!\nПоздравляю тебя с днём рождения и желаю всего самого чудесного, что только можно придумать для того светлого человека, как ты!\nПусть я давно не заглядывал на форум, но всегда вспоминаю тебя с большой теплотой, твои советы, шутки и легендарное пение навсегда останутся в моем сердце, спасибо, что ты есть!",
          "id": "ch09.talk_thea.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.party_hub",
      "background": "birthday_room_dialogue_evening",
      "effects": [
        {
          "set": "flags.party_talk_thea",
          "value": true
        }
      ]
    },
    "ch09.thea_choice1": {
      "id": "ch09.thea_choice1",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.thea_choice1.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.thea_choice2": {
      "id": "ch09.thea_choice2",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.thea_choice2.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_thea_choice": {
      "id": "ch09.talk_thea_choice",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_thea_choice.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.talk_thea_after": {
      "id": "ch09.talk_thea_after",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.talk_thea_after.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.repeat_thea": {
      "id": "ch09.repeat_thea",
      "type": "dialogue",
      "title": "День рождения",
      "background": "birthday_room_evening",
      "lines": [
        {
          "id": "ch09.repeat_thea.return",
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вернулся к друзьям."
        }
      ],
      "next": "ch09.party_hub",
      "redirects": [
        {
          "next": "ch09.party_hub"
        }
      ],
      "legacyRedirect": "ch09.party_hub"
    },
    "ch09.cake_intro": {
      "id": "ch09.cake_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "К этому моменту разговор уже принял совершенно привычный оборот. Кто-то спорил, кто-то смеялся, а кто-то пытался незаметно подтащить к себе тарелку с угощением.",
          "id": "ch09.cake_intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лина заметила, что на столе всё ещё стоял нетронутый торт.",
          "id": "ch09.cake_intro.l02"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Подождите, мы кое-что забыли!",
          "id": "ch09.cake_intro.l03"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "ТОЧНО! Свечки!",
          "id": "ch09.cake_intro.l04"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Именинник, к нам!",
          "id": "ch09.cake_intro.l05"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "А я уже начал беспокоиться, что мы весь вечер будем только смотреть на этот торт.",
          "id": "ch09.cake_intro.l06"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Потерпишь ещё тридцать секунд.",
          "id": "ch09.cake_intro.l07"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Джервис, загадывай желание.",
          "id": "ch09.cake_intro.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Свечи тихо мерцали, отражаясь в глазах друзей. Все наконец-то замолчали и посмотрели на тебя.",
          "id": "ch09.cake_intro.l09"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И самое главное — никому его не говори!",
          "id": "ch09.cake_intro.l10"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты на мгновение задумался.",
          "id": "ch09.cake_intro.l11",
          "choices": [
            {
              "id": "Загадать_желание",
              "text": "Загадать желание.",
              "next": "ch09.wish"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening"
    },
    "ch09.wish": {
      "id": "ch09.wish",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Интересно, чего мне сейчас хочется больше всего?",
          "id": "ch09.wish.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На несколько секунд весь шум праздничной комнаты исчез, оставив только мягкое мерцание свечей.",
          "id": "ch09.wish.l02",
          "choices": [
            {
              "id": "Задуть_свечи",
              "text": "Задуть свечи.",
              "next": "ch09.candles"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening"
    },
    "ch09.candles": {
      "id": "ch09.candles",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Пламя погасло.",
          "id": "ch09.candles.l01"
        },
        {
          "speaker": "everyone",
          "emotion": "neutral",
          "text": "С днём рождения, Джервис!",
          "id": "ch09.candles.l02"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "УРА!",
          "id": "ch09.candles.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Теперь торт можно?",
          "id": "ch09.candles.l04"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Мерлин, ДА.",
          "id": "ch09.candles.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Компания снова рассмеялась.",
          "id": "ch09.candles.l06",
          "choices": [
            {
              "id": "Вернуться_к_празднику",
              "text": "Вернуться к празднику.",
              "next": "ch09.party_hub"
            },
            {
              "id": "Посмотреть_праздничное_фото",
              "text": "Посмотреть праздничное фото.",
              "next": "ch09.photo"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening",
      "effects": [
        {
          "set": "flags.candles_out",
          "value": true
        }
      ]
    },
    "ch09.photo": {
      "id": "ch09.photo",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В какой-то момент вы собрались поближе друг к другу. Лина сдвинулась, освобождая место для Джервиса, Элейн попыталась расставить всех по местам, а Сес уже успел придумать какую-то собственную совершенно необходимую позу.",
          "id": "ch09.photo.l01"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Так, Сес, немного левее! Ади, не прячься!",
          "id": "ch09.photo.l02"
        },
        {
          "speaker": "adi",
          "emotion": "neutral",
          "text": "Я стою нормально.",
          "id": "ch09.photo.l03"
        },
        {
          "speaker": "eli",
          "emotion": "neutral",
          "text": "Сес, не заслоняй Джервиса!",
          "id": "ch09.photo.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Да я его вообще украшаю!",
          "id": "ch09.photo.l05"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Ну всё, улыбнитесь.",
          "id": "ch09.photo.l06"
        },
        {
          "speaker": "lina",
          "emotion": "neutral",
          "text": "Раз, два, три!",
          "id": "ch09.photo.l07"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Короткая светлая вспышка.",
          "id": "ch09.photo.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На мгновение всё замерло: лица друзей, тёплый свет, украшения и тот самый вечер, который, пожалуй, хотелось запомнить.",
          "id": "ch09.photo.l09",
          "choices": [
            {
              "id": "Вернуться_к_празднику",
              "text": "Вернуться к празднику.",
              "next": "ch09.party_hub"
            },
            {
              "id": "Завершить_историю",
              "text": "Завершить историю.",
              "next": "ch09.credits"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening",
      "effects": [
        {
          "set": "flags.photo_seen",
          "value": true
        }
      ]
    },
    "ch09.credits": {
      "id": "ch09.credits",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Джервис, с днём рождения!",
          "id": "ch09.credits.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Иногда удивительное приключение начинается с просьбы собрать три цветка. Спасибо, что нашёл время для малыша, который так далеко ушёл от дома.",
          "id": "ch09.credits.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Пусть впереди будет ещё много хороших историй.",
          "id": "ch09.credits.l03",
          "choices": [
            {
              "id": "Вернуться_в_игру",
              "text": "Вернуться в игру.",
              "next": "ch09.free_hub"
            },
            {
              "id": "Главное_меню",
              "text": "Главное меню.",
              "next": "ch09.free_hub"
            }
          ]
        }
      ],
      "title": "Сюрприз",
      "background": "birthday_room_evening",
      "effects": [
        {
          "set": "flags.credits_seen",
          "value": true
        }
      ]
    },
    "ch09.free_hub": {
      "id": "ch09.free_hub",
      "type": "hub",
      "title": "Сюрприз",
      "text": "После истории можно вернуться к друзьям и в заповедник.",
      "actions": [
        {
          "id": "Вернуться_к_друзьям",
          "text": "Вернуться к друзьям.",
          "next": "ch09.party_hub"
        },
        {
          "id": "Посетить_заповедник",
          "text": "Посетить заповедник.",
          "next": "ch08.sanctuary_hub"
        },
        {
          "id": "Посмотреть_пустую_лежанку",
          "text": "Посмотреть пустую лежанку.",
          "next": "ch09.empty_bedroom"
        },
        {
          "id": "Открыть_титры",
          "text": "Открыть титры.",
          "next": "ch09.credits"
        },
        {
          "id": "Навестить_семью_малыша",
          "text": "Навестить семью малыша.",
          "next": "ch09.free_family"
        },
        {
          "id": "Передать_Сесу_морозник",
          "text": "Передать Сесу морозник.",
          "next": "ch09.free_ses",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.hellebore_delivered",
                    true
                  ]
                }
              },
              {
                "eq": [
                  "flags.flower3",
                  true
                ]
              }
            ]
          },
          "effects": [
            {
              "set": "flags.hellebore_delivered",
              "value": true
            }
          ]
        }
      ],
      "background": "birthday_room_evening",
      "enterEffects": [
        {
          "set": "flags.free_mode",
          "value": true
        }
      ],
      "allowMap": true
    },
    "ch09.empty_bedroom": {
      "id": "ch09.empty_bedroom",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лежанка теперь пустовала. Ты поправил оставленный на ней плед.",
          "id": "ch09.empty_bedroom.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Странно тихо. Зато на этот раз кровать снова полностью моя.",
          "id": "ch09.empty_bedroom.l02"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.free_hub",
      "background": "bedroom_day"
    },
    "ch09.free_family": {
      "id": "ch09.free_family",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш заметил тебя среди деревьев. На мгновение оторвался от своих дел, радостно фыркнул и остался рядом с сородичами.",
          "id": "ch09.free_family.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Хорошо, что нашёл тебя тогда.",
          "id": "ch09.free_family.l02"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.free_hub",
      "background": "sanctuary_day"
    },
    "ch09.free_ses": {
      "id": "ch09.free_ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, мой морозник! Даже после всех приключений не забыл обо мне. Спасибо, дорогой.",
          "id": "ch09.free_ses.l01"
        }
      ],
      "title": "Сюрприз",
      "next": "ch09.free_hub",
      "background": "birthday_room_evening",
      "effects": [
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
    }
  }
};
