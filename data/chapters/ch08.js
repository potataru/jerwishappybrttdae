window.JERVIS.chapters.ch08 = {
  "id": "ch08",
  "title": "Забытый заповедник",
  "number": "8",
  "start": "ch08.intro",
  "initialPhase": "story",
  "phaseLabels": {
    "story": "Забытый заповедник"
  },
  "scenes": {
    "ch08.intro": {
      "id": "ch08.intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "С другой стороны арки тебя встретил не морозный ветер, а удивительное тепло.",
          "id": "ch08.intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты невольно замер.",
          "id": "ch08.intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Здесь была зелёная трава. Среди деревьев пробивался мягкий свет, ветер шевелил листву, а где-то совсем рядом журчала вода. Снега не было даже у самого входа.",
          "id": "ch08.intro.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок радостно выскочил вперёд, сделал несколько неловких прыжков и остановился посреди травы. Потом снова побежал, будто вспомнил, куда нужно идти.",
          "id": "ch08.intro.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Так вот куда ты хотел вернуться…",
          "id": "ch08.intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты огляделся. Здесь жили другие существа. Некоторые уже наблюдали за вами, не особенно обеспокоенные появлением гостя.",
          "id": "ch08.intro.l06"
        }
      ],
      "title": "Забытый заповедник",
      "next": "ch08.sanctuary_hub",
      "background": "sanctuary_day"
    },
    "ch08.sanctuary_hub": {
      "id": "ch08.sanctuary_hub",
      "type": "hub",
      "title": "Забытый заповедник",
      "text": "В долине можно осмотреться и подойти к семье малыша.",
      "actions": [
        {
          "id": "Осмотреть_старую_плиту",
          "text": "Осмотреть старую плиту.",
          "next": "ch08.slab"
        },
        {
          "id": "Подойти_к_лукотрусам",
          "text": "Подойти к лукотрусам.",
          "next": "ch08.bowtruckles"
        },
        {
          "id": "Погладить_пушишка",
          "text": "Погладить пушишку.",
          "next": "ch08.puffskein"
        },
        {
          "id": "Понаблюдать_за_дириколами",
          "text": "Понаблюдать за дириколами.",
          "next": "ch08.diricawls"
        },
        {
          "id": "Подойти_к_семье_лунтелят",
          "text": "Подойти к семье лунтелят.",
          "next": "ch08.family_intro",
          "conditions": {
            "not": {
              "eq": [
                "flags.baby_with_family",
                true
              ]
            }
          }
        },
        {
          "id": "Посмотреть_на_семью",
          "text": "Посмотреть на семью.",
          "next": "ch08.family_repeat",
          "conditions": {
            "eq": [
              "flags.baby_with_family",
              true
            ]
          }
        },
        {
          "id": "Покинуть_заповедник",
          "text": "Покинуть заповедник.",
          "next": "ch08.exit",
          "conditions": {
            "eq": [
              "flags.baby_with_family",
              true
            ]
          }
        }
      ],
      "background": "sanctuary_day"
    },
    "ch08.slab": {
      "id": "ch08.slab",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "У основания старого дерева, среди мягкого мха, обнаружилась каменная плита. Время оставило на её поверхности глубокие трещины, но надпись всё ещё можно было разобрать.",
          "id": "ch08.slab.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "«Годами я укрывал тех, кому не было покоя в большом мире — раненых, потерянных и гонимых.",
          "id": "ch08.slab.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Эта долина — их убежище, где не властны ни холод, ни страх.",
          "id": "ch08.slab.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Пусть тот, кто придёт после меня, помнит: доверие нельзя потребовать — его можно лишь заслужить».",
          "id": "ch08.slab.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "— Смотритель",
          "id": "ch08.slab.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты ещё раз взглянул на долину.",
          "id": "ch08.slab.l06"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Кто бы он ни был… Похоже, у него получилось.",
          "id": "ch08.slab.l07",
          "choices": [
            {
              "id": "Вернуться_в_долину",
              "text": "Вернуться в долину.",
              "next": "ch08.sanctuary_hub"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day",
      "effects": [
        {
          "add": "journal",
          "value": "Заповедник — убежище для существ, которым нужен покой"
        }
      ]
    },
    "ch08.bowtruckles": {
      "id": "ch08.bowtruckles",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты заметил тонкую веточку, которая двигалась совершенно независимо от остальных. Потом ещё одну.",
          "id": "ch08.bowtruckles.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "На тебя смотрели два крошечных зелёных существа, практически слившихся с ветвями.",
          "id": "ch08.bowtruckles.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Один из лукотрусов тут же спрятался за листом. Второй выглядывал и делал вид, что не замечает тебя.",
          "id": "ch08.bowtruckles.l03"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Очень убедительная маскировка. Я почти поверил.",
          "id": "ch08.bowtruckles.l04",
          "choices": [
            {
              "id": "Вернуться_в_долину",
              "text": "Вернуться в долину.",
              "next": "ch08.sanctuary_hub"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day"
    },
    "ch08.puffskein": {
      "id": "ch08.puffskein",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Из травы выкатилось небольшое пушистое существо. Оно поспешило к тебе, будто ждало, когда на него наконец обратят внимание.",
          "id": "ch08.puffskein.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты осторожно погладил пушишку. Та довольно заурчала и устроилась возле твоей ладони, совершенно не собираясь уходить.",
          "id": "ch08.puffskein.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "А ты, кажется, здесь пользуешься особенными привилегиями.",
          "id": "ch08.puffskein.l03",
          "choices": [
            {
              "id": "Вернуться_в_долину",
              "text": "Вернуться в долину.",
              "next": "ch08.sanctuary_hub"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day"
    },
    "ch08.diricawls": {
      "id": "ch08.diricawls",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Несколько округлых птиц перебегали от одного куста к другому. Одна внезапно исчезла, стоило тебе приблизиться.",
          "id": "ch08.diricawls.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты оглянулся. Она появилась чуть дальше, рядом с остальными.",
          "id": "ch08.diricawls.l02"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Ага. Буду знать, за кем здесь бесполезно гоняться.",
          "id": "ch08.diricawls.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты немного постоял в стороне. Не заметив угрозы, птицы продолжили свои дела.",
          "id": "ch08.diricawls.l04",
          "choices": [
            {
              "id": "Вернуться_в_долину",
              "text": "Вернуться в долину.",
              "next": "ch08.sanctuary_hub"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day"
    },
    "ch08.family_intro": {
      "id": "ch08.family_intro",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты пошёл следом за малышом к другому краю долины.",
          "id": "ch08.family_intro.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Из-за деревьев показались ещё несколько знакомых круглых мордочек. Один из взрослых лунтелят поднял голову и внимательно посмотрел в вашу сторону.",
          "id": "ch08.family_intro.l02"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш неожиданно сорвался с места. Он побежал к сородичам так быстро, как ты ещё ни разу не видел.",
          "id": "ch08.family_intro.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Взрослые лунтелята окружили его. Какое-то время они стояли рядом, принюхиваясь друг к другу и издавая тихие звуки.",
          "id": "ch08.family_intro.l04"
        },
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Ну наконец-то… Нашёл своих.",
          "id": "ch08.family_intro.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты вспомнил про остаток корма в сумке.",
          "id": "ch08.family_intro.l06",
          "choices": [
            {
              "id": "Отдать_оставшийся_корм",
              "text": "Отдать оставшийся корм.",
              "next": "ch08.family_feed",
              "conditions": {
                "eq": [
                  "flags.feed_reserve",
                  true
                ]
              }
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day"
    },
    "ch08.family_feed": {
      "id": "ch08.family_feed",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты аккуратно высыпал остаток растительной смеси на траву, чуть поодаль от семьи, и отошёл, чтобы не тревожить их.",
          "id": "ch08.family_feed.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш первым заметил корм и с некоторой гордостью, будто сам всё это раздобыл, побежал к нему. Остальные последовали за ним.",
          "id": "ch08.family_feed.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Вот, это вам. Не так много, зато от души.",
          "id": "ch08.family_feed.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Когда малыш немного поел, он неожиданно оставил остальных и побежал обратно к тебе. Подбежав, лунтелёнок прижался к твоей ноге.",
          "id": "ch08.family_feed.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты присел.",
          "id": "ch08.family_feed.l05",
          "choices": [
            {
              "id": "Ну_вот_ты_и_дома",
              "text": "Ну вот ты и дома.",
              "next": "ch08.farewell_choice1"
            },
            {
              "id": "Буду_по_тебе_скучать",
              "text": "Буду по тебе скучать.",
              "next": "ch08.farewell_choice2"
            },
            {
              "id": "Молча_улыбнуться",
              "text": "Молча улыбнуться.",
              "next": "ch08.farewell_choice3"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day",
      "effects": [
        {
          "set": "flags.feed_reserve",
          "value": false
        },
        {
          "set": "flags.family_fed",
          "value": true
        },
        {
          "remove": "inventory",
          "value": "plant_feed"
        }
      ]
    },
    "ch08.farewell_choice1": {
      "id": "ch08.farewell_choice1",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну вот ты и дома. Теперь всё будет хорошо.",
          "id": "ch08.farewell_choice1.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он тихонько фыркнул, будто соглашаясь.",
          "id": "ch08.farewell_choice1.l02"
        }
      ],
      "title": "Забытый заповедник",
      "next": "ch08.family_farewell",
      "background": "sanctuary_day"
    },
    "ch08.farewell_choice2": {
      "id": "ch08.farewell_choice2",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Буду по тебе скучать, малыш. Даже по тому, как ты отбираешь у меня кровать.",
          "id": "ch08.farewell_choice2.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Лунтелёнок наклонил голову и прижался ближе.",
          "id": "ch08.farewell_choice2.l02"
        }
      ],
      "title": "Забытый заповедник",
      "next": "ch08.family_farewell",
      "background": "sanctuary_day"
    },
    "ch08.farewell_choice3": {
      "id": "ch08.farewell_choice3",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты улыбнулся, наблюдая, как он потёрся мордочкой о твою ладонь.",
          "id": "ch08.farewell_choice3.l01"
        }
      ],
      "title": "Забытый заповедник",
      "next": "ch08.family_farewell",
      "background": "sanctuary_day"
    },
    "ch08.family_farewell": {
      "id": "ch08.family_farewell",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты мягко провёл рукой по его голове. На этот раз малыш сам подставился под ладонь.",
          "id": "ch08.family_farewell.l01"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Вспомнилось, как вчера возле холодной арки он отстранялся даже от самого осторожного движения. Теперь он спокойно сидел рядом и, кажется, совершенно не хотел торопиться.",
          "id": "ch08.family_farewell.l02"
        },
        {
          "speaker": "jervis",
          "emotion": "neutral",
          "text": "Ну всё, иди. Тебя ждут.",
          "id": "ch08.family_farewell.l03"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Он ещё мгновение постоял, затем развернулся и побежал к семье.",
          "id": "ch08.family_farewell.l04"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Уже на полпути малыш оглянулся.",
          "id": "ch08.family_farewell.l05"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Ты помахал ему.",
          "id": "ch08.family_farewell.l06"
        },
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Среди тёплой зелени долины он наконец выглядел именно таким, каким должен был быть: совершенно счастливым.",
          "id": "ch08.family_farewell.l07",
          "choices": [
            {
              "id": "Ещё_немного_осмотреться",
              "text": "Ещё немного осмотреться.",
              "next": "ch08.sanctuary_hub"
            },
            {
              "id": "Покинуть_заповедник",
              "text": "Покинуть заповедник.",
              "next": "ch08.exit"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day",
      "effects": [
        {
          "set": "flags.baby_with_family",
          "value": true
        }
      ]
    },
    "ch08.family_repeat": {
      "id": "ch08.family_repeat",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "narrator",
          "emotion": "neutral",
          "text": "Малыш поднимает голову, замечает тебя и остаётся рядом с сородичами.",
          "id": "ch08.family_repeat.l01",
          "choices": [
            {
              "id": "Вернуться_в_долину",
              "text": "Вернуться в долину.",
              "next": "ch08.sanctuary_hub"
            }
          ]
        }
      ],
      "title": "Забытый заповедник",
      "background": "sanctuary_day"
    },
    "ch08.exit": {
      "id": "ch08.exit",
      "type": "dialogue",
      "lines": [
        {
          "speaker": "thought",
          "emotion": "neutral",
          "text": "Пожалуй, пора и мне домой.",
          "id": "ch08.exit.l01"
        }
      ],
      "title": "Забытый заповедник",
      "next": "ch09.intro",
      "background": "sanctuary_day",
      "redirects": [
        {
          "conditions": {
            "eq": [
              "flags.free_mode",
              true
            ]
          },
          "next": "ch09.free_hub"
        }
      ]
    }
  }
};
