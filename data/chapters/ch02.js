window.JERVIS.chapters.ch02 = {
  "id": "ch02",
  "title": "Необычная находка",
  "number": "2",
  "start": "ch02.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Необычная находка"
  },
  "scenes": {
    "ch02.intro": {
      "id": "ch02.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "К моменту окончания трансфигурации замок успел как следует проснуться. В коридоре было шумно, студенты толпились у двери кабинета, и кто-то, судя по звукам, всё ещё пытался вернуть своей чернильнице первоначальный вид.",
          "id": "ch02.intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты едва успел убрать учебник, как рядом оказался Сесилио.",
          "id": "ch02.intro.l02"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Джервис! Дорогой мой человек.",
          "id": "ch02.intro.l03"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Что тебе нужно?",
          "id": "ch02.intro.l04"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Как грубо. Я, между прочим, мог просто соскучиться.",
          "id": "ch02.intro.l05"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_condition",
      "background": "corridor_day"
    },
    "ch02.request_condition": {
      "id": "ch02.request_condition",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "…",
          "id": "ch02.request_condition.l01"
        }
      ],
      "title": "Необычная находка",
      "redirects": [
        {
          "conditions": {
            "eq": [
              "flags.offered_ses_help",
              true
            ]
          },
          "next": "ch02.request_help"
        },
        {
          "conditions": {
            "eq": [
              "visits.ses",
              true
            ]
          },
          "next": "ch02.request_visited"
        },
        {
          "next": "ch02.request_unseen"
        }
      ]
    },
    "ch02.request_help": {
      "id": "ch02.request_help",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Помнишь, ты сегодня утром вызвался мне помочь?",
          "id": "ch02.request_help.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ты действительно это запомнил.",
          "id": "ch02.request_help.l02"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Такие слова от тебя я берегу особенно трепетно.",
          "id": "ch02.request_help.l03"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_common",
      "background": "corridor_day"
    },
    "ch02.request_visited": {
      "id": "ch02.request_visited",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ты же видел, что у меня творится в теплицах. Я чувствую, ещё немного, и они станут моей гостиной. Мне нужна пара свободных рук.",
          "id": "ch02.request_visited.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_common",
      "background": "corridor_day"
    },
    "ch02.request_unseen": {
      "id": "ch02.request_unseen",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Мне нужно закончить работу в теплицах, а я ещё обещал подготовить образцы для травологии.",
          "id": "ch02.request_unseen.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_common",
      "background": "corridor_day"
    },
    "ch02.request_common": {
      "id": "ch02.request_common",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Можешь собрать мне три морозника? Они растут на опушке, там, где начинается лес. Под снегом их не сразу заметишь, но цветы хорошо видно.",
          "id": "ch02.request_common.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Три?",
          "id": "ch02.request_common.l02"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ровно три. Остальное сделаю сам. Я не настолько обнаглел.",
          "id": "ch02.request_common.l03",
          "choices": [
            {
              "id": "Ладно__так_уж_и_быть",
              "text": "Ладно, так уж и быть.",
              "next": "ch02.request_choice1",
              "effects": [
                {
                  "set": "decisions.ses_request",
                  "value": 1
                }
              ]
            },
            {
              "id": "А_что_мне_за_это_будет",
              "text": "А что мне за это будет?",
              "next": "ch02.request_choice2",
              "effects": [
                {
                  "set": "decisions.ses_request",
                  "value": 2
                }
              ]
            },
            {
              "id": "Ты_точно_собираешься_сам_работать",
              "text": "Ты точно собираешься сам работать?",
              "next": "ch02.request_choice3",
              "effects": [
                {
                  "set": "decisions.ses_request",
                  "value": 3
                }
              ]
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "corridor_day"
    },
    "ch02.request_choice1": {
      "id": "ch02.request_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Великолепно. Я всегда знал, что на тебя можно положиться.",
          "id": "ch02.request_choice1.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_after",
      "background": "corridor_day"
    },
    "ch02.request_choice2": {
      "id": "ch02.request_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сес с улыбкой приподнял бровь.",
          "id": "ch02.request_choice2.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Моё общество. Искренняя благодарность. Могу даже послать воздушный поцелуй.",
          "id": "ch02.request_choice2.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Как-нибудь переживу без последнего.",
          "id": "ch02.request_choice2.l03"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_after",
      "background": "corridor_day"
    },
    "ch02.request_choice3": {
      "id": "ch02.request_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Я уже начал жалеть, что позволил вам всем увидеть себя в теплице. Ни капли уважения к моим стараниям.",
          "id": "ch02.request_choice3.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.request_after",
      "background": "corridor_day"
    },
    "ch02.request_after": {
      "id": "ch02.request_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио похлопал тебя по плечу.",
          "id": "ch02.request_after.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Я буду в теплицах. И не уходи глубоко в лес, морозник растёт ближе к краю. Не хочу потом ещё и тебя оттуда выкапывать.",
          "id": "ch02.request_after.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Увидимся.",
          "id": "ch02.request_after.l03",
          "choices": [
            {
              "id": "Отправиться_на_опушку",
              "text": "Отправиться на опушку.",
              "next": "ch02.edge_arrival"
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "corridor_day"
    },
    "ch02.edge_arrival": {
      "id": "ch02.edge_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Здесь снег оказался гораздо глубже, чем на протоптанных школьных дорожках. Между тёмными еловыми ветвями пробивалось солнце, с деревьев время от времени срывались комья снега.",
          "id": "ch02.edge_arrival.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Как бы Сес ни расхваливал твою доброту, ты всё-таки рассчитывал провести свободное время немного иначе.",
          "id": "ch02.edge_arrival.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Чуть поодаль из-под снега выглядывал бледный цветок.",
          "id": "ch02.edge_arrival.l03"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.edge_hub",
      "background": "forest_edge_day"
    },
    "ch02.edge_hub": {
      "id": "ch02.edge_hub",
      "type": "hub",
      "title": "Необычная находка",
      "text": "Морозник растёт под снегом.",
      "actions": [
        {
          "id": "Собрать_морозник_слева",
          "text": "Собрать морозник слева",
          "next": "ch02.flower1",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.flowerA",
                    true
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.flowerB",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.flowerA",
              "value": true
            },
            {
              "set": "flags.flower1",
              "value": true
            },
            {
              "add": "inventory",
              "value": "helleboreA"
            }
          ]
        },
        {
          "id": "Собрать_морозник_слева",
          "text": "Собрать морозник слева",
          "next": "ch02.flower2",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.flowerA",
                    true
                  ]
                }
              },
              {
                "eq": [
                  "flags.flowerB",
                  true
                ]
              }
            ]
          },
          "effects": [
            {
              "set": "flags.flowerA",
              "value": true
            },
            {
              "set": "flags.flower2",
              "value": true
            },
            {
              "add": "inventory",
              "value": "helleboreA"
            }
          ]
        },
        {
          "id": "Собрать_морозник_справа",
          "text": "Собрать морозник справа",
          "next": "ch02.flower1",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.flowerB",
                    true
                  ]
                }
              },
              {
                "not": {
                  "eq": [
                    "flags.flowerA",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.flowerB",
              "value": true
            },
            {
              "set": "flags.flower1",
              "value": true
            },
            {
              "add": "inventory",
              "value": "helleboreB"
            }
          ]
        },
        {
          "id": "Собрать_морозник_справа",
          "text": "Собрать морозник справа",
          "next": "ch02.flower2",
          "conditions": {
            "all": [
              {
                "not": {
                  "eq": [
                    "flags.flowerB",
                    true
                  ]
                }
              },
              {
                "eq": [
                  "flags.flowerA",
                  true
                ]
              }
            ]
          },
          "effects": [
            {
              "set": "flags.flowerB",
              "value": true
            },
            {
              "set": "flags.flower2",
              "value": true
            },
            {
              "add": "inventory",
              "value": "helleboreB"
            }
          ]
        },
        {
          "id": "Собрать_третий_морозник",
          "text": "Собрать третий морозник",
          "next": "ch02.flower3",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.flowerA",
                  true
                ]
              },
              {
                "eq": [
                  "flags.flowerB",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.flower3",
                    true
                  ]
                }
              }
            ]
          },
          "effects": [
            {
              "set": "flags.flower3",
              "value": true
            },
            {
              "add": "inventory",
              "value": "hellebore3"
            }
          ]
        },
        {
          "id": "Осмотреть_следы",
          "text": "Осмотреть следы",
          "next": "ch02.tracks",
          "conditions": {
            "eq": [
              "flags.flower3",
              true
            ]
          }
        },
        {
          "id": "Вернуться_к_замку",
          "text": "Вернуться к замку",
          "next": "ch02.return_hub",
          "conditions": {
            "eq": [
              "flags.flower3",
              true
            ]
          }
        }
      ],
      "background": "forest_edge_day"
    },
    "ch02.flower1": {
      "id": "ch02.flower1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно стряхнул снег с цветка и убрал растение в сумку.",
          "id": "ch02.flower1.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Один есть. Вроде бы именно это он и просил.",
          "id": "ch02.flower1.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.edge_hub",
      "background": "forest_edge_day"
    },
    "ch02.flower2": {
      "id": "ch02.flower2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Под веткой иного дерева обнаружился ещё один цветок.",
          "id": "ch02.flower2.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Сколько же всего он умудрился на себя взвалить?",
          "id": "ch02.flower2.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.edge_hub",
      "background": "forest_edge_day"
    },
    "ch02.flower3": {
      "id": "ch02.flower3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты потянулся за последним цветком. На нетронутом снегу возле деревьев виднелись небольшие отпечатки лап. Они тянулись дальше, туда, где снег между елями казался едва тронутым.",
          "id": "ch02.flower3.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Отпечатки были слишком необычными для обычного лесного зверя.",
          "id": "ch02.flower3.l02"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Хм. А это кто здесь ходил?",
          "id": "ch02.flower3.l03"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.edge_hub",
      "background": "forest_edge_day"
    },
    "ch02.tracks": {
      "id": "ch02.tracks",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На снегу различались ещё несколько отпечатков, один за другим ведущих к деревьям.",
          "id": "ch02.tracks.l01",
          "choices": [
            {
              "id": "Проследовать_за_следами",
              "text": "Проследовать за следами.",
              "next": "ch02.track_follow"
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "forest_edge_day"
    },
    "ch02.track_follow": {
      "id": "ch02.track_follow",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты аккуратно обошёл заснеженные ветви и двинулся вглубь между деревьями, стараясь не затоптать отпечатки.",
          "id": "ch02.track_follow.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_arrival",
      "background": "forest_edge_day"
    },
    "ch02.track_return": {
      "id": "ch02.track_return",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Следы никуда не денутся. В любом случае морозник ты уже собрал.",
          "id": "ch02.track_return.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.return_hub",
      "background": "forest_edge_day"
    },
    "ch02.return_hub": {
      "id": "ch02.return_hub",
      "type": "hub",
      "title": "Необычная находка",
      "text": "Можно вернуться к следам или отнести цветы Сесилио.",
      "actions": [
        {
          "id": "Вернуться_к_следам",
          "text": "Вернуться к следам",
          "next": "ch02.tracks"
        },
        {
          "id": "Отдать_морозник_Сесилио",
          "text": "Отдать морозник Сесилио",
          "next": "ch02.ses_handoff",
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
        }
      ],
      "background": "forest_edge_day"
    },
    "ch02.clearing_arrival": {
      "id": "ch02.clearing_arrival",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "За деревьями открылась небольшая поляна. В центре стояла высокая каменная арка, наполовину занесённая снегом. Следы продолжались прямо к ней.",
          "id": "ch02.clearing_arrival.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Что-то шевельнулось у основания камня.",
          "id": "ch02.clearing_arrival.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты замер.",
          "id": "ch02.clearing_arrival.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Из-за арки высунулась маленькая круглая мордочка. На тебя смотрела пара огромных блестящих глаз. Тонкие ножки задрожали, и существо отступило на шаг.",
          "id": "ch02.clearing_arrival.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Лунтелёнок?.. Что он делает здесь один?",
          "id": "ch02.clearing_arrival.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш не выглядел раненым, но дрожал от холода. Он то и дело поворачивал голову к пустому проёму арки, словно чего-то оттуда ждал.",
          "id": "ch02.clearing_arrival.l06"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day",
      "enterEffects": [
        {
          "set": "flags.clearing_found",
          "value": true
        }
      ]
    },
    "ch02.clearing_hub": {
      "id": "ch02.clearing_hub",
      "type": "hub",
      "title": "Необычная находка",
      "text": "Малыш ждёт у арки.",
      "actions": [
        {
          "id": "Присесть_неподалёку",
          "text": "Присесть неподалёку",
          "next": "ch02.baby_sit",
          "conditions": {
            "not": {
              "eq": [
                "flags.gentle_sit",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.gentle_sit",
              "value": true
            }
          ]
        },
        {
          "id": "Тихо_заговорить",
          "text": "Тихо заговорить",
          "next": "ch02.baby_talk",
          "conditions": {
            "not": {
              "eq": [
                "flags.gentle_talk",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.gentle_talk",
              "value": true
            }
          ]
        },
        {
          "id": "Протянуть_руку",
          "text": "Протянуть руку",
          "next": "ch02.baby_hand",
          "conditions": {
            "not": {
              "eq": [
                "flags.gentle_hand",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.gentle_hand",
              "value": true
            }
          ]
        },
        {
          "id": "Подождать_и_успокоить",
          "text": "Подождать и успокоить",
          "next": "ch02.baby_wait",
          "effects": [
            {
              "set": "flags.baby_frightened",
              "value": false
            },
            {
              "set": "flags.gentle_wait",
              "value": true
            }
          ],
          "conditions": {
            "any": [
              {
                "eq": [
                  "flags.baby_frightened",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.gentle_wait",
                    true
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "Попытаться_погладить",
          "text": "Попытаться погладить",
          "next": "ch02.baby_pet",
          "effects": [
            {
              "set": "flags.baby_frightened",
              "value": true
            },
            {
              "set": "flags.baby_pet_attempted",
              "value": true
            }
          ],
          "conditions": {
            "not": {
              "eq": [
                "flags.baby_pet_attempted",
                true
              ]
            }
          }
        },
        {
          "id": "Подойти_поближе",
          "text": "Подойти поближе",
          "next": "ch02.baby_approach",
          "conditions": {
            "not": {
              "eq": [
                "flags.baby_approached",
                true
              ]
            }
          },
          "effects": [
            {
              "set": "flags.baby_approached",
              "value": true
            }
          ]
        },
        {
          "id": "Осмотреть_арку",
          "text": "Осмотреть арку",
          "next": "ch02.arch_intro",
          "conditions": {
            "not": {
              "eq": [
                "flags.arch_seen",
                true
              ]
            }
          }
        },
        {
          "id": "Вернуться_к_арке",
          "text": "Вернуться к арке",
          "next": "ch02.arch_hub",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.arch_seen",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.crystal_found",
                    true
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "Взять_на_руки",
          "text": "Взять на руки",
          "next": "ch02.take_baby",
          "conditions": {
            "all": [
              {
                "eq": [
                  "flags.arch_seen",
                  true
                ]
              },
              {
                "not": {
                  "eq": [
                    "flags.baby_frightened",
                    true
                  ]
                }
              },
              {
                "any": [
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_sit",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_talk",
                          true
                        ]
                      }
                    ]
                  },
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_sit",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_hand",
                          true
                        ]
                      }
                    ]
                  },
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_talk",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_hand",
                          true
                        ]
                      }
                    ]
                  },
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_wait",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_sit",
                          true
                        ]
                      }
                    ]
                  },
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_wait",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_talk",
                          true
                        ]
                      }
                    ]
                  },
                  {
                    "all": [
                      {
                        "eq": [
                          "flags.gentle_wait",
                          true
                        ]
                      },
                      {
                        "eq": [
                          "flags.gentle_hand",
                          true
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        }
      ],
      "background": "hidden_clearing_day"
    },
    "ch02.baby_sit": {
      "id": "ch02.baby_sit",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты медленно опустился на корточки. Теперь твоя фигура больше не возвышалась над маленьким существом.",
          "id": "ch02.baby_sit.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок перестал пятиться, хотя всё ещё настороженно смотрел на тебя.",
          "id": "ch02.baby_sit.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.baby_talk": {
      "id": "ch02.baby_talk",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну-ну. Я не собираюсь тебя обижать. Где твои родители, малыш?",
          "id": "ch02.baby_talk.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Существо издало тихий жалобный звук и опять посмотрело на арку.",
          "id": "ch02.baby_talk.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.baby_hand": {
      "id": "ch02.baby_hand",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вытянул ладонь и замер, не пытаясь дотянуться до него.",
          "id": "ch02.baby_hand.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок осторожно вытянул шею. Несколько мгновений он принюхивался к твоим пальцам.",
          "id": "ch02.baby_hand.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.baby_wait": {
      "id": "ch02.baby_wait",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты не спешил. Слышалось только шуршание ветвей над головой. Постепенно малыш перестал так сильно дрожать.",
          "id": "ch02.baby_wait.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.baby_approach": {
      "id": "ch02.baby_approach",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Не надо торопиться.",
          "id": "ch02.baby_approach.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.baby_pet": {
      "id": "ch02.baby_pet",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Стоило тебе приблизить ладонь, как лунтелёнок отпрянул. Нет, так дело не пойдёт.",
          "id": "ch02.baby_pet.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Извини. Поспешил.",
          "id": "ch02.baby_pet.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.clearing_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.arch_intro": {
      "id": "ch02.arch_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Камень был холодным даже на вид. В некоторых местах между выбоинами сохранились тонкие линии, похожие на письмена. Здесь явно когда-то работали чары, но сейчас арка выглядела совершенно безжизненной.",
          "id": "ch02.arch_intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Слева у подножия арки находилась небольшая каменная чаша. Из земли торчал высохший стебель. Над чашей был вырезан крупный символ.",
          "id": "ch02.arch_intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Справа в камне виднелось аккуратное углубление, идеально подходящее для какого-то предмета. Ещё один символ располагался над ним.",
          "id": "ch02.arch_intro.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Третий, чуть более крупный, был начертан на самом верхнем камне. По изгибу арки тянулись старые надписи.",
          "id": "ch02.arch_intro.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Три символа, какое-то растение и пустое гнездо… Не просто украшение.",
          "id": "ch02.arch_intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты достал блокнот и зарисовал арку, стараясь как можно точнее перенести знаки и надписи.",
          "id": "ch02.arch_intro.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Запись в дневнике: зарисовка арки; три неизвестные руны; четыре надписи без перевода; чаша с сухим стеблем; пустое гнездо. Малыш явно интересуется проёмом.",
          "id": "ch02.arch_intro.l07"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Что это за странная арка? Неужели он оттуда пришёл?",
          "id": "ch02.arch_intro.l08"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.arch_hub",
      "background": "hidden_clearing_day",
      "effects": [
        {
          "set": "flags.arch_seen",
          "value": true
        },
        {
          "add": "journal",
          "value": "Зарисовка арки и три неизвестные руны"
        }
      ]
    },
    "ch02.arch_hub": {
      "id": "ch02.arch_hub",
      "type": "hub",
      "title": "Необычная находка",
      "text": "На арке видны три символа, чаша и углубление.",
      "actions": [
        {
          "id": "Применить_Ревелио",
          "text": "Применить Ревелио",
          "next": "ch02.crystal_found",
          "conditions": {
            "not": {
              "eq": [
                "flags.crystal_found",
                true
              ]
            }
          },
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
        {
          "id": "Вернуться_к_малышу",
          "text": "Вернуться к малышу",
          "next": "ch02.clearing_hub"
        }
      ],
      "background": "hidden_clearing_day"
    },
    "ch02.crystal_found": {
      "id": "ch02.crystal_found",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Из-под сугроба у правой опоры пробился слабый отблеск.",
          "id": "ch02.crystal_found.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Что там?",
          "id": "ch02.crystal_found.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "В снегу лежал небольшой гладкий камень. Он был холодным, почти бесцветным, но на одной из граней мелькнул слабый серебристый блеск.",
          "id": "ch02.crystal_found.l03"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Странный камешек. Возьму, пригодится.",
          "id": "ch02.crystal_found.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Кажется, по размеру он подходит к углублению.",
          "id": "ch02.crystal_found.l05"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.arch_hub",
      "background": "hidden_clearing_day"
    },
    "ch02.take_baby": {
      "id": "ch02.take_baby",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок сидел возле арки. На его спине уже скопилось немного снега.",
          "id": "ch02.take_baby.l01"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Если оставить его здесь, к вечеру станет ещё холоднее. Ладно. Сначала согреемся, а потом разберёмся с этой аркой.",
          "id": "ch02.take_baby.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно подхватил малыша. Он сначала напрягся, вцепившись тонкими ножками в твою мантию, но вскоре прижался ближе.",
          "id": "ch02.take_baby.l03"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Только, пожалуйста, веди себя тихо. Нам с тобой сейчас обоим попасться не нужно.",
          "id": "ch02.take_baby.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты укрыл его полами мантии. Получилось не особенно изящно, зато тепло.",
          "id": "ch02.take_baby.l05",
          "choices": [
            {
              "id": "Вернуться_к_замку",
              "text": "Вернуться к замку.",
              "next": "ch02.return_with_baby"
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "hidden_clearing_day",
      "effects": [
        {
          "set": "flags.baby_under_cloak",
          "value": true
        }
      ]
    },
    "ch02.return_with_baby": {
      "id": "ch02.return_with_baby",
      "type": "hub",
      "title": "Необычная находка",
      "text": "Малыш спрятан под мантией. Куда пойти?",
      "actions": [
        {
          "id": "В_спальню",
          "text": "В спальню",
          "next": "ch03.intro"
        },
        {
          "id": "В_теплицы_к_Сесу",
          "text": "В теплицы к Сесу",
          "next": "ch02.ses_handoff",
          "conditions": {
            "not": {
              "eq": [
                "flags.hellebore_delivered",
                true
              ]
            }
          }
        }
      ]
    },
    "ch02.ses_handoff": {
      "id": "ch02.ses_handoff",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сесилио бережно принял собранные цветы, пересчитал их и поместил возле своего пергамента.",
          "id": "ch02.ses_handoff.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, прекрасно! Все три. Спасибо, Джервис. Ты даже не представляешь, сколько времени мне сэкономил.",
          "id": "ch02.ses_handoff.l02",
          "choices": [
            {
              "id": "Не_за_что",
              "text": "Не за что.",
              "next": "ch02.ses_choice1"
            },
            {
              "id": "Вот_теперь_мне_точно_положен_поцелу",
              "text": "Вот теперь мне точно положен поцелуй.",
              "next": "ch02.ses_choice2"
            },
            {
              "id": "В_следующий_раз_сам",
              "text": "В следующий раз сам.",
              "next": "ch02.ses_choice3"
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "greenhouse_dialogue",
      "enterEffects": [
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
    "ch02.ses_choice1": {
      "id": "ch02.ses_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Какая скромность. Даже не похвастаешься?",
          "id": "ch02.ses_choice1.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_after",
      "background": "greenhouse_dialogue"
    },
    "ch02.ses_choice2": {
      "id": "ch02.ses_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "О, так всё-таки передумал? Иди сюда.",
          "id": "ch02.ses_choice2.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_after",
      "background": "greenhouse_dialogue"
    },
    "ch02.ses_choice3": {
      "id": "ch02.ses_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "В следующий раз я придумаю ещё более убедительную просьбу.",
          "id": "ch02.ses_choice3.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_after",
      "background": "greenhouse_dialogue"
    },
    "ch02.ses_after": {
      "id": "ch02.ses_after",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "…",
          "id": "ch02.ses_after.l01"
        }
      ],
      "title": "Необычная находка",
      "redirects": [
        {
          "conditions": {
            "eq": [
              "flags.baby_under_cloak",
              true
            ]
          },
          "next": "ch02.ses_cloak"
        },
        {
          "next": "ch02.ses_no_cloak"
        }
      ]
    },
    "ch02.ses_cloak": {
      "id": "ch02.ses_cloak",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Что-то под твоей мантией пошевелилось. Сесилио посмотрел сначала на тебя, потом вниз.",
          "id": "ch02.ses_cloak.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Эм… Джервис?",
          "id": "ch02.ses_cloak.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Что?",
          "id": "ch02.ses_cloak.l03"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "У тебя мантия дышит.",
          "id": "ch02.ses_cloak.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты поправил ткань.",
          "id": "ch02.ses_cloak.l05",
          "choices": [
            {
              "id": "Это_тебе_показалось",
              "text": "Это тебе показалось.",
              "next": "ch02.cloak_choice1"
            },
            {
              "id": "Не_спрашивай",
              "text": "Не спрашивай.",
              "next": "ch02.cloak_choice2"
            },
            {
              "id": "Это_секрет",
              "text": "Это секрет.",
              "next": "ch02.cloak_choice3"
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "greenhouse_dialogue",
      "effects": [
        {
          "set": "flags.ses_noticed_cloak",
          "value": true
        }
      ]
    },
    "ch02.cloak_choice1": {
      "id": "ch02.cloak_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Да?.. Ну конечно. У меня галлюцинации от работы в теплицах.",
          "id": "ch02.cloak_choice1.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_finish",
      "background": "greenhouse_dialogue"
    },
    "ch02.cloak_choice2": {
      "id": "ch02.cloak_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Теперь мне очень хочется спросить.",
          "id": "ch02.cloak_choice2.l01"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Потом, Сес.",
          "id": "ch02.cloak_choice2.l02"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_finish",
      "background": "greenhouse_dialogue"
    },
    "ch02.cloak_choice3": {
      "id": "ch02.cloak_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "М-м. Интригующе. Надеюсь, хотя бы не кусачий секрет.",
          "id": "ch02.cloak_choice3.l01"
        }
      ],
      "title": "Необычная находка",
      "next": "ch02.ses_finish",
      "background": "greenhouse_dialogue"
    },
    "ch02.ses_finish": {
      "id": "ch02.ses_finish",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Сес прищурился, но больше расспрашивать не стал.",
          "id": "ch02.ses_finish.l01"
        },
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ладно. Иди, пока твой секрет не решил погулять сам по себе.",
          "id": "ch02.ses_finish.l02",
          "choices": [
            {
              "id": "Отправиться_в_спальню",
              "text": "Отправиться в спальню.",
              "next": "ch03.intro",
              "conditions": {
                "eq": [
                  "flags.baby_under_cloak",
                  true
                ]
              }
            },
            {
              "id": "Вернуться_к_следам",
              "text": "Вернуться к следам.",
              "next": "ch02.edge_hub",
              "conditions": {
                "not": {
                  "eq": [
                    "flags.baby_under_cloak",
                    true
                  ]
                }
              }
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "greenhouse_dialogue"
    },
    "ch02.ses_no_cloak": {
      "id": "ch02.ses_no_cloak",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "ses",
          "emotion": "neutral",
          "text": "Ну всё, теперь у меня почти нет оправданий, чтобы не закончить работу. Просто ужасно.",
          "id": "ch02.ses_no_cloak.l01",
          "choices": [
            {
              "id": "Отправиться_в_спальню",
              "text": "Отправиться в спальню.",
              "next": "ch03.intro",
              "conditions": {
                "eq": [
                  "flags.baby_under_cloak",
                  true
                ]
              }
            },
            {
              "id": "Вернуться_к_следам",
              "text": "Вернуться к следам.",
              "next": "ch02.edge_hub",
              "conditions": {
                "not": {
                  "eq": [
                    "flags.baby_under_cloak",
                    true
                  ]
                }
              }
            }
          ]
        }
      ],
      "title": "Необычная находка",
      "background": "greenhouse_dialogue"
    }
  }
};
window.JERVIS.chapters.ch01.scenes["ch01.end"].next="ch02.intro";
