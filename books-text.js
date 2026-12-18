function buildFullBookReaderData(catalogProducts) {
  const catalogMap = new Map(
    (Array.isArray(catalogProducts) ? catalogProducts : []).map((p) => [p.id, p])
  );

  const booksGuides = [
    {
      id: "book-1",
      title: "Абай жолы (I–II том)",
      author: "Мұхтар Әуезов",
      themeTag: "Даналық · Ел тағдыры · Махаббат пен сағыныш",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Шыңғыс етегіндегі өмір мен рухани өсу",
            paragraphs: [
              "Роман жас Абайдың өмірге алғаш көз ашқан, әкесі Құнанбайдың қатал билігі мен ел ішіндегі тартыстарды көрген кезеңінен басталады. Әжесі Зере мен анасы Ұлжанның мейірімі Абайдың жүрегінде әділдік пен жылулықты сақтайды.",
              "Шығармада ел тағдырымен қатар жастық шақтың нәзік сезімдері, Тоғжанға деген мөлдір махаббат пен сағыныш, өнер мен сөздің құдіреті терең ашылады."
            ],
            highlightQuote: "«Махаббатсыз дүние бос, хайуанға оны қосыңдар» — жүрек тазалығы мен шынайы сүйіспеншіліктің биік үлгісі.",
            highlightSource: "Абай жолы · Көңіл мен сезім үзіндісі"
          },
          ru: {
            heading: "Сюжет: Жизнь у подножия Чингиза и духовное становление",
            paragraphs: [
              "Повествование начинается с юности Абая, когда он наблюдает суровую власть отца Кунанбая и степные споры. Доброта бабушки Зере и матери Улжан хранит в его душе милосердие и чувство справедливости.",
              "Наряду с судьбой народа в романе тонко раскрываются светлые чувства юности, любовь к Тогжан, тоска и преобразующая сила живого слова."
            ],
            highlightQuote: "«Без любви мир пуст» — глубокое размышление о чистоте сердца и подлинном чувстве.",
            highlightSource: "Путь Абая · Избранная цитата"
          },
          en: {
            heading: "Plot: Steppe Life, Love, and Inner Awakening",
            paragraphs: [
              "The novel opens on young Abai witnessing Kunanbai's firm rule and clan rivalries across the steppe, while Zere and Ulzhan keep compassion and fairness alive in his heart.",
              "Alongside public destiny, it portrays tender youth, devotion to Togzhan, longing, and the moral power of poetry and truth."
            ],
            highlightQuote: "“Without love the world is empty” — a timeless reflection on purity of heart and genuine affection.",
            highlightSource: "The Path of Abai · Key Excerpt"
          }
        },
        {
          kk: {
            heading: "Басты ойы: Адам болу және ақыл мен жүрек үйлесімі",
            paragraphs: [
              "Абай руаралық араздықтан биік тұрып, халқын білімге, еңбекке және рухани тазалыққа үндейді. Ол үшін нағыз байлық — мал емес, терең ақыл мен адал жүрек."
            ],
            highlightQuote: "«Адам болам десеңіз — талап, еңбек, терең ой, қанағат, рақым ойлап қой.»",
            highlightSource: "Абай даналығы"
          },
          ru: {
            heading: "Главная мысль: Гармония ума и сердца",
            paragraphs: [
              "Возвышаясь над родовой враждой, герой призывает к просвещению, честному труду и внутренней чистоте, где главное богатство — разум и совесть."
            ],
            highlightQuote: "«Если хочешь стать достойным человеком — храни стремление, труд, глубокую мысль, умеренность и сострадание.»",
            highlightSource: "Мудрость романа"
          },
          en: {
            heading: "Core Theme: Harmony of Reason and Compassion",
            paragraphs: [
              "Rising above clan feud, the narrative calls toward learning, honest work, and moral clarity, valuing wisdom and integrity above wealth."
            ],
            highlightQuote: "“Strive for earnest effort, honest labor, deep thought, contentment, and mercy.”",
            highlightSource: "Core Reflection"
          }
        }
      ]
    },
    {
      id: "book-2",
      title: "Қара сөздер",
      author: "Абай Құнанбайұлы",
      themeTag: "Нақыл сөздер · Психология · Тәрбие",
      chapters: [
        {
          kk: {
            heading: "Не туралы: Адамның ішкі жан дүниесіне айна",
            paragraphs: [
              "«Қара сөздер» — ұзақ баяндау емес, адамның өзіне-өзі есеп беретін терең философиялық толғамдары. Мұнда жалқаулық, мақтаншақтық, надандық пен шынайы білімнің айырмасы ашық айтылады.",
              "Әр сөз оқырманды дайын жауапқа емес, өз өмірін, әдетін және мақсатын таразылауға шақырады."
            ],
            highlightQuote: "«Жүректің көзі ашылса, адамның өткені мен кеткені, көңілдегі сыры анық көрінеді.»",
            highlightSource: "Қара сөз · Үздік нақыл"
          },
          ru: {
            heading: "О чём книга: Зеркало внутреннего мира человека",
            paragraphs: [
              "«Слова назидания» — это концентрированные философские размышления о том, как человек оценивает себя, свои привычки и жизненный выбор.",
              "Каждое слово помогает отличить показное от подлинного и направляет к осознанному росту."
            ],
            highlightQuote: "«Когда открывается око сердца, яснее видится истинный смысл пережитого.»",
            highlightSource: "Слова назидания · Цитата"
          },
          en: {
            heading: "What It Is About: A Mirror to the Inner Self",
            paragraphs: [
              "Rather than a long plot, these reflections examine character, habits, vanity, and sincere learning with sharp clarity.",
              "Each piece invites honest self-examination and purposeful living."
            ],
            highlightQuote: "“When the inner eye awakens, true meaning becomes clear beyond surface appearances.”",
            highlightSource: "Words of Edification · Quote"
          }
        }
      ]
    },
    {
      id: "book-3",
      title: "Қан мен тер",
      author: "Әбдіжәміл Нұрпейісов",
      themeTag: "Тағдыр · Махаббат сынағы · Теңіз",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Арал жағасындағы махаббат пен ауыр таңдау",
            paragraphs: [
              "Оқиға Арал теңізінің жағасында өтеді. Қарапайым балықшы Еламанның өмірі мен Ақбалаға деген шынайы сезімі қоғамдық өзгерістер мен өмірдің қатал сындарымен тоғысады.",
              "Кітап адалдық, ар-намыс және адамның ең ауыр сәтте өз болмысын жоғалтпауын көрсетеді."
            ],
            highlightQuote: "«Шын сүйіспеншілік ауыр күндерде сыналады; жүрек жақынын тастамайды.»",
            highlightSource: "Қан мен тер · Сезім үзіндісі"
          },
          ru: {
            heading: "Сюжет: Любовь и испытание судьбы у Арала",
            paragraphs: [
              "Действие разворачивается на берегу Арала, где судьба рыбака Еламана и его чувство к Акбале переплетаются с переменами времени и суровыми испытаниями.",
              "Роман раскрывает цену верности, достоинства и человеческой стойкости."
            ],
            highlightQuote: "«Настоящее чувство проверяется бурей, когда сердце остаётся верным.»",
            highlightSource: "Кровь и пот · Цитата"
          },
          en: {
            heading: "Plot: Love and Hard Choices by the Aral Shore",
            paragraphs: [
              "Set along the Aral coast, fisherman Elaman's devotion to Akbala unfolds amid shifting times and demanding trials.",
              "The novel explores honor, loyalty, and staying true to oneself under pressure."
            ],
            highlightQuote: "“True affection is tested by hardship, yet the heart holds fast to what it loves.”",
            highlightSource: "Blood and Sweat · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-4",
      title: "Көшпенділер",
      author: "Ілияс Есенберлин",
      themeTag: "Тарих · Бірлік · Ерлік",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Ұлы даладағы ел бірігуі мен тарихи бетбұрыс",
            paragraphs: [
              "Трилогия қазақ халқының мемлекет болып қалыптасу жолын, хандар мен батырлардың тағдырын және ел бірлігі үшін күресті суреттейді.",
              "Тарихи оқиғалар арқылы өткеннің тағылымы мен елдіктің қадірі ұғынылады."
            ],
            highlightQuote: "«Бірлік бар жерде — тірлік бар; ел тағдыры парасат пен сертте тұрады.»",
            highlightSource: "Көшпенділер · Тарихи нақыл"
          },
          ru: {
            heading: "Сюжет: Становление единства в Великой степи",
            paragraphs: [
              "Трилогия рассказывает о пути объединения народа, судьбах правителей и батыров и борьбе за общее будущее.",
              "Через исторические события раскрывается ценность единства и памяти предков."
            ],
            highlightQuote: "«Там, где есть единство, есть и жизнь; судьба народа держится на мудрости и верности слову.»",
            highlightSource: "Кочевники · Цитата"
          },
          en: {
            heading: "Plot: Unity and Turning Points Across the Steppe",
            paragraphs: [
              "The trilogy traces how steppe communities forged shared statehood amid alliances, leadership, and historic trials.",
              "It highlights why unity and wise judgment sustain a people across generations."
            ],
            highlightQuote: "“Where unity endures, life thrives; a people's future rests on wisdom and kept word.”",
            highlightSource: "Nomads · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-5",
      title: "Менің атым Қожа",
      author: "Бердібек Соқпақбаев",
      themeTag: "Балалық шақ · Алғашқы сезім · Мейірім",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Тентек баланың жақсы болуға ұмтылысы",
            paragraphs: [
              "Қожа сыртынан бәлеге жиі ұрынатын тентек көрінгенімен, іштей өте сезімтал, әділ және жақсы оқушы болғысы келетін бала.",
              "Оның Жанарға деген балаң да таза сезімі мен өзін түзеуге тырысқан сәттері әр оқырманға жылы тиеді."
            ],
            highlightQuote: "«Мен жаман бала емеспін — тек кейде ойланбай істеп қоямын; жақсы адам болғым келеді.»",
            highlightSource: "Менің атым Қожа · Жан сыры"
          },
          ru: {
            heading: "Сюжет: Стремление озорника стать лучше",
            paragraphs: [
              "Хотя Кожа часто попадает в неловкие истории, в глубине души он искренний и ранимый мальчик, который хочет быть честным и достойным.",
              "Его светлые переживания и желание исправиться делают повесть близкой каждому."
            ],
            highlightQuote: "«Я не хочу быть плохим — просто иногда тороплюсь; я хочу стать хорошим человеком.»",
            highlightSource: "Меня зовут Кожа · Цитата"
          },
          en: {
            heading: "Plot: A Boy's Honest Wish to Do Better",
            paragraphs: [
              "Though trouble often finds Kozha, at heart he is sincere, sensitive, and eager to be fair and proud of himself.",
              "His gentle early feelings and efforts to grow make the story warm and relatable."
            ],
            highlightQuote: "“I do not want to be bad — I just act too fast sometimes; I want to become good.”",
            highlightSource: "My Name Is Kozha · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-6",
      title: "1984",
      author: "George Orwell",
      themeTag: "Бостандық · Ақиқат · Жүрек үні",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Толық бақылау ортасындағы адамдық сезім",
            paragraphs: [
              "Роман шындық пен тіл бұрмаланған қоғамда Уинстонның өз ойы мен Джулияға деген жасырын сезімі арқылы адам болып қалуға тырысуын көрсетеді.",
              "Шығарма еркіндік пен шындықты қорғаудың қаншалықты маңызды екенін ескертеді."
            ],
            highlightQuote: "«Егер адамның ішкі жан дүниесі мен сүйіспеншілігі сақталса, ол әлі толық жеңілмегені.»",
            highlightSource: "1984 · Үздік ой"
          },
          ru: {
            heading: "Сюжет: Человеческое чувство в мире тотального контроля",
            paragraphs: [
              "В мире, где искажаются факты и язык, герой пытается сохранить собственную мысль и живое чувство к Джулии.",
              "Книга напоминает о цене свободы, правды и внутренней независимости."
            ],
            highlightQuote: "«Пока живы память, правда и способность любить, человек сохраняет свою душу.»",
            highlightSource: "1984 · Цитата"
          },
          en: {
            heading: "Plot: Preserving Humanity Under Total Control",
            paragraphs: [
              "In a society where truth and language are manipulated, Winston seeks to protect independent thought and his bond with Julia.",
              "The novel warns why freedom, honesty, and inner conscience matter."
            ],
            highlightQuote: "“So long as inner honesty and genuine affection endure, something vital remains unbroken.”",
            highlightSource: "1984 · Key Excerpt"
          }
        }
      ]
    },
    {
      id: "book-7",
      title: "Dune",
      author: "Frank Herbert",
      themeTag: "Экология · Көшбасшылық · Тағдыр",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Құмды Арракистегі күрес пен жаңа көшбасшы",
            paragraphs: [
              "Пол Атрейдес отбасымен бірге қатал әрі суы тапшы Арракис планетасына көшіп, шөл дала халқының өмірі мен саяси інтригалардың ортасына түседі.",
              "Роман табиғатпен санасу, табандылық және жауапкершілік туралы баяндайды."
            ],
            highlightQuote: "«Қорқыныш — ақылды өлтіретін кішігірім өлім; одан өткенде ғана жолың ашылады.»",
            highlightSource: "Dune · Танымал үзінді"
          },
          ru: {
            heading: "Сюжет: Испытание пустыней и путь лидера",
            paragraphs: [
              "Пол Атрейдес оказывается на суровой планете Арракис, где каждый глоток воды на вес золота, а политическая борьба требует выдержки.",
              "Роман раскрывает темы экологии, ответственности и силы характера."
            ],
            highlightQuote: "«Страх — это маленький разум; пройдя сквозь него, человек обретает ясность.»",
            highlightSource: "Дюна · Цитата"
          },
          en: {
            heading: "Plot: Desert Survival and Becoming a Leader",
            paragraphs: [
              "Paul Atreides faces harsh desert conditions and political intrigue on Arrakis, where water is scarce and survival demands foresight.",
              "The novel explores ecology, leadership, and resilience."
            ],
            highlightQuote: "“Fear clouds judgment; facing it steadily clears the path ahead.”",
            highlightSource: "Dune · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-8",
      title: "Atomic Habits",
      author: "James Clear",
      themeTag: "Әдеттер · Тәртіп · Өсу",
      chapters: [
        {
          kk: {
            heading: "Не туралы: Күн сайынғы кішкентай қадамдар жүйесі",
            paragraphs: [
              "Кітап үлкен жетістіктердің күнделікті шағын әдеттерден жиналатынын қарапайым мысалдармен түсіндіреді.",
              "Ол мотивацияға емес, өзіңе ыңғайлы орта мен тұрақты жүйе құруға бағыттайды."
            ],
            highlightQuote: "«Сіз мақсат деңгейіне емес, жүйеңіздің сапасына сай өсесіз.»",
            highlightSource: "Atomic Habits · Негізгі идея"
          },
          ru: {
            heading: "О чём книга: Сила малых ежедневных шагов",
            paragraphs: [
              "Книга показывает, как небольшие повторяющиеся действия формируют устойчивые результаты и новые привычки.",
              "Вместо кратковременного вдохновения автор предлагает выстраивать понятную систему."
            ],
            highlightQuote: "«Вы не поднимаетесь до уровня своих целей — вы опускаетесь до уровня своих систем.»",
            highlightSource: "Атомные привычки · Цитата"
          },
          en: {
            heading: "What It Is About: Systems Behind Daily Habits",
            paragraphs: [
              "The book explains how small, repeatable habits compound into meaningful long-term change.",
              "Rather than relying on fleeting motivation alone, it focuses on practical cues and supportive routines."
            ],
            highlightQuote: "“You do not rise to the level of your goals; you fall to the level of your systems.”",
            highlightSource: "Atomic Habits · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-9",
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      themeTag: "Адамзат тарихы · Мәдениет · Ойлау",
      chapters: [
        {
          kk: {
            heading: "Не туралы: Адамзат қалай ортақ идеялармен бірікті?",
            paragraphs: [
              "Кітап тас дәуірінен қазіргі заманға дейінгі адамзат жолын қызықты әрі түсінікті етіп талдайды.",
              "Ол ақша, заң, дін және технология сияқты ортақ ұғымдардың адамдарды қалай біріктіргенін көрсетеді."
            ],
            highlightQuote: "«Адамдарды үлкен қауымға біріктіретін нәрсе — ортақ сенім мен ортақ әңгіме.»",
            highlightSource: "Sapiens · Түйінді ой"
          },
          ru: {
            heading: "О чём книга: Как общие смыслы объединили людей",
            paragraphs: [
              "Книга прослеживает путь человечества от древних времён до современности, объясняя роль культуры, труда и технологий.",
              "Особое внимание уделено тому, как общие правила и идеи помогают кооперироваться миллионам людей."
            ],
            highlightQuote: "«Масштабное сотрудничество людей строится на общих представлениях и доверии.»",
            highlightSource: "Sapiens · Цитата"
          },
          en: {
            heading: "What It Is About: How Shared Stories Shape Society",
            paragraphs: [
              "The book surveys human history from early foraging to modern times, examining agriculture, culture, and science.",
              "It shows how shared ideas and institutions enable large-scale human cooperation."
            ],
            highlightQuote: "“Large-scale human cooperation rests on shared beliefs and common narratives.”",
            highlightSource: "Sapiens · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-10",
      title: "The Alchemist",
      author: "Paulo Coelho",
      themeTag: "Арман · Махаббат · Жол",
      chapters: [
        {
          kk: {
            heading: "Сюжеті: Өз арманы мен жүрек үніне ерген сапар",
            paragraphs: [
              "Жас шопан Сантьяго арманының соңынан сапарға шығып, шөл далада шынайы махаббат пен өмірдің терең мәндерін кездестіреді.",
              "Кітап қиындықтан қорықпай, өз жолыңнан таймауға шабыт береді."
            ],
            highlightQuote: "«Шын махаббат адамды тоқтатпайды, керісінше өз жолын табуға қанат бітіреді.»",
            highlightSource: "The Alchemist · Махаббат туралы"
          },
          ru: {
            heading: "Сюжет: Путь к мечте и голос сердца",
            paragraphs: [
              "Юный пастух Сантьяго отправляется в путь за мечтой, встречает настоящую любовь и учится понимать знаки жизни.",
              "Повесть вдохновляет не отступать перед трудностями на своём пути."
            ],
            highlightQuote: "«Настоящая любовь не удерживает на месте — она помогает идти к своему призванию.»",
            highlightSource: "Алхимик · Цитата"
          },
          en: {
            heading: "Plot: Following Purpose and Love Along the Way",
            paragraphs: [
              "Young shepherd Santiago sets out toward a personal calling, encountering true love and lessons of patience along the way.",
              "The story encourages courage and attentiveness through uncertainty."
            ],
            highlightQuote: "“True love never holds back your calling; it strengthens your spirit to walk your path.”",
            highlightSource: "The Alchemist · Excerpt"
          }
        }
      ]
    },
    {
      id: "book-11",
      title: "Meditations",
      author: "Marcus Aurelius",
      themeTag: "Сабыр · Өзін-өзі басқару · Даналық",
      chapters: [
        {
          kk: {
            heading: "Не туралы: Күйзеліс ортасындағы ішкі тыныштық",
            paragraphs: [
              "Рим императоры Марк Аврелийдің өзіне арнаған күнделікті жазбалары сыртқы қысымға қарамастан сабыр мен әділдікті сақтауға үйретеді.",
              "Ол болған оқиғаға емес, соған берген ішкі бағамызға ие болудың маңызын көрсетеді."
            ],
            highlightQuote: "«Сыртқы жағдайды емес, өз ойың мен ісіңді реттесең — ішкі тыныштық өзіңде қалады.»",
            highlightSource: "Meditations · Нақыл сөз"
          },
          ru: {
            heading: "О чём книга: Внутренний покой посреди забот",
            paragraphs: [
              "Личные заметки Марка Аврелия показывают, как сохранять спокойствие, справедливость и ясность в сложные дни.",
              "Главная опора книги — умение управлять собственным отношением к происходящему."
            ],
            highlightQuote: "«Власть над своим умом и поступками даёт спокойствие даже среди перемен.»",
            highlightSource: "Размышления · Цитата"
          },
          en: {
            heading: "What It Is About: Inner Calm Amid Pressure",
            paragraphs: [
              "Personal reflections written to steady the mind in the midst of duty, change, and public pressure.",
              "They emphasize governing one's judgment, fairness, and composure day by day."
            ],
            highlightQuote: "“Steadiness of mind comes from governing your own judgment and actions well.”",
            highlightSource: "Meditations · Excerpt"
          }
        }
      ]
    }
  ];

  return booksGuides.map((book) => {
    const matched = catalogMap.get(book.id);
    return {
      id: book.id,
      title: matched ? matched.title : book.title,
      author: matched ? matched.author : book.author,
      themeTag: book.themeTag,
      chapters: book.chapters
    };
  });
}