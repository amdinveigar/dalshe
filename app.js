
// Локализация интерфейса. Внутренний код армянского языка — AM.
const I18N_ROWS = [
["Дальше — шаг за шагом","Dalshe — one step at a time","Դալշե — քայլ առ քայլ","Далі — крок за кроком"],
["Дальше — спокойное пространство поддержки и маленьких шагов вперёд.","Dalshe — a calm space for support and small steps forward.","Դալշեն աջակցության և փոքր քայլերի հանգիստ տարածք է։","Далі — спокійний простір підтримки та маленьких кроків уперед."],
["ТВОЁ ПРОСТРАНСТВО","YOUR SPACE","ՔՈ ՏԱՐԱԾՔԸ","ТВІЙ ПРОСТІР"],
["Рад, что ты здесь","Glad you're here","Ուրախ ենք, որ այստեղ ես","Раді, що ти тут"],
["Ты не один.","You are not alone.","Դու մենակ չես։","Ти не один."],
["Дальше — вместе.","Forward — together.","Առաջ՝ միասին։","Далі — разом."],
["Не нужно менять всё сразу. Иногда достаточно одного небольшого шага.","You don't have to change everything at once. Sometimes one small step is enough.","Պետք չէ ամեն ինչ միանգամից փոխել։ Երբեմն մեկ փոքր քայլն էլ բավական է։","Не потрібно змінювати все одразу. Іноді достатньо одного невеликого кроку."],
["Продолжить путь","Continue your path","Շարունակել ճանապարհը","Продовжити шлях"],
["Твой прогресс","Your progress","Քո առաջընթացը","Твій прогрес"],
["Сегодня","Today","Այսօր","Сьогодні"],
["маленьких","small","փոքր","маленьких"],
["шагов отмечено","steps marked","քայլ նշված է","кроків позначено"],
["Каждый шаг важен","Every step matters","Յուրաքանչյուր քայլ կարևոր է","Кожен крок важливий"],
["НАЧНИ С МАЛОГО","START SMALL","ՍԿՍԻՐ ՓՈՔՐԻՑ","ПОЧНИ З МАЛОГО"],
["Чем я могу помочь?","How can I help?","Ինչո՞վ կարող եմ օգնել։","Чим я можу допомогти?"],
["Выбирай свой темп","Choose your own pace","Ընտրիր քո տեմպը","Обирай свій темп"],
["Научиться","Learn","Սովորել","Навчитися"],
["Быт, деньги, работа","Daily life, money, work","Առօրյա կյանք, գումար, աշխատանք","Побут, гроші, робота"],
["Помочь себе","Support myself","Օգնել ինքս ինձ","Допомогти собі"],
["Дневник и упражнения","Journal and exercises","Օրագիր և վարժություններ","Щоденник і вправи"],
["Специалист","Professional help","Մասնագետ","Фахівець"],
["Найти помощь рядом","Find support nearby","Գտնել օգնություն մոտակայքում","Знайти допомогу поруч"],
["Мои достижения","My progress","Իմ ձեռքբերումները","Мої досягнення"],
["Смотреть свой прогресс","View your progress","Տեսնել առաջընթացը","Переглянути прогрес"],
["Программы","Programs","Ծրագրեր","Програми"],
["Пошаговая поддержка","Step-by-step support","Քայլ առ քայլ աջակցություն","Покрокова підтримка"],
["Сейчас непросто?","Having a difficult moment?","Հիմա դժվա՞ր է։","Зараз непросто?"],
["Можно остановиться, выдохнуть и выбрать, какая поддержка нужна.","You can pause and choose the support you need.","Կարող ես կանգ առնել և ընտրել քեզ անհրաժեշտ աջակցությունը։","Можна зупинитися й обрати потрібну підтримку."],
["Каждый день — это движение вперёд.","Every day is a step forward.","Ամեն օր առաջընթաց է։","Кожен день — це рух уперед."],
["ТВОЙ ПРОГРЕСС","YOUR PROGRESS","ՔՈ ԱՌԱՋԸՆԹԱՑԸ","ТВІЙ ПРОГРЕС"],
["Мой путь","My path","Իմ ճանապարհը","Мій шлях"],
["Большие перемены складываются из небольших действий. Отмечай то, что важно именно сегодня.","Big changes are made of small actions. Mark what matters today.","Մեծ փոփոխությունները կազմվում են փոքր քայլերից։ Նշիր այն, ինչ կարևոր է այսօր։","Великі зміни складаються з невеликих дій. Позначай те, що важливо сьогодні."],
["МОЯ ОТМЕТКА СЕГОДНЯ","MY CHECK-IN TODAY","ԻՄ ԱՅՍՕՐՎԱ ՆՇՈՒՄԸ","МОЯ ВІДМІТКА СЬОГОДНІ"],
["Ещё не отмечено","Not marked yet","Դեռ նշված չէ","Ще не позначено"],
["МАЛЕНЬКИЙ ШАГ","A SMALL STEP","ՓՈՔՐ ՔԱՅԼ","МАЛЕНЬКИЙ КРОК"],
["На сегодня","For today","Այսօրվա համար","На сьогодні"],
["Что я могу сделать для себя?","What can I do for myself?","Ի՞նչ կարող եմ անել ինձ համար։","Що я можу зробити для себе?"],
["Выбери простое действие. Оно не обязано быть большим.","Choose one simple action. It doesn't have to be big.","Ընտրիր մի պարզ գործողություն։ Պարտադիր չէ, որ այն մեծ լինի։","Обери просту дію. Вона не обов’язково має бути великою."],
["Выпить стакан воды","Drink a glass of water","Մի բաժակ ջուր խմել","Випити склянку води"],
["Немного прогуляться или подышать у окна","Take a short walk or get some air by the window","Մի փոքր զբոսնել կամ օդ շնչել պատուհանի մոտ","Трохи прогулятися або подихати біля вікна"],
["Написать человеку, которому доверяю","Message someone I trust","Գրել մեկին, ում վստահում եմ","Написати людині, якій довіряю"],
["Отметки сохраняются только в этом браузере на устройстве и сбрасываются каждый новый день.","Marks are stored only in this browser on this device and reset each day.","Նշումները պահվում են միայն այս սարքի դիտարկիչում և ամեն օր զրոյացվում են։","Позначки зберігаються лише в цьому браузері на пристрої та скидаються щодня."],
["НАПОМИНАНИЕ","A REMINDER","ՀԻՇԵՑՈՒՄ","НАГАДУВАННЯ"],
["Прогресс — это не прямая линия.","Progress is not a straight line.","Առաջընթացը ուղիղ գիծ չէ։","Прогрес — це не пряма лінія."],
["Трудный день не отменяет того, что ты уже сделал. Можно начать с маленького шага снова.","A difficult day doesn't erase what you've already done. You can begin again with one small step.","Դժվար օրը չի ջնջում այն, ինչ արդեն արել ես։ Կարող ես նորից սկսել փոքր քայլից։","Важкий день не скасовує того, що ти вже зробив. Можна знову почати з малого кроку."],
["ПОЛЕЗНЫЕ НАВЫКИ","USEFUL SKILLS","ՕԳՏԱԿԱՐ ՀՄՏՈՒԹՅՈՒՆՆԵՐ","КОРИСНІ НАВИЧКИ"],
["Учиться жить","Learning to live","Սովորել ապրել","Вчитися жити"],
["по-новому","in a new way","նորովի","по-новому"],
["Практичные темы, которые помогают постепенно возвращать самостоятельность.","Practical topics that can help rebuild independence over time.","Գործնական թեմաներ, որոնք օգնում են աստիճանաբար վերականգնել ինքնուրույնությունը։","Практичні теми, які допомагають поступово повертати самостійність."],
["Быт и забота о себе","Daily life and self-care","Առօրյա կյանք և ինքնախնամք","Побут і турбота про себе"],
["Распорядок дня, питание, сон и простые домашние дела.","Daily routine, food, sleep and simple household tasks.","Օրվա ռեժիմ, սնունդ, քուն և պարզ տնային գործեր։","Розпорядок дня, харчування, сон і прості домашні справи."],
["ПОВСЕДНЕВНОСТЬ","DAILY LIFE","ԱՌՕՐՅԱ ԿՅԱՆՔ","ПОВСЯКДЕННЯ"],
["Деньги без стресса","Money without stress","Գումար՝ առանց սթրեսի","Гроші без стресу"],
["Планирование расходов, бюджет и финансовые привычки.","Planning expenses, budgeting and financial habits.","Ծախսերի պլանավորում, բյուջե և ֆինանսական սովորություններ։","Планування витрат, бюджет і фінансові звички."],
["ФИНАНСЫ","FINANCES","ՖԻՆԱՆՍՆԵՐ","ФІНАНСИ"],
["Работа и учёба","Work and study","Աշխատանք և ուսում","Робота й навчання"],
["Поиск возможностей, резюме и возвращение к обучению.","Finding opportunities, resumes and returning to learning.","Հնարավորությունների որոնում, ինքնակենսագրական և ուսմանը վերադառնալ։","Пошук можливостей, резюме та повернення до навчання."],
["САМОРЕАЛИЗАЦИЯ","PERSONAL DEVELOPMENT","ԻՆՔՆԱԻՐԱՑՈՒՄ","САМОРЕАЛІЗАЦІЯ"],
["Общение и границы","Communication and boundaries","Շփում և սահմաններ","Спілкування й кордони"],
["Как говорить о своих потребностях и просить о помощи.","How to express your needs and ask for help.","Ինչպես խոսել քո կարիքների մասին և օգնություն խնդրել։","Як говорити про свої потреби та просити про допомогу."],
["ОТНОШЕНИЯ","RELATIONSHIPS","ՀԱՐԱԲԵՐՈՒԹՅՈՒՆՆԵՐ","СТОСУНКИ"],
["Это стартовая библиотека тем. Материалы будем добавлять и проверять постепенно.","This is the starter library. More materials will be added and reviewed over time.","Սա թեմաների սկզբնական գրադարանն է։ Նյութերը կավելացվեն և կստուգվեն աստիճանաբար։","Це початкова бібліотека тем. Матеріали додаватимемо й перевірятимемо поступово."],
["БЕРЕЖНО К СЕБЕ","BE GENTLE WITH YOURSELF","ՀՈԳԱՏԱՐ ԵՂԻՐ ՔՈ ՀԱՆԴԵՊ","БЕРЕЖИ СЕБЕ"],
["Поддержка","Support","Աջակցություն","Підтримка"],
["Не обязательно справляться в одиночку. Выбери то, что может помочь прямо сейчас.","You don't have to face things alone. Choose what may help right now.","Պարտադիր չէ ամեն ինչ միայնակ հաղթահարել։ Ընտրիր այն, ինչը կարող է օգնել հիմա։","Не обов’язково впоратися наодинці. Обери те, що може допомогти зараз."],
["ПАУЗА НА МИНУТУ","A MOMENT TO PAUSE","ՄԵԿ ՐՈՊԵ ԴԱԴԱՐ","ПАУЗА НА ХВИЛИНУ"],
["Готов?","Ready?","Պատրա՞ստ ես։","Готовий?"],
["Если тебе комфортно, попробуй мягко вдохнуть 4 секунды и спокойно выдохнуть 6 секунд. Не задерживай дыхание и не старайся вдохнуть глубже обычного.","If it feels comfortable, try a gentle 4-second inhale and a relaxed 6-second exhale. Don't hold your breath or force a deeper breath.","Եթե հարմար է, փորձիր մեղմ ներշնչել 4 վայրկյան և հանգիստ արտաշնչել 6 վայրկյան։ Մի պահիր շունչդ և մի ստիպիր քեզ ավելի խոր շնչել։","Якщо тобі комфортно, спробуй м’яко вдихнути 4 секунди й спокійно видихнути 6 секунд. Не затримуй дихання й не намагайся вдихнути глибше, ніж зазвичай."],
["Начать упражнение","Start exercise","Սկսել վարժությունը","Почати вправу"],
["КОГДА НУЖНО ЗАЗЕМЛИТЬСЯ","WHEN YOU NEED TO GROUND YOURSELF","ԵՐԲ ՊԵՏՔ Է ՎԵՐԱԴԱՌՆԱԼ ՆԵՐԿԱՅԻՆ","КОЛИ ПОТРІБНО ЗАЗЕМЛИТИСЯ"],
["Небольшие упражнения для себя","Small exercises for yourself","Փոքր վարժություններ քեզ համար","Невеликі вправи для себе"],
["Выбери одно. Не нужно выполнять всё сразу — можно остановиться в любой момент.","Choose one. You don't need to do everything at once — you can stop at any time.","Ընտրիր մեկը։ Պետք չէ ամեն ինչ միանգամից անել․ կարող ես ցանկացած պահի կանգ առնել։","Обери одну. Не потрібно виконувати все одразу — можна зупинитися будь-коли."],
["ЗРИТЕЛЬНОЕ УПРАЖНЕНИЕ","VISUAL GROUNDING","ՏԵՍՈՂԱԿԱՆ ՎԱՐԺՈՒԹՅՈՒՆ","ЗОРОВА ВПРАВА"],
["Мягко оглядеться","Look around gently","Մեղմորեն նայիր շուրջդ","М’яко озирнутися"],
["Переключи внимание на то, что находится вокруг. Не нужно специально двигать глазами или смотреть на яркий свет.","Gently shift your attention to what's around you. You don't need to move your eyes deliberately or look at bright light.","Ուշադրությունդ մեղմորեն ուղղիր շուրջդ եղածին։ Պետք չէ հատուկ շարժել աչքերդ կամ նայել պայծառ լույսին։","Перемкни увагу на те, що навколо. Не потрібно спеціально рухати очима або дивитися на яскраве світло."],
["Когда будешь готов, нажми «Начать». Можно выполнять упражнение сидя.","When you're ready, press “Start”. You can do this exercise while seated.","Երբ պատրաստ լինես, սեղմիր «Սկսել»։ Վարժությունը կարելի է կատարել նստած։","Коли будеш готовий, натисни «Почати». Вправу можна виконувати сидячи."],
["Небольшая практика · в своём темпе","A short practice · at your own pace","Կարճ վարժություն · քո տեմպով","Невелика практика · у своєму темпі"],
["Начать","Start","Սկսել","Почати"],
["Завершить","Finish","Ավարտել","Завершити"],
["ЕСЛИ НАКРЫВАЕТ ТРЕВОГА","WHEN ANXIETY FEELS OVERWHELMING","ԵՐԲ ԱՆՀԱՆԳՍՏՈՒԹՅՈՒՆԸ ՍԱՍՏԿԱՆՈՒՄ Է","КОЛИ НАКРИВАЄ ТРИВОГА"],
["Пережить волну паники","Ride out a wave of panic","Անցնել խուճապի ալիքը","Пережити хвилю паніки"],
["Это спокойная последовательность действий, а не проверка на правильность. Делай только то, что сейчас комфортно.","This is a gentle sequence, not a test. Do only what feels comfortable right now.","Սա հանգիստ քայլերի հաջորդականություն է, ոչ թե ճիշտ կատարելու փորձություն։ Արա միայն այն, ինչն այժմ հարմար է։","Це спокійна послідовність дій, а не перевірка на правильність. Роби лише те, що зараз комфортно."],
["Когда будешь готов, нажми «Начать». Можно пропускать шаги.","When you're ready, press “Start”. You can skip steps.","Երբ պատրաստ լինես, սեղմիր «Սկսել»։ Կարող ես բաց թողնել քայլերը։","Коли будеш готовий, натисни «Почати». Можна пропускати кроки."],
["Без задержек дыхания и обязательного темпа","No breath-holding or required pace","Առանց շունչը պահելու և պարտադիր տեմպի","Без затримки дихання та обов’язкового темпу"],
["Если симптомы новые, необычные или очень сильные, не считай их автоматически панической атакой — обратись за медицинской помощью. При непосредственной опасности попроси человека рядом вызвать местную экстренную службу.","If symptoms are new, unusual or very severe, don't automatically assume it's a panic attack — seek medical help. If there is immediate danger, ask someone nearby to contact local emergency services.","Եթե ախտանիշները նոր են, անսովոր կամ շատ ուժեղ, ինքնաբերաբար մի համարիր դրանք խուճապի նոպա․ դիմիր բժշկական օգնության։ Անմիջական վտանգի դեպքում խնդրիր մոտակայքում գտնվող մեկին կապվել տեղական շտապ օգնության ծառայության հետ։","Якщо симптоми нові, незвичні або дуже сильні, не вважай їх автоматично панічною атакою — звернися по медичну допомогу. За безпосередньої небезпеки попроси когось поруч викликати місцеву екстрену службу."],
["ЖИВАЯ ПОДДЕРЖКА","HUMAN SUPPORT","ԿԵՆԴԱՆԻ ԱՋԱԿՑՈՒԹՅՈՒՆ","ЖИВА ПІДТРИМКА"],
["Свяжись с тем, кому доверяешь","Reach out to someone you trust","Կապվիր նրա հետ, ում վստահում ես","Зв’яжися з тим, кому довіряєш"],
["Это может быть близкий человек, лечащий специалист или местная служба помощи.","It could be someone close to you, a treating professional or a local support service.","Դա կարող է լինել մտերիմ մարդ, բուժող մասնագետ կամ տեղական աջակցության ծառայություն։","Це може бути близька людина, фахівець, який тебе супроводжує, або місцева служба допомоги."],
["Как найти специалиста","How to find a professional","Ինչպես գտնել մասնագետ","Як знайти фахівця"],
["Если ты в непосредственной опасности","If you're in immediate danger","Եթե անմիջական վտանգի մեջ ես","Якщо ти в безпосередній небезпеці"],
["Обратись в местную экстренную службу или попроси человека рядом помочь тебе прямо сейчас. Это приложение не является экстренной службой и не отправляет вызовы.","Contact local emergency services or ask someone nearby to help right now. This app is not an emergency service and cannot call for help.","Կապվիր տեղական շտապ ծառայության հետ կամ խնդրիր մոտակայքում գտնվող մեկին հենց հիմա օգնել քեզ։ Այս հավելվածը շտապ ծառայություն չէ և օգնության կանչեր չի ուղարկում։","Звернися до місцевої екстреної служби або попроси когось поруч допомогти тобі просто зараз. Цей застосунок не є екстреною службою та не надсилає виклики."],
["НЕ НУЖНО ИСКАТЬ В ОДИНОЧКУ","YOU DON'T HAVE TO SEARCH ALONE","ՊԱՐՏԱԴԻՐ ՉԷ ՄԻԱՅՆԱԿ ՓՆՏՐԵԼ","НЕ ПОТРІБНО ШУКАТИ НАОДИНЦІ"],
["Найти помощь","Find support","Գտնել օգնություն","Знайти допомогу"],
["Несколько ориентиров, с которых можно начать поиск профессиональной поддержки.","A few starting points for finding professional support.","Մի քանի ուղղություն, որոնցից կարելի է սկսել մասնագիտական աջակցություն փնտրել։","Кілька орієнтирів, з яких можна почати пошук професійної підтримки."],
["Врач-психиатр или нарколог","Psychiatrist or addiction medicine specialist","Հոգեբույժ կամ կախվածությունների մասնագետ","Лікар-психіатр або нарколог"],
["Может оценить состояние, обсудить безопасный план лечения и варианты дальнейшей поддержки.","Can assess your situation and discuss a safe care plan and further support options.","Կարող է գնահատել վիճակը և քննարկել բուժման անվտանգ ծրագիրն ու հետագա աջակցության տարբերակները։","Може оцінити стан, обговорити безпечний план лікування та варіанти подальшої підтримки."],
["Психолог или психотерапевт","Psychologist or psychotherapist","Հոգեբան կամ հոգեթերապևտ","Психолог або психотерапевт"],
["Помогает работать с переживаниями, привычками, стрессом и причинами, которые могут сопровождать употребление.","Can help work with emotions, habits, stress and issues that may accompany substance use.","Օգնում է աշխատել ապրումների, սովորությունների, սթրեսի և օգտագործմանն ուղեկցող խնդիրների հետ։","Допомагає працювати з переживаннями, звичками, стресом і причинами, які можуть супроводжувати вживання."],
["Реабилитационные программы","Rehabilitation programs","Վերականգնողական ծրագրեր","Реабілітаційні програми"],
["Уточняй квалификацию специалистов, условия проживания, методы работы, стоимость и возможность связи с близкими.","Ask about staff qualifications, living conditions, methods, costs and whether contact with loved ones is possible.","Հարցրու մասնագետների որակավորման, բնակության պայմանների, մեթոդների, արժեքի և հարազատների հետ կապի հնարավորության մասին։","Уточнюй кваліфікацію фахівців, умови проживання, методи роботи, вартість і можливість зв’язку з близькими."],
["Важно","Important","Կարևոր է","Важливо"],
["Проверяй лицензии и квалификацию организаций. Остерегайся обещаний гарантированного излечения и методов, основанных на принуждении или унижении.","Check organizations' licenses and qualifications. Be wary of guaranteed-cure promises and methods based on coercion or humiliation.","Ստուգիր կազմակերպությունների լիցենզիաներն ու որակավորումը։ Զգուշացիր լիարժեք բուժում երաշխավորելու խոստումներից և հարկադրանքի կամ նվաստացման վրա հիմնված մեթոդներից։","Перевіряй ліцензії та кваліфікацію організацій. Остерігайся обіцянок гарантованого одужання й методів, заснованих на примусі або приниженні."],
["ТВОИ НАСТРОЙКИ","YOUR SETTINGS","ՔՈ ԿԱՐԳԱՎՈՐՈՒՄՆԵՐԸ","ТВОЇ НАЛАШТУВАННЯ"],
["Профиль","Profile","Պրոֆիլ","Профіль"],
["Пока это локальная версия без аккаунта. Никакие данные не отправляются на сервер.","This is currently a local version without accounts. No data is sent to a server.","Առայժմ սա տեղային տարբերակ է՝ առանց հաշվի։ Տվյալները սերվեր չեն ուղարկվում։","Поки це локальна версія без облікового запису. Дані не надсилаються на сервер."],
["Моё пространство","My space","Իմ տարածքը","Мій простір"],
["Имя можно будет добавить позже","A name can be added later","Անունը հնարավոր կլինի ավելացնել ավելի ուշ","Ім’я можна буде додати пізніше"],
["Локальные данные","Local data","Տեղային տվյալներ","Локальні дані"],
["Отметки хранятся в браузере на этом устройстве.","Marks are stored in the browser on this device.","Նշումները պահվում են այս սարքի դիտարկիչում։","Позначки зберігаються в браузері на цьому пристрої."],
["НА УСТРОЙСТВЕ","ON THIS DEVICE","ԱՅՍ ՍԱՐՔՈՒՄ","НА ПРИСТРОЇ"],
["Очистить мои отметки","Clear my marks","Մաքրել իմ նշումները","Очистити мої позначки"],
["Не вводи сюда полное имя, адрес, диагнозы или другие чувствительные сведения. Эта версия — демонстрационный прототип.","Don't enter your full name, address, diagnoses or other sensitive details here. This version is a demonstration prototype.","Մի մուտքագրիր այստեղ ամբողջական անուն, հասցե, ախտորոշումներ կամ այլ զգայուն տվյալներ։ Այս տարբերակը ցուցադրական նախատիպ է։","Не вводь сюди повне ім’я, адресу, діагнози чи інші чутливі відомості. Ця версія — демонстраційний прототип."],
["Главная","Home","Գլխավոր","Головна"],
["Мой путь","My path","Իմ шлях","Мій шлях"],
["Язык","Language","Լեզու","Мова"],
["Программы поддержки","Support programs","Աջակցության ծրագրեր","Програми підтримки"],
["СВОЙ ТЕМП И СВОЙ МАРШРУТ","YOUR PACE, YOUR PATH","ՔՈ ՏԵՄՊԸ ԵՎ ՃԱՆԱՊԱՐՀԸ","ТВІЙ ТЕМП І ТВІЙ МАРШРУТ"],
["Поддерживающие и образовательные маршруты. Можно начать с любого направления, сделать паузу или вернуться позже.","Supportive and educational paths. Start anywhere, take a break or return later.","Աջակցող և կրթական ուղիներ։ Կարող ես սկսել ցանկացած ուղղությունից, դադար վերցնել կամ վերադառնալ ավելի ուշ։","Підтримувальні та освітні маршрути. Можна почати з будь-якого напряму, зробити паузу або повернутися пізніше."],
["Мне нужна поддержка","I need support","Ինձ աջակցություն է պետք","Мені потрібна підтримка"],
["Материалы и программы для человека, который столкнулся с зависимостью или хочет изменить привычный образ жизни.","Materials and programs for someone experiencing addiction or wanting to change familiar patterns.","Նյութեր և ծրագրեր այն մարդու համար, ով բախվել է կախվածության կամ ցանկանում է փոխել իր սովորությունները։","Матеріали й програми для людини, яка зіткнулася із залежністю або хоче змінити звичний спосіб життя."],
["Я хочу помочь близкому","I want to support someone close to me","Ես ուզում եմ օգնել մտերիմիս","Я хочу допомогти близькій людині"],
["Отдельные материалы о поддержке, границах, общении и заботе о собственном благополучии.","Dedicated materials on support, boundaries, communication and self-care.","Առանձին նյութեր աջակցության, սահմանների, շփման և սեփական բարեկեցության մասին։","Окремі матеріали про підтримку, кордони, спілкування й турботу про себе."],
["НАПРАВЛЕНИЯ","PATHWAYS","ՈՒՂՂՈՒԹՅՈՒՆՆԵՐ","НАПРЯМИ"],
["Выбери то, что сейчас ближе","Choose what feels relevant now","Ընտրիր այն, ինչն այժմ քեզ ավելի մոտ է","Обери те, що зараз ближче"],
["Это стартовая структура. Содержание программ будет постепенно разрабатываться и проходить профессиональную проверку.","This is the initial structure. Program content will be developed gradually and professionally reviewed.","Սա նախնական կառուցվածքն է։ Ծրագրերի բովանդակությունը կմշակվի աստիճանաբար և կանցնի մասնագիտական ստուգում։","Це початкова структура. Зміст програм поступово розроблятиметься та проходитиме професійну перевірку."],
["Первые шаги","First steps","Առաջին քայլեր","Перші кроки"],
["Как разобраться в ситуации, подготовиться к разговору со специалистом и найти подходящую поддержку.","Understand the situation, prepare to speak with a professional and find suitable support.","Ինչպես հասկանալ իրավիճակը, պատրաստվել մասնագետի հետ զրույցին և գտնել համապատասխան աջակցություն։","Як розібратися в ситуації, підготуватися до розмови з фахівцем і знайти відповідну підтримку."],
["ЗНАКОМСТВО И ПОИСК ПОМОЩИ","GETTING STARTED AND FINDING HELP","ԾԱՆՈԹՈՒԹՅՈՒՆ ԵՎ ՕԳՆՈՒԹՅԱՆ ՈՐՈՆՈՒՄ","ЗНАЙОМСТВО ТА ПОШУК ДОПОМОГИ"],
["Повседневное восстановление","Everyday recovery","Առօրյա վերականգնում","Повсякденне відновлення"],
["Небольшие бытовые задачи, распорядок, привычки и возвращение устойчивости в повседневную жизнь.","Small everyday tasks, routines, habits and rebuilding stability in daily life.","Փոքր առօրյա գործեր, ռեժիմ, սովորություններ և առօրյա կայունության վերականգնում։","Невеликі побутові завдання, розпорядок, звички та повернення стабільності в повсякденне життя."],
["ЭМОЦИОНАЛЬНАЯ ПОДДЕРЖКА","EMOTIONAL SUPPORT","ԶԳԱՑՄՈՒՆՔԱՅԻՆ ԱՋԱԿՑՈՒԹՅՈՒՆ","ЕМОЦІЙНА ПІДТРИМКА"],
["Эмоциональная устойчивость","Emotional resilience","Զգացմունքային կայունություն","Емоційна стійкість"],
["Образовательные материалы о стрессе, тревоге, эмоциях и способах бережной самоподдержки.","Educational materials about stress, anxiety, emotions and gentle self-support.","Կրթական նյութեր սթրեսի, անհանգստության, զգացմունքների և ինքնաաջակցության եղանակների մասին։","Освітні матеріали про стрес, тривогу, емоції та способи дбайливої самопідтримки."],
["Поддержка близких","Support for loved ones","Աջակցություն մտերիմներին","Підтримка близьких"],
["Как общаться без давления, устанавливать границы, помогать и не забывать о себе.","How to communicate without pressure, set boundaries, help and remember your own needs.","Ինչպես շփվել առանց ճնշման, սահմաններ դնել, օգնել և չմոռանալ սեփական կարիքների մասին։","Як спілкуватися без тиску, встановлювати кордони, допомагати й не забувати про себе."],
["ДЛЯ РОДНЫХ И ДРУЗЕЙ","FOR FAMILY AND FRIENDS","ԸՆՏԱՆԻՔԻ ԵՎ ԸՆԿԵՐՆԵՐԻ ՀԱՄԱՐ","ДЛЯ РІДНИХ І ДРУЗІВ"],
["Возвращение к самостоятельной жизни","Returning to independent living","Վերադարձ ինքնուրույն կյանքին","Повернення до самостійного життя"],
["Работа, обучение, отношения, социальные связи и личные цели.","Work, learning, relationships, social connections and personal goals.","Աշխատանք, ուսում, հարաբերություններ, սոցիալական կապեր և անձնական նպատակներ։","Робота, навчання, стосунки, соціальні зв’язки й особисті цілі."],
["САМОСТОЯТЕЛЬНОСТЬ","INDEPENDENCE","ԻՆՔՆՈՒՐՈՒԹՅՈՒՆ","САМОСТІЙНІСТЬ"],
["Сложные моменты и возвращение к помощи","Difficult moments and reconnecting with support","Դժվար պահեր և աջակցության վերադառնալը","Складні моменти й повернення до допомоги"],
["План поддержки, распознавание ситуаций риска и обращение за профессиональной помощью без осуждения.","A support plan, recognizing risky situations and seeking professional help without judgment.","Աջակցության ծրագիր, ռիսկային իրավիճակների ճանաչում և մասնագիտական օգնության դիմել առանց դատապարտման։","План підтримки, розпізнавання ризикових ситуацій і звернення по професійну допомогу без осуду."],
["ПЛАН ПОДДЕРЖКИ","SUPPORT PLAN","ԱՋԱԿՑՈՒԹՅԱՆ ԾՐԱԳԻՐ","ПЛАН ПІДТРИМКИ"],
["Программы «Дальше» предназначены для образования и поддержки и не заменяют медицинскую помощь, диагностику или лечение. Не нужно проходить их по порядку. Если нужна срочная помощь, обратись в местную экстренную службу.","Dalshe programs are educational and supportive; they do not replace medical care, diagnosis or treatment. You don't need to follow them in order. For urgent help, contact local emergency services.","«Դալշե»-ի ծրագրերը կրթական և աջակցող են և չեն փոխարինում բժշկական օգնությանը, ախտորոշմանը կամ բուժմանը։ Պարտադիր չէ դրանք հերթականությամբ անցնել։ Շտապ օգնության դեպքում դիմիր տեղական արտակարգ ծառայությանը։","Програми «Далі» мають освітній і підтримувальний характер та не замінюють медичну допомогу, діагностику чи лікування. Не потрібно проходити їх по черзі. Якщо потрібна термінова допомога, звернися до місцевої екстреної служби."],
["Язык интерфейса","Interface language","Ինտերֆեյսի լեզու","Мова інтерфейсу"],
["Настройки","Settings","Կարգավորումներ","Налаштування"],
["Дальше — главная","Dalshe — home","Դալշե — գլխավոր էջ","Далі — головна"],
["Твой прогресс","Your progress","Քո առաջընթացը","Твій прогрес"],
["Основная навигация","Main navigation","Հիմնական նավիգացիա","Основна навігація"],
["Открыть поддержку","Open support","Բացել աջակցությունը","Відкрити підтримку"],
["Не удалось сохранить отметку в браузере","Couldn't save the mark in this browser","Չհաջողվեց նշումը պահել դիտարկիչում","Не вдалося зберегти позначку в браузері"],
["Отмечено действий:","Actions marked:","Նշված գործողություններ՝","Позначено дій:"],
["Маленький шаг засчитан","Small step marked","Փոքր քայլը նշվեց","Маленький крок зараховано"],
["Отметка снята","Mark removed","Նշումը հանվեց","Позначку знято"],
["Вдох","Inhale","Ներշնչում","Вдих"],
["Выдох","Exhale","Արտաշնչում","Видих"],
["Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.","Gentle inhale for about 4 seconds. Don't force the breath.","Մեղմ ներշնչում՝ մոտ 4 վայրկյան։ Մի ստիպիր քեզ շունչ քաշել։","М’який вдих — приблизно 4 секунди. Не набирай повітря через силу."],
["Спокойный выдох — примерно 6 секунд. Не задерживай дыхание.","Relaxed exhale for about 6 seconds. Don't hold your breath.","Հանգիստ արտաշնչում՝ մոտ 6 վայրկյան։ Մի պահիր շունչդ։","Спокійний видих — приблизно 6 секунд. Не затримуй дихання."],
["Упражнение остановлено. Продолжай дышать естественно. При дискомфорте не возобновляй его.","Exercise stopped. Keep breathing naturally. If uncomfortable, don't restart it.","Վարժությունը դադարեցվել է։ Շարունակիր բնական շնչել։ Անհարմարության դեպքում մի վերսկսիր այն։","Вправу зупинено. Продовжуй дихати природно. Якщо відчуваєш дискомфорт, не поновлюй її."],
["Завершить упражнение","Stop exercise","Ավարտել վարժությունը","Завершити вправу"],
["На этом можно остановиться. Спасибо, что уделил себе время. Не нужно добиваться какого-то особого результата.","You can stop here. Thank you for taking this time for yourself. No special result is required.","Կարող ես այստեղ կանգ առնել։ Շնորհակալություն, որ ժամանակ հատկացրիր քեզ։ Պարտադիր չէ որևէ հատուկ արդյունքի հասնել։","На цьому можна зупинитися. Дякую, що приділив собі час. Не потрібно досягати якогось особливого результату."],
["Упражнение завершено","Exercise completed","Վարժությունն ավարտված է","Вправу завершено"],
["Повторить","Repeat","Կրկնել","Повторити"],
["Шаг","Step","Քայլ","Крок"],
["можно остановиться в любой момент","you can stop at any time","կարող ես ցանկացած պահի կանգ առնել","можна зупинитися будь-коли"],
["Следующий шаг","Next step","Հաջորդ քայլը","Наступний крок"],
["Удалить все отметки, сохранённые этим прототипом в браузере?","Delete all marks saved by this prototype in the browser?","Ջնջե՞լ այս նախատիպի կողմից դիտարկիչում պահված բոլոր նշումները։","Видалити всі позначки, збережені цим прототипом у браузері?"],
["Локальные отметки очищены","Local marks cleared","Տեղային նշումները մաքրված են","Локальні позначки очищено"],
["Не торопясь, выбери один предмет вокруг себя. Просто посмотри на него так, как удобно.","Take your time and choose one object around you. Simply look at it in whatever way feels comfortable.","Առանց շտապելու ընտրիր շուրջդ գտնվող մեկ առարկա։ Պարզապես նայիր դրան այնպես, ինչպես հարմար է։","Не поспішаючи, обери один предмет навколо себе. Просто подивися на нього так, як зручно."],
["Заметь два-три цвета или оттенка на этом предмете. Не нужно искать их специально.","Notice two or three colors or shades on the object. You don't need to search for them.","Նկատիր այդ առարկայի երկու կամ երեք գույն կամ երանգ։ Պետք չէ հատուկ փնտրել դրանք։","Поміть два-три кольори або відтінки на цьому предметі. Не потрібно шукати їх спеціально."],
["Если хочется, отметь про себя его форму, края или фактуру. Можно также просто назвать предмет.","If you like, notice its shape, edges or texture. You can also simply name the object.","Եթե ցանկանում ես, նկատիր դրա ձևը, եզրերը կամ հյուսվածքը։ Կարող ես պարզապես անվանել առարկան։","Якщо хочеш, зверни увагу на його форму, краї або фактуру. Можна також просто назвати предмет."],
["Теперь мягко переведи внимание на другой предмет или на пространство вокруг. На этом можно закончить.","Now gently shift your attention to another object or the space around you. You can finish here.","Այժմ մեղմորեն ուշադրությունդ տեղափոխիր մեկ այլ առարկայի կամ շուրջդ եղած տարածության վրա։ Կարող ես այստեղ ավարտել։","Тепер м’яко переведи увагу на інший предмет або простір навколо. На цьому можна завершити."],
["Если возможно, устройся так, чтобы было удобно и устойчиво. Почувствуй поверхность под собой и опору под стопами. Если вставать или двигаться некомфортно — не нужно.","If possible, find a comfortable and stable position. Notice the surface beneath you and the support under your feet. If standing or moving feels uncomfortable, don't do it.","Եթե հնարավոր է, հարմար և կայուն դիրք ընդունիր։ Նկատիր հենարանը քո տակ և ոտքերիդ հենումը։ Եթե կանգնելը կամ շարժվելը անհարմար է, մի արա դա։","Якщо можливо, влаштуйся зручно й стійко. Відчуй поверхню під собою та опору під стопами. Якщо вставати чи рухатися некомфортно — не потрібно."],
["Оглянись вокруг в своём темпе. Назови про себя место, где находишься, и сегодняшний день — если это помогает.","Look around at your own pace. Name the place you're in and today's date, if that helps.","Քո տեմպով նայիր շուրջդ։ Եթե օգնում է, մտքում անվանիր այն վայրը, որտեղ գտնվում ես, և այսօրվա օրը։","Озирнися навколо у своєму темпі. Назви подумки місце, де перебуваєш, і сьогоднішній день — якщо це допомагає."],
["Найди глазами три нейтральных предмета. Можно назвать их цвет или назначение. Не нужно пристально смотреть на одну точку.","Find three neutral objects with your eyes. You can name their color or purpose. No need to stare at one point.","Գտիր երեք չեզոք առարկա։ Կարող ես նշել դրանց գույնը կամ նշանակությունը։ Պետք չէ երկար նայել մեկ կետի։","Знайди очима три нейтральні предмети. Можна назвати їхній колір або призначення. Не потрібно пильно дивитися в одну точку."],
["Разожми челюсть, если она напряжена, и немного опусти плечи. Позволь дыханию идти само собой. Не делай глубоких вдохов через силу и не задерживай дыхание.","Relax your jaw if it's tense and lower your shoulders a little. Let your breathing happen naturally. Don't force deep breaths or hold your breath.","Եթե ծնոտդ լարված է, թուլացրու այն և մի փոքր իջեցրու ուսերդ։ Թող շնչառությունդ բնական լինի։ Մի ստիպիր քեզ խոր շնչել և մի պահիր շունչդ։","Розслаб щелепу, якщо вона напружена, і трохи опусти плечі. Дозволь диханню йти природно. Не роби глибоких вдихів через силу й не затримуй дихання."],
["Если можешь, выбери один простой следующий шаг: сделать глоток воды, сесть в более удобное место или написать человеку, которому доверяешь. Не обязательно проходить все шаги.","If you can, choose one simple next step: take a sip of water, move somewhere more comfortable or message someone you trust. You don't have to complete every step.","Եթե կարող ես, ընտրիր մեկ պարզ հաջորդ քայլ՝ մի կում ջուր խմել, ավելի հարմար տեղ նստել կամ գրել նրան, ում վստահում ես։ Պարտադիր չէ կատարել բոլոր քայլերը։","Якщо можеш, обери один простий наступний крок: зробити ковток води, сісти у зручніше місце або написати людині, якій довіряєш. Не обов’язково проходити всі кроки."]
];
const I18N = Object.fromEntries(I18N_ROWS.map(row => [row[0], { RU: row[0], EN: row[1], AM: row[2], UK: row[3] }]));
const LANG_KEY = "dalshe-language-v1";
function currentLanguage() {
  try { return localStorage.getItem(LANG_KEY) || ""; } catch { return ""; }
}
function detectLanguage() {
  const browserLanguage = (navigator.language || "ru").toLowerCase();
  if (browserLanguage.startsWith("hy") || browserLanguage.startsWith("am")) return "AM";
  if (browserLanguage.startsWith("uk")) return "UK";
  if (browserLanguage.startsWith("en")) return "EN";
  return "RU";
}
let activeLanguage = ["RU","EN","AM","UK"].includes(currentLanguage()) ? currentLanguage() : detectLanguage();
function tr(value) {
  const row = I18N[value];
  return row ? (row[activeLanguage] || row.RU) : value;
}
function applyLanguage() {
  document.documentElement.lang = activeLanguage === "AM" ? "hy-AM" : activeLanguage.toLowerCase();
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
