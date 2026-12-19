const animals = {
  "cow": {
    "name": "Корова",
    "sound": "Му-у-у!",
    "facts": [
      "Корова пасётся на лугу и жуёт траву. Ещё она любит лежать и отдыхать.",
      "Корова мычит, когда зовёт телёнка или общается с другими коровами.",
      "Корова отрыгивает уже проглоченную траву, чтобы пережевать её ещё раз. Это называется жвачкой."
    ],
    "recording": {
      "file": "cow",
      "title": "Mudchute cow 1.ogg",
      "author": "Secretlondon",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "horse": {
    "name": "Лошадь",
    "sound": "И-го-го!",
    "facts": [
      "Лошадь ест траву и сено, а ещё умеет быстро скакать.",
      "Лошади могут ржать, чтобы позвать друг друга. Присмотрись: их уши поворачиваются к звуку.",
      "Лошадь может дремать стоя, но для глубокого сна обычно ложится."
    ],
    "recording": {
      "file": "horse",
      "title": "Wiehern.ogg",
      "author": "Hü; версия Jonnmann",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Wiehern.ogg"
    }
  },
  "sheep": {
    "name": "Овца",
    "sound": "Бе-е-е!",
    "facts": [
      "Овца пасётся и ест траву. У многих пород густая шерсть.",
      "Овцы часто держатся вместе. Мама-овца и ягнёнок зовут друг друга голосом.",
      "Шерсть многих домашних овец стригут. Из неё делают пряжу."
    ],
    "recording": {
      "file": "sheep",
      "title": "Sheep bleat.ogg",
      "author": "Eviatar Bach",
      "license": "CC0 1.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sheep_bleat.ogg",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  "goat": {
    "name": "Коза",
    "sound": "Ме-е-е!",
    "facts": [
      "Коза любит обгладывать листья, веточки и кустарники.",
      "Козы любопытны. Они ловко забираются на камни и пеньки.",
      "У коз зрачки похожи на горизонтальные прямоугольники."
    ],
    "recording": {
      "file": "goat",
      "title": "Herd of goats bleating.ogg",
      "author": "stephan (PDSounds)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Herd_of_goats_bleating.ogg"
    }
  },
  "pig": {
    "name": "Свинья",
    "sound": "Хрю-хрю!",
    "facts": [
      "Свинья роет землю пятачком и ищет еду по запаху.",
      "Она может хрюкать, когда исследует что-то новое или общается с другими свиньями.",
      "В жару свинья может валяться в грязи, чтобы охладиться."
    ],
    "recording": {
      "file": "pig",
      "title": "Mudchute pig 2.ogg",
      "author": "Secretlondon",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mudchute_pig_2.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "rooster": {
    "name": "Петух",
    "sound": "Ку-ка-ре-ку!",
    "facts": [
      "Петух ходит по двору, разгребает землю лапами и ищет зёрнышки и насекомых.",
      "Он кукарекает, чтобы дать знать: «Я здесь».",
      "Петух может кукарекать не только на рассвете, но и днём."
    ],
    "recording": {
      "file": "rooster",
      "title": "Rooster crowing.oga",
      "author": "Georgethewriter",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Rooster_crowing.oga",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "cat": {
    "name": "Кошка",
    "sound": "Мяу!",
    "facts": [
      "Кошка часто мяукает, когда хочет привлечь внимание человека.",
      "Усы помогают кошке замечать предметы совсем близко к мордочке.",
      "Мягкие подушечки лап позволяют ей ступать почти бесшумно."
    ],
    "recording": {
      "file": "cat",
      "title": "Meow.ogg",
      "author": "Dan Crosby (Dcrosby)",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Meow.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "dog": {
    "name": "Собака",
    "sound": "Гав-гав!",
    "facts": [
      "Собака лает, когда предупреждает, волнуется или хочет поиграть.",
      "По запаху собака умеет искать людей, игрушки и угощение.",
      "В жару она часто дышит с открытой пастью. Это помогает ей остыть."
    ],
    "recording": {
      "file": "dog",
      "title": "Barking of a dog.ogg",
      "author": "Amada44",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "rabbit": {
    "name": "Кролик",
    "sound": "Фыр-фыр!",
    "facts": [
      "Кролики обычно тихие, но могут фыркать и издавать короткие звуки.",
      "Задние лапы у кролика сильные. Они помогают ему прыгать.",
      "Кроличьи зубы растут всю жизнь. Когда кролик жуёт сено, зубы постепенно стачиваются."
    ],
    "recording": {
      "file": "rabbit",
      "title": "Rabbit oinks and squeaks",
      "author": "kessir",
      "license": "CC0 1.0",
      "source": "https://freesound.org/people/kessir/sounds/372075/",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  "donkey": {
    "name": "Осёл",
    "sound": "И-а! И-а!",
    "facts": [
      "У осла длинные уши. Он поворачивает их к звуку.",
      "Крик осла похож на два звука подряд. Один он издаёт на вдохе, другой на выдохе.",
      "Ослы любят общаться и могут крепко привязаться к своим товарищам."
    ],
    "recording": {
      "file": "donkey",
      "title": "157763 felix-blume a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav",
      "author": "Félix Blume",
      "license": "CC0 1.0",
      "source": "https://commons.wikimedia.org/wiki/File:157763_felix-blume_a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  "duck": {
    "name": "Селезень",
    "sound": "Квэк-квэк!",
    "facts": [
      "Селезень — это самец утки. У самца кряквы весной голова блестит зелёным.",
      "У селезня голос тише и хриплее, чем у самки кряквы.",
      "Перепонки между пальцами помогают грести по воде."
    ],
    "recording": {
      "file": "duck",
      "title": "Anas platyrhynchos - Mallard - XC62258.ogg",
      "author": "Jonathon Jongsma",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "goose": {
    "name": "Гусь",
    "sound": "Га-га-га!",
    "facts": [
      "Гуси гогочут, чтобы переговариваться со стаей.",
      "Длинная шея помогает гусю щипать траву и дотягиваться до растений в воде.",
      "Серый гусь — предок многих домашних гусей. В записи звучит серый гусь."
    ],
    "recording": {
      "file": "goose",
      "title": "Oca Vulgar.ogg",
      "author": "Vulcano",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Oca_Vulgar.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "swan": {
    "name": "Лебедь",
    "sound": "Хр-р-р!",
    "facts": [
      "У этого лебедя длинная изогнутая шея и чёрный бугорок над клювом. Его зовут лебедем-шипуном.",
      "Лебедь может зашипеть, если к нему подойти слишком близко.",
      "В записи слышны звуки лебедя в полёте и шум его крыльев."
    ],
    "recording": {
      "file": "swan",
      "title": "Cygnus olor - Mute Swan XC307509.mp3",
      "author": "Alexander Kürthy",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Cygnus_olor_-_Mute_Swan_XC307509.mp3",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  "turkey": {
    "name": "Индюк",
    "sound": "Кулды-кулды!",
    "facts": [
      "Индюк может расправить хвост веером.",
      "Мягкий нарост над клювом индюка может удлиняться, когда он красуется.",
      "Кулдыканье слышно издалека. Так индюк даёт о себе знать."
    ],
    "recording": {
      "file": "turkey",
      "title": "Gobbler.ogg",
      "author": "bod (PDSounds)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Gobbler.ogg"
    }
  },
  "bee": {
    "name": "Пчела",
    "sound": "Ж-ж-ж!",
    "facts": [
      "Пчела жужжит, когда быстро двигает крыльями.",
      "На цветках медоносная пчела собирает нектар и пыльцу.",
      "Пчела может движениями показать другим пчёлам, в какую сторону лететь за кормом."
    ],
    "recording": {
      "file": "bee",
      "title": "Buzzing bees.ogg",
      "author": "Serg Childed",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Buzzing_bees.ogg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  }
};
