window.JERVIS = {
  "assets": {
    "backgrounds": {
      "common_room_dialogue_day": "assets/backgrounds/common_room_dialogue_day.webp",
      "greenhouse_dialogue": "assets/backgrounds/greenhouse_dialogue.webp",
      "greenhouse_overview_day": "assets/backgrounds/greenhouse_overview_day.webp",
      "courtyard_overview": "assets/backgrounds/courtyard_overview.webp",
      "library_dialogue": "assets/backgrounds/library_dialogue.webp",
      "stadium_overview": "assets/backgrounds/stadium_overview.webp",
      "stadium_dialogue": "assets/backgrounds/stadium_dialogue.webp",
      "bedroom_day": "assets/backgrounds/bedroom_day.webp",
      "bedroom_night": "assets/backgrounds/bedroom_night.webp",
      "greenhouse_overview_night": "assets/backgrounds/greenhouse_overview_night.webp",
      "common_room_dialogue_night": "assets/backgrounds/common_room_dialogue_night.webp",
      "library_overview": "assets/backgrounds/library_overview.webp",
      "common_room_overview": "assets/backgrounds/common_room_overview.webp",
      "great_hall_dialogue": "assets/backgrounds/great_hall_dialogue.webp",
      "courtyard_dialogue": "assets/backgrounds/courtyard_dialogue.webp",
      "corridor_day": "assets/backgrounds/corridor_day.webp",
      "forest_edge_day": "assets/backgrounds/forest_edge_day.webp",
      "hidden_clearing_day": "assets/backgrounds/hidden_clearing_day.webp",
      "hidden_clearing_night": "assets/backgrounds/hidden_clearing_night.webp",
      "sanctuary_day": "assets/backgrounds/sanctuary_day.webp",
      "birthday_room_evening": "assets/backgrounds/birthday_room_evening.webp",
      "birthday_room_dialogue_evening": "assets/backgrounds/birthday_room_dialogue_evening.webp"
    },
    "map": "assets/ui/map.webp",
    "book": "assets/ui/book.webp",
    "ui": {
      "dialogue_window": "assets/ui/dialogue_window.png",
      "speaker_nameplate": "assets/ui/speaker_nameplate.png",
      "choice_button": "assets/ui/choice_button.png",
      "choice_button_active": "assets/ui/choice_button_active.png",
      "continue_arrow": "assets/ui/continue_arrow.png",
      "btn_settings": "assets/ui/btn_settings.png",
      "btn_map": "assets/ui/btn_map.png",
      "btn_close": "assets/ui/btn_close.png",
      "btn_back": "assets/ui/btn_back.png"
    }
  },
  "characters": {
    "eli": {
      "name": "Элейн Тодд",
      "sprite": "assets/sprites/eli.png",
      "portraits": {
        "neutral": "assets/portraits/eli/neutral.png",
        "smile": "assets/portraits/eli/smile.png",
        "surprise": "assets/portraits/eli/surprise.png",
        "thoughtful": "assets/portraits/eli/thoughtful.png"
      },
      "style": "bust"
    },
    "izzy": {
      "name": "Изабелла Моррей",
      "sprite": "assets/sprites/izzy.png",
      "portraits": {
        "neutral": "assets/portraits/izzy/neutral.png",
        "smile": "assets/portraits/izzy/smile.png",
        "surprise": "assets/portraits/izzy/surprise.png",
        "thoughtful": "assets/portraits/izzy/thoughtful.png"
      },
      "style": "bust"
    },
    "adi": {
      "name": "Аделин Эйвери",
      "sprite": "assets/sprites/adi.png",
      "portraits": {
        "neutral": "assets/portraits/adeline/neutral.png",
        "smile": "assets/portraits/adeline/smile.png",
        "surprise": "assets/portraits/adeline/surprise.png"
      },
      "style": "bust"
    },
    "wendy": {
      "name": "Венди Гренуй",
      "sprite": "assets/sprites/wendy.png",
      "portraits": {
        "neutral": "assets/portraits/wendy/neutral.png",
        "smile": "assets/portraits/wendy/smile.png",
        "surprise": "assets/portraits/wendy/surprise.png"
      },
      "style": "bust"
    },
    "ses": {
      "name": "Сесилио Пирас",
      "sprite": "assets/sprites/ses.png",
      "portraits": {
        "neutral": "assets/portraits/cecilio/neutral.png",
        "smile": "assets/portraits/cecilio/smile.png",
        "surprise": "assets/portraits/cecilio/surprise.png"
      },
      "style": "bust"
    },
    "lina": {
      "name": "Лина Скотт",
      "sprite": "assets/sprites/lina.png",
      "portraits": {
        "neutral": "assets/portraits/lina/neutral.png",
        "smile": "assets/portraits/lina/smile.png",
        "surprise": "assets/portraits/lina/surprise.png"
      },
      "style": "bust"
    },
    "thea": {
      "name": "Ретея Хьюз",
      "sprite": "assets/sprites/thea.png",
      "portraits": {
        "neutral": "assets/portraits/reteya/neutral.png",
        "smile": "assets/portraits/reteya/smile.png",
        "surprise": "assets/portraits/reteya/surprise.png"
      },
      "style": "bust"
    },
    "jervis": {
      "name": "Джервис Уоттс",
      "portraits": {
        "neutral": "assets/portraits/jervis/neutral.png",
        "smile": "assets/portraits/jervis/smile.png",
        "surprise": "assets/portraits/jervis/surprise.png"
      },
      "style": "bust"
    }
  },
  "locations": {
    "common_room": {
      "name": "Гостиная",
      "subtitle": "Тепло камина и знакомые голоса",
      "overview": "common_room_overview",
      "dialogue": "common_room_dialogue_day",
      "npcs": [
        {
          "character": "eli",
          "x": 0.48,
          "y": 0.83,
          "height": 0.148,
          "pose": "standing",
          "scene": "ch01.eli",
          "repeat": "ch01.eli_repeat",
          "visited": "visits.eli"
        },
        {
          "character": "izzy",
          "x": 0.249,
          "y": 0.702,
          "height": 0.145,
          "pose": "sofa_notebook",
          "scene": "ch01.izzy",
          "repeat": "ch01.izzy_repeat",
          "visited": "visits.izzy"
        }
      ],
      "foreground": "assets/sprites/sofa_foreground.png",
      "map": {
        "x": 0.205,
        "y": 0.778,
        "names": "Элейн Тодд · Изабелла Моррей"
      },
      "scene": "ch01.common_room",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    },
    "stadium": {
      "name": "Стадион",
      "subtitle": "Снег скрипит у самого края поля",
      "overview": "stadium_overview",
      "dialogue": "stadium_dialogue",
      "npcs": [
        {
          "character": "adi",
          "x": 0.39,
          "y": 0.819,
          "height": 0.105,
          "pose": "standing",
          "scene": "ch01.adi",
          "repeat": "ch01.adi_repeat",
          "visited": "visits.adi"
        },
        {
          "character": "wendy",
          "x": 0.64,
          "y": 0.862,
          "height": 0.108,
          "pose": "standing",
          "scene": "ch01.wendy",
          "repeat": "ch01.wendy_repeat",
          "visited": "visits.wendy"
        }
      ],
      "map": {
        "x": 0.856,
        "y": 0.453,
        "names": "Аделин Эйвери · Венди Гренуй"
      },
      "scene": "ch01.stadium",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    },
    "greenhouse": {
      "name": "Теплицы",
      "subtitle": "За стеклом — зима. Здесь — зелень",
      "overview": "greenhouse_overview_day",
      "dialogue": "greenhouse_dialogue",
      "npcs": [
        {
          "character": "ses",
          "x": 0.589,
          "y": 0.746,
          "height": 0.12,
          "pose": "standing",
          "scene": "ch01.ses",
          "repeat": "ch01.ses_repeat",
          "visited": "visits.ses"
        }
      ],
      "map": {
        "x": 0.791,
        "y": 0.175,
        "names": "Сесилио Пирас"
      },
      "scene": "ch01.greenhouse",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    },
    "library": {
      "name": "Библиотека",
      "subtitle": "Тихий шелест страниц",
      "overview": "library_overview",
      "dialogue": "library_dialogue",
      "npcs": [
        {
          "character": "lina",
          "x": 0.445,
          "y": 0.735,
          "height": 0.115,
          "pose": "reading",
          "scene": "ch01.lina",
          "repeat": "ch01.lina_repeat",
          "visited": "visits.lina"
        }
      ],
      "map": {
        "x": 0.425,
        "y": 0.745,
        "names": "Лина Скотт"
      },
      "scene": "ch01.library",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    },
    "courtyard": {
      "name": "Двор",
      "subtitle": "Утро, укутанное снегом",
      "overview": "courtyard_overview",
      "dialogue": "courtyard_dialogue",
      "npcs": [
        {
          "character": "thea",
          "x": 0.506,
          "y": 0.798,
          "height": 0.108,
          "pose": "standing",
          "scene": "ch01.thea",
          "repeat": "ch01.thea_repeat",
          "visited": "visits.thea"
        }
      ],
      "map": {
        "x": 0.634,
        "y": 0.505,
        "names": "Ретея Хьюз"
      },
      "scene": "ch01.courtyard",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    }
  },
  "map": {
    "title": "Карта Мародёров",
    "breakfast": {
      "name": "Большой зал",
      "names": "Отправиться на завтрак",
      "x": 0.365,
      "y": 0.22,
      "scene": "ch01.hall",
      "conditions": {
        "eq": [
          "phase",
          "morning"
        ]
      }
    },
    "conditions": {
      "all": [
        {
          "eq": [
            "flags.map_unlocked",
            true
          ]
        },
        {
          "eq": [
            "phase",
            "morning"
          ]
        }
      ]
    },
    "intro": "ch01.map_intro"
  }
};

window.JERVIS.backgroundSlots = {
  "corridor_day": {
    "path": "assets/backgrounds/corridor_day.webp",
    "status": "ready",
    "label": "Коридор, день",
    "fallback": "gradient",
    "hotspots": [],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  },
  "forest_edge_day": {
    "path": "assets/backgrounds/forest_edge_day.webp",
    "status": "ready",
    "label": "Опушка, день",
    "fallback": "gradient",
    "hotspots": [
      {
        "id": "flower1",
        "x": 0.28,
        "y": 0.67
      },
      {
        "id": "flower2",
        "x": 0.72,
        "y": 0.58
      },
      {
        "id": "flower3",
        "x": 0.57,
        "y": 0.42
      },
      {
        "id": "tracks",
        "x": 0.5,
        "y": 0.32
      }
    ],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  },
  "hidden_clearing_day": {
    "path": "assets/backgrounds/hidden_clearing_day.webp",
    "status": "ready",
    "label": "Скрытая поляна, день",
    "fallback": "gradient",
    "hotspots": [
      {
        "id": "baby",
        "x": 0.47,
        "y": 0.69
      },
      {
        "id": "arch",
        "x": 0.5,
        "y": 0.42
      },
      {
        "id": "crystal",
        "x": 0.71,
        "y": 0.78
      }
    ],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  },
  "hidden_clearing_night": {
    "path": "assets/backgrounds/hidden_clearing_night.webp",
    "status": "ready",
    "label": "Скрытая поляна, ночь",
    "fallback": "gradient",
    "hotspots": [
      {
        "id": "life",
        "x": 0.29,
        "y": 0.63
      },
      {
        "id": "light",
        "x": 0.72,
        "y": 0.63
      },
      {
        "id": "bond",
        "x": 0.5,
        "y": 0.29
      }
    ],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  },
  "sanctuary_day": {
    "path": "assets/backgrounds/sanctuary_day.webp",
    "status": "ready",
    "label": "Заповедник, день",
    "fallback": "gradient",
    "hotspots": [
      {
        "id": "slab",
        "x": 0.19,
        "y": 0.65
      },
      {
        "id": "family",
        "x": 0.72,
        "y": 0.55
      },
      {
        "id": "creatures",
        "x": 0.33,
        "y": 0.48
      }
    ],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  },
  "birthday_room_evening": {
    "path": "assets/backgrounds/birthday_room_evening.webp",
    "status": "ready",
    "label": "Праздничная комната, вечер",
    "fallback": "gradient",
    "hotspots": [
      {
        "id": "friends",
        "x": 0.5,
        "y": 0.46
      },
      {
        "id": "cake",
        "x": 0.5,
        "y": 0.72
      }
    ],
    "preferredSize": {
      "width": 941,
      "height": 1672
    },
    "format": "webp"
  }
};
window.JERVIS.characters.everyone={name:"Все вместе",portraits:{}};
