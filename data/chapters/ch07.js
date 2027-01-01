window.JERVIS.chapters.ch07 = {
  "id": "ch07",
  "title": "Связь",
  "number": "7",
  "start": "ch07.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Связь"
  },
  "scenes": {
    "ch07.intro": {
      "id": "ch07.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Утро началось с того, что кто-то упёрся тебе носом в щёку.",
          "id": "ch07.intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты приоткрыл глаза.",
          "id": "ch07.intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок с любопытством стоял возле подушки. Заметив, что ты проснулся, он тихонько фыркнул и отступил.",
          "id": "ch07.intro.l03"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Доброе утро и тебе.",
          "id": "ch07.intro.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты потянулся и сел. Сегодня был твой день рождения.",
          "id": "ch07.intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш спрыгнул на ковёр и виновато отступил на шаг. Рядом с его лежанкой лежала аккуратная кучка чего-то подозрительно серебристого — и, увы, совершенно однозначного по происхождению.",
          "id": "ch07.intro.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты пару секунд молча переводил взгляд с серебристого «подарка» на ковре на малыша с самыми невинными глазами на свете.",
          "id": "ch07.intro.l07"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Великолепно. Просто подарок мечты на день рождения — лунтелёнок нагадил прямо у меня в спальне.",
          "id": "ch07.intro.l08"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты уже потянулся за палочкой, чтобы всё убрать, но тут в памяти всплыла строчка из библиотечного справочника: серебристый помёт лунтелят, собранный до рассвета, мгновенно ускоряет рост магических растений.",
          "id": "ch07.intro.l09"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Подожди… Незрелый флюкс в теплице. Если это и правда сработает, я, пожалуй, прощу тебе испорченный ковёр.",
          "id": "ch07.intro.l10",
          "choices": [
            {
              "id": "Собрать_удобрение",
              "text": "Собрать удобрение.",
              "next": "ch07.collect_fertilizer"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "bedroom_day",
      "enterEffects": [
        {
          "set": "day",
          "value": 2
        }
      ]
    },
    "ch07.collect_fertilizer": {
      "id": "ch07.collect_fertilizer",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Пожалуй, у нас с тобой сегодня будет насыщенный день.",
          "id": "ch07.collect_fertilizer.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок уверенно подошёл к твоей ноге и принялся нюхать край мантии.",
          "id": "ch07.collect_fertilizer.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ещё вчера он прятался от тебя под кроватью.",
          "id": "ch07.collect_fertilizer.l03",
          "choices": [
            {
              "id": "Отправиться_в_теплицы",
              "text": "Отправиться в теплицы.",
              "next": "ch07.empty_common"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "bedroom_day",
      "effects": [
        {
          "set": "flags.fertilizer_collected",
          "value": true
        },
        {
          "add": "inventory",
          "value": "mooncalf_fertilizer"
        }
      ]
    },
    "ch07.empty_common": {
      "id": "ch07.empty_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В гостиной привычно потрескивал огонь. Но на этот раз кресло Иззи пустовало, а плед, под которым вчера скрывалась Эли, был аккуратно сложен на спинке дивана.",
          "id": "ch07.empty_common.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты открыл карту.",
          "id": "ch07.empty_common.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ни одного знакомого имени.",
          "id": "ch07.empty_common.l03"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Странно. Может, ещё не встали?",
          "id": "ch07.empty_common.l04"
        }
      ],
      "title": "Связь",
      "background": "common_room_overview",
      "next": "ch07.empty_hub"
    },
    "ch07.empty_hub": {
      "id": "ch07.empty_hub",
      "type": "hub",
      "title": "Связь",
      "text": "На карте нет знакомых имён.",
      "actions": [
        {
          "id": "Стадион",
          "text": "Стадион",
          "next": "ch07.empty_stadium",
          "conditions": {
            "not": {
              "eq": [
                "flags.day2_stadium",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.day2_stadium",
              "value": true
            }
          ]
        },
        {
          "id": "Библиотека",
          "text": "Библиотека",
          "next": "ch07.empty_library",
          "conditions": {
            "not": {
              "eq": [
                "flags.day2_library",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.day2_library",
              "value": true
            }
          ]
        },
        {
          "id": "Коридоры",
          "text": "Коридоры",
          "next": "ch07.empty_corridor",
          "conditions": {
            "not": {
              "eq": [
                "flags.day2_corridor",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.day2_corridor",
              "value": true
            }
          ]
        },
        {
          "id": "Школьный_двор",
          "text": "Школьный двор",
          "next": "ch07.empty_courtyard",
          "conditions": {
            "not": {
              "eq": [
                "flags.day2_courtyard",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.day2_courtyard",
              "value": true
            }
          ]
        },
        {
          "id": "Отправиться_в_теплицы",
          "text": "Отправиться в теплицы.",
          "next": "ch07.greenhouse"
        }
      ],
      "background": "common_room_overview",
      "allowMap": true
    },
    "ch07.empty_stadium": {
      "id": "ch07.empty_stadium",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Даже Ади сегодня не тренируется? Неужели решила всё-таки отдохнуть.",
          "id": "ch07.empty_stadium.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.empty_hub",
      "background": "stadium_overview"
    },
    "ch07.empty_library": {
      "id": "ch07.empty_library",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Ни Лины, ни Иззи. Сегодня явно какой-то странный день.",
          "id": "ch07.empty_library.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.empty_hub",
      "background": "library_overview"
    },
    "ch07.empty_corridor": {
      "id": "ch07.empty_corridor",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Встретить кого-нибудь знакомого, кажется, вообще перестало быть возможным.",
          "id": "ch07.empty_corridor.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.empty_hub",
      "background": "corridor_day"
    },
    "ch07.empty_courtyard": {
      "id": "ch07.empty_courtyard",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Даже Теи со снежками нет. И Венди куда-то пропала.",
          "id": "ch07.empty_courtyard.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.empty_hub",
      "background": "courtyard_overview"
    },
    "ch07.greenhouse": {
      "id": "ch07.greenhouse",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Обычно от Сеса здесь можно было ожидать приветствия ещё до того, как ты успевал закрыть за собой дверь. Сегодня же в теплице было странно тихо.",
          "id": "ch07.greenhouse.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Интересно. В мой день рождения они решили коллективно исчезнуть?",
          "id": "ch07.greenhouse.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты подошёл к полке. К счастью, флюкс никуда не исчез и выглядел почти так же, как вчера.",
          "id": "ch07.greenhouse.l03",
          "choices": [
            {
              "id": "Применить_удобрение_к_флюксу",
              "text": "Применить удобрение к флюксу.",
              "next": "ch07.grow"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "greenhouse_dialogue"
    },
    "ch07.grow": {
      "id": "ch07.grow",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно распределил небольшое количество серебристого удобрения по земле в горшке.",
          "id": "ch07.grow.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Земля едва заметно засветилась. Спустя несколько секунд тонкий стебель начал вытягиваться вверх; листочки раскрылись, расправились и превратились в почти точную копию иллюстрации зрелого растения.",
          "id": "ch07.grow.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ничего себе.",
          "id": "ch07.grow.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты не удержался и снова сверился с учебником.",
          "id": "ch07.grow.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Вот теперь похож. Если бы Сес это видел…",
          "id": "ch07.grow.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты уже потянулся за растением, когда вспомнил надпись:",
          "id": "ch07.grow.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "«Жизнь проходу дарует трава, собранная под полной луной».",
          "id": "ch07.grow.l07"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Точно. Собрать его нужно вечером.",
          "id": "ch07.grow.l08",
          "choices": [
            {
              "id": "Дождаться_вечера",
              "text": "Дождаться вечера.",
              "next": "ch07.moon_greenhouse"
            },
            {
              "id": "Заглянуть_к_малышу",
              "text": "Заглянуть к малышу.",
              "next": "ch07.wait_baby"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "greenhouse_dialogue",
      "effects": [
        {
          "set": "flags.fluxweed_mature",
          "value": true
        },
        {
          "set": "flags.fertilizer_used",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "mooncalf_fertilizer"
        }
      ]
    },
    "ch07.wait_baby": {
      "id": "ch07.wait_baby",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он уже не прятался под кроватью. Завидев тебя, малыш сам подошёл ближе, будто проверяя, не принёс ли ты что-нибудь новое.",
          "id": "ch07.wait_baby.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Твоё удобрение, между прочим, прекрасно сработало. Спасибо.",
          "id": "ch07.wait_baby.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он мягко ткнулся носом в твою ладонь.",
          "id": "ch07.wait_baby.l03"
        }
      ],
      "title": "Связь",
      "next": "ch07.wait_hub",
      "background": "bedroom_day"
    },
    "ch07.wait_hub": {
      "id": "ch07.wait_hub",
      "type": "hub",
      "title": "Связь",
      "text": "До наступления темноты можно побыть рядом с малышом.",
      "actions": [
        {
          "id": "Погладить",
          "text": "Погладить",
          "next": "ch07.wait_pet"
        },
        {
          "id": "Поговорить",
          "text": "Поговорить",
          "next": "ch07.wait_talk"
        },
        {
          "id": "Посидеть_рядом",
          "text": "Посидеть рядом",
          "next": "ch07.wait_sit"
        },
        {
          "id": "Дождаться_вечера",
          "text": "Дождаться вечера",
          "next": "ch07.moon_greenhouse"
        }
      ],
      "background": "bedroom_day"
    },
    "ch07.wait_pet": {
      "id": "ch07.wait_pet",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок даже немного наклонил голову, словно приглашая погладить его ещё. Вчера на такое он бы точно не согласился.",
          "id": "ch07.wait_pet.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.wait_hub",
      "background": "bedroom_day"
    },
    "ch07.wait_talk": {
      "id": "ch07.wait_talk",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Сегодня вечером попробуем найти твой дом. Надеюсь, там тебя ждут.",
          "id": "ch07.wait_talk.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш посмотрел на тебя своими огромными глазами.",
          "id": "ch07.wait_talk.l02"
        }
      ],
      "title": "Связь",
      "next": "ch07.wait_hub",
      "background": "bedroom_day"
    },
    "ch07.wait_sit": {
      "id": "ch07.wait_sit",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты устроился у кровати. В комнате было тепло, и малыш довольно прикрыл глаза.",
          "id": "ch07.wait_sit.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.wait_hub",
      "background": "bedroom_day"
    },
    "ch07.moon_greenhouse": {
      "id": "ch07.moon_greenhouse",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сумерки зимой наступили неожиданно рано. Сквозь стеклянную крышу теплицы уже пробивался лунный свет.",
          "id": "ch07.moon_greenhouse.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Флюкс остался таким же, каким ты оставил его утром. Теперь самое время.",
          "id": "ch07.moon_greenhouse.l02",
          "choices": [
            {
              "id": "Собрать_флюкс",
              "text": "Собрать флюкс.",
              "next": "ch07.take_flux"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "greenhouse_overview_night"
    },
    "ch07.take_flux": {
      "id": "ch07.take_flux",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно собрал зрелое растение и убрал его в сумку. На свету его листья казались чуть серебристыми.",
          "id": "ch07.take_flux.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Есть! И кристалл готов. Осталось вернуться за малышом.",
          "id": "ch07.take_flux.l02",
          "choices": [
            {
              "id": "Вернуться_в_спальню",
              "text": "Вернуться в спальню.",
              "next": "ch07.return_baby"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "greenhouse_overview_night",
      "effects": [
        {
          "set": "flags.fluxweed_taken",
          "value": true
        },
        {
          "add": "inventory",
          "value": "mature_fluxweed"
        }
      ]
    },
    "ch07.return_baby": {
      "id": "ch07.return_baby",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты едва успел открыть дверь, как малыш поспешил к тебе.",
          "id": "ch07.return_baby.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На этот раз не пришлось ни уговаривать, ни долго ждать.",
          "id": "ch07.return_baby.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну что, готов?",
          "id": "ch07.return_baby.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он с любопытством потянулся к твоей руке.",
          "id": "ch07.return_baby.l04",
          "choices": [
            {
              "id": "Взять_малыша_на_руки",
              "text": "Взять малыша на руки.",
              "next": "ch07.take_baby"
            },
            {
              "id": "Погладить_напоследок",
              "text": "Погладить напоследок.",
              "next": "ch07.pet_baby"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "bedroom_night"
    },
    "ch07.pet_baby": {
      "id": "ch07.pet_baby",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты мягко провёл ладонью по его голове. Он довольно фыркнул и чуть прижался к ноге.",
          "id": "ch07.pet_baby.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.return_baby",
      "background": "bedroom_night"
    },
    "ch07.take_baby": {
      "id": "ch07.take_baby",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно подхватил лунтелёнка. Он доверчиво устроился у тебя на руках и даже не пытался вырваться.",
          "id": "ch07.take_baby.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вот и хорошо. Пойдём.",
          "id": "ch07.take_baby.l02",
          "choices": [
            {
              "id": "Отправиться_к_арке",
              "text": "Отправиться к арке.",
              "next": "ch07.arch_arrival"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "bedroom_night",
      "effects": [
        {
          "set": "flags.baby_carried",
          "value": true
        }
      ]
    },
    "ch07.arch_arrival": {
      "id": "ch07.arch_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Тёмный лес уже не казался таким неприветливым, как утром вчерашнего дня. Звёзды едва различались между ветвями, снег тихо поскрипывал под ногами.",
          "id": "ch07.arch_arrival.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Как только ты вышел на знакомую поляну, лунтелёнок оживился. Он поднял голову и настойчиво смотрел в сторону арки.",
          "id": "ch07.arch_arrival.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Узнал? Ну, давай посмотрим, что можно сделать.",
          "id": "ch07.arch_arrival.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты подошёл к арке.",
          "id": "ch07.arch_arrival.l04",
          "choices": [
            {
              "id": "Осмотреть_арку",
              "text": "Осмотреть арку.",
              "next": "ch07.arch_hub"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "hidden_clearing_night"
    },
    "ch07.arch_hub": {
      "id": "ch07.arch_hub",
      "type": "hub",
      "title": "Связь",
      "text": "Чаша Жизни слева, гнездо Света справа.",
      "actions": [
        {
          "id": "Поместить_флюкс_в_чашу_слева",
          "text": "Поместить флюкс в чашу слева.",
          "next": "ch07.install_life",
          "conditions": {
            "not": {
              "eq": [
                "flags.life_installed",
                true
              ]
            }
          }
        },
        {
          "id": "Вставить_заряженный_кристалл_в_гнез",
          "text": "Вставить заряженный кристалл в гнездо справа.",
          "next": "ch07.install_light",
          "conditions": {
            "not": {
              "eq": [
                "flags.light_installed",
                true
              ]
            }
          }
        },
        {
          "id": "Опустить_малыша_на_снег",
          "text": "Опустить малыша на снег.",
          "next": "ch07.after_sources",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.life_installed",
                  true
                ]
              },
              {
                "eq": [
                  "flags.light_installed",
                  true
                ]
              }
            ]
          }
        }
      ],
      "background": "hidden_clearing_night"
    },
    "ch07.install_life": {
      "id": "ch07.install_life",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты уложил растение в землю, заботливо расправив листья. Руна над чашей отозвалась мягким зеленоватым сиянием. По камню вверх побежала тонкая светящаяся линия.",
          "id": "ch07.install_life.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Так… есть.",
          "id": "ch07.install_life.l02"
        }
      ],
      "title": "Связь",
      "next": "ch07.arch_hub",
      "background": "hidden_clearing_night",
      "effects": [
        {
          "set": "flags.life_installed",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "mature_fluxweed"
        }
      ]
    },
    "ch07.install_light": {
      "id": "ch07.install_light",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Камень встал в углубление так точно, будто всегда находился здесь. Серебристый свет разлился по вырезанному символу, и вверх по правой опоре потянулась ещё одна линия.",
          "id": "ch07.install_light.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "А вот и ты на своём месте.",
          "id": "ch07.install_light.l02"
        }
      ],
      "title": "Связь",
      "next": "ch07.arch_hub",
      "background": "hidden_clearing_night",
      "effects": [
        {
          "set": "flags.light_installed",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "crystal_charged"
        }
      ]
    },
    "ch07.after_sources": {
      "id": "ch07.after_sources",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Две тонкие линии света поднялись по камню и остановились перед верхним символом.",
          "id": "ch07.after_sources.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Арка по-прежнему оставалась пустой.",
          "id": "ch07.after_sources.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты взглянул на запись в блокноте.",
          "id": "ch07.after_sources.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "«Лишь по воле живого существа откроется проход».",
          "id": "ch07.after_sources.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты посмотрел на малыша.",
          "id": "ch07.after_sources.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Похоже, остальное зависит от тебя.",
          "id": "ch07.after_sources.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок осторожно ступил на снег. Его взгляд переместился с арки на тебя. Он замер возле твоей ноги.",
          "id": "ch07.after_sources.l07",
          "choices": [
            {
              "id": "Тихонько_позвать",
              "text": "Тихонько позвать.",
              "next": "ch07.arch_choice1"
            },
            {
              "id": "Присесть_рядом_и_подождать",
              "text": "Присесть рядом и подождать.",
              "next": "ch07.arch_choice2"
            },
            {
              "id": "Протянуть_руку",
              "text": "Протянуть руку.",
              "next": "ch07.arch_choice3"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "hidden_clearing_night",
      "effects": [
        {
          "set": "flags.baby_at_arch",
          "value": true
        }
      ]
    },
    "ch07.arch_choice1": {
      "id": "ch07.arch_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Всё хорошо. Я рядом.",
          "id": "ch07.arch_choice1.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш поднял голову и сделал один небольшой шаг к арке.",
          "id": "ch07.arch_choice1.l02"
        }
      ],
      "title": "Связь",
      "next": "ch07.arch_open",
      "background": "hidden_clearing_night"
    },
    "ch07.arch_choice2": {
      "id": "ch07.arch_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты остался на месте. Малыш посмотрел на тебя, затем на проём и вдруг перестал пятиться.",
          "id": "ch07.arch_choice2.l01"
        }
      ],
      "title": "Связь",
      "next": "ch07.arch_open",
      "background": "hidden_clearing_night"
    },
    "ch07.arch_choice3": {
      "id": "ch07.arch_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты показал ему открытую ладонь. Он подошёл, коснулся её носом и повернулся обратно к арке.",
          "id": "ch07.arch_choice3.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эти варианты равноправны: если малыш спокоен, любой из них приводит к добровольному шагу. Если тревожен, он остаётся рядом, доступно «Успокоить» (те же мягкие слова, ожидание и положительная реакция). После одной такой помощи наступает успех. Нельзя проталкивать существо в проём; не вводить возможность насилия, навязанного приближения или поражения.",
          "id": "ch07.arch_choice3.l02"
        }
      ],
      "title": "Связь",
      "next": "ch07.arch_open",
      "background": "hidden_clearing_night"
    },
    "ch07.arch_open": {
      "id": "ch07.arch_open",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок сделал ещё шаг. Затем ещё один, уже гораздо увереннее.",
          "id": "ch07.arch_open.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Почти у самой арки он остановился и оглянулся на тебя.",
          "id": "ch07.arch_open.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В тот же миг две светящиеся линии дрогнули, потянулись вверх и встретились в последнем символе. Камень словно ожил. По поляне разлилось мягкое сияние.",
          "id": "ch07.arch_open.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В пустом проёме зашевелился свет — сначала совсем слабый, затем всё ярче. Вместо заснеженных елей по другую сторону арки начали проступать зелёные ветви.",
          "id": "ch07.arch_open.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты даже забыл про холод.",
          "id": "ch07.arch_open.l05"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вот оно…",
          "id": "ch07.arch_open.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш радостно фыркнул. Он подбежал к открывшемуся проходу, но, прежде чем исчезнуть за его пределами, вновь обернулся.",
          "id": "ch07.arch_open.l07"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Ну что, посмотрим, куда ты меня привёл?",
          "id": "ch07.arch_open.l08",
          "choices": [
            {
              "id": "Войти_в_проход",
              "text": "Войти в проход.",
              "next": "ch08.intro"
            }
          ]
        }
      ],
      "title": "Связь",
      "background": "hidden_clearing_night",
      "effects": [
        {
          "set": "flags.portal_open",
          "value": true
        }
      ]
    }
  }
};
