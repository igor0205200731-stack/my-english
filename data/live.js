// Живая разговорная речь. Где можно так говорить: "all" — везде, "friends" — с друзьями, "chat" — в переписке.

// Как звучит на самом деле: [как слышно, полная форма, перевод]
window.REDUCTIONS = [
  ["Whatcha doin'?", "What are you doing?", "Чё делаешь?"],
  ["I'm gonna go.", "I am going to go.", "Я пошёл."],
  ["Wanna come?", "Do you want to come?", "Хочешь с нами?"],
  ["I gotta run.", "I have got to run.", "Мне пора бежать."],
  ["Lemme see.", "Let me see.", "Дай гляну."],
  ["Gimme a sec.", "Give me a second.", "Секунду."],
  ["I dunno.", "I don't know.", "Хз, не знаю."],
  ["D'you know what I mean?", "Do you know what I mean?", "Понимаешь, о чём я?"],
  ["It's kinda cold.", "It is kind of cold.", "Как-то холодновато."],
  ["Coulda been worse.", "It could have been worse.", "Могло быть хуже."],
  ["Whatcha gonna do?", "What are you going to do?", "И что будешь делать?"],
  ["Ya wanna grab a bite?", "Do you want to get something to eat?", "Пойдём перекусим?"],
  ["I haven't seen 'em.", "I haven't seen them.", "Я их не видел."],
  ["Gotcha.", "I have got you. I understand.", "Понял."],
  ["How's it goin'?", "How is it going?", "Как оно?"],
  ["Outta my way!", "Get out of my way!", "С дороги!"]
];

// Словарик: [выражение, перевод, пример, перевод примера, где можно]
window.SLANG = [
  { title: "👋 Привет и пока", items: [
    ["What's up?", "Как дела? / Чё как?", "Hey, what's up?", "Привет, чё как?", "friends"],
    ["Not much.", "Да ничего особенного", "Not much, just chilling.", "Да ничего, отдыхаю.", "friends"],
    ["How's it going?", "Как жизнь?", "Hi Tom, how's it going?", "Привет, Том, как жизнь?", "all"],
    ["Long time no see!", "Сто лет не виделись!", "Wow, long time no see!", "Ого, сто лет не виделись!", "all"],
    ["See ya!", "Пока!", "Gotta go. See ya!", "Мне пора. Пока!", "friends"],
    ["Take care.", "Береги себя", "Bye, take care.", "Пока, береги себя.", "all"]]},
  { title: "⚡ Короткие ответы", items: [
    ["Yeah / Yep", "Ага", "Yeah, sure.", "Ага, конечно.", "friends"],
    ["Nah / Nope", "Неа", "Nah, I'm good.", "Неа, мне норм.", "friends"],
    ["Huh?", "А? Чего?", "Huh? Say that again?", "А? Повтори?", "friends"],
    ["No way!", "Да ладно!", "No way! Are you serious?", "Да ладно! Серьёзно?", "all"],
    ["For real?", "Реально?", "You got the job? For real?", "Тебя взяли? Реально?", "friends"],
    ["Fair enough.", "Ну, логично", "You're busy? Fair enough.", "Занят? Ну, понятно.", "all"],
    ["My bad.", "Мой косяк", "Oh, my bad!", "Ой, мой косяк!", "friends"],
    ["No worries.", "Ничего страшного", "No worries, it happens.", "Ничего, бывает.", "all"],
    ["I'm down.", "Я за", "Pizza tonight? I'm down.", "Пицца вечером? Я за.", "friends"],
    ["Bet.", "Договорились", "See you at six. Bet.", "Увидимся в шесть. Замётано.", "friends"]]},
  { title: "😎 Сленг", items: [
    ["chill", "отдыхать; спокойный", "Let's just chill at home.", "Давай просто потусим дома.", "friends"],
    ["hang out", "тусоваться, гулять", "Wanna hang out?", "Погуляем?", "all"],
    ["I'm beat.", "Я без сил", "Long day. I'm beat.", "Долгий день. Я никакой.", "friends"],
    ["I'm broke.", "Я на мели", "Can't go, I'm broke.", "Не пойду, денег нет.", "friends"],
    ["a piece of cake", "проще простого", "The test was a piece of cake.", "Тест был проще простого.", "all"],
    ["no cap", "без шуток, честно", "That was amazing, no cap.", "Было супер, без шуток.", "friends"],
    ["lowkey", "слегка, по-тихому", "I'm lowkey nervous.", "Я слегка нервничаю.", "friends"],
    ["salty", "обиженный, злой", "Why are you so salty?", "Чего такой обиженный?", "friends"],
    ["ghost someone", "пропасть и не отвечать", "He totally ghosted me.", "Он просто пропал и не отвечает.", "friends"],
    ["Hit me up.", "Напиши мне / набери", "Hit me up later.", "Набери меня потом.", "friends"]]},
  { title: "💸 Деньги и дела", items: [
    ["bucks", "баксы", "It's twenty bucks.", "Это двадцать баксов.", "friends"],
    ["a gig", "подработка, заказ", "I've got a gig on Friday.", "В пятницу у меня заказ.", "all"],
    ["a side hustle", "дополнительный заработок", "Teaching is my side hustle.", "Преподавание — моя подработка.", "all"],
    ["make bank", "грести деньги", "She's making bank now.", "Она сейчас гребёт деньги.", "friends"]]},
  { title: "📱 В переписке", items: [
    ["btw", "кстати (by the way)", "btw, are you free today?", "кстати, ты сегодня свободен?", "chat"],
    ["idk", "не знаю (I don't know)", "idk, maybe later.", "хз, может, позже.", "chat"],
    ["brb", "скоро вернусь (be right back)", "brb, phone call.", "щас вернусь, звонят.", "chat"],
    ["tbh", "честно говоря (to be honest)", "tbh, I liked it.", "если честно, мне понравилось.", "chat"],
    ["lol", "ржу (laughing out loud)", "lol, that's so funny.", "ахах, очень смешно.", "chat"],
    ["asap", "как можно скорее", "Send it asap, please.", "Пришли поскорее.", "chat"]]}
];

// Спасательные фразы, когда не понял собеседника
window.RESCUE = [
  ["Sorry, what was that?", "Прости, что?"],
  ["Can you say that again?", "Повтори, пожалуйста"],
  ["Slow down a bit, please.", "Чуть помедленнее"],
  ["What does that mean?", "Что это значит?"],
  ["I didn't catch that.", "Не расслышал"],
  ["Give me a sec.", "Секунду"]
];

// Разговоры с другом. В каждой реплике: что слышно, перевод и три ответа — первый правильный (на экране они перемешаны).
window.CHATS = [
  { id: "meetup", art: "🤙", title: "Встретил друга", turns: [
    ["Yo! What's up, man? Long time no see!", "Йо! Чё как? Сто лет не виделись!", [["Not much! Good to see ya.", "Да ничего! Рад видеть."], ["Yes, it is up.", "Да, это наверху."], ["I am fine years old.", "(бессмыслица)"]]],
    ["So whatcha been up to?", "Ну, чем занимался?", [["Been studyin' English, actually.", "Вообще-то учил английский."], ["I am up to the roof.", "Я до крыши."], ["No, I haven't a been.", "(бессмыслица)"]]],
    ["No way! That's awesome. Wanna grab a coffee?", "Да ладно! Круто. Пойдём по кофе?", [["Yeah, I'm down!", "Ага, я за!"], ["Yes, I am going down.", "Да, я спускаюсь."], ["I grab you.", "Я тебя хватаю."]]],
    ["Cool. Gimme a sec, I gotta call my mom.", "Отлично. Секунду, надо маме позвонить.", [["No worries, take your time.", "Без проблем, не спеши."], ["I don't have a second.", "У меня нет секунды."], ["Happy birthday!", "С днём рождения!"]]]] },
  { id: "plans", art: "🍕", title: "Планы на вечер", turns: [
    ["Hey, you free tonight?", "Привет, вечером свободен?", [["Yeah, I think so. Why?", "Да, вроде. А что?"], ["I am free of charge.", "Я бесплатный."], ["Tonight is dark.", "Ночь тёмная."]]],
    ["We're gonna order pizza and chill. You in?", "Закажем пиццу и посидим. Ты с нами?", [["Count me in!", "Я в деле!"], ["I am in the house now.", "Я сейчас в доме."], ["Pizza is a food.", "Пицца — это еда."]]],
    ["Sweet. It's like ten bucks each. That OK?", "Супер. Баксов по десять с каждого. Норм?", [["Fair enough. No problem.", "Нормально, без проблем."], ["I am ten years old.", "Мне десять лет."], ["Bucks are animals.", "Баксы — это животные."]]],
    ["Aight, see ya at eight. Don't be late!", "Ладно, увидимся в восемь. Не опаздывай!", [["Bet. See ya!", "Замётано. Пока!"], ["I am always a late.", "(бессмыслица)"], ["Eight is a number.", "Восемь — это число."]]]] },
  { id: "rough", art: "😮‍💨", title: "У друга плохой день", turns: [
    ["Ugh, I'm so beat. Today was crazy.", "Уф, я без сил. Безумный день.", [["Aw, what happened?", "Ой, а что случилось?"], ["Who beat you with a stick?", "Кто побил тебя палкой?"], ["Great! Congratulations!", "Отлично! Поздравляю!"]]],
    ["My boss was on my case all day.", "Начальник весь день меня доставал.", [["That sucks. I'm sorry, man.", "Отстой. Сочувствую."], ["What case? A suitcase?", "Какой чемодан?"], ["Good for your boss!", "Молодец твой начальник!"]]],
    ["Whatever. I kinda wanna quit, tbh.", "Да ну. Если честно, хочу уволиться.", [["Don't rush it. Sleep on it.", "Не спеши. Утро вечера мудренее."], ["You want to be quiet?", "Ты хочешь тишины?"], ["Yes, the weather is nice.", "Да, погода хорошая."]]],
    ["Yeah, you're right. Thanks for listening.", "Да, ты прав. Спасибо, что выслушал.", [["Anytime. Hit me up if you need me.", "В любое время. Пиши, если что."], ["I did not listen anything.", "Я ничего не слушал."], ["You must pay me.", "Ты должен мне заплатить."]]]] }
];
