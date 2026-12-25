
// Локализация интерфейса: русский (RU), английский (EN), белорусский (BE).
const I18N_ROWS = [
["Дальше — шаг за шагом","Dalshe — one step at a time","Далей — крок за крокам"],
["Дальше — спокойное пространство поддержки и маленьких шагов вперёд.","Dalshe — a calm space for support and small steps forward.","Далей — спакойная прастора падтрымкі і маленькіх крокаў наперад."],
["ТВОЁ ПРОСТРАНСТВО","YOUR SPACE","ТВАЯ ПРАСТОРА"],
["Рад, что ты здесь","Glad you're here","Рады, што ты тут"],
["Ты не один.","You are not alone.","Ты не адзін."],
["Дальше — вместе.","Forward — together.","Далей — разам."],
["Не нужно менять всё сразу. Иногда достаточно одного небольшого шага.","You don't have to change everything at once. Sometimes one small step is enough.","Не трэба мяняць усё адразу. Часам дастаткова аднаго невялікага кроку."],
["Продолжить путь","Continue your path","Працягнуць шлях"],
["Твой прогресс","Your progress","Твой прагрэс"],
["Сегодня","Today","Сёння"],
["маленьких","small","маленькіх"],
["шагов отмечено","steps marked","крокаў зроблена"],
["Каждый шаг важен","Every step matters","Кожны крок важны"],
["НАЧНИ С МАЛОГО","START SMALL","ПАЧНІ З МАЛОГА"],
["Чем я могу помочь?","How can I help?","Чым я магу дапамагчы?"],
["Выбирай свой темп","Choose your own pace","Рухайся ў сваім тэмпе"],
["Научиться","Learn","Навучыцца"],
["Быт, деньги, работа","Daily life, money, work","Побыт, грошы, праца"],
["Помочь себе","Support myself","Падтрымаць сябе"],
["Дневник и упражнения","Journal and exercises","Дзённік і практыкаванні"],
["Специалист","Professional help","Спецыяліст"],
["Найти помощь рядом","Find support nearby","Знайсці дапамогу побач"],
["Мои достижения","My progress","Мае дасягненні"],
["Смотреть свой прогресс","View your progress","Паглядзець свой прагрэс"],
["Программы","Programs","Праграмы"],
["Пошаговая поддержка","Step-by-step support","Падтрымка крок за крокам"],
["Сейчас непросто?","Having a difficult moment?","Цяпер цяжка?"],
["Можно остановиться, выдохнуть и выбрать, какая поддержка нужна.","You can pause and choose the support you need.","Можна спыніцца, выдыхнуць і выбраць, якая падтрымка табе патрэбная."],
["Каждый день — это движение вперёд.","Every day is a step forward.","Кожны дзень — гэта рух наперад."],
["ТВОЙ ПРОГРЕСС","YOUR PROGRESS","ТВОЙ ПРАГРЭС"],
["Мой путь","My path","Мой шлях"],
["Большие перемены складываются из небольших действий. Отмечай то, что важно именно сегодня.","Big changes are made of small actions. Mark what matters today.","Вялікія змены складаюцца з невялікіх дзеянняў. Адзначай тое, што важна менавіта сёння."],
["МОЯ ОТМЕТКА СЕГОДНЯ","MY CHECK-IN TODAY","МАЯ АДЗНАКА ЗА СЁННЯ"],
["Ещё не отмечено","Not marked yet","Пакуль нічога не адзначана"],
["МАЛЕНЬКИЙ ШАГ","A SMALL STEP","МАЛЕНЬКІ КРОК"],
["На сегодня","For today","На сёння"],
["Что я могу сделать для себя?","What can I do for myself?","Што я магу зрабіць для сябе?"],
["Выбери простое действие. Оно не обязано быть большим.","Choose one simple action. It doesn't have to be big.","Выберы простае дзеянне. Яно не абавязкова павінна быць вялікім."],
["Выпить стакан воды","Drink a glass of water","Выпіць шклянку вады"],
["Немного прогуляться или подышать у окна","Take a short walk or get some air by the window","Трохі прагуляцца або падыхаць каля акна"],
["Написать человеку, которому доверяю","Message someone I trust","Напісаць чалавеку, якому я давяраю"],
["Отметки сохраняются только в этом браузере на устройстве и сбрасываются каждый новый день.","Marks are stored only in this browser on this device and reset each day.","Адзнакі захоўваюцца толькі ў гэтым браўзеры на гэтай прыладзе і абнуляюцца кожны дзень."],
["НАПОМИНАНИЕ","A REMINDER","НАГАДВАННЕ"],
["Прогресс — это не прямая линия.","Progress is not a straight line.","Прагрэс — гэта не прамая лінія."],
["Трудный день не отменяет того, что ты уже сделал. Можно начать с маленького шага снова.","A difficult day doesn't erase what you've already done. You can begin again with one small step.","Цяжкі дзень не перакрэслівае таго, што ты ўжо зрабіў. Можна зноў пачаць з маленькага кроку."],
["ПОЛЕЗНЫЕ НАВЫКИ","USEFUL SKILLS","КАРЫСНЫЯ НАВЫКІ"],
["Учиться жить","Learning to live","Вучыцца жыць"],
["по-новому","in a new way","па-новаму"],
["Практичные темы, которые помогают постепенно возвращать самостоятельность.","Practical topics that can help rebuild independence over time.","Практычныя тэмы, якія дапамагаюць паступова вяртаць самастойнасць."],
["Быт и забота о себе","Daily life and self-care","Побыт і клопат пра сябе"],
["Распорядок дня, питание, сон и простые домашние дела.","Daily routine, food, sleep and simple household tasks.","Распарадак дня, харчаванне, сон і простыя хатнія справы."],
["ПОВСЕДНЕВНОСТЬ","DAILY LIFE","ШТОДЗЁННАЕ ЖЫЦЦЁ"],
["Деньги без стресса","Money without stress","Грошы без стрэсу"],
["Планирование расходов, бюджет и финансовые привычки.","Planning expenses, budgeting and financial habits.","Планаванне выдаткаў, бюджэт і фінансавыя звычкі."],
["ФИНАНСЫ","FINANCES","ФІНАНСЫ"],
["Работа и учёба","Work and study","Праца і вучоба"],
["Поиск возможностей, резюме и возвращение к обучению.","Finding opportunities, resumes and returning to learning.","Пошук магчымасцяў, складанне рэзюмэ і вяртанне да навучання."],
["САМОРЕАЛИЗАЦИЯ","PERSONAL DEVELOPMENT","САМАРЭАЛІЗАЦЫЯ"],
["Общение и границы","Communication and boundaries","Зносіны і асабістыя межы"],
["Как говорить о своих потребностях и просить о помощи.","How to express your needs and ask for help.","Як гаварыць пра свае патрэбы і прасіць аб дапамозе."],
["ОТНОШЕНИЯ","RELATIONSHIPS","АДНОСІНЫ"],
["Это стартовая библиотека тем. Материалы будем добавлять и проверять постепенно.","This is the starter library. More materials will be added and reviewed over time.","Гэта пачатковая бібліятэка тэм. Мы будзем паступова дадаваць матэрыялы і правяраць іх."],
["БЕРЕЖНО К СЕБЕ","BE GENTLE WITH YOURSELF","БЕРАЖЛІВА ДА СЯБЕ"],
["Поддержка","Support","Падтрымка"],
["Не обязательно справляться в одиночку. Выбери то, что может помочь прямо сейчас.","You don't have to face things alone. Choose what may help right now.","Не абавязкова спраўляцца ў адзіночку. Выберы тое, што можа дапамагчы проста цяпер."],
["ПАУЗА НА МИНУТУ","A MOMENT TO PAUSE","ХВІЛІНКА ПАЎЗЫ"],
["Готов?","Ready?","Гатовы?"],
["Если тебе комфортно, попробуй мягко вдохнуть 4 секунды и спокойно выдохнуть 6 секунд. Не задерживай дыхание и не старайся вдохнуть глубже обычного.","If it feels comfortable, try a gentle 4-second inhale and a relaxed 6-second exhale. Don't hold your breath or force a deeper breath.","Калі табе камфортна, паспрабуй плаўна ўдыхнуць на працягу 4 секунд і спакойна выдыхнуць на працягу 6 секунд. Не затрымлівай дыханне і не спрабуй удыхнуць глыбей, чым звычайна."],
["Начать упражнение","Start exercise","Пачаць практыкаванне"],
["КОГДА НУЖНО ЗАЗЕМЛИТЬСЯ","WHEN YOU NEED TO GROUND YOURSELF","КАЛІ ТРЭБА ЗАЗЯМЛІЦЦА"],
["Небольшие упражнения для себя","Small exercises for yourself","Невялікія практыкаванні для сябе"],
["Выбери одно. Не нужно выполнять всё сразу — можно остановиться в любой момент.","Choose one. You don't need to do everything at once — you can stop at any time.","Выберы адно. Не трэба рабіць усё адразу — можна спыніцца ў любы момант."],
["ЗРИТЕЛЬНОЕ УПРАЖНЕНИЕ","VISUAL GROUNDING","ПРАКТЫКАВАННЕ ДЛЯ ЗРОКУ"],
["Мягко оглядеться","Look around gently","Спакойна азірнуцца"],
["Переключи внимание на то, что находится вокруг. Не нужно специально двигать глазами или смотреть на яркий свет.","Gently shift your attention to what's around you. You don't need to move your eyes deliberately or look at bright light.","Перавядзі ўвагу на тое, што вакол цябе. Не трэба наўмысна рухаць вачыма або глядзець на яркае святло."],
["Когда будешь готов, нажми «Начать». Можно выполнять упражнение сидя.","When you're ready, press “Start”. You can do this exercise while seated.","Калі будзеш гатовы, націсні «Пачаць». Практыкаванне можна выконваць седзячы."],
["Небольшая практика · в своём темпе","A short practice · at your own pace","Невялікая практыка · у сваім тэмпе"],
["Начать","Start","Пачаць"],
["Завершить","Finish","Завяршыць"],
["ЕСЛИ НАКРЫВАЕТ ТРЕВОГА","WHEN ANXIETY FEELS OVERWHELMING","КАЛІ ТРЫВОГА НАКРЫВАЕ"],
["Пережить волну паники","Ride out a wave of panic","Перажыць хвалю панікі"],
["Это спокойная последовательность действий, а не проверка на правильность. Делай только то, что сейчас комфортно.","This is a gentle sequence, not a test. Do only what feels comfortable right now.","Гэта спакойная паслядоўнасць дзеянняў, а не праверка на правільнасць. Рабі толькі тое, што табе цяпер камфортна."],
["Когда будешь готов, нажми «Начать». Можно пропускать шаги.","When you're ready, press “Start”. You can skip steps.","Калі будзеш гатовы, націсні «Пачаць». Некаторыя крокі можна прапусціць."],
["Без задержек дыхания и обязательного темпа","No breath-holding or required pace","Без затрымкі дыхання і абавязковага тэмпу"],
["Если симптомы новые, необычные или очень сильные, не считай их автоматически панической атакой — обратись за медицинской помощью. При непосредственной опасности попроси человека рядом вызвать местную экстренную службу.","If symptoms are new, unusual or very severe, don't automatically assume it's a panic attack — seek medical help. If there is immediate danger, ask someone nearby to contact local emergency services.","Калі сімптомы з'явіліся ўпершыню, незвычайныя або вельмі моцныя, не лічы іх аўтаматычна панічнай атакай — звярніся па медыцынскую дапамогу. Калі небяспека непасрэдная, папрасі чалавека побач выклікаць мясцовую экстраную службу."],
["ЖИВАЯ ПОДДЕРЖКА","HUMAN SUPPORT","ПАДТРЫМКА АД ЛЮДЗЕЙ"],
["Свяжись с тем, кому доверяешь","Reach out to someone you trust","Звяжыся з тым, каму давяраеш"],
["Это может быть близкий человек, лечащий специалист или местная служба помощи.","It could be someone close to you, a treating professional or a local support service.","Гэта можа быць блізкі чалавек, спецыяліст, які цябе лечыць, або мясцовая служба дапамогі."],
["Как найти специалиста","How to find a professional","Як знайсці спецыяліста"],
["Если ты в непосредственной опасности","If you're in immediate danger","Калі табе пагражае непасрэдная небяспека"],
["Обратись в местную экстренную службу или попроси человека рядом помочь тебе прямо сейчас. Это приложение не является экстренной службой и не отправляет вызовы.","Contact local emergency services or ask someone nearby to help right now. This app is not an emergency service and cannot call for help.","Звярніся ў мясцовую экстраную службу або папрасі чалавека побач дапамагчы табе проста цяпер. Гэтае прыкладанне не з'яўляецца экстраннай службай і не можа выклікаць дапамогу."],
["НЕ НУЖНО ИСКАТЬ В ОДИНОЧКУ","YOU DON'T HAVE TO SEARCH ALONE","НЕ ТРЭБА ШУКАЦЬ ДАПАМОГУ Ў АДЗІНОЧКУ"],
["Найти помощь","Find support","Знайсці дапамогу"],
["Несколько ориентиров, с которых можно начать поиск профессиональной поддержки.","A few starting points for finding professional support.","Некалькі падказак, з якіх можна пачаць пошук прафесійнай падтрымкі."],
["Врач-психиатр или нарколог","Psychiatrist or addiction medicine specialist","Урач-псіхіятр або нарколаг"],
["Может оценить состояние, обсудить безопасный план лечения и варианты дальнейшей поддержки.","Can assess your situation and discuss a safe care plan and further support options.","Можа ацаніць твой стан, абмеркаваць бяспечны план лячэння і магчымыя варыянты далейшай падтрымкі."],
["Психолог или психотерапевт","Psychologist or psychotherapist","Псіхолаг або псіхатэрапеўт"],
["Помогает работать с переживаниями, привычками, стрессом и причинами, которые могут сопровождать употребление.","Can help work with emotions, habits, stress and issues that may accompany substance use.","Дапамагае працаваць з перажываннямі, звычкамі, стрэсам і прычынамі, якія могуць быць звязаныя з ужываннем рэчываў."],
["Реабилитационные программы","Rehabilitation programs","Рэабілітацыйныя праграмы"],
["Уточняй квалификацию специалистов, условия проживания, методы работы, стоимость и возможность связи с близкими.","Ask about staff qualifications, living conditions, methods, costs and whether contact with loved ones is possible.","Даведайся пра кваліфікацыю спецыялістаў, умовы пражывання, метады працы, кошт і магчымасць падтрымліваць сувязь з блізкімі."],
["Важно","Important","Важна"],
["Проверяй лицензии и квалификацию организаций. Остерегайся обещаний гарантированного излечения и методов, основанных на принуждении или унижении.","Check organizations' licenses and qualifications. Be wary of guaranteed-cure promises and methods based on coercion or humiliation.","Правярай ліцэнзіі і кваліфікацыю арганізацый. Асцерагайся абяцанняў гарантаванага выздараўлення і метадаў, заснаваных на прымусе або прыніжэнні."],
["ТВОИ НАСТРОЙКИ","YOUR SETTINGS","ТВАЕ НАЛАДЫ"],
["Профиль","Profile","Профіль"],
["Приложение использует гостевой профиль для серверных функций. Ежедневные отметки пока хранятся только на этом устройстве.","The app uses a guest profile for server features. Daily check-ins are currently stored only on this device.","Прыкладанне выкарыстоўвае гасцявы профіль для серверных функцый. Штодзённыя адзнакі пакуль захоўваюцца толькі на гэтай прыладзе."],
["Моё пространство","My space","Мая прастора"],
["Имя можно будет добавить позже","A name can be added later","Імя можна будзе дадаць пазней"],
["Локальные данные","Local data","Лакальныя звесткі"],
["Отметки хранятся в браузере на этом устройстве.","Marks are stored in the browser on this device.","Адзнакі захоўваюцца ў браўзеры на гэтай прыладзе."],
["НА УСТРОЙСТВЕ","ON THIS DEVICE","НА ГЭТАЙ ПРЫЛАДЗЕ"],
["Очистить мои отметки","Clear my marks","Ачысціць мае адзнакі"],
["Не вводи сюда полное имя, адрес, диагнозы или другие чувствительные сведения. Эта версия — демонстрационный прототип.","Don't enter your full name, address, diagnoses or other sensitive details here. This version is a demonstration prototype.","Не ўводзь сюды поўнае імя, адрас, дыягназы або іншыя адчувальныя звесткі. Гэтая версія — дэманстрацыйны прататып."],
["Главная","Home","Галоўная"],
["Мой путь","My path","Мой шлях"],
["Язык","Language","Мова"],
["Программы поддержки","Support programs","Праграмы падтрымкі"],
["СВОЙ ТЕМП И СВОЙ МАРШРУТ","YOUR PACE, YOUR PATH","СВОЙ ТЭМП І СВОЙ МАРШРУТ"],
["Поддерживающие и образовательные маршруты. Можно начать с любого направления, сделать паузу или вернуться позже.","Supportive and educational paths. Start anywhere, take a break or return later.","Маршруты падтрымкі і навучальныя матэрыялы. Можна пачаць з любога кірунку, зрабіць паўзу або вярнуцца пазней."],
["Мне нужна поддержка","I need support","Мне патрэбная падтрымка"],
["Материалы и программы для человека, который столкнулся с зависимостью или хочет изменить привычный образ жизни.","Materials and programs for someone experiencing addiction or wanting to change familiar patterns.","Матэрыялы і праграмы для людзей, якія сутыкнуліся з залежнасцю або хочуць змяніць звыклы лад жыцця."],
["Я хочу помочь близкому","I want to support someone close to me","Я хачу дапамагчы блізкаму чалавеку"],
["Отдельные материалы о поддержке, границах, общении и заботе о собственном благополучии.","Dedicated materials on support, boundaries, communication and self-care.","Тут сабраныя асобныя матэрыялы пра падтрымку, асабістыя межы, зносіны і клопат пра ўласны дабрабыт."],
["НАПРАВЛЕНИЯ","PATHWAYS","КІРУНКІ"],
["Выбери то, что сейчас ближе","Choose what feels relevant now","Выберы тое, што цяпер табе найбольш блізкае"],
["Это стартовая структура. Содержание программ будет постепенно разрабатываться и проходить профессиональную проверку.","This is the initial structure. Program content will be developed gradually and professionally reviewed.","Гэта пачатковая структура. Змест праграм будзе паступова распрацоўвацца і праходзіць прафесійную праверку."],
["Первые шаги","First steps","Першыя крокі"],
["Как разобраться в ситуации, подготовиться к разговору со специалистом и найти подходящую поддержку.","Understand the situation, prepare to speak with a professional and find suitable support.","Як разабрацца ў сітуацыі, падрыхтавацца да размовы са спецыялістам і знайсці прыдатную падтрымку."],
["ЗНАКОМСТВО И ПОИСК ПОМОЩИ","GETTING STARTED AND FINDING HELP","ЗНАЙОМСТВА І ПОШУК ДАПАМОГІ"],
["Повседневное восстановление","Everyday recovery","Штодзённае аднаўленне"],
["Небольшие бытовые задачи, распорядок, привычки и возвращение устойчивости в повседневную жизнь.","Small everyday tasks, routines, habits and rebuilding stability in daily life.","Невялікія хатнія справы, распарадак дня, звычкі і паступовае вяртанне ўстойлівасці ў паўсядзённае жыццё."],
["ЭМОЦИОНАЛЬНАЯ ПОДДЕРЖКА","EMOTIONAL SUPPORT","ЭМАЦЫЙНАЯ ПАДТРЫМКА"],
["Эмоциональная устойчивость","Emotional resilience","Эмацыйная ўстойлівасць"],
["Образовательные материалы о стрессе, тревоге, эмоциях и способах бережной самоподдержки.","Educational materials about stress, anxiety, emotions and gentle self-support.","Навучальныя матэрыялы пра стрэс, трывогу, эмоцыі і спосабы беражліва падтрымліваць сябе."],
["Поддержка близких","Support for loved ones","Падтрымка блізкіх"],
["Как общаться без давления, устанавливать границы, помогать и не забывать о себе.","How to communicate without pressure, set boundaries, help and remember your own needs.","Як размаўляць без ціску, вызначаць асабістыя межы, дапамагаць і не забывацца пра сябе."],
["ДЛЯ РОДНЫХ И ДРУЗЕЙ","FOR FAMILY AND FRIENDS","ДЛЯ РОДНЫХ І СЯБРОЎ"],
["Возвращение к самостоятельной жизни","Returning to independent living","Вяртанне да самастойнага жыцця"],
["Работа, обучение, отношения, социальные связи и личные цели.","Work, learning, relationships, social connections and personal goals.","Праца, навучанне, адносіны, сацыяльныя сувязі і асабістыя мэты."],
["САМОСТОЯТЕЛЬНОСТЬ","INDEPENDENCE","САМАСТОЙНАСЦЬ"],
["Сложные моменты и возвращение к помощи","Difficult moments and reconnecting with support","Цяжкія моманты і вяртанне па дапамогу"],
["План поддержки, распознавание ситуаций риска и обращение за профессиональной помощью без осуждения.","A support plan, recognizing risky situations and seeking professional help without judgment.","План падтрымкі, распазнаванне сітуацый рызыкі і зварот па прафесійную дапамогу без асуджэння."],
["ПЛАН ПОДДЕРЖКИ","SUPPORT PLAN","ПЛАН ПАДТРЫМКІ"],
["Программы «Дальше» предназначены для образования и поддержки и не заменяют медицинскую помощь, диагностику или лечение. Не нужно проходить их по порядку. Если нужна срочная помощь, обратись в местную экстренную службу.","Dalshe programs are educational and supportive; they do not replace medical care, diagnosis or treatment. You don't need to follow them in order. For urgent help, contact local emergency services.","Праграмы «Далей» створаныя для навучання і падтрымкі. Яны не замяняюць медыцынскую дапамогу, дыягностыку або лячэнне. Праходзіць іх па парадку неабавязкова. Калі патрэбная тэрміновая дапамога, звярніся ў мясцовую экстраную службу."],
["Язык интерфейса","Interface language","Мова інтэрфейсу"],
["Настройки","Settings","Налады"],
["Дальше — главная","Dalshe — home","Далей — галоўная"],
["Твой прогресс","Your progress","Твой прагрэс"],
["Основная навигация","Main navigation","Асноўная навігацыя"],
["Открыть поддержку","Open support","Адкрыць раздзел падтрымкі"],
["Не удалось сохранить отметку в браузере","Couldn't save the mark in this browser","Не ўдалося захаваць адзнаку ў браўзеры"],
["Отмечено действий:","Actions marked:","Адзначана дзеянняў:"],
["Маленький шаг засчитан","Small step marked","Маленькі крок залічаны"],
["Отметка снята","Mark removed","Адзнака знятая"],
["Вдох","Inhale","Удых"],
["Выдох","Exhale","Выдых"],
["Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.","Gentle inhale for about 4 seconds. Don't force the breath.","Павольна ўдыхай каля 4 секунд. Не набірай паветра праз сілу."],
["Спокойный выдох — примерно 6 секунд. Не задерживай дыхание.","Relaxed exhale for about 6 seconds. Don't hold your breath.","Спакойна выдыхай каля 6 секунд. Не затрымлівай дыханне."],
["Упражнение остановлено. Продолжай дышать естественно. При дискомфорте не возобновляй его.","Exercise stopped. Keep breathing naturally. If uncomfortable, don't restart it.","Практыкаванне спынена. Дыхай далей натуральна. Калі адчуваеш дыскамфорт, не пачынай яго зноў."],
["Завершить упражнение","Stop exercise","Завяршыць практыкаванне"],
["На этом можно остановиться. Спасибо, что уделил себе время. Не нужно добиваться какого-то особого результата.","You can stop here. Thank you for taking this time for yourself. No special result is required.","На гэтым можна спыніцца. Дзякуй, што прысвяціў сабе гэты час. Не трэба імкнуцца да нейкага асаблівага выніку."],
["Упражнение завершено","Exercise completed","Практыкаванне завершана"],
["Повторить","Repeat","Паўтарыць"],
["Шаг","Step","Крок"],
["можно остановиться в любой момент","you can stop at any time","можна спыніцца ў любы момант"],
["Следующий шаг","Next step","Наступны крок"],
["Удалить все отметки, сохранённые этим прототипом в браузере?","Delete all marks saved by this prototype in the browser?","Выдаліць усе адзнакі, захаваныя гэтым прататыпам у браўзеры?"],
["Локальные отметки очищены","Local marks cleared","Лакальныя адзнакі выдаленыя"],
["Не торопясь, выбери один предмет вокруг себя. Просто посмотри на него так, как удобно.","Take your time and choose one object around you. Simply look at it in whatever way feels comfortable.","Не спяшаючыся, выберы адзін прадмет вакол сябе. Проста паглядзі на яго так, як табе зручна."],
["Заметь два-три цвета или оттенка на этом предмете. Не нужно искать их специально.","Notice two or three colors or shades on the object. You don't need to search for them.","Звярні ўвагу на два-тры колеры або адценні гэтага прадмета. Не трэба шукаць іх адмыслова."],
["Если хочется, отметь про себя его форму, края или фактуру. Можно также просто назвать предмет.","If you like, notice its shape, edges or texture. You can also simply name the object.","Калі хочаш, адзнач для сябе яго форму, краі або фактуру. Можаш таксама проста назваць гэты прадмет."],
["Теперь мягко переведи внимание на другой предмет или на пространство вокруг. На этом можно закончить.","Now gently shift your attention to another object or the space around you. You can finish here.","Цяпер мякка перавядзі ўвагу на іншы прадмет або на прастору вакол. На гэтым можна скончыць."],
["Если возможно, устройся так, чтобы было удобно и устойчиво. Почувствуй поверхность под собой и опору под стопами. Если вставать или двигаться некомфортно — не нужно.","If possible, find a comfortable and stable position. Notice the surface beneath you and the support under your feet. If standing or moving feels uncomfortable, don't do it.","Калі магчыма, уладкуйся так, каб табе было зручна і ўстойліва. Адчуй паверхню пад сабой і апору пад ступнямі. Калі ўставаць або рухацца некамфортна, не трэба гэтага рабіць."],
["Оглянись вокруг в своём темпе. Назови про себя место, где находишься, и сегодняшний день — если это помогает.","Look around at your own pace. Name the place you're in and today's date, if that helps.","Азірніся вакол у сваім тэмпе. Назаві пра сябе месца, дзе знаходзішся, і сённяшнюю дату — калі гэта табе дапамагае."],
["Найди глазами три нейтральных предмета. Можно назвать их цвет или назначение. Не нужно пристально смотреть на одну точку.","Find three neutral objects with your eyes. You can name their color or purpose. No need to stare at one point.","Знайдзі вачыма тры нейтральныя прадметы. Можаш назваць іх колер або прызначэнне. Не трэба пільна глядзець у адну кропку."],
["Разожми челюсть, если она напряжена, и немного опусти плечи. Позволь дыханию идти само собой. Не делай глубоких вдохов через силу и не задерживай дыхание.","Relax your jaw if it's tense and lower your shoulders a little. Let your breathing happen naturally. Don't force deep breaths or hold your breath.","Калі сківіцы напружаныя, расслаб іх і трохі апусці плечы. Дазволь дыханню ісці натуральна. Не рабі глыбокіх удыхаў праз сілу і не затрымлівай дыханне."],
["Если можешь, выбери один простой следующий шаг: сделать глоток воды, сесть в более удобное место или написать человеку, которому доверяешь. Не обязательно проходить все шаги.","If you can, choose one simple next step: take a sip of water, move somewhere more comfortable or message someone you trust. You don't have to complete every step.","Калі можаш, выберы адзін просты наступны крок: зрабіць глыток вады, перасесці ў больш зручнае месца або напісаць чалавеку, якому давяраеш. Не абавязкова выконваць усе крокі."],
];
const I18N = Object.fromEntries(I18N_ROWS.map(row => [row[0], { RU: row[0], EN: row[1], BE: row[2] }]));
const LANG_KEY = "dalshe-language-v1";
function currentLanguage() {
  try { return localStorage.getItem(LANG_KEY) || ""; } catch { return ""; }
}
function detectLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages : [navigator.language || "ru"];
  for (const candidate of candidates) {
    const language = String(candidate).toLowerCase().split("-")[0];
    if (language === "be") return "BE";
    if (language === "en") return "EN";
    if (language === "ru") return "RU";
  }
  return "RU";
}
const savedLanguage = currentLanguage();
let activeLanguage = savedLanguage === "UK" ? "BE"
  : ["RU","EN","BE"].includes(savedLanguage) ? savedLanguage : detectLanguage();
function tr(value) {
  const row = I18N[value];
  return row ? (row[activeLanguage] || row.RU) : value;
}
function applyLanguage() {
  document.documentElement.lang = activeLanguage === "BE" ? "be" : activeLanguage.toLowerCase();
  document.querySelectorAll("#languageSelect").forEach(select => select.value = activeLanguage);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.__dalsheOriginal) node.__dalsheOriginal = node.nodeValue;
    const original = node.__dalsheOriginal;
    const trimmed = original.trim();
    if (!trimmed) continue;
    const translated = tr(trimmed);
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    node.nodeValue = leading + translated + trailing;
  }
  const attributeMap = ["aria-label","title","placeholder"];
  document.querySelectorAll("*").forEach(element => {
    attributeMap.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const originalKey = "dalsheOriginal" + attribute.replace(/(^|-)([a-z])/g, (_,a,b)=>b.toUpperCase());
      if (!element.dataset[originalKey]) element.dataset[originalKey] = element.getAttribute(attribute);
      element.setAttribute(attribute, tr(element.dataset[originalKey]));
    });
  });
  document.title = tr("Дальше — шаг за шагом");
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = tr("Дальше — спокойное пространство поддержки и маленьких шагов вперёд.");
}
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("languageSelect");
  if (!select) return;
  select.value = activeLanguage;
  select.addEventListener("change", () => {
    activeLanguage = select.value;
    try { localStorage.setItem(LANG_KEY, activeLanguage); } catch {}
    applyLanguage();
  });
  applyLanguage();
});

const pages = ["home", "path", "support", "profile", "learn", "help", "programs"];
const navButtons = [...document.querySelectorAll(".nav-item")];
const pageEls = Object.fromEntries(pages.map(name => [name, document.getElementById(`page-${name}`)]));
const mainContent = document.getElementById("mainContent");
const STORAGE_KEY = "dalshe-demo-v3";

function localDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
}
function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.date === localDateKey() && Array.isArray(saved.goals)) return saved;
  } catch {}
  return { date: localDateKey(), goals: [] };
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast(tr("Не удалось сохранить отметку в браузере")); }
}
let state = readState();
saveState();

// Guest profile and server-backed progress.
const API_BASE = "https://energetic-enjoyment-production.up.railway.app/api/v1";

// Stable IDs for the six current directions. Future directions can use any valid slug.
const PROGRAM_KEYS = Object.freeze([
  "first-steps",
  "daily-recovery",
  "emotional-resilience",
  "support-loved-ones",
  "independent-life",
  "difficult-moments"
]);
const PROGRESS_KEY_PATTERN = /^[a-z0-9][a-z0-9_-]{0,79}$/;
const PROGRESS_STATUSES = new Set(["started", "completed", "skipped"]);
let serverProgress = [];

async function progressRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    cache: "no-store",
    ...options,
    headers: {
      "Accept": "application/json",
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Progress API failed: HTTP ${response.status}${detail ? ` — ${detail.slice(0, 240)}` : ""}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

async function loadProgramProgress() {
  const result = await progressRequest("/guest-profiles/me/progress", {
    method: "GET"
  });
  serverProgress = Array.isArray(result && result.progress) ? result.progress : [];
  return serverProgress;
}

async function setProgramStepStatus(programKey, stepKey, status) {
  if (
    typeof programKey !== "string" ||
    !PROGRESS_KEY_PATTERN.test(programKey) ||
    typeof stepKey !== "string" ||
    !PROGRESS_KEY_PATTERN.test(stepKey) ||
    !PROGRESS_STATUSES.has(status)
  ) {
    throw new TypeError("Invalid programKey, stepKey or status.");
  }

  await guestProfileReady;
  const result = await progressRequest("/guest-profiles/me/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ programKey, stepKey, status })
  });

  const existing = serverProgress.findIndex(
    item => item.programKey === programKey && item.stepKey === stepKey
  );
  const updated = {
    ...(existing >= 0 ? serverProgress[existing] : {}),
    programKey,
    stepKey,
    status
  };
  if (existing >= 0) serverProgress[existing] = updated;
  else serverProgress.push(updated);

  return result;
}

function getProgramProgress(programKey) {
  return serverProgress.filter(item => item.programKey === programKey);
}

// A single API for current and future program screens to use.
window.DalsheProgress = Object.freeze({
  programs: PROGRAM_KEYS,
  load: loadProgramProgress,
  set: setProgramStepStatus,
  get: getProgramProgress
});

async function initializeGuestProfile() {
  try {
    const profileResponse = await fetch(`${API_BASE}/guest-profiles/me`, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: { "Accept": "application/json" }
    });

    if (!profileResponse.ok && profileResponse.status !== 401) {
      throw new Error(`Guest profile lookup failed: HTTP ${profileResponse.status}`);
    }

    if (profileResponse.status === 401) {
      const locale = activeLanguage === "EN" ? "en" : "ru";
      const createResponse = await fetch(`${API_BASE}/guest-profiles`, {
        method: "POST",
        credentials: "include",
        cache: "no-store",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ locale })
      });

      if (!createResponse.ok) {
        throw new Error(`Guest profile creation failed: HTTP ${createResponse.status}`);
      }
    }

    await loadProgramProgress();
  } catch (error) {
    // Keep the app usable offline; server-backed features can retry on the next visit.
    console.warn("[Dalshe] Guest profile or progress is unavailable; continuing in local mode.", error);
  }
}
const guestProfileReady = initializeGuestProfile();

function renderPage(page, options = {}) {
  if (!pageEls[page]) page = "home";
  Object.entries(pageEls).forEach(([name, el]) => {
    el.classList.toggle("active", name === page);
    el.setAttribute("aria-hidden", name === page ? "false" : "true");
  });
  navButtons.forEach(btn => {
    const active = btn.dataset.page === page;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  if (location.hash !== `#${page}`) history.replaceState(null, "", `#${page}`);
  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigate(page, options = {}) {
  if (!pageEls[page]) page = "home";
  const currentPage = document.querySelector(".page.active");
  if (currentPage && currentPage.id === `page-${page}`) return;
  // Slow, gentle cross-fade; CSS handles browsers without View Transitions.
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => renderPage(page, options));
  } else {
    renderPage(page, options);
  }
}

// Делегирование кликов: работает и для логотипа, и для карточек, и для ссылок.
document.addEventListener("click", event => {
  const target = event.target.closest("[data-go]");
  if (!target) return;
  event.preventDefault();
  event.stopPropagation();
  navigate(target.dataset.go);
});

navButtons.forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.page)));
window.addEventListener("hashchange", () => {
  const requested = location.hash.slice(1);
  if (pageEls[requested] && !pageEls[requested].classList.contains("active")) {
    navigate(requested, { scroll: false });
  }
});

document.querySelectorAll("[data-goal]").forEach(input => {
  input.checked = state.goals.includes(input.dataset.goal);
  input.addEventListener("change", () => {
    const key = input.dataset.goal;
    state.goals = input.checked ? [...new Set([...state.goals, key])] : state.goals.filter(item => item !== key);
    saveState(); updateProgress();
    showToast(input.checked ? tr("Маленький шаг засчитан") : tr("Отметка снята"));
  });
});
function updateProgress() {
  document.getElementById("checkinStatus").textContent =
    state.goals.length ? `${tr("Отмечено действий:")} ${state.goals.length}` : tr("Ещё не отмечено");
  const homeCount = document.getElementById("homeProgressCount");
  const ring = document.querySelector(".progress-ring");
  if (homeCount) homeCount.textContent = `${state.goals.length} / 3`;
  if (ring) ring.style.setProperty("--progress", `${(state.goals.length / 3) * 100}%`);
}
updateProgress();

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

const breathButton = document.getElementById("breathingButton");
const breathOrb = document.getElementById("breathingOrb");
const breathText = document.getElementById("breathingText");
const breathHint = document.getElementById("breathingHint");
let breathing = false, breathTimer = null;
function setBreathPhase(phase) {
  breathOrb.classList.remove("breathe-in", "breathe-out");
  if (phase === "in") {
    breathText.textContent = tr("Вдох");
    breathHint.textContent = tr("Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.");
    breathOrb.classList.add("breathe-in");
    breathTimer = setTimeout(() => setBreathPhase("out"), 4000);
  } else {
    breathText.textContent = tr("Выдох");
    breathHint.textContent = tr("Спокойный выдох — примерно 6 секунд. Не задерживай дыхание.");
    breathOrb.classList.add("breathe-out");
    breathTimer = setTimeout(() => setBreathPhase("in"), 6000);
  }
}
function stopBreathing() {
  breathing = false; clearTimeout(breathTimer); breathTimer = null;
  breathOrb.classList.remove("breathe-in", "breathe-out");
  breathText.textContent = tr("Готов?");
  breathHint.textContent = tr("Упражнение остановлено. Продолжай дышать естественно. При дискомфорте не возобновляй его.");
  breathButton.textContent = tr("Начать упражнение");
  breathButton.setAttribute("aria-pressed", "false");
}
breathButton.addEventListener("click", () => {
  if (breathing) return stopBreathing();
  breathing = true;
  breathButton.textContent = tr("Завершить упражнение");
  breathButton.setAttribute("aria-pressed", "true");
  setBreathPhase("in");
});


const exerciseSteps = {
  visual: [
    "Не торопясь, выбери один предмет вокруг себя. Просто посмотри на него так, как удобно.",
    "Заметь два-три цвета или оттенка на этом предмете. Не нужно искать их специально.",
    "Если хочется, отметь про себя его форму, края или фактуру. Можно также просто назвать предмет.",
    "Теперь мягко переведи внимание на другой предмет или на пространство вокруг. На этом можно закончить."
  ],
  panic: [
    "Если возможно, устройся так, чтобы было удобно и устойчиво. Почувствуй поверхность под собой и опору под стопами. Если вставать или двигаться некомфортно — не нужно.",
    "Оглянись вокруг в своём темпе. Назови про себя место, где находишься, и сегодняшний день — если это помогает.",
    "Найди глазами три нейтральных предмета. Можно назвать их цвет или назначение. Не нужно пристально смотреть на одну точку.",
    "Разожми челюсть, если она напряжена, и немного опусти плечи. Позволь дыханию идти само собой. Не делай глубоких вдохов через силу и не задерживай дыхание.",
    "Если можешь, выбери один простой следующий шаг: сделать глоток воды, сесть в более удобное место или написать человеку, которому доверяешь. Не обязательно проходить все шаги."
  ]
};
document.querySelectorAll("[data-exercise]").forEach(card => {
  const type = card.dataset.exercise;
  const step = card.querySelector("[data-exercise-step]");
  const progress = card.querySelector("[data-exercise-progress]");
  const start = card.querySelector('[data-exercise-action="start"]');
  const next = card.querySelector('[data-exercise-action="next"]');
  const stop = card.querySelector('[data-exercise-action="stop"]');
  let index = -1;

  function finish() {
    index = -1;
    step.textContent = tr("На этом можно остановиться. Спасибо, что уделил себе время. Не нужно добиваться какого-то особого результата.");
    progress.textContent = tr("Упражнение завершено");
    start.hidden = false;
    start.textContent = tr("Повторить");
    next.hidden = true;
    stop.hidden = true;
  }
  function showStep() {
    step.textContent = tr(exerciseSteps[type][index]);
    progress.textContent = `${tr("Шаг")} ${index + 1} / ${exerciseSteps[type].length} · ${tr("можно остановиться в любой момент")}`;
    start.hidden = true;
    next.hidden = false;
    next.textContent = index === exerciseSteps[type].length - 1 ? "Завершить" : tr("Следующий шаг");
    stop.hidden = false;
  }
  card.addEventListener("click", event => {
    const button = event.target.closest("[data-exercise-action]");
    if (!button) return;
    const action = button.dataset.exerciseAction;
    if (action === "start") {
      index = 0;
      showStep();
    } else if (action === "next") {
      if (index >= exerciseSteps[type].length - 1) finish();
      else { index += 1; showStep(); }
    } else if (action === "stop") {
      finish();
    }
  });
});

document.getElementById("clearDataButton").addEventListener("click", () => {
  if (!confirm(tr("Удалить все отметки, сохранённые этим прототипом в браузере?"))) return;
  state = { date: localDateKey(), goals: [] }; saveState();
  document.querySelectorAll("[data-goal]").forEach(input => input.checked = false);
  updateProgress(); showToast(tr("Локальные отметки очищены"));
});
document.getElementById("settingsButton").addEventListener("click", () => navigate("profile"));

const initial = location.hash.slice(1);
navigate(pageEls[initial] ? initial : "home", { scroll: false });

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      registration.update().catch(() => {});
    } catch {}
  });
}
