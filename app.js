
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
["Обратись в местную экстренную службу или попроси человека рядом помочь тебе прямо сейчас. Это приложение не является экстренной службой и не отправляет вызовы.","Contact local emergency services or ask someone nearby to help right now. This app is not an emergency service and cannot call for help.","Звярніся до месцавоі екстреноі служби або папрасі когось побач дапамагчы тобі просто цяпер. Гэты застосунок не е екстреною службою та не надсилае виклики."],
["НЕ НУЖНО ИСКАТЬ В ОДИНОЧКУ","YOU DON'T HAVE TO SEARCH ALONE","НЕ ТРЭБА ШУКАТИ НАОДИНЦІ"],
["Найти помощь","Find support","Знайсці дапамогу"],
["Несколько ориентиров, с которых можно начать поиск профессиональной поддержки.","A few starting points for finding professional support.","Кілька оріентирів, з яких можна пачаць пошук професійноі падтрымкі."],
["Врач-психиатр или нарколог","Psychiatrist or addiction medicine specialist","Лікар-психіатр або нарколог"],
["Может оценить состояние, обсудить безопасный план лечения и варианты дальнейшей поддержки.","Can assess your situation and discuss a safe care plan and further support options.","Можа оцінити стан, обговорити безпечний план лікування та варіанти подальшоі падтрымкі."],
["Психолог или психотерапевт","Psychologist or psychotherapist","Психолог або психотерапевт"],
["Помогает работать с переживаниями, привычками, стрессом и причинами, которые могут сопровождать употребление.","Can help work with emotions, habits, stress and issues that may accompany substance use.","Допомагае працаваць з переживаннями, звичками, стресом і причинами, які могуць супроводжувати вживання."],
["Реабилитационные программы","Rehabilitation programs","Реабілітаційні програми"],
["Уточняй квалификацию специалистов, условия проживания, методы работы, стоимость и возможность связи с близкими.","Ask about staff qualifications, living conditions, methods, costs and whether contact with loved ones is possible.","Уточнюй кваліфікацію фахівців, умовы проживання, методи працы, вартість і можливість зв’язку з близькими."],
["Важно","Important","Важливо"],
["Проверяй лицензии и квалификацию организаций. Остерегайся обещаний гарантированного излечения и методов, основанных на принуждении или унижении.","Check organizations' licenses and qualifications. Be wary of guaranteed-cure promises and methods based on coercion or humiliation.","Перевіряй ліцензіі та кваліфікацію організацій. Остерігайся обіцянок гарантованого одужання й методів, заснованих на примусі або приниженні."],
["ТВОИ НАСТРОЙКИ","YOUR SETTINGS","ТВАЕ НАЛАДЫ"],
["Профиль","Profile","Профіль"],
["Пока это локальная версия без аккаунта. Никакие данные не отправляются на сервер.","This is currently a local version without accounts. No data is sent to a server.","Поки це локальна версія без облікового запису. Дані не надсилаються на сервер."],
["Моё пространство","My space","Мій простір"],
["Имя можно будет добавить позже","A name can be added later","Ім’я можна буде додати пізніше"],
["Локальные данные","Local data","Локальні дані"],
["Отметки хранятся в браузере на этом устройстве.","Marks are stored in the browser on this device.","Адзнакі захоўваюцца в браўзеры на гэтым прылады."],
["НА УСТРОЙСТВЕ","ON THIS DEVICE","НА ПРЫЛАДЫ"],
["Очистить мои отметки","Clear my marks","Очистити моі адзнакі"],
["Не вводи сюда полное имя, адрес, диагнозы или другие чувствительные сведения. Эта версия — демонстрационный прототип.","Don't enter your full name, address, diagnoses or other sensitive details here. This version is a demonstration prototype.","Не вводь сюди повне ім’я, адресу, діагнози чи інші чутливі відомості. Ця версія — демонстраційний прототип."],
["Главная","Home","Головна"],
["Мой путь","My path","Мій шлях"],
["Язык","Language","Мова"],
["Программы поддержки","Support programs","Програми падтрымкі"],
["СВОЙ ТЕМП И СВОЙ МАРШРУТ","YOUR PACE, YOUR PATH","ТВОЙ ТЕМП І ТВОЙ МАРШРУТ"],
["Поддерживающие и образовательные маршруты. Можно начать с любого направления, сделать паузу или вернуться позже.","Supportive and educational paths. Start anywhere, take a break or return later.","Підтримувальні та освітні маршрути. Можна пачаць з будь-якого напряму, зрабіць паузу або вярнуцца пізніше."],
["Мне нужна поддержка","I need support","Мені патрэбна падтрымка"],
["Материалы и программы для человека, который столкнулся с зависимостью или хочет изменить привычный образ жизни.","Materials and programs for someone experiencing addiction or wanting to change familiar patterns.","Матеріали й програми для чалавека, яка зіткнулася із залежністю або хоче зменыти звичний спосіб життя."],
["Я хочу помочь близкому","I want to support someone close to me","Я хочу дапамагчы блізкіяй чалавеку"],
["Отдельные материалы о поддержке, границах, общении и заботе о собственном благополучии.","Dedicated materials on support, boundaries, communication and self-care.","Окремі матеріали про падтрымку, межы, зносін й турботу про себе."],
["НАПРАВЛЕНИЯ","PATHWAYS","НАПРЯМИ"],
["Выбери то, что сейчас ближе","Choose what feels relevant now","Выберы те, що цяпер ближче"],
["Это стартовая структура. Содержание программ будет постепенно разрабатываться и проходить профессиональную проверку.","This is the initial structure. Program content will be developed gradually and professionally reviewed.","Це початкова структура. Змест програм паступова розроблятиметься та проходитиме професійну перевірку."],
["Первые шаги","First steps","Першыя кроки"],
["Как разобраться в ситуации, подготовиться к разговору со специалистом и найти подходящую поддержку.","Understand the situation, prepare to speak with a professional and find suitable support.","Як розібратися в ситуаціі, падрыхтавацца до розмовы з фахівцем і знайсці відповідну падтрымку."],
["ЗНАКОМСТВО И ПОИСК ПОМОЩИ","GETTING STARTED AND FINDING HELP","ЗНАЙОМСТВО ТА ПОШУК ДАПАМОГІ"],
["Повседневное восстановление","Everyday recovery","Повсякденне аднаўлення"],
["Небольшие бытовые задачи, распорядок, привычки и возвращение устойчивости в повседневную жизнь.","Small everyday tasks, routines, habits and rebuilding stability in daily life.","Невялікія бытавыя заданне, розпорядок, звички та вяртання стабільності в повсякденне життя."],
["ЭМОЦИОНАЛЬНАЯ ПОДДЕРЖКА","EMOTIONAL SUPPORT","ЭМАЦЫЙНАЯ ПАДТРЫМКА"],
["Эмоциональная устойчивость","Emotional resilience","Эмацыйная стійкість"],
["Образовательные материалы о стрессе, тревоге, эмоциях и способах бережной самоподдержки.","Educational materials about stress, anxiety, emotions and gentle self-support.","Освітні матеріали про стрес, тривогу, эмоцыі та способи беражліваі самопадтрымкі."],
["Поддержка близких","Support for loved ones","Падтрымка блізкіх"],
["Как общаться без давления, устанавливать границы, помогать и не забывать о себе.","How to communicate without pressure, set boundaries, help and remember your own needs.","Як размаўляць без тиску, встановлювати межы, допомагати й не забувати про себе."],
["ДЛЯ РОДНЫХ И ДРУЗЕЙ","FOR FAMILY AND FRIENDS","ДЛЯ РІДНИХ І ДРУЗІВ"],
["Возвращение к самостоятельной жизни","Returning to independent living","Вяртання до самостійного життя"],
["Работа, обучение, отношения, социальные связи и личные цели.","Work, learning, relationships, social connections and personal goals.","Праца, навучанне, адносіны, соціальні зв’язки й особисті цілі."],
["САМОСТОЯТЕЛЬНОСТЬ","INDEPENDENCE","САМАСТОЙНАСЦЬ"],
["Сложные моменты и возвращение к помощи","Difficult moments and reconnecting with support","Складні моменти й вяртання до дапамогі"],
["План поддержки, распознавание ситуаций риска и обращение за профессиональной помощью без осуждения.","A support plan, recognizing risky situations and seeking professional help without judgment.","План падтрымкі, розпізнавання ризикових ситуацій і зварот по професійну дапамогу без осуду."],
["ПЛАН ПОДДЕРЖКИ","SUPPORT PLAN","ПЛАН ПАДТРЫМКІ"],
["Программы «Дальше» предназначены для образования и поддержки и не заменяют медицинскую помощь, диагностику или лечение. Не нужно проходить их по порядку. Если нужна срочная помощь, обратись в местную экстренную службу.","Dalshe programs are educational and supportive; they do not replace medical care, diagnosis or treatment. You don't need to follow them in order. For urgent help, contact local emergency services.","Програми «Далей» мають освітній і підтримувальний характер та не замінюють медыцынскую дапамогу, діагностику чи лікування. Не трэба проходити іх по черзі. Калі патрэбна термінова дапамога, звярніся до месцавоі екстреноі служби."],
["Язык интерфейса","Interface language","Мова інтэрфейсу"],
["Настройки","Settings","Налады"],
["Дальше — главная","Dalshe — home","Далей — головна"],
["Твой прогресс","Your progress","Твой прагрэс"],
["Основная навигация","Main navigation","Основна навігація"],
["Открыть поддержку","Open support","Адкрыць падтрымку"],
["Не удалось сохранить отметку в браузере","Couldn't save the mark in this browser","Не вдалося захаваць адзнаку в браўзеры"],
["Отмечено действий:","Actions marked:","Адзначана дій:"],
["Маленький шаг засчитан","Small step marked","Маленький крок зараховано"],
["Отметка снята","Mark removed","Адзнаку знято"],
["Вдох","Inhale","Вдих"],
["Выдох","Exhale","Видих"],
["Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.","Gentle inhale for about 4 seconds. Don't force the breath.","М’який вдих — приблизно 4 секунди. Не набирай повітря через силу."],
["Спокойный выдох — примерно 6 секунд. Не задерживай дыхание.","Relaxed exhale for about 6 seconds. Don't hold your breath.","Спакойны видих — приблизно 6 секунд. Не затримуй дихання."],
["Упражнение остановлено. Продолжай дышать естественно. При дискомфорте не возобновляй его.","Exercise stopped. Keep breathing naturally. If uncomfortable, don't restart it.","Практыкаванне зупинено. Працягвай дихати природно. Калі адчуваеш дискомфорт, не поновлюй іі."],
["Завершить упражнение","Stop exercise","Завяршыць практыкаванне"],
["На этом можно остановиться. Спасибо, что уделил себе время. Не нужно добиваться какого-то особого результата.","You can stop here. Thank you for taking this time for yourself. No special result is required.","На гэтым можна спыніцца. Дзякуй, що приділив собі час. Не трэба досягати якогось особливого результату."],
["Упражнение завершено","Exercise completed","Практыкаванне завершана"],
["Повторить","Repeat","Повторити"],
["Шаг","Step","Крок"],
["можно остановиться в любой момент","you can stop at any time","можна спыніцца будь-коли"],
["Следующий шаг","Next step","Наступны крок"],
["Удалить все отметки, сохранённые этим прототипом в браузере?","Delete all marks saved by this prototype in the browser?","Видалити всі адзнакі, захаваныя цим прототипом у браўзеры?"],
["Локальные отметки очищены","Local marks cleared","Локальні адзнакі очищено"],
["Не торопясь, выбери один предмет вокруг себя. Просто посмотри на него так, как удобно.","Take your time and choose one object around you. Simply look at it in whatever way feels comfortable.","Не поспішаючи, выберы один предмет вакол себе. Просто подивися на нього так, як зручно."],
["Заметь два-три цвета или оттенка на этом предмете. Не нужно искать их специально.","Notice two or three colors or shades on the object. You don't need to search for them.","Поміть два-три кольори або відтінки на гэтым предметі. Не трэба шукати іх спеціально."],
["Если хочется, отметь про себя его форму, края или фактуру. Можно также просто назвать предмет.","If you like, notice its shape, edges or texture. You can also simply name the object.","Калі хочеш, зверни ўвагу на його форму, краі або фактуру. Можна таксама просто назвати предмет."],
["Теперь мягко переведи внимание на другой предмет или на пространство вокруг. На этом можно закончить.","Now gently shift your attention to another object or the space around you. You can finish here.","Тепер мякка переведи ўвагу на іншы предмет або простір вакол. На гэтым можна завяршыць."],
["Если возможно, устройся так, чтобы было удобно и устойчиво. Почувствуй поверхность под собой и опору под стопами. Если вставать или двигаться некомфортно — не нужно.","If possible, find a comfortable and stable position. Notice the surface beneath you and the support under your feet. If standing or moving feels uncomfortable, don't do it.","Калі можливо, влаштуйся зручно й стійко. Адчуй поверхню під собою та опору під стопами. Калі вставати чи рухатися некомфортно — не трэба."],
["Оглянись вокруг в своём темпе. Назови про себя место, где находишься, и сегодняшний день — если это помогает.","Look around at your own pace. Name the place you're in and today's date, if that helps.","Азірніся вакол у сваім темпі. Назви подумки месца, де перебуваеш, і сённяшній день — калі це допомагае."],
["Найди глазами три нейтральных предмета. Можно назвать их цвет или назначение. Не нужно пристально смотреть на одну точку.","Find three neutral objects with your eyes. You can name their color or purpose. No need to stare at one point.","Знайдзі очима три нейтральні предмети. Можна назвати іхній колір або призначення. Не трэба пильно глядзець в одну точку."],
["Разожми челюсть, если она напряжена, и немного опусти плечи. Позволь дыханию идти само собой. Не делай глубоких вдохов через силу и не задерживай дыхание.","Relax your jaw if it's tense and lower your shoulders a little. Let your breathing happen naturally. Don't force deep breaths or hold your breath.","Розслаб щелепу, калі вона напружена, і трохи опусти плечі. Дозволь диханню йти природно. Не рабі глибоких вдихів через силу й не затримуй дихання."],
["Если можешь, выбери один простой следующий шаг: сделать глоток воды, сесть в более удобное место или написать человеку, которому доверяешь. Не обязательно проходить все шаги.","If you can, choose one simple next step: take a sip of water, move somewhere more comfortable or message someone you trust. You don't have to complete every step.","Калі можаш, выберы один простий наступны крок: зрабіць ковток води, сісти у зручніше месца або написати чалавеку, якій довіряеш. Не абавязкова проходити всі кроки."],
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
