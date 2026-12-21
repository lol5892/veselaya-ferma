const animals = {
  "cow": {
    "name": "Корова",
    "sound": "Му-у-у!",
    "facts": [
      "Корова возвращает в рот часть проглоченной травы и пережёвывает её ещё раз. Это называется жвачкой.",
      "В желудке коровы четыре отдела. В первом, самом большом, крошечные организмы помогают переварить траву."
    ],
    "recording": {
      "file": "cow",
      "title": "Mudchute cow 1.ogg",
      "author": "Secretlondon",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Из оригинала убран начальный щелчок (оставлен участок 0,22–2,185 с). Слегка снижен фон, выровнен уровень, края смягчены. MP3."
    },
    "habitat": "Домашние коровы живут на фермах. В тёплое время их часто выпускают на пастбище.",
    "behavior": "На лугу корова щиплет траву, а в хлеву может есть сено — высушенную траву.",
    "sources": [
      {
        "label": "Калифорнийский университет в Дейвисе · Как корова переваривает траву",
        "url": "https://clear.ucdavis.edu/explainers/dairy-cows-original-upcyclers"
      },
      {
        "label": "Университет штата Пенсильвания · Четыре отдела желудка",
        "url": "https://extension.psu.edu/from-feed-to-milk-understanding-rumen-function"
      }
    ]
  },
  "horse": {
    "name": "Лошадь",
    "sound": "И-го-го!",
    "facts": [
      "Лошадь умеет поворачивать уши по отдельности. Одно ухо может слушать звук сбоку, а другое — спереди.",
      "Лошадь может дремать стоя. Для той стадии сна, когда глаза быстро двигаются под веками, она обычно ложится."
    ],
    "recording": {
      "file": "horse",
      "title": "Hennissement de cheval #3",
      "author": "Joseph Sardin",
      "license": "CC0 1.0",
      "source": "https://lasonotheque.org/hennissement-de-cheval-3-s0863.html",
      "changes": "Новая настоящая запись одиночного ржания. Исходный WAV 48 кГц, фрагмент 0,095–1,87 с. Отфильтрован низкий гул, выровнен уровень, края смягчены. Сохранено в PCM WAV без сжатия с потерями.",
      "format": "wav",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "habitat": "Домашние лошади живут в конюшнях и на пастбищах. На лугу они могут пастись много часов в день.",
    "behavior": "Лошадь ест траву и сено. Во время выпаса она ходит по лугу и щиплет траву понемногу.",
    "sources": [
      {
        "label": "Университет штата Айова · Уши и слух лошади",
        "url": "https://www.extension.iastate.edu/equine/horses-ears-and-hearing"
      },
      {
        "label": "Университет штата Пенсильвания · Как отдыхает и пасётся лошадь",
        "url": "https://extension.psu.edu/recognizing-a-healthy-horse"
      },
      {
        "label": "Университет Ратгерса · Как спят лошади",
        "url": "https://esc.rutgers.edu/do-you-need-a-nap/"
      }
    ]
  },
  "sheep": {
    "name": "Овца",
    "sound": "Бе-е-е!",
    "facts": [
      "У многих овец растёт густое руно. После стрижки из шерсти можно сделать пряжу.",
      "Овцы в отаре могут отдыхать и пастись вместе. Когда рядом другие овцы, им безопаснее."
    ],
    "recording": {
      "file": "sheep",
      "title": "Sheep #2",
      "author": "Joseph Sardin",
      "license": "CC0 1.0",
      "source": "https://bigsoundbank.com/sheep-2-s2344.html",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Одиночное блеяние из исходного WAV 48 кГц. Слегка снижен гул, выровнен уровень, края смягчены. MP3."
    },
    "habitat": "Овец держат на фермах и выпускают на пастбища. Они часто пасутся вместе, одной отарой.",
    "behavior": "Овца щиплет траву и после выпаса может лечь, чтобы пережевать жвачку.",
    "sources": [
      {
        "label": "Зоопарк Миннесоты · Овцы",
        "url": "https://mnzoo.org/blog/animals/sheep/"
      },
      {
        "label": "Зоопарк Мэриленда · Котсуолдская овца",
        "url": "https://www.marylandzoo.org/animal/cotswold-sheep/"
      }
    ]
  },
  "goat": {
    "name": "Коза",
    "sound": "Ме-е-е!",
    "facts": [
      "Зрачки козы похожи на прямоугольники, вытянутые в стороны.",
      "Когда коза жуёт, она пользуется одной стороной рта за раз: её верхняя челюсть шире нижней."
    ],
    "recording": {
      "file": "goat",
      "title": "Bêlement de chèvre #1",
      "author": "Joseph Sardin",
      "license": "CC0 1.0",
      "source": "https://lasonotheque.org/belement-de-chevre-1-s0279.html",
      "changes": "Одиночное блеяние, взято из опубликованного WAV. Слегка снижен гул, выровнен уровень, края смягчены. MP3.",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "habitat": "Домашние козы живут на фермах. Они хорошо передвигаются по неровной земле.",
    "behavior": "Коза обкусывает листья и молодые ветки. Когда зелени мало, ей дают сено.",
    "sources": [
      {
        "label": "Смитсоновский национальный зоопарк · Домашняя коза",
        "url": "https://nationalzoo.si.edu/animals/goat"
      }
    ]
  },
  "pig": {
    "name": "Свинья",
    "sound": "Хрю-хрю!",
    "facts": [
      "Свинья отлично чует запахи и пользуется пятачком почти как лопаткой.",
      "В жару свинья может валяться в грязи. Грязная ванна помогает ей охладиться."
    ],
    "recording": {
      "file": "pig",
      "title": "Pig - Multiple Snorts 1 - 96kHz.wav",
      "author": "JarredGibb",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/JarredGibb/sounds/233184/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Фрагмент 0,01–2,045 с настоящих хрюков из публичного HQ MP3-превью. Снижены гул и тихий фон, смягчены пики и края, выровнен уровень."
    },
    "habitat": "Домашние свиньи живут на фермах. Если их выпускают в загон, они много времени проводят, исследуя землю.",
    "behavior": "Свинья ест разную пищу. Она может рыть землю пятачком и искать корешки или другую еду.",
    "sources": [
      {
        "label": "Калифорнийский университет · Поведение свиней",
        "url": "https://ucanr.edu/?legacy-file=205418.pdf&legacy-file-path=sites%2FMerced_4-H_Youth%2Ffiles%2F"
      },
      {
        "label": "Университет Клемсона · Зачем свиньям грязевые ванны",
        "url": "https://www.clemson.edu/extension/wildlife/wild-hogs/info.html"
      }
    ]
  },
  "rooster": {
    "name": "Петух",
    "sound": "Ку-ка-ре-ку!",
    "facts": [
      "Петух может кукарекать не только утром. Голос помогает ему заявить о себе.",
      "Куры иногда купаются в сухой пыли: приседают и подсыпают её крыльями под перья."
    ],
    "recording": {
      "file": "rooster",
      "title": "Rooster crowing.oga",
      "author": "Georgethewriter",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Rooster_crowing.oga",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Из исходной записи оставлено одно полное кукареканье (1,64–3,54 с). Снижен слишком высокий уровень, края смягчены. MP3."
    },
    "habitat": "Петух — самец домашней курицы. На ферме он живёт вместе с курами, в курятнике и во дворе.",
    "behavior": "Куры разгребают землю лапами и клюют то, что найдут: например, зёрна и насекомых.",
    "sources": [
      {
        "label": "Университетская служба Extension · Голоса кур",
        "url": "https://poultry.extension.org/articles/poultry-behavior/vocalization-of-chickens-in-small-and-backyard-poultry-flocks/"
      },
      {
        "label": "Университетская служба Extension · Повадки кур",
        "url": "https://poultry.extension.org/articles/poultry-behavior/normal-behaviors-of-chickens-in-small-and-backyard-poultry-flocks/"
      }
    ]
  },
  "cat": {
    "name": "Кошка",
    "sound": "Мяу!",
    "facts": [
      "Чувствительные усы помогают кошке замечать предметы совсем близко к мордочке.",
      "Кошка может втянуть когти во время ходьбы и выпустить, когда карабкается или ловит добычу."
    ],
    "recording": {
      "file": "cat",
      "title": "Meow.ogg",
      "author": "Dan Crosby (Dcrosby)",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Meow.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Одно мяуканье из оригинала. Отфильтрован низкочастотный гул, выровнен уровень, края смягчены. MP3."
    },
    "habitat": "Домашние кошки живут рядом с людьми: в домах, городах и на фермах.",
    "behavior": "Кошка — хищник. На ферме она может подкрасться к мыши и поймать её.",
    "sources": [
      {
        "label": "Мичиганский университет · Домашняя кошка",
        "url": "https://animaldiversity.org/accounts/Felis_catus/"
      },
      {
        "label": "Мичиганский университет · Семейство кошачьих",
        "url": "https://animaldiversity.org/accounts/Felidae/"
      },
      {
        "label": "VCA · Зачем кошке усы",
        "url": "https://vcahospitals.com/know-your-pet/why-do-cats-have-whiskers"
      }
    ]
  },
  "dog": {
    "name": "Собака",
    "sound": "Гав-гав!",
    "facts": [
      "Собаки переговариваются лаем, поскуливанием и другими звуками. Положение ушей и хвоста тоже передаёт сигналы.",
      "Собака может различать запахи там, где человек ничего не замечает. Это помогает ей идти по следу."
    ],
    "recording": {
      "file": "dog",
      "title": "Barking of a dog.ogg",
      "author": "Amada44",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Фрагмент 0,06–2,59 с из оригинала, три лая. Слегка снижен гул, добавлен запас по пику, края смягчены. MP3."
    },
    "habitat": "Домашние собаки живут рядом с людьми. На ферме собака может помогать пасти животных.",
    "behavior": "Собака ест корм, который приготовил человек, и исследует незнакомые места прежде всего по запахам.",
    "sources": [
      {
        "label": "Мичиганский университет · Домашняя собака",
        "url": "https://animaldiversity.org/accounts/Canis_lupus_familiaris/"
      }
    ]
  },
  "rabbit": {
    "name": "Кролик",
    "sound": "Фыр-фыр!",
    "facts": [
      "Зубы кролика растут всю жизнь. Они стачиваются, когда он жуёт.",
      "У кролика крупные задние лапы. Он отталкивается ими, когда прыгает."
    ],
    "recording": {
      "file": "rabbit",
      "title": "Sounds of a rollicking House Rabbit",
      "author": "Fiver, der Hellseher",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sounds_of_a_rollicking_House_Rabbit.flac",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Голос возбуждённого домашнего кролика, фрагмент 11,14–13,19 с из исходного FLAC. Снижен гул и шорох, выровнен уровень, края смягчены. Производный MP3 под CC BY-SA 4.0."
    },
    "habitat": "Домашние кролики живут рядом с человеком. Их предки, дикие европейские кролики, прячутся в норах.",
    "behavior": "Кролик ест растительную пищу. Трава и сено помогают ему долго жевать.",
    "sources": [
      {
        "label": "Зоопарк Брукфилда · Домашний кролик",
        "url": "https://www.brookfieldzoo.org/animals/domestic-rabbit"
      },
      {
        "label": "VCA · Зубы кролика",
        "url": "https://vcahospitals.com/know-your-pet/dental-disease-in-rabbits"
      },
      {
        "label": "Цюрихский зоопарк · Домашний кролик и его дикие предки",
        "url": "https://zoo.ch/en/conservation/animal-and-plant-encyclopedia/domestic-rabbit"
      }
    ]
  },
  "donkey": {
    "name": "Осёл",
    "sound": "И-а! И-а!",
    "facts": [
      "В длинных ушах осла много кровеносных сосудов. Когда уши отдают тепло, ослу легче охладиться.",
      "У каждого осла свой голос. Иногда ослиное «и-а» слышно издалека."
    ],
    "recording": {
      "file": "donkey",
      "title": "157763 felix-blume a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav",
      "author": "Félix Blume",
      "license": "CC0 1.0",
      "source": "https://commons.wikimedia.org/wiki/File:157763_felix-blume_a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "В выпуске v5 сохранён тот же MP3 из v4 побайтно. В v4 запись обрезана до первых 12 секунд и переведена в MP3."
    },
    "habitat": "Домашние ослы живут на фермах. Их дикие предки обитают в сухих районах Африки.",
    "behavior": "Осёл ест траву и другие растения. На ферме его могут кормить сеном.",
    "sources": [
      {
        "label": "Смитсоновский национальный зоопарк · Миниатюрный осёл",
        "url": "https://www.nationalzoo.si.edu/animals/miniature-donkey"
      }
    ]
  },
  "duck": {
    "name": "Селезень",
    "sound": "Квэк-квэк!",
    "facts": [
      "Зелёная блестящая голова — примета селезня кряквы в ярком наряде. У самки перья в основном бурые.",
      "За едой кряква опускает голову в воду. Хвост при этом может торчать над поверхностью."
    ],
    "recording": {
      "file": "duck",
      "title": "Anas platyrhynchos - Mallard - XC62258.ogg",
      "author": "Jonathon Jongsma",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "В выпуске v5 сохранён тот же MP3 из v4 побайтно. В v4 исходный Ogg переведён в MP3 целиком. В записи звучит кряква."
    },
    "habitat": "Кряквы живут у прудов, озёр, рек и болот. Их можно увидеть и в городских парках.",
    "behavior": "Кряква ищет у поверхности семена, части растений и мелких водных животных.",
    "sources": [
      {
        "label": "Корнеллская лаборатория орнитологии · Как узнать крякву",
        "url": "https://www.allaboutbirds.org/guide/Mallard/id"
      },
      {
        "label": "Корнеллская лаборатория орнитологии · Где живёт и чем питается кряква",
        "url": "https://www.allaboutbirds.org/guide/Mallard/lifehistory"
      }
    ],
    "recordingNote": "На рисунке селезень, самец кряквы. В записи звучит кряква."
  },
  "goose": {
    "name": "Гусь",
    "sound": "Га-га-га!",
    "facts": [
      "Серый гусь — предок многих пород домашних гусей.",
      "Серого гуся в полёте можно узнать по светлым участкам на передней части крыльев."
    ],
    "recording": {
      "file": "goose",
      "title": "geese honking",
      "author": "Val_Saville",
      "license": "CC BY 3.0",
      "source": "https://freesound.org/people/Val_Saville/sounds/202951/",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Белые домашние гуси. Фрагмент 5,84–7,00 с из публичного HQ MP3-превью. Слегка снижен фон, выровнен уровень, края смягчены."
    },
    "habitat": "Белого домашнего гуся можно встретить на ферме. Дикий серый гусь живёт у водоёмов и кормится на лугах или полях.",
    "behavior": "Гуси щиплют траву. Серые гуси также едят корешки и листья злаков.",
    "sources": [
      {
        "label": "RSPB · Серый гусь",
        "url": "https://www.rspb.org.uk/birds-and-wildlife/greylag-goose/"
      },
      {
        "label": "Корнеллская лаборатория орнитологии · Как узнать серого гуся",
        "url": "https://www.allaboutbirds.org/guide/Graylag_Goose/id"
      }
    ],
    "recordingNote": "В записи звучат белые домашние гуси."
  },
  "swan": {
    "name": "Лебедь",
    "sound": "Хр-р-р!",
    "facts": [
      "У взрослого шипуна над основанием оранжевого клюва виден чёрный бугорок.",
      "Шипун умеет шипеть. В полёте его крылья издают ритмичный шум."
    ],
    "recording": {
      "file": "swan",
      "title": "Waterfowl - Mute Swan; Three Grunts, Medium to Distant Perspective",
      "author": "TheKingOfGeeks360 (TKOG360)",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/TheKingOfGeeks360/sounds/846652/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Три тихих ворчания лебедя-шипуна (Cygnus olor), фрагмент 0,095–2,045 с из публичного HQ MP3-превью. Ослаблены низкий гул, верхние частоты и фон в паузах. Смягчены пики и края, выровнен уровень."
    },
    "habitat": "Лебедь-шипун живёт на прудах, озёрах и реках с водными растениями.",
    "behavior": "Он вытягивает шею и достаёт водные растения со дна или собирает их с поверхности.",
    "sources": [
      {
        "label": "Корнеллская лаборатория орнитологии · Как живёт лебедь-шипун",
        "url": "https://www.allaboutbirds.org/guide/Mute_Swan/lifehistory"
      },
      {
        "label": "Корнеллская лаборатория орнитологии · Звуки лебедя-шипуна",
        "url": "https://www.allaboutbirds.org/guide/Mute_Swan/sounds"
      }
    ],
    "recordingNote": "В записи звучат три тихих ворчания лебедя-шипуна."
  },
  "turkey": {
    "name": "Индюк",
    "sound": "Кулды-кулды!",
    "facts": [
      "Красуясь, индюк раскрывает хвост веером и распушает перья.",
      "Дикие индейки могут ночевать на ветках деревьев. Вечером они взлетают с земли."
    ],
    "recording": {
      "file": "turkey",
      "title": "Gobbler.ogg",
      "author": "bod (PDSounds)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Gobbler.ogg",
      "changes": "Из исходной записи оставлен один полный зов индюка (4,27–5,46 с). Выровнен уровень, края смягчены. MP3."
    },
    "habitat": "Домашние индейки живут на фермах. Их дикие сородичи встречаются в лесах и на опушках Северной Америки.",
    "behavior": "Индейки ищут еду на земле. Дикие индейки едят семена, орехи, ягоды и иногда насекомых.",
    "sources": [
      {
        "label": "Смитсоновский национальный зоопарк · Индейка",
        "url": "https://www.nationalzoo.si.edu/animals/wild-turkey"
      },
      {
        "label": "Корнеллская лаборатория орнитологии · Повадки дикой индейки",
        "url": "https://www.allaboutbirds.org/guide/Wild_Turkey/lifehistory"
      }
    ]
  },
  "bee": {
    "name": "Пчела",
    "sound": "Ж-ж-ж!",
    "facts": [
      "Пчела может станцевать в улье и показать другим пчёлам, в какую сторону и как далеко лететь за кормом.",
      "Рабочая пчела несёт пыльцу на задних лапках. Иногда видно два жёлтых комочка, похожих на маленькие корзинки."
    ],
    "recording": {
      "file": "bee",
      "title": "Bee recorded individually | Ida",
      "author": "Félix Blume",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/felix.blume/sounds/588523/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Фрагмент 1:08,96–1:12,04 из публичного HQ MP3-превью. Снижены гул и фоновый шум, выровнен уровень, края смягчены."
    },
    "habitat": "Медоносные пчёлы живут большой семьёй. На пасеке для них ставят ульи, а в природе семья может поселиться в дупле.",
    "behavior": "Пчёлы собирают с цветков нектар и пыльцу. У улья одни пчёлы передают нектар другим.",
    "sources": [
      {
        "label": "Университет Флориды · Жизнь медоносных пчёл",
        "url": "https://ask.ifas.ufl.edu/publication/4h419"
      },
      {
        "label": "Университет штата Аризона · О медоносных пчёлах",
        "url": "https://askabiologist.asu.edu/explore/honey-bees"
      },
      {
        "label": "Университет Флориды · Как пчёлы носят пыльцу",
        "url": "https://ask.ifas.ufl.edu/publication/in868"
      }
    ]
  },
  "hen": {
    "name": "Курица",
    "sound": "Ко-ко-ко!",
    "facts": [
      "Курица может лечь в сухую землю, взъерошить перья и посыпать себя пылью. Со стороны похоже на игру, но так она ухаживает за оперением.",
      "У курицы есть особый тихий зов, которым она подзывает цыплят к корму."
    ],
    "recording": {
      "file": "hen",
      "title": "Chicken clucking",
      "author": "Breviceps",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/Breviceps/sounds/456803/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Подлинная запись, фрагмент 2.78–5.24 с. Смягчены края, убраны низкий гул и часть высоких шумов, отрегулирована громкость. MP3."
    },
    "habitat": "Домашние куры ночуют в курятнике. Внутри есть сухая подстилка, гнёзда и насесты — перекладины, на которые птицы забираются отдыхать.",
    "behavior": "Курица разгребает землю лапами, а затем подбирает клювом семена, травинки и мелких насекомых.",
    "sources": [
      {
        "label": "Alabama Cooperative Extension · Поведение домашних кур",
        "url": "https://www.aces.edu/blog/topics/poultry/common-backyard-chicken-behaviors/"
      },
      {
        "label": "Исследование · Голосовые сигналы курицы у корма",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12115288/"
      },
      {
        "label": "Extension · Пищеварение птиц и мускульный желудок",
        "url": "https://poultry.extension.org/articles/poultry-anatomy/avian-digestive-system/"
      }
    ]
  },
  "chick": {
    "name": "Цыплёнок",
    "sound": "Пи-пи-пи!",
    "facts": [
      "Цыплёнок обычно вылупляется примерно через 21 день. Пробить скорлупу ему помогает маленький бугорок на клюве — яйцевой зуб.",
      "Незадолго до вылупления птенцы уже издают звуки в яйце. Наседка тоже может тихо квохтать, сидя на кладке."
    ],
    "recording": {
      "file": "chick",
      "title": "Chick chirping",
      "author": "jsbarrett",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/jsbarrett/sounds/200331/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Подлинная запись, фрагмент 0.02–2.74 с. Смягчены края, убраны низкий гул и часть высоких шумов, отрегулирована громкость. MP3."
    },
    "habitat": "Цыплёнок — детёныш курицы. Сразу после вылупления он покрыт пухом. Позже на крыльях и хвосте начинают расти настоящие перья.",
    "behavior": "Когда пух обсохнет, цыплёнок уже способен ходить и клевать. Курица показывает ему, где искать корм.",
    "sources": [
      {
        "label": "Extension · Как развивается цыплёнок",
        "url": "https://poultry.extension.org/articles/poultry-anatomy/avian-embryology/"
      },
      {
        "label": "MSD Veterinary Manual · Поведение кур и цыплят",
        "url": "https://www.msdvetmanual.com/behavior/behavior-of-poultry/behavior-of-poultry"
      }
    ]
  },
  "quail": {
    "name": "Перепёлка",
    "sound": "Тю-р-р!",
    "facts": [
      "На скорлупе перепелиных яиц часто видны тёмные пятна. У разных яиц они могут быть крупными, мелкими или почти сливаться.",
      "Японский перепел становится взрослым уже примерно в шесть недель. Это чуть больше месяца."
    ],
    "recording": {
      "file": "quail",
      "title": "Fowl - Japanese Quail; Three Trills, Various Perspectives",
      "author": "TheKingOfGeeks360 (TKOG360)",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/TheKingOfGeeks360/sounds/842309/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Подлинная запись, фрагмент 0.16–4.05 с. Смягчены края, убраны низкий гул и часть высоких шумов, отрегулирована громкость. MP3."
    },
    "habitat": "На фермах часто держат японских перепелов. Они гораздо меньше кур и большую часть времени проводят на земле.",
    "behavior": "Перепёлка склёвывает семена и мелких беспозвоночных. Клюв у неё короткий и удобный для сбора пищи с земли.",
    "sources": [
      {
        "label": "Extension · Японские перепела на небольших фермах",
        "url": "https://poultry.extension.org/articles/poultry-management/raising-japanese-quail-in-small-and-backyard-flocks/"
      },
      {
        "label": "Mississippi State University Extension · Сроки вылупления",
        "url": "https://extension.msstate.edu/publications/the-avian-embryo"
      }
    ]
  },
  "guineafowl": {
    "name": "Цесарка",
    "sound": "Чек-чек!",
    "facts": [
      "Если цесарка заметит незнакомое животное или услышит подозрительный шум, она громко кричит.",
      "Цесарки обычно держатся вместе и перекликаются. Если одна птица отстала, голос помогает ей найти остальных."
    ],
    "recording": {
      "file": "guineafowl",
      "title": "Fowl - Guineafowl, Domestic Guineafowl; Two Vocalizations",
      "author": "TheKingOfGeeks360 (TKOG360)",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/TheKingOfGeeks360/sounds/777761/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Подлинная запись, фрагмент 0.01–1.76 с. Смягчены края, убраны низкий гул и часть высоких шумов, отрегулирована громкость. MP3."
    },
    "habitat": "Домашние цесарки произошли от птиц из Африки. На ферме они гуляют группой и могут ночевать в птичнике, как куры.",
    "behavior": "Цесарка умеет летать, но по двору охотнее бегает. При опасности она иногда взлетает или забирается повыше.",
    "sources": [
      {
        "label": "Extension · Цесарки на небольших фермах",
        "url": "https://poultry.extension.org/articles/poultry-management/raising-guinea-fowl-in-small-and-backyard-flocks/"
      }
    ]
  }
};
