// Дополнительные уроки, диктанты, диалоги, тексты и разговоры с друзьями.
(() => {
const tr = pairs => { for (const [en, ru] of pairs) if (!RU[en]) RU[en] = ru; };
// урок: rules — [метка, формула, пример, перевод]; ex — [вопрос, варианты, номер, пояснение, перевод] или [вопрос, ответ, пояснение, перевод]
const lesson = (id, level, art, title, rules, ex) => {
  for (const r of rules) tr([[r[2], r[3]]]);
  for (const e of ex) { const ru = e.pop(); tr([[e[0], ru]]); }
  GRAMMAR.push({ id, level, art, title, rules: rules.map(r => r.slice(0, 3)), ex });
};

lesson("plural", "A1", "👥", "Множественное число", [
  ["обычно", "+ s", "one book, two books", "одна книга, две книги"],
  ["после -s, -ch, -x", "+ es", "boxes and watches", "коробки и часы"],
  ["y после согласной", "-ies", "one city, two cities", "один город, два города"],
  ["особые", "man → men", "children, people, women", "дети, люди, женщины"]], [
  ["I have two ___.", ["cat", "cats", "cates"], 1, "Two значит «два», котов много. Обычное слово во множественном числе получает -s: cats.", "У меня две кошки."],
  ["There are three ___ here.", ["boxs", "boxes", "box"], 1, "Box кончается на x. После x добавляем -es: boxes.", "Здесь три коробки."],
  ["Many ___ live in big cities.", ["peoples", "people", "person"], 1, "Person значит «человек», а people уже значит «люди». Букву -s не добавляем.", "Многие люди живут в больших городах."],
  ["She has two ___ (child).", "children", "Child («ребёнок») меняется по-особому: children («дети»).", "У неё двое детей."],
  ["I visited five ___ (city).", "cities", "City кончается на согласную + y. Тогда y меняется на ies: cities.", "Я побывал(а) в пяти городах."]]);

lesson("pronouns", "A1", "🙋‍♂️", "Местоимения: me, him, my", [
  ["кто делает", "I · he · she · they", "She likes music.", "Она любит музыку."],
  ["кого, кому", "me · him · her · them", "Call me tomorrow.", "Позвони мне завтра."],
  ["чей", "my · his · her · their", "This is their house.", "Это их дом."],
  ["чей без слова", "mine · yours", "This pen is mine.", "Эта ручка моя."]], [
  ["Can you help ___?", ["I", "me", "my"], 1, "«Помочь КОМУ? мне». После глагола не I, а me.", "Можешь мне помочь?"],
  ["___ name is Anna.", ["She", "Her", "Hers"], 1, "«ЧЬЁ имя? её». Перед предметом: her.", "Её зовут Анна."],
  ["I know ___ very well.", ["he", "his", "him"], 2, "«Знаю КОГО? его»: him.", "Я его очень хорошо знаю."],
  ["Is this book ___?", ["your", "yours", "you"], 1, "«Эта книга твоя?» После слова «твоя» ничего нет, поэтому yours. Было бы your book.", "Эта книга твоя?"],
  ["They love ___ dog.", "their", "They значит «они». «Чья собака? их»: their.", "Они любят свою собаку."]]);

lesson("prep", "A1", "📦", "Предлоги: in, on, at", [
  ["внутри", "in", "The keys are in the bag.", "Ключи в сумке."],
  ["на поверхности", "on", "The cup is on the table.", "Чашка на столе."],
  ["точка, время", "at", "Meet me at seven.", "Встретимся в семь."],
  ["дни и месяцы", "on Monday · in May", "I was born in May.", "Я родился (родилась) в мае."]], [
  ["The cat is ___ the box.", ["in", "at", "of"], 0, "Кот ВНУТРИ коробки: in.", "Кот в коробке."],
  ["The picture is ___ the wall.", ["in", "on", "at"], 1, "Картина НА стене, на поверхности: on.", "Картина на стене."],
  ["The lesson starts ___ nine.", ["on", "in", "at"], 2, "Точное время на часах: at (at nine, «в девять»).", "Урок начинается в девять."],
  ["We meet ___ Friday.", ["on", "in", "at"], 0, "С днями недели всегда on: on Friday.", "Мы встречаемся в пятницу."],
  ["I live ___ London.", "in", "С городами и странами in: in London.", "Я живу в Лондоне."]]);

lesson("quant", "A2", "⚖️", "some, any, much, many", [
  ["утверждение", "some", "I have some money.", "У меня есть немного денег."],
  ["вопрос и нет", "any", "Do you have any questions?", "Есть вопросы?"],
  ["считается", "many · a few", "How many apples?", "Сколько яблок?"],
  ["не считается", "much · a little", "How much water?", "Сколько воды?"]], [
  ["There isn't ___ milk.", ["some", "any", "many"], 1, "Isn't это отрицание («нет»). В отрицаниях берём any.", "Молока совсем нет."],
  ["How ___ friends do you have?", ["much", "many", "any"], 1, "Друзей можно посчитать (один, два…). Тогда How many.", "Сколько у тебя друзей?"],
  ["I need ___ help.", ["some", "many", "a"], 0, "Обычное утверждение «мне нужна помощь»: some.", "Мне нужна помощь."],
  ["We don't have ___ time.", ["many", "much", "few"], 1, "Время не считают штуками. Тогда much («много»).", "У нас мало времени."],
  ["I speak a ___ English.", "little", "English нельзя посчитать штуками. «Немного» для такого: a little.", "Я немного говорю по-английски."]]);

lesson("freq", "A2", "📅", "Как часто: always, never", [
  ["порядок", "кто → always → действие", "I always drink water.", "Я всегда пью воду."],
  ["после to be", "am + often", "She is often late.", "Она часто опаздывает."],
  ["никогда", "never без not", "He never smokes.", "Он никогда не курит."],
  ["вопрос", "How often …?", "How often do you train?", "Как часто ты тренируешься?"]], [
  ["I ___ late. (никогда)", ["never am", "am never", "not never"], 1, "После am, is, are слово «никогда» (never) ставим ПОСЛЕ: I am never late.", "Я никогда не опаздываю."],
  ["She ___ coffee in the morning.", ["drinks usually", "usually drinks", "drink usually"], 1, "С обычным глаголом слово «обычно» ставим ПЕРЕД ним: usually drinks.", "Обычно утром она пьёт кофе."],
  ["___ do you study?", ["How often", "How many", "How much"], 0, "«Как часто?» это How often. How many это «сколько штук».", "Как часто ты занимаешься?"],
  ["We ___ go there. (иногда)", "sometimes", "«Иногда» это sometimes. Ставим перед действием: we sometimes go.", "Мы иногда туда ходим."]]);

lesson("imper", "A2", "👉", "Просьбы и команды", [
  ["сделай", "глагол без you", "Open your book.", "Открой книгу."],
  ["не делай", "Don't + глагол", "Don't be shy.", "Не стесняйся."],
  ["вместе", "Let's + глагол", "Let's start.", "Давайте начнём."],
  ["вежливо", "Could you …, please?", "Could you wait, please?", "Подождите, пожалуйста."]], [
  ["___ worry!", ["Not", "Don't", "No"], 1, "«Не делай чего-то»: Don't + глагол. Don't worry («не волнуйся»).", "Не волнуйся!"],
  ["___ go for a walk.", ["Let's", "Let", "We let"], 0, "Предлагаем сделать вместе («давай»): Let's + глагол.", "Давай прогуляемся."],
  ["___ the door, please.", ["Closing", "Close", "To close"], 1, "Просьба или команда начинается с обычного глагола, без «ты»: Close the door.", "Закрой дверь, пожалуйста."],
  ["___ careful!", "Be", "Careful значит «осторожный», это не действие. Поэтому впереди нужен be: Be careful!", "Осторожно!"]]);

lesson("pastcont", "B1", "🎞️", "Past Continuous", [
  ["в процессе тогда", "was / were + -ing", "I was sleeping at ten.", "В десять я спал(а)."],
  ["прервали", "was -ing when + Past", "I was cooking when you called.", "Я готовил(а), когда ты позвонил(а)."],
  ["два сразу", "while", "She read while he drove.", "Она читала, пока он вёл машину."]], [
  ["I ___ TV when the lights went out.", ["watched", "was watching", "am watching"], 1, "Смотрел-смотрел, и тут погас свет. Долгое действие, которое прервали: was watching.", "Я смотрел(а) телевизор, когда погас свет."],
  ["They ___ playing at five.", ["was", "were", "are"], 1, "They значит «они». В прошлом с «они» берём were.", "В пять они играли."],
  ["When she arrived, we ___ dinner.", ["were having", "had had been", "have"], 0, "Когда она пришла, ужин уже шёл: were having.", "Когда она пришла, мы ужинали."],
  ["It ___ (rain) when I left.", "was raining", "Дождь шёл в тот момент, когда я уходил: was + глагол с -ing.", "Когда я уходил(а), шёл дождь."]]);

lesson("usedto", "B1", "🕰️", "used to: раньше было", [
  ["раньше, теперь нет", "used to + глагол", "I used to play football.", "Раньше я играл(а) в футбол."],
  ["нет", "didn't use to", "I didn't use to like fish.", "Раньше я не любил(а) рыбу."],
  ["привык", "be used to + -ing", "I'm used to waking up early.", "Я привык(ла) вставать рано."]], [
  ["He ___ smoke, but he stopped.", ["use to", "used to", "is used to"], 1, "Раньше курил, а теперь нет: used to smoke.", "Он раньше курил, но бросил."],
  ["Did you ___ live here?", ["used to", "use to", "using to"], 1, "Прошлое уже показано словом Did, поэтому use to без d.", "Ты раньше здесь жил(а)?"],
  ["I'm used to ___ at night.", ["work", "working", "worked"], 1, "I'm used to значит «я привык». После этого глагол с -ing: working.", "Я привык(ла) работать ночью."],
  ["She used ___ be shy.", "to", "«Раньше была, а теперь нет»: used to. Не хватало только to.", "Раньше она была застенчивой."]]);

lesson("relative", "B1", "🔗", "who, which, that", [
  ["про людей", "who", "The man who called is my boss.", "Мужчина, который звонил, — мой начальник."],
  ["про вещи", "which / that", "The phone that I bought is great.", "Телефон, который я купил(а), отличный."],
  ["про место", "where", "This is the city where I grew up.", "Это город, где я вырос(ла)."],
  ["чей", "whose", "A friend whose dad is a pilot.", "Друг, чей отец — пилот."]], [
  ["I know a girl ___ speaks Chinese.", ["which", "who", "where"], 1, "Girl это человек. «Девушка, КОТОРАЯ»: про людей who.", "Я знаю девушку, которая говорит по-китайски."],
  ["This is the app ___ I use.", ["who", "that", "where"], 1, "App это вещь. «Приложение, КОТОРЫМ»: про вещи that.", "Это приложение, которым я пользуюсь."],
  ["That's the café ___ we met.", ["which", "who", "where"], 2, "Café это место. «Кафе, ГДЕ»: where.", "Это кафе, где мы познакомились."],
  ["A man ___ car is red.", "whose", "«Мужчина, ЧЬЯ машина красная»: whose.", "Мужчина, у которого красная машина."]]);

lesson("ppc", "B1", "⏱️", "Уже давно делаю", [
  ["формула", "have / has been + -ing", "I have been studying for an hour.", "Я занимаюсь уже час."],
  ["сколько", "for", "for two weeks", "уже две недели"],
  ["с какого момента", "since", "since morning", "с самого утра"],
  ["вопрос", "How long have you …?", "How long have you been waiting?", "Сколько ты уже ждёшь?"]], [
  ["I ___ waiting since two.", ["am", "have been", "was been"], 1, "Начал ждать с двух и до сих пор жду: have been + глагол с -ing.", "Я жду с двух часов."],
  ["She has been working here ___ May.", ["for", "since", "from"], 1, "May («май») это момент, С которого начали: since.", "Она работает здесь с мая."],
  ["How long ___ you been learning English?", ["do", "are", "have"], 2, "«Как долго ты уже…?»: How long have you been…?", "Сколько ты уже учишь английский?"],
  ["It has been ___ (snow) all day.", "snowing", "Снег начался раньше и всё ещё идёт: has been + глагол с -ing: snowing.", "Весь день идёт снег."]]);

lesson("deduce", "B2", "🕵️", "Догадки: must, might, can't", [
  ["почти уверен", "must be", "You must be tired.", "Ты, наверное, устал(а)."],
  ["возможно", "might / may be", "He might be at work.", "Он, может, на работе."],
  ["не может быть", "can't be", "That can't be true.", "Не может быть, чтобы это было правдой."],
  ["о прошлом", "must have + 3-я форма", "She must have left.", "Она, должно быть, ушла."]], [
  ["The lights are off. They ___ be asleep.", ["must", "can't", "should not"], 0, "Свет выключен, это подсказка. «Наверняка спят»: must be.", "Свет выключен. Наверное, они спят."],
  ["He just ate. He ___ be hungry.", ["must", "can't", "might to"], 1, "Он только что поел, значит голодным быть НЕ может: can't.", "Он только поел. Не может быть, что он голоден."],
  ["I'm not sure. It ___ rain.", ["must", "might", "can't"], 1, "I'm not sure значит «я не уверен». «Может быть»: might.", "Не уверен(а). Может пойти дождь."],
  ["You must have ___ (forget).", "forgotten", "Догадка о прошлом: must have + третья форма: forget → forgot → forgotten.", "Ты, должно быть, забыл(а)."]]);

lesson("inversion", "C1", "🔀", "Инверсия для силы", [
  ["никогда ещё", "Never have I …", "Never have I seen such snow.", "Никогда я не видел(а) такого снега."],
  ["как только", "No sooner … than", "No sooner had I sat than he called.", "Едва я сел(а), как он позвонил."],
  ["не только", "Not only … but also", "Not only is it cheap, but it is also good.", "Это не только дёшево, но и хорошо."],
  ["редко", "Rarely do …", "Rarely do people read the rules.", "Люди редко читают правила."]], [
  ["Never ___ such a view.", ["I have seen", "have I seen", "I saw have"], 1, "Если фраза начинается с Never, дальше порядок как в вопросе: have I seen.", "Никогда я не видел(а) такого вида."],
  ["Not only ___ late, he was rude too.", ["he was", "was he", "he is"], 1, "После Not only в начале порядок как в вопросе: was he.", "Он не только опоздал, но и грубил."],
  ["Rarely ___ she complain.", ["does", "is", "has"], 0, "После Rarely порядок как в вопросе. Обычное действие с she: does she complain.", "Она редко жалуется."],
  ["No sooner had we left ___ it started to rain.", "than", "Это готовая пара: No sooner … than («едва…, как…»).", "Едва мы вышли, как пошёл дождь."]]);

lesson("cleft", "C1", "🔦", "Выделяем главное", [
  ["именно это", "What I need is …", "What I need is practice.", "Что мне нужно, так это практика."],
  ["именно он", "It was … who", "It was my teacher who helped me.", "Помог мне именно учитель."],
  ["всё, что", "All I want is …", "All I want is a chance.", "Всё, что мне нужно, — это шанс."]], [
  ["___ I love is teaching.", ["That", "What", "Which"], 1, "«То, ЧТО я люблю»: What I love.", "Что я люблю, так это преподавать."],
  ["It was John ___ called you.", ["who", "which", "what"], 0, "John это человек. «Это Джон звонил»: who.", "Это Джон тебе звонил."],
  ["All you ___ to do is start.", ["have", "are", "must"], 0, "All you have to do значит «всё, что тебе нужно сделать». Это готовое выражение.", "Всё, что нужно, — начать."],
  ["What we need ___ more time.", "is", "Начало What we need это «то, что нам нужно», оно как одно целое, поэтому is.", "Нам нужно именно больше времени."]]);

// номер правила урока, которое объясняет каждое упражнение
const RULE_FOR = {
  be: [0, 2, 1, 2, 1],
  articles: [1, 0, 2, 3, 2],
  ps: [1, 3, 2, 1, 2],
  there: [0, 1, 2, 0],
  pc: [0, 2, 2, 0, 0],
  past: [1, 3, 1, 2, 0],
  future: [0, 1, 0, 1],
  compare: [0, 2, 0, 3],
  modals: [3, 3, 0, 2, 0],
  pp: [1, 3, 2, 0, 2],
  cond1: [1, 2, 1, 2],
  gerund: [0, 2, 1, 0],
  passive: [1, 0, 2, 3],
  reported: [0, 2, 3, 1],
  cond3: [0, 1, 0, 2],
  plural: [0, 1, 3, 3, 2],
  pronouns: [1, 2, 1, 3, 2],
  prep: [0, 1, 2, 3, 0],
  quant: [1, 2, 0, 3, 3],
  freq: [1, 0, 3, 0],
  imper: [1, 2, 0, 0],
  pastcont: [1, 0, 1, 0],
  usedto: [0, 1, 2, 0],
  relative: [0, 1, 2, 3],
  ppc: [0, 2, 3, 0],
  deduce: [0, 2, 1, 3],
  inversion: [0, 2, 3, 1],
  cleft: [0, 1, 2, 0]
};
for (const g of GRAMMAR) g.ruleFor = RULE_FOR[g.id] || [];

const order = ["A1", "A2", "B1", "B2", "C1"];
GRAMMAR.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));

/* ---------- Диктанты ---------- */
const DICT = {
  A1: [["This is my new friend.","Это мой новый друг."],["The window is open.","Окно открыто."],["I have a black cat.","У меня чёрная кошка."],["She likes cold weather.","Ей нравится холодная погода."],["We eat breakfast at home.","Мы завтракаем дома."],["My shoes are under the bed.","Моя обувь под кроватью."],["Can I use your phone?","Можно твой телефон?"],["It is snowing today.","Сегодня идёт снег."],["He has two brothers.","У него два брата."],["Where is your school?","Где твоя школа?"],["I am very hungry.","Я очень голоден (голодна)."],["Put the book on the table.","Положи книгу на стол."]],
  A2: [["I have to charge my phone.","Мне надо зарядить телефон."],["We booked a table for two.","Мы забронировали столик на двоих."],["Did you receive my message?","Ты получил(а) моё сообщение?"],["She decided to move to the city.","Она решила переехать в город."],["I'm going to cook something new.","Я собираюсь приготовить что-то новое."],["How often do you exercise?","Как часто ты тренируешься?"],["The museum is next to the library.","Музей рядом с библиотекой."],["Could you lend me your pen?","Не одолжишь ручку?"],["He was upset because he lost the match.","Он расстроился, что проиграл матч."],["Let's meet at the corner after work.","Встретимся на углу после работы."]],
  B1: [["I used to think that English was impossible.","Раньше я думал(а), что английский невозможен."],["Please fill in the form and send it back.","Заполните форму и отправьте обратно."],["If I were you, I would accept the offer.","На твоём месте я бы принял(а) предложение."],["The video that you shared was really useful.","Видео, которым ты поделился, очень пригодилось."],["I've been working on this project for weeks.","Я работаю над этим проектом уже несколько недель."],["Don't forget to subscribe to the channel.","Не забудьте подписаться на канал."],["We had to call off the meeting.","Нам пришлось отменить встречу."],["It depends on how much time you have.","Зависит от того, сколько у тебя времени."]],
  B2: [["We should find a compromise that works for both sides.","Нам стоит найти компромисс для обеих сторон."],["The more you practise, the more confident you become.","Чем больше практики, тем больше уверенности."],["I would have joined you if I had known about it.","Я бы присоединился (присоединилась), если бы знал(а)."],["Our main target is to keep the customers we already have.","Наша главная цель — удержать тех клиентов, что уже есть."],["He must have forgotten to send the invoice.","Он, должно быть, забыл отправить счёт."],["Despite the weather, the event was a success.","Несмотря на погоду, мероприятие удалось."]],
  C1: [["Never have I been so sure about a decision.","Никогда я не был(а) так уверен(а) в решении."],["What really matters is the value you give to people.","Главное — ценность, которую ты даёшь людям."],["Consistency, rather than talent, tends to be the deciding factor.","Решает обычно не талант, а постоянство."],["Not only did she finish the course, but she also started teaching it.","Она не только окончила курс, но и начала его вести."],["Had we acted sooner, we could have avoided the problem.","Действуй мы раньше, проблемы удалось бы избежать."],["It's high time we took this seriously.","Давно пора отнестись к этому серьёзно."]]
};
for (const level in DICT) {
  tr(DICT[level]);
  DICTATION[level] = [...(DICTATION[level] || []), ...DICT[level].map(x => x[0])];
}

/* ---------- Диалоги ---------- */
// реплика: [собеседник, перевод, задача, образец, перевод образца, ключевые слова]
const dialog = (id, level, art, title, turns) => {
  for (const t of turns) tr([[t[0], t[1]], [t[3], t[4]]]);
  DIALOGS.push({ id, level, art, title, turns: turns.map(([them, , hint, model, , keys]) => ({ them, hint, model, keys })) });
};
dialog("home", "A1", "🏠", "У меня дома", [
  ["Is this your room?", "Это твоя комната?", "Скажи «да» и что она маленькая.", "Yes, it is. It is small.", "Да. Она маленькая.", [["yes"], ["small"]]],
  ["Where is your cat?", "Где твоя кошка?", "Она на диване.", "It is on the sofa.", "Она на диване.", [["sofa"]]],
  ["Do you want some tea?", "Хочешь чаю?", "Согласись вежливо.", "Yes, please.", "Да, пожалуйста.", [["yes", "sure"], ["please", "thank", "thanks"]]]]);
dialog("shop", "A2", "🛍️", "Покупка куртки", [
  ["Can I help you?", "Вам помочь?", "Скажи, что ищешь куртку.", "I'm looking for a jacket.", "Я ищу куртку.", [["jacket"]]],
  ["What size are you?", "Какой у вас размер?", "Средний.", "I'm a medium.", "У меня средний.", [["medium", "small", "large"]]],
  ["How about this one?", "Как насчёт этой?", "Попроси примерить.", "Can I try it on?", "Можно примерить?", [["try"]]],
  ["It looks great on you.", "Вам очень идёт.", "Спроси цену.", "Thanks. How much is it?", "Спасибо. Сколько стоит?", [["how much", "price"]]]]);
dialog("hotel", "A2", "🏨", "Отель", [
  ["Good evening. Do you have a reservation?", "Добрый вечер. У вас есть бронь?", "Да, назови имя.", "Yes, my name is Alex.", "Да, меня зовут Алекс.", [["yes"], ["name"]]],
  ["How many nights?", "На сколько ночей?", "Три ночи.", "Three nights, please.", "Три ночи, пожалуйста.", [["three", "3"]]],
  ["Here is your key.", "Вот ваш ключ.", "Спроси про завтрак.", "What time is breakfast?", "Во сколько завтрак?", [["breakfast"]]]]);
dialog("airport", "B1", "🛫", "В аэропорту", [
  ["May I see your passport, please?", "Можно ваш паспорт?", "Отдай паспорт.", "Sure, here you are.", "Конечно, вот.", [["here"]]],
  ["What is the purpose of your visit?", "Какова цель визита?", "Отдых и друзья.", "I'm on holiday and visiting friends.", "Я в отпуске и навещаю друзей.", [["holiday", "vacation", "visiting", "friends"]]],
  ["How long are you going to stay?", "Надолго?", "На две недели.", "I'm going to stay for two weeks.", "Останусь на две недели.", [["week", "weeks", "days"]]]]);
dialog("client", "B2", "💼", "Первый клиент", [
  ["I saw your post. What exactly do you offer?", "Видел ваш пост. Что именно вы предлагаете?", "Объясни, чему учишь.", "I offer a short course that teaches beginners to draw.", "Я предлагаю короткий курс рисования для новичков.", [["course", "lesson", "lessons", "offer", "teach"]]],
  ["How is it different from free videos?", "Чем это лучше бесплатных видео?", "Обратная связь.", "You get personal feedback from me after every lesson.", "После каждого урока вы получаете мою обратную связь.", [["feedback", "personal", "help"]]],
  ["It sounds a bit expensive.", "Звучит дороговато.", "Предложи сначала одно занятие.", "I understand. You could start with one lesson.", "Понимаю. Можно начать с одного урока.", [["understand"], ["one", "first", "start"]]],
  ["Okay, how do I pay?", "Хорошо, как оплатить?", "Отправь ссылку.", "I'll send you the payment link now.", "Сейчас отправлю ссылку на оплату.", [["link", "card", "send"]]]]);
dialog("podcast", "C1", "🎙️", "Интервью с тобой", [
  ["So, what made you start teaching?", "Что заставило вас начать преподавать?", "Расскажи о причине.", "I realised that I could explain things in a way people understood.", "Оказалось, что я умею объяснять так, что люди понимают.", [["realised", "realized", "because", "wanted"]]],
  ["What was the hardest part?", "Что было самым трудным?", "Преодолеть страх.", "The hardest part was overcoming the fear of making mistakes.", "Труднее всего было преодолеть страх ошибок.", [["hardest", "difficult"], ["fear", "mistakes", "language", "confidence"]]],
  ["What would you tell someone who is just starting?", "Что вы скажете начинающим?", "Начинай, не жди идеала.", "I would tell them to start before they feel ready.", "Я скажу: начинайте раньше, чем почувствуете готовность.", [["would", "should"], ["start", "begin"]]]]);
DIALOGS.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));

/* ---------- Тексты ---------- */
const text = (id, level, art, title, body, ru, q) => {
  READINGS.push({ id, level, art, title, text: body, q: q.map(x => [x[0], x[2], x[3]]) });
  tr(q.map(x => [x[0], x[1]]));
  RU_TEXTS[id] = ru;
};
text("m1", "A1", "🐱", "My cat", "I have a cat. His name is Snow. He is white and very soft. He sleeps on my bed. In the morning he wakes me up because he is hungry. I give him food and water. Then he sits by the window and looks at the birds.",
  "У меня есть кот. Его зовут Сноу. Он белый и очень мягкий. Он спит на моей кровати. Утром он будит меня, потому что голоден. Я даю ему еду и воду. Потом он сидит у окна и смотрит на птиц.",
  [["What colour is the cat?", "Какого цвета кот?", ["Black", "White", "Grey"], 1], ["Why does he wake the writer?", "Почему он будит?", ["He is hungry", "He is cold", "He wants to play"], 0], ["What does he look at?", "На что он смотрит?", ["Cars", "Birds", "People"], 1]]);
text("m2", "A1", "⛄", "A snow day", "It is Saturday. There is a lot of snow outside. My sister and I put on warm coats, hats and gloves. We make a big snowman. It has two black eyes and a long nose. Our mother brings hot tea. We are cold but very happy.",
  "Суббота. На улице много снега. Мы с сестрой надеваем тёплые пальто, шапки и перчатки. Лепим большого снеговика. У него два чёрных глаза и длинный нос. Мама приносит горячий чай. Нам холодно, но очень весело.",
  [["What day is it?", "Какой сегодня день?", ["Sunday", "Saturday", "Monday"], 1], ["What do they make?", "Что они лепят?", ["A snowman", "A house", "A cake"], 0], ["What does the mother bring?", "Что приносит мама?", ["Coffee", "Milk", "Hot tea"], 2]]);
text("m3", "A2", "📱", "Without a phone", "Last week my phone broke. At first I was upset. I couldn't check messages or watch videos. But then something strange happened. I read a whole book, I cooked dinner with my family and I slept much better. When I got my phone back, I decided to turn it off every evening at nine.",
  "На прошлой неделе у меня сломался телефон. Сначала было обидно. Ни сообщений, ни видео. Но потом случилось странное: я прочитал(а) целую книгу, приготовил(а) с семьёй ужин и стал(а) гораздо лучше спать. Когда телефон вернулся, я решил(а) выключать его каждый вечер в девять.",
  [["How did the writer feel at first?", "Что автор чувствовал сначала?", ["Happy", "Upset", "Bored"], 1], ["What improved?", "Что улучшилось?", ["Sleep", "Salary", "The phone"], 0], ["What is the new rule?", "Какое новое правило?", ["No phone at work", "Phone off at nine", "No videos at all"], 1]]);
text("m4", "B1", "🧁", "The first sale", "Dina had been baking cakes for her friends for two years. One day a neighbour asked if she could order one for a party and offered to pay. Dina was nervous because she didn't know how much to charge. She counted the price of the ingredients and added something for her time. The neighbour loved the cake and posted a photo online. Within a month Dina had six more orders.",
  "Дина два года пекла торты для друзей. Однажды соседка спросила, можно ли заказать торт на праздник, и предложила заплатить. Дина нервничала, потому что не знала, сколько брать. Она посчитала стоимость продуктов и добавила за своё время. Соседке торт очень понравился, и она выложила фото. За месяц у Дины появилось ещё шесть заказов.",
  [["Why was Dina nervous?", "Почему Дина нервничала?", ["She didn't know the price", "She had no oven", "She didn't like the neighbour"], 0], ["How did she set the price?", "Как она назначила цену?", ["She guessed", "Ingredients plus her time", "She asked online"], 1], ["What brought new orders?", "Что принесло новые заказы?", ["A posted photo", "A TV show", "A discount"], 0]]);
text("m5", "B1", "🗣️", "Speaking to strangers", "Many learners study grammar for years but never speak. They are waiting until their English is perfect. The problem is that perfect never comes. A better approach is to speak early, even with simple words. Ask for directions, order food, or join an online club. Each short conversation teaches you something that a textbook cannot.",
  "Многие годами учат грамматику, но не говорят. Они ждут, пока английский станет идеальным. Проблема в том, что идеал не наступает. Лучше начать говорить рано, пусть и простыми словами. Спроси дорогу, закажи еду или вступи в онлайн-клуб. Каждый короткий разговор учит тому, чему не научит учебник.",
  [["What are many learners waiting for?", "Чего ждут многие?", ["A free course", "Perfect English", "A new textbook"], 1], ["What is the better approach?", "Какой подход лучше?", ["Speak early", "Only read", "Wait a year"], 0], ["What can a textbook not replace?", "Что не заменит учебник?", ["Grammar tables", "Real conversation", "Spelling"], 1]]);
text("m6", "B2", "🎯", "Choosing a niche", "New creators often try to talk to everyone, and as a result nobody feels that the message is meant for them. Choosing a niche seems to limit your audience, but in practice it does the opposite. A video about drawing for busy parents will reach fewer people than a video about art in general, yet far more of those people will care. Once you have earned their trust, you can widen the topic gradually.",
  "Начинающие авторы часто пытаются говорить со всеми, и в итоге никто не чувствует, что это для него. Кажется, что ниша сужает аудиторию, но на деле наоборот. Видео о рисовании для занятых родителей увидит меньше людей, чем видео об искусстве вообще, зато гораздо большему числу из них это будет важно. Заслужив доверие, тему можно постепенно расширять.",
  [["What happens if you talk to everyone?", "Что будет, если говорить со всеми?", ["Everyone buys", "Nobody feels it is for them", "You go viral"], 1], ["What does a niche bring?", "Что даёт ниша?", ["People who care more", "No audience", "Free ads"], 0], ["When can you widen the topic?", "Когда расширять тему?", ["On day one", "After earning trust", "Never"], 1]]);
text("m7", "C1", "🧠", "Why we forget", "Forgetting is often treated as a failure of memory, but it is better understood as a filter. The brain discards what it judges to be useless, and the clearest sign of usefulness is that we keep needing the information. This explains why cramming the night before an exam works briefly and then fades, whereas short reviews spread over weeks leave a lasting trace. Effort matters too: struggling to recall a word strengthens it more than simply reading it again.",
  "Забывание часто считают сбоем памяти, но точнее видеть в нём фильтр. Мозг выбрасывает то, что считает бесполезным, а главный признак пользы — что сведения нужны снова и снова. Поэтому зубрёжка перед экзаменом помогает ненадолго, а короткие повторения, растянутые на недели, оставляют прочный след. Важно и усилие: мучительно вспоминая слово, запоминаешь его крепче, чем перечитывая.",
  [["How is forgetting better understood?", "Как лучше понимать забывание?", ["As a filter", "As an illness", "As laziness"], 0], ["What leaves a lasting trace?", "Что оставляет прочный след?", ["Cramming", "Spread-out reviews", "Sleeping less"], 1], ["What strengthens a word more?", "Что сильнее закрепляет слово?", ["Reading it again", "Trying to recall it", "Copying it once"], 1]]);
READINGS.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));

/* ---------- Разговоры с друзьями ---------- */
CHATS.push(
  { id: "gym", art: "🏋️", title: "Зовут в зал", turns: [
    ["Hey! I'm hittin' the gym later. Wanna tag along?", "Привет! Я позже в зал. Пойдёшь со мной?", [["Sure, what time?", "Давай, во сколько?"], ["I am a tag.", "(бессмыслица)"], ["Gym is a building.", "Зал — это здание."]]],
    ["'Round six. Don't flake on me this time!", "Около шести. Только не слейся в этот раз!", [["I won't, promise.", "Не солью, обещаю."], ["I am not a snowflake.", "Я не снежинка."], ["Six is small.", "Шесть — это мало."]]],
    ["Cool. Bring some water, it gets crazy hot in there.", "Отлично. Возьми воды, там дико жарко.", [["Gotcha. See ya there.", "Понял. Увидимся там."], ["The water is crazy.", "Вода сошла с ума."], ["I get a hot.", "(бессмыслица)"]]]] },
  { id: "news", art: "🎉", title: "Хорошие новости", turns: [
    ["Dude, guess what? I got my first client!", "Чувак, угадай что? У меня первый клиент!", [["No way! Congrats!", "Да ладно! Поздравляю!"], ["I guess a what.", "(бессмыслица)"], ["Clients are people.", "Клиенты — это люди."]]],
    ["I know, right? I'm so pumped.", "Вот и я о чём! Я в восторге.", [["You totally earned it.", "Ты это реально заслужил."], ["You are a pump.", "Ты насос."], ["Right is not left.", "Право — не лево."]]],
    ["Dinner's on me tonight.", "Сегодня ужин за мой счёт.", [["Aw, you don't have to!", "Да ладно, не надо!"], ["The dinner is on you? Be careful.", "Ужин на тебе? Осторожно."], ["I am dinner.", "Я ужин."]]]] },
  { id: "late", art: "⏰", title: "Друг опаздывает", turns: [
    ["My bad, I'm runnin' late. Traffic's nuts.", "Мой косяк, опаздываю. Пробки жуткие.", [["No worries, take your time.", "Ничего, не спеши."], ["Where are you running? Stop.", "Куда бежишь? Стой."], ["I like nuts.", "Я люблю орехи."]]],
    ["Be there in like ten. Grab us a table?", "Буду минут через десять. Займёшь столик?", [["On it.", "Уже занимаюсь."], ["I will grab you a table and run.", "Схвачу стол и убегу."], ["Ten tables?", "Десять столов?"]]],
    ["You're a lifesaver. Order me the usual.", "Ты меня спасаешь. Закажи мне как обычно.", [["Coffee, no sugar. Got it.", "Кофе без сахара. Понял."], ["I save no life.", "Я никого не спасаю."], ["What is an order of soldiers?", "Что за приказ солдатам?"]]]] }
);
})();
