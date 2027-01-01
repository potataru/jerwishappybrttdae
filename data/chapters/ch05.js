window.JERVIS.chapters.ch05 = {
  "id": "ch05",
  "title": "Жизнь",
  "number": "5",
  "start": "ch05.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Жизнь"
  },
  "scenes": {
    "ch05.intro": {
      "id": "ch05.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Стёкла теплицы всё ещё были запотевшими. Теперь ты смотрел на ряды незнакомых растений совершенно иначе. Среди них должно было оказаться то самое, которое когда-то росло у арки.",
          "id": "ch05.intro.l01",
          "choices": [
            {
              "id": "Осмотреть_растения",
              "text": "Осмотреть растения.",
              "next": "ch05.plant"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "greenhouse_dialogue"
    },
    "ch05.plant": {
      "id": "ch05.plant",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Среди горшков на нижней полке обнаружилось растение, очень похожее на иллюстрацию из учебника.",
          "id": "ch05.plant.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты достал блокнот и сверил рисунок.",
          "id": "ch05.plant.l02"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Флюкс! Нашёл.",
          "id": "ch05.plant.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Радоваться, однако, оказалось рано. Тонкий стебель едва поднялся над землёй. Сравнив его с иллюстрацией зрелого растения, ты понял, что собирать его ещё нельзя.",
          "id": "ch05.plant.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Нет, он слишком молодой. А когда там следующее полнолуние… С такой скоростью он будет расти до лета.",
          "id": "ch05.plant.l05",
          "choices": [
            {
              "id": "Попросить_Сеса_посмотреть",
              "text": "Попросить Сеса посмотреть.",
              "next": "ch05.ses"
            },
            {
              "id": "Подумать__чем_ускорить_рост",
              "text": "Подумать, чем ускорить рост.",
              "next": "ch05.deduce"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "greenhouse_dialogue",
      "effects": [
        {
          "set": "flags.fluxweed_found",
          "value": true
        },
        {
          "add": "journal",
          "value": "Флюкс найден, но не созрел"
        }
      ]
    },
    "ch05.ses": {
      "id": "ch05.ses",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сес. Тебе случайно не нужен флюкс?",
          "id": "ch05.ses.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Смотря что ты собрался с ним делать.",
          "id": "ch05.ses.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Мне бы зрелый экземпляр. А здесь совсем мелкий.",
          "id": "ch05.ses.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сес подошёл к полке и оглядел горшок.",
          "id": "ch05.ses.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Этот ещё не вырос. Собирать его сейчас бессмысленно.",
          "id": "ch05.ses.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Я уже догадался.",
          "id": "ch05.ses.l06"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Это для того, ну… твоего соседа? Уже что-то выяснил?",
          "id": "ch05.ses.l07",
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
          "text": "Похоже, флюкс поможет открыть тот проход.",
          "id": "ch05.ses.l08",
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
          "text": "Ну тогда не торопись его выдёргивать. Растение нужно живое и зрелое.",
          "id": "ch05.ses.l09",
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
          "text": "Куда тебе так срочно понадобился флюкс?",
          "id": "ch05.ses.l10",
          "conditions": {
            "not": {
              "eq": [
                "firstHelper",
                "ses"
              ]
            }
          }
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Для одного дела. Потом расскажу.",
          "id": "ch05.ses.l11",
          "conditions": {
            "not": {
              "eq": [
                "firstHelper",
                "ses"
              ]
            }
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ты сегодня прямо кладезь загадок. Ладно, посмотрим.",
          "id": "ch05.ses.l12",
          "conditions": {
            "not": {
              "eq": [
                "firstHelper",
                "ses"
              ]
            }
          }
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Поздравляю. Ещё немного, и составишь мне конкуренцию.",
          "id": "ch05.ses.l07",
          "choices": [
            {
              "id": "Продолжить_разговор",
              "text": "Продолжить разговор.",
              "next": "ch05.ses_common"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "greenhouse_dialogue"
    },
    "ch05.ses_common": {
      "id": "ch05.ses_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Можно как-нибудь ускорить его рост?",
          "id": "ch05.ses_common.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Подходящее удобрение, если найдёшь. Только не суй в горшок что попало, а то мне ещё растения от твоих экспериментов откачивать.",
          "id": "ch05.ses_common.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он облегчённо вздохнул и вернулся к своему столу.",
          "id": "ch05.ses_common.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "И не вздумай таскать сюда по одному горшку на каждый вопрос. Хотя… ради тебя, конечно, могу сделать исключение.",
          "id": "ch05.ses_common.l04"
        }
      ],
      "title": "Жизнь",
      "next": "ch05.deduce",
      "background": "greenhouse_dialogue"
    },
    "ch05.deduce": {
      "id": "ch05.deduce",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вспомнил строчку из справочника о лунтелятах. Серебристый помёт ускоряет рост магических растений.",
          "id": "ch05.deduce.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Погодите-ка… У меня же целый лунтелёнок в комнате! Надеюсь, ему самому эта идея понравится.",
          "id": "ch05.deduce.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Впрочем, малыш пока был голоден.",
          "id": "ch05.deduce.l03"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Сначала нужно его накормить. Подходящая смесь ведь есть у меня в комнате.",
          "id": "ch05.deduce.l04"
        }
      ],
      "title": "Жизнь",
      "next": "ch05.bedroom",
      "background": "greenhouse_dialogue",
      "effects": [
        {
          "add": "journal",
          "value": "Удобрение лунтелёнка ускорит рост флюкса; сначала нужен корм"
        }
      ]
    },
    "ch05.bedroom": {
      "id": "ch05.bedroom",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На полке обнаружился пакет с сухой растительной смесью. Ты сверился с записью в блокноте.",
          "id": "ch05.bedroom.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Так… Судя по книге, это должно подойти.",
          "id": "ch05.bedroom.l02",
          "choices": [
            {
              "id": "Взять_корм_с_полки",
              "text": "Взять корм с полки.",
              "next": "ch05.take_food"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "bedroom_day"
    },
    "ch05.take_food": {
      "id": "ch05.take_food",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты снял пакет с полки. Смеси хватит на первое кормление и ещё немного останется.",
          "id": "ch05.take_food.l01",
          "choices": [
            {
              "id": "Покормить_малыша",
              "text": "Покормить малыша.",
              "next": "ch05.feeding"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "bedroom_day",
      "effects": [
        {
          "set": "flags.feed_taken",
          "value": true
        },
        {
          "set": "flags.feed_reserve",
          "value": true
        },
        {
          "add": "inventory",
          "value": "plant_feed"
        }
      ]
    },
    "ch05.feeding": {
      "id": "ch05.feeding",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок уже не прятался так глубоко под кроватью. Заметив пакет с кормом в твоих руках, он высунул голову и внимательно посмотрел на тебя.",
          "id": "ch05.feeding.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Да-да, я про тебя не забыл.",
          "id": "ch05.feeding.l02",
          "choices": [
            {
              "id": "Покормить",
              "text": "Покормить.",
              "next": "ch05.feeding_action"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "bedroom_day"
    },
    "ch05.feeding_action": {
      "id": "ch05.feeding_action",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты насыпал немного смеси в пустую миску, поставил её рядом с водой и отодвинулся, давая малышу подойти самому.",
          "id": "ch05.feeding_action.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он принюхался к корму, осторожно сделал шаг и наконец принялся есть. С каждой секундой он выглядел всё более довольным.",
          "id": "ch05.feeding_action.l02",
          "choices": [
            {
              "id": "Вкусно",
              "text": "Вкусно?",
              "next": "ch05.feeding_choice1"
            },
            {
              "id": "Вот__другое_дело",
              "text": "Вот, другое дело.",
              "next": "ch05.feeding_choice2"
            },
            {
              "id": "Молча_понаблюдать",
              "text": "Молча понаблюдать.",
              "next": "ch05.feeding_choice3"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "bedroom_day",
      "effects": [
        {
          "set": "flags.baby_fed",
          "value": true
        },
        {
          "set": "flags.feed_first_used",
          "value": true
        }
      ]
    },
    "ch05.feeding_choice1": {
      "id": "ch05.feeding_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш на мгновение поднял голову, всё ещё жуя. Судя по тому, как быстро он вернулся к миске, ответ был положительным.",
          "id": "ch05.feeding_choice1.l01"
        }
      ],
      "title": "Жизнь",
      "next": "ch05.feeding_end",
      "background": "bedroom_day"
    },
    "ch05.feeding_choice2": {
      "id": "ch05.feeding_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он умильно шевельнул ушами, будто услышал похвалу.",
          "id": "ch05.feeding_choice2.l01"
        }
      ],
      "title": "Жизнь",
      "next": "ch05.feeding_end",
      "background": "bedroom_day"
    },
    "ch05.feeding_choice3": {
      "id": "ch05.feeding_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты не стал ему мешать. Приятно было видеть, что он наконец перестал дрожать.",
          "id": "ch05.feeding_choice3.l01"
        }
      ],
      "title": "Жизнь",
      "next": "ch05.feeding_end",
      "background": "bedroom_day"
    },
    "ch05.feeding_end": {
      "id": "ch05.feeding_end",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Когда малыш наелся, он немного постоял в растерянности, а затем устроился на импровизированной лежанке.",
          "id": "ch05.feeding_end.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Флюкс пока можно оставить. Надо разобраться с камнем. До ночи ещё есть немного времени.",
          "id": "ch05.feeding_end.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну вот, а теперь спи. Не все же приключения за один день.",
          "id": "ch05.feeding_end.l02",
          "choices": [
            {
              "id": "Разобраться_с_камнем",
              "text": "Разобраться с камнем.",
              "next": "ch06.intro"
            }
          ]
        }
      ],
      "title": "Жизнь",
      "background": "bedroom_day"
    }
  }
};
