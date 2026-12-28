// Дополнительные темы. Формат строки: слово | перевод | пример | перевод примера.
(() => {
const MORE = [
{ id:"home", level:"A1", art:"🏠", title:"Дом", words:`
house|дом|This is my house.|Это мой дом.
room|комната|My room is small.|Моя комната маленькая.
kitchen|кухня|We eat in the kitchen.|Мы едим на кухне.
bedroom|спальня|The bedroom is upstairs.|Спальня наверху.
bathroom|ванная|Where is the bathroom?|Где ванная?
door|дверь|Please close the door.|Закрой дверь, пожалуйста.
window|окно|Open the window.|Открой окно.
table|стол|The keys are on the table.|Ключи на столе.
chair|стул|Take a chair.|Возьми стул.
bed|кровать|I am still in bed.|Я всё ещё в кровати.
sofa|диван|The cat sleeps on the sofa.|Кот спит на диване.
fridge|холодильник|The milk is in the fridge.|Молоко в холодильнике.
floor|пол; этаж|We live on the third floor.|Мы живём на третьем этаже.
wall|стена|There is a map on the wall.|На стене карта.
key|ключ|I lost my key.|Я потерял(а) ключ.
lamp|лампа|Turn on the lamp.|Включи лампу.
mirror|зеркало|Look in the mirror.|Посмотри в зеркало.
garden|сад|She works in the garden.|Она работает в саду.
stairs|лестница|Be careful on the stairs.|Осторожно на лестнице.
roof|крыша|There is snow on the roof.|На крыше снег.` },
{ id:"body", level:"A1", art:"🫀", title:"Тело", words:`
head|голова|My head hurts.|У меня болит голова.
hand|рука (кисть)|Raise your hand.|Подними руку.
arm|рука (вся)|He broke his arm.|Он сломал руку.
leg|нога (вся)|My leg is tired.|Нога устала.
foot|ступня|My foot is cold.|У меня замёрзла нога.
eye|глаз|Close your eyes.|Закрой глаза.
ear|ухо|He said it in my ear.|Он сказал это мне на ухо.
nose|нос|My nose is red.|У меня красный нос.
mouth|рот|Open your mouth.|Открой рот.
tooth|зуб|This tooth hurts.|Этот зуб болит.
hair|волосы|She has long hair.|У неё длинные волосы.
face|лицо|Wash your face.|Умой лицо.
heart|сердце|My heart is beating fast.|Сердце бьётся быстро.
back|спина|I have a sore back.|У меня болит спина.
finger|палец|I cut my finger.|Я порезал(а) палец.
neck|шея|Wear a scarf around your neck.|Надень шарф на шею.
shoulder|плечо|He put his hand on my shoulder.|Он положил руку мне на плечо.
knee|колено|I hurt my knee.|Я ушиб(ла) колено.
stomach|живот|My stomach is empty.|У меня пустой желудок.
skin|кожа|Protect your skin from the sun.|Защищай кожу от солнца.` },
{ id:"clothes", level:"A1", art:"👕", title:"Одежда", words:`
shirt|рубашка|He is wearing a white shirt.|На нём белая рубашка.
T-shirt|футболка|I like your T-shirt.|Мне нравится твоя футболка.
jeans|джинсы|These jeans are new.|Эти джинсы новые.
dress|платье|She bought a red dress.|Она купила красное платье.
skirt|юбка|The skirt is too long.|Юбка слишком длинная.
jacket|куртка|Take your jacket.|Возьми куртку.
coat|пальто|It's cold, wear a coat.|Холодно, надень пальто.
hoodie|толстовка с капюшоном|I love this grey hoodie.|Обожаю эту серую толстовку.
shoes|обувь|Take off your shoes.|Сними обувь.
boots|ботинки, сапоги|I need winter boots.|Мне нужны зимние ботинки.
socks|носки|My socks are wet.|У меня мокрые носки.
hat|шапка, шляпа|Put on your hat.|Надень шапку.
scarf|шарф|This scarf is warm.|Этот шарф тёплый.
gloves|перчатки|Don't forget your gloves.|Не забудь перчатки.
pocket|карман|The phone is in my pocket.|Телефон у меня в кармане.
belt|ремень|I need a new belt.|Мне нужен новый ремень.
wear|носить (одежду)|I usually wear black.|Обычно я ношу чёрное.
put on|надевать|Put on your coat.|Надень пальто.
take off|снимать; взлетать|The plane will take off soon.|Самолёт скоро взлетит.
size|размер|What size are you?|Какой у тебя размер?` },
{ id:"weather", level:"A1", art:"❄️", title:"Погода и природа", words:`
weather|погода|What's the weather like?|Какая погода?
sun|солнце|The sun is shining.|Светит солнце.
rain|дождь|I like the sound of rain.|Мне нравится шум дождя.
snow|снег|Children love snow.|Дети любят снег.
wind|ветер|The wind is strong today.|Сегодня сильный ветер.
cloud|облако|There is not a single cloud.|Ни единого облака.
sky|небо|The sky is blue.|Небо голубое.
cold|холодный|It's really cold outside.|На улице правда холодно.
warm|тёплый|The soup is still warm.|Суп ещё тёплый.
hot|жаркий, горячий|Be careful, it's hot.|Осторожно, горячо.
winter|зима|I love winter.|Я люблю зиму.
spring|весна|Spring comes in March.|Весна приходит в марте.
summer|лето|We travel in summer.|Летом мы путешествуем.
autumn|осень|Autumn leaves are beautiful.|Осенние листья красивые.
mountain|гора|We climbed the mountain.|Мы поднялись на гору.
river|река|The river is frozen.|Река замёрзла.
sea|море|I want to live by the sea.|Хочу жить у моря.
forest|лес|There is a path through the forest.|Через лес идёт тропа.
tree|дерево|That tree is very old.|Это дерево очень старое.
ice|лёд|Watch out for ice.|Осторожно, лёд.` },
{ id:"school", level:"A1", art:"📓", title:"Учёба", words:`
school|школа|My school is near here.|Моя школа рядом.
teacher|учитель|Our teacher is patient.|Наш учитель терпеливый.
book|книга|This book is interesting.|Эта книга интересная.
pen|ручка|Can I borrow your pen?|Можно взять твою ручку?
paper|бумага|I need a sheet of paper.|Мне нужен лист бумаги.
word|слово|Write down this word.|Запиши это слово.
sentence|предложение|Make a short sentence.|Составь короткое предложение.
page|страница|Turn to page ten.|Открой десятую страницу.
exam|экзамен|I passed the exam.|Я сдал(а) экзамен.
letter|буква; письмо|The word starts with the letter B.|Слово начинается на букву B.
number|число, номер|What's your phone number?|Какой у тебя номер?
learn|учить, узнавать|We learn something every day.|Каждый день мы что-то узнаём.
write|писать|Please write your name.|Напиши своё имя.
spell|произносить по буквам|How do you spell it?|Как это пишется?
count|считать|Count to twenty.|Посчитай до двадцати.
remember|помнить|I remember your face.|Я помню твоё лицо.
forget|забывать|Don't forget your homework.|Не забудь домашку.
easy|лёгкий|This task is easy.|Это задание лёгкое.
difficult|трудный|English is not so difficult.|Английский не такой трудный.
correct|правильный|Your answer is correct.|Твой ответ правильный.` },
{ id:"animals", level:"A1", art:"🐾", title:"Животные", words:`
dog|собака|My dog likes to run.|Моя собака любит бегать.
cat|кошка|The cat is under the table.|Кошка под столом.
bird|птица|A bird is singing.|Поёт птица.
horse|лошадь|She can ride a horse.|Она умеет ездить верхом.
cow|корова|The cow gives milk.|Корова даёт молоко.
pig|свинья|The pig is very clever.|Свинья очень умная.
sheep|овца|There are ten sheep.|Там десять овец.
chicken|курица|We had chicken for dinner.|На ужин была курица.
bear|медведь|Bears sleep in winter.|Медведи спят зимой.
wolf|волк|A wolf lives in the forest.|Волк живёт в лесу.
fox|лиса|I saw a fox in the snow.|Я видел(а) лису в снегу.
rabbit|кролик|The rabbit is white.|Кролик белый.
mouse|мышь|There is a mouse in the kitchen.|На кухне мышь.
lion|лев|The lion is strong.|Лев сильный.
elephant|слон|An elephant never forgets.|Слон ничего не забывает.
monkey|обезьяна|The monkey took my banana.|Обезьяна забрала мой банан.
snake|змея|I am afraid of snakes.|Я боюсь змей.
duck|утка|Ducks swim in the pond.|Утки плавают в пруду.
pet|домашнее животное|Do you have a pet?|У тебя есть питомец?
feed|кормить|I feed the cat twice a day.|Я кормлю кота два раза в день.` },
{ id:"time", level:"A1", art:"🕐", title:"Время", words:`
time|время|What time is it?|Который час?
hour|час|Wait one hour.|Подожди час.
minute|минута|Give me a minute.|Дай мне минуту.
second|секунда; второй|Just a second.|Секунду.
week|неделя|I train twice a week.|Я тренируюсь два раза в неделю.
month|месяц|Next month I'll be busy.|В следующем месяце я буду занят(а).
year|год|It was a great year.|Это был отличный год.
Monday|понедельник|I start on Monday.|Начинаю в понедельник.
Sunday|воскресенье|We rest on Sunday.|В воскресенье мы отдыхаем.
morning|утро|Good morning!|Доброе утро!
afternoon|день (после полудня)|See you in the afternoon.|Увидимся днём.
evening|вечер|I study in the evening.|Я занимаюсь вечером.
night|ночь|Good night!|Спокойной ночи!
now|сейчас|I am busy now.|Я сейчас занят(а).
soon|скоро|See you soon.|До скорого.
before|до, перед|Call me before lunch.|Позвони мне до обеда.
after|после|Let's talk after class.|Поговорим после занятия.
often|часто|I often read at night.|Я часто читаю по ночам.
already|уже|I have already eaten.|Я уже поел(а).
still|всё ещё|He is still asleep.|Он всё ещё спит.` },
{ id:"describe", level:"A1", art:"🎨", title:"Какой он", words:`
big|большой|They have a big house.|У них большой дом.
small|маленький|It's a small town.|Это маленький город.
long|длинный|It was a long day.|Это был долгий день.
short|короткий; низкий|Let's take a short break.|Сделаем короткий перерыв.
new|новый|I have a new phone.|У меня новый телефон.
fast|быстрый|This car is very fast.|Эта машина очень быстрая.
slow|медленный|The internet is slow.|Интернет медленный.
beautiful|красивый|What a beautiful view!|Какой красивый вид!
ugly|некрасивый|That building is ugly.|То здание некрасивое.
clever|умный|She is a clever girl.|Она умная девочка.
kind|добрый|That's very kind of you.|Очень мило с твоей стороны.
strong|сильный|You are stronger than you think.|Ты сильнее, чем думаешь.
weak|слабый|The signal is weak.|Сигнал слабый.
heavy|тяжёлый|This box is heavy.|Эта коробка тяжёлая.
light|лёгкий; свет|My bag is very light.|Моя сумка очень лёгкая.
quiet|тихий|It's quiet here.|Здесь тихо.
loud|громкий|The music is too loud.|Музыка слишком громкая.
empty|пустой|The fridge is empty.|Холодильник пустой.
full|полный|I'm full, thank you.|Я сыт(а), спасибо.
free|свободный; бесплатный|Is this seat free?|Это место свободно?` },
{ id:"health", level:"A2", art:"🩺", title:"Здоровье", words:`
health|здоровье|Health comes first.|Здоровье прежде всего.
ill|больной|He has been ill for a week.|Он болеет уже неделю.
pain|боль|I feel a sharp pain.|Я чувствую острую боль.
cough|кашель|You have a bad cough.|У тебя сильный кашель.
fever|жар|The child has a fever.|У ребёнка жар.
medicine|лекарство|Take this medicine twice a day.|Принимай это лекарство дважды в день.
doctor|врач|You should see a doctor.|Тебе стоит сходить к врачу.
hospital|больница|She works at a hospital.|Она работает в больнице.
pharmacy|аптека|Is there a pharmacy nearby?|Поблизости есть аптека?
hurt|болеть; ушибить|Does it hurt?|Болит?
recover|выздоравливать|He will recover soon.|Он скоро поправится.
healthy|здоровый|I try to eat healthy food.|Я стараюсь есть здоровую еду.
exercise|упражнение; тренироваться|Exercise helps you sleep.|Упражнения помогают спать.
breathe|дышать|Breathe slowly.|Дыши медленно.
relax|расслабляться|Sit down and relax.|Сядь и расслабься.
appointment|запись, приём|I have an appointment at three.|У меня приём в три.
allergy|аллергия|I have a nut allergy.|У меня аллергия на орехи.
injury|травма|It's a small injury.|Это небольшая травма.
stress|стресс|Too much stress is harmful.|Слишком много стресса вредно.
diet|диета, питание|A good diet matters.|Хорошее питание важно.` },
{ id:"sport", level:"A2", art:"⚽", title:"Спорт и хобби", words:`
hobby|хобби|Drawing is my hobby.|Рисование — моё хобби.
team|команда|Our team won.|Наша команда выиграла.
game|игра|Let's play a game.|Давай поиграем.
match|матч|Did you watch the match?|Ты смотрел(а) матч?
win|выигрывать|I want to win.|Я хочу победить.
lose|проигрывать; терять|Nobody likes to lose.|Никто не любит проигрывать.
run|бегать|I run every morning.|Я бегаю каждое утро.
swim|плавать|Can you swim?|Ты умеешь плавать?
jump|прыгать|The dog can jump very high.|Собака прыгает очень высоко.
ski|кататься на лыжах|We ski every winter.|Каждую зиму мы катаемся на лыжах.
skate|кататься на коньках|Let's go and skate.|Пойдём покатаемся на коньках.
draw|рисовать|She can draw very well.|Она очень хорошо рисует.
paint|красить, писать красками|I paint at weekends.|По выходным я пишу картины.
sing|петь|He likes to sing in the car.|Он любит петь в машине.
dance|танцевать|Do you want to dance?|Хочешь потанцевать?
camera|камера|I bought a new camera.|Я купил(а) новую камеру.
collect|собирать|I collect old coins.|Я собираю старые монеты.
prize|приз|She got the first prize.|Она получила первый приз.
train|тренироваться; поезд|I train three times a week.|Я тренируюсь три раза в неделю.
coach|тренер|My coach is strict.|Мой тренер строгий.` },
{ id:"tech", level:"A2", art:"📱", title:"Техника", words:`
phone|телефон|My phone is dead.|У меня разрядился телефон.
screen|экран|The screen is broken.|Экран разбит.
computer|компьютер|I work on a computer.|Я работаю за компьютером.
keyboard|клавиатура|This keyboard is quiet.|Эта клавиатура тихая.
charger|зарядка|Have you got a charger?|У тебя есть зарядка?
battery|батарея|The battery is low.|Батарея садится.
password|пароль|Never share your password.|Никому не говори свой пароль.
website|сайт|Our website is new.|Наш сайт новый.
app|приложение|This app is free.|Это приложение бесплатное.
file|файл|Send me the file.|Пришли мне файл.
message|сообщение|I got your message.|Я получил(а) твоё сообщение.
call|звонить; звонок|I'll call you back.|Я перезвоню.
download|скачивать|Download the app first.|Сначала скачай приложение.
save|сохранять; копить|Don't forget to save it.|Не забудь сохранить.
delete|удалять|Delete the old photos.|Удали старые фото.
search|искать|Search for it online.|Поищи это в интернете.
click|нажимать|Click on the link.|Нажми на ссылку.
link|ссылка|Send me the link.|Пришли мне ссылку.
online|в сети|I'm online now.|Я сейчас в сети.
update|обновлять; обновление|Update your phone.|Обнови телефон.` },
{ id:"cooking", level:"A2", art:"🍳", title:"Готовка", words:`
recipe|рецепт|This recipe is very easy.|Этот рецепт очень простой.
ingredient|ингредиент|We need one more ingredient.|Нужен ещё один ингредиент.
salt|соль|Pass the salt, please.|Передай соль, пожалуйста.
sugar|сахар|No sugar for me.|Мне без сахара.
flour|мука|Mix flour and water.|Смешай муку и воду.
butter|сливочное масло|Put butter on the bread.|Намажь масло на хлеб.
oil|растительное масло|Heat the oil.|Разогрей масло.
pan|сковорода|The pan is hot.|Сковорода горячая.
pot|кастрюля|Fill the pot with water.|Налей в кастрюлю воды.
knife|нож|This knife is sharp.|Этот нож острый.
spoon|ложка|I need a spoon.|Мне нужна ложка.
fork|вилка|Use a fork.|Бери вилку.
plate|тарелка|Put it on a plate.|Положи на тарелку.
boil|кипятить, варить|Boil the eggs for ten minutes.|Вари яйца десять минут.
fry|жарить|Fry the onions first.|Сначала обжарь лук.
bake|печь|I like to bake bread.|Я люблю печь хлеб.
mix|смешивать|Mix everything together.|Всё перемешай.
cut|резать|Cut the apple in half.|Разрежь яблоко пополам.
add|добавлять|Add a little salt.|Добавь немного соли.
taste|вкус; пробовать|Taste the sauce.|Попробуй соус.` },
{ id:"places", level:"A2", art:"🏙️", title:"Места в городе", words:`
bank|банк|The bank opens at nine.|Банк открывается в девять.
library|библиотека|I study at the library.|Я занимаюсь в библиотеке.
museum|музей|The museum is closed today.|Музей сегодня закрыт.
park|парк|Let's walk in the park.|Погуляем в парке.
market|рынок|I buy fruit at the market.|Я покупаю фрукты на рынке.
restaurant|ресторан|We booked a restaurant.|Мы забронировали ресторан.
cinema|кинотеатр|Let's go to the cinema.|Пошли в кино.
church|церковь|The church is very old.|Церковь очень старая.
post office|почта|Where is the post office?|Где почта?
police station|полицейский участок|Go to the police station.|Иди в полицейский участок.
bridge|мост|Cross the bridge.|Перейди мост.
square|площадь|Meet me in the main square.|Встретимся на главной площади.
corner|угол|The shop is on the corner.|Магазин на углу.
crossroads|перекрёсток|Turn left at the crossroads.|На перекрёстке поверни налево.
building|здание|That building is very tall.|То здание очень высокое.
office|офис|I'm at the office.|Я в офисе.
factory|фабрика|He works in a factory.|Он работает на фабрике.
village|деревня|She grew up in a village.|Она выросла в деревне.
suburb|пригород|They live in a suburb.|Они живут в пригороде.
downtown|центр города|I work downtown.|Я работаю в центре.` },
{ id:"actions", level:"A2", art:"🏃", title:"Действия", words:`
bring|приносить|Bring your friend.|Приведи друга.
take|брать|Take an umbrella.|Возьми зонт.
give|давать|Give me a chance.|Дай мне шанс.
send|отправлять|I'll send it tonight.|Отправлю сегодня вечером.
receive|получать|Did you receive my letter?|Ты получил(а) моё письмо?
borrow|брать взаймы|May I borrow your car?|Можно взять твою машину?
lend|давать взаймы|Can you lend me ten dollars?|Одолжишь десять долларов?
choose|выбирать|Choose any colour.|Выбери любой цвет.
decide|решать|I can't decide.|Не могу решить.
begin|начинать|Let's begin the lesson.|Начнём урок.
finish|заканчивать|I finish work at six.|Я заканчиваю работу в шесть.
stop|останавливать(ся)|Stop for a moment.|Остановись на минутку.
wait|ждать|Wait for me.|Подожди меня.
try|пробовать, пытаться|Just try it.|Просто попробуй.
show|показывать|Show me how to do it.|Покажи, как это делать.
tell|рассказывать, сказать|Tell me the truth.|Скажи мне правду.
ask|спрашивать, просить|Ask me anything.|Спрашивай что угодно.
move|двигать; переезжать|We are going to move soon.|Мы скоро переезжаем.
carry|нести|Let me carry your bag.|Давай понесу сумку.
keep|хранить; продолжать|Keep the change.|Сдачи не надо.` },
{ id:"feelings", level:"A2", art:"😊", title:"Чувства", words:`
glad|рад|I'm glad you came.|Рад(а), что ты пришёл (пришла).
upset|расстроенный|She was upset about the news.|Новости её расстроили.
scared|напуганный|I was scared of the dark.|Я боялся (боялась) темноты.
surprised|удивлённый|I'm surprised to see you.|Не ожидал(а) тебя увидеть.
bored|скучающий|I'm bored at home.|Мне скучно дома.
interested|заинтересованный|I'm interested in design.|Мне интересен дизайн.
lonely|одинокий|He felt lonely in the new city.|Ему было одиноко в новом городе.
calm|спокойный|Stay calm.|Сохраняй спокойствие.
hopeful|полный надежды|I'm hopeful about the future.|Я смотрю в будущее с надеждой.
jealous|завистливый; ревнивый|Don't be jealous.|Не завидуй.
embarrassed|смущённый|I was so embarrassed.|Мне было так неловко.
grateful|благодарный|I'm grateful for your help.|Благодарен (благодарна) за помощь.
relieved|почувствовавший облегчение|I was relieved to hear that.|Мне полегчало, когда я это услышал(а).
annoyed|раздражённый|She looked annoyed.|Она выглядела раздражённой.
exhausted|измотанный|I'm completely exhausted.|Я совсем без сил.
delighted|в восторге|We are delighted to have you.|Мы очень рады, что вы с нами.
enjoy|получать удовольствие|Enjoy your meal.|Приятного аппетита.
hate|ненавидеть|I hate waiting.|Терпеть не могу ждать.
miss you|скучаю по тебе|I miss you a lot.|Я очень по тебе скучаю.
care|заботиться; волноваться|I care about my family.|Мне небезразлична моя семья.` },
{ id:"money", level:"B1", art:"💵", title:"Деньги в жизни", words:`
cash|наличные|Do you take cash?|Вы принимаете наличные?
coin|монета|I found a coin.|Я нашёл (нашла) монету.
note|купюра; заметка|Can you change this note?|Разменяете эту купюру?
account|счёт; аккаунт|I opened a bank account.|Я открыл(а) счёт в банке.
loan|кредит, заём|They took out a loan.|Они взяли кредит.
fee|плата, комиссия|There is a small fee.|Есть небольшая комиссия.
tax|налог|Everyone has to pay tax.|Все должны платить налоги.
receipt|чек|Keep the receipt.|Сохрани чек.
refund|возврат денег|I want a refund.|Я хочу вернуть деньги.
discount|скидка|Students get a discount.|Студентам скидка.
worth|стоящий|It's worth the money.|Это стоит своих денег.
waste|тратить впустую|Don't waste your money.|Не трать деньги впустую.
spend|тратить|I spend too much on food.|Я слишком много трачу на еду.
owe|быть должным|I owe you five dollars.|Я должен (должна) тебе пять долларов.
donate|жертвовать|We donate to charity.|Мы жертвуем на благотворительность.
currency|валюта|What currency do they use?|Какая у них валюта?
exchange|обменивать; обмен|Where can I exchange money?|Где можно обменять деньги?
wage|почасовая зарплата|The wage is paid weekly.|Зарплату платят раз в неделю.
rent|аренда; снимать|I pay rent every month.|Я плачу за аренду каждый месяц.
charge|брать плату; заряжать|How much do you charge?|Сколько вы берёте?` },
{ id:"internet", level:"B1", art:"🌐", title:"Соцсети", words:`
post|пост; публиковать|I post a photo every day.|Я выкладываю фото каждый день.
share|делиться|Please share this video.|Поделитесь этим видео.
comment|комментарий|Leave a comment.|Оставьте комментарий.
like button|кнопка «нравится»|Hit the like button.|Нажми «нравится».
channel|канал|Subscribe to my channel.|Подпишись на мой канал.
subscribe|подписываться|Don't forget to subscribe.|Не забудь подписаться.
viewer|зритель|Thank you, dear viewers.|Спасибо, дорогие зрители.
stream|стрим, трансляция|I watched the whole stream.|Я посмотрел(а) весь стрим.
thumbnail|обложка видео|The thumbnail is very bright.|Обложка очень яркая.
hashtag|хештег|Add a hashtag.|Добавь хештег.
profile|профиль|Check my profile.|Загляни в мой профиль.
inbox|входящие|Check your inbox.|Проверь входящие.
reply|отвечать; ответ|I'll reply later.|Отвечу позже.
block|блокировать|You can block that user.|Этого пользователя можно заблокировать.
report|жаловаться; отчёт|Report the fake account.|Пожалуйся на фейковый аккаунт.
privacy|приватность|Privacy is important.|Приватность важна.
scam|мошенничество|Be careful, it's a scam.|Осторожно, это развод.
advertisement|реклама|I skipped the advertisement.|Я пропустил(а) рекламу.
review|отзыв|Read the reviews first.|Сначала прочитай отзывы.
recommend|советовать|I recommend this course.|Советую этот курс.` },
{ id:"career", level:"B1", art:"🧰", title:"Карьера", words:`
career|карьера|She has a great career.|У неё отличная карьера.
employee|сотрудник|We have ten employees.|У нас десять сотрудников.
employer|работодатель|My employer is fair.|Мой работодатель честный.
application|заявка; приложение|I sent my application.|Я отправил(а) заявку.
resume|резюме|Attach your resume.|Приложите резюме.
contract|договор|Read the contract carefully.|Внимательно прочитай договор.
promotion|повышение; продвижение|He got a promotion.|Его повысили.
quit|увольняться, бросать|I decided to quit.|Я решил(а) уволиться.
fire|увольнять; огонь|They had to fire him.|Им пришлось его уволить.
freelance|фриланс|I do freelance work.|Я работаю на фрилансе.
client|клиент|The client liked it.|Клиенту понравилось.
project|проект|This project is important.|Этот проект важен.
responsibility|ответственность|It's your responsibility.|Это твоя ответственность.
duty|обязанность|That is part of my duties.|Это входит в мои обязанности.
remote|удалённый|I have a remote job.|У меня удалённая работа.
shift|смена|I work the night shift.|Я работаю в ночную смену.
overtime|переработка|I did some overtime.|Я немного переработал(а).
training|обучение|The training lasts a week.|Обучение длится неделю.
qualification|квалификация|What qualifications do you have?|Какая у вас квалификация?
retire|выходить на пенсию|He will retire next year.|Он выйдет на пенсию в следующем году.` },
{ id:"phrasal2", level:"B1", art:"🧩", title:"Фразовые глаголы 2", words:`
grow up|вырасти|I grew up in a small town.|Я вырос(ла) в маленьком городе.
show up|появиться, прийти|He didn't show up.|Он не пришёл.
bring up|поднять тему; воспитывать|Don't bring up that topic.|Не поднимай эту тему.
call off|отменить|They had to call off the game.|Им пришлось отменить игру.
check out|посмотреть, заценить|Check out this song.|Зацени эту песню.
fill in|заполнить|Please fill in the form.|Заполните форму, пожалуйста.
get over|пережить, справиться|It took me a week to get over the flu.|Я неделю приходил(а) в себя после гриппа.
hold on|подождать|Hold on a second.|Подожди секунду.
look up|посмотреть (в словаре)|Look up the word.|Посмотри слово в словаре.
make up|выдумать; помириться|Don't make up stories.|Не выдумывай.
pick up|поднять; заехать за|I'll pick you up at eight.|Я заеду за тобой в восемь.
run into|случайно встретить|I might run into him today.|Может, сегодня случайно его встречу.
sort out|разобраться, уладить|We need to sort out this problem.|Нужно уладить эту проблему.
turn down|отказать; убавить|Did they turn down your offer?|Они отклонили твоё предложение?
turn up|прибавить; объявиться|Can you turn up the volume?|Сделаешь погромче?
break down|сломаться|Old cars often break down.|Старые машины часто ломаются.
catch up|догнать; наверстать|Let's meet and catch up.|Давай встретимся и наболтаемся.
drop off|подвезти, высадить|Can you drop off the kids?|Сможешь отвезти детей?
end up|оказаться в итоге|We may end up staying home.|В итоге мы можем остаться дома.
set off|отправиться в путь|We set off at dawn.|Мы выехали на рассвете.` },
{ id:"nature2", level:"B1", art:"🌍", title:"Мир вокруг", words:`
environment|окружающая среда|We must protect the environment.|Мы должны беречь окружающую среду.
pollution|загрязнение|Air pollution is a problem.|Загрязнение воздуха — проблема.
climate|климат|The climate is changing.|Климат меняется.
recycle|перерабатывать|We recycle paper.|Мы сдаём бумагу в переработку.
energy|энергия|Solar energy is clean.|Солнечная энергия чистая.
planet|планета|This is our only planet.|Это наша единственная планета.
island|остров|They live on an island.|Они живут на острове.
desert|пустыня|The desert is hot by day.|Днём в пустыне жарко.
ocean|океан|The ocean is deep.|Океан глубокий.
coast|побережье|We drove along the coast.|Мы ехали вдоль побережья.
valley|долина|The village is in a valley.|Деревня в долине.
wildlife|дикая природа|The park protects wildlife.|Парк охраняет дикую природу.
disaster|катастрофа|It was a natural disaster.|Это было стихийное бедствие.
flood|наводнение|The flood destroyed the road.|Наводнение разрушило дорогу.
storm|буря|A storm is coming.|Надвигается буря.
temperature|температура|The temperature dropped.|Температура упала.
resource|ресурс|Water is a precious resource.|Вода — ценный ресурс.
reduce|сокращать|We should reduce waste.|Нам стоит сокращать отходы.
protect|защищать|Gloves protect your hands.|Перчатки защищают руки.
survive|выживать|Plants cannot survive without light.|Растения не выживут без света.` },
{ id:"thinking", level:"B1", art:"💭", title:"Мысли и мнения", words:`
opinion|мнение|In my opinion, you're right.|По-моему, ты прав(а).
believe|верить, считать|I believe in you.|Я в тебя верю.
suppose|полагать|I suppose so.|Наверное, да.
doubt|сомневаться|I doubt it.|Сомневаюсь.
realize|осознавать|I didn't realize it was so late.|Я не заметил(а), что так поздно.
consider|обдумывать|I will consider your offer.|Я обдумаю твоё предложение.
imagine|представлять|Imagine your dream life.|Представь жизнь мечты.
expect|ожидать|I didn't expect that.|Я такого не ожидал(а).
prefer|предпочитать|I prefer tea to coffee.|Я люблю чай больше, чем кофе.
suggest|предлагать|I suggest we start now.|Предлагаю начать сейчас.
admit|признавать|I admit my mistake.|Признаю свою ошибку.
deny|отрицать|He can't deny it.|Он не может этого отрицать.
argue|спорить|Let's not argue.|Давай не будем спорить.
convince|убедить|You can't convince me.|Тебе меня не убедить.
reason|причина|What is the reason?|В чём причина?
fact|факт|That's a fact.|Это факт.
truth|правда|Tell me the truth.|Скажи правду.
choice|выбор|It's your choice.|Выбор за тобой.
point|суть; точка|That's a good point.|Хорошее замечание.
matter|иметь значение; дело|It doesn't matter.|Это неважно.` },
{ id:"marketing", level:"B2", art:"📣", title:"Маркетинг", words:`
audience reach|охват аудитории|The post has a wide audience reach.|У поста большой охват.
campaign|рекламная кампания|The campaign was a success.|Кампания удалась.
target|цель; целевой|Who is your target customer?|Кто твой целевой клиент?
feature|функция, особенность|This feature saves time.|Эта функция экономит время.
benefit|польза, выгода|Explain the main benefit.|Объясни главную выгоду.
headline|заголовок|Write a strong headline.|Напиши сильный заголовок.
testimonial|отзыв клиента|Add a real testimonial.|Добавь настоящий отзыв.
funnel|воронка продаж|Where do people leave the funnel?|Где люди уходят из воронки?
lead|потенциальный клиент|We got fifty new leads.|У нас пятьдесят новых лидов.
retention|удержание клиентов|Retention is cheaper than ads.|Удерживать дешевле, чем рекламировать.
awareness|узнаваемость|We need brand awareness.|Нам нужна узнаваемость бренда.
survey|опрос|Fill in our short survey.|Пройдите наш короткий опрос.
segment|сегмент|This segment buys more.|Этот сегмент покупает больше.
pricing|ценообразование|Our pricing is simple.|У нас простые цены.
bundle|набор, комплект|Buy the bundle and save.|Купите набор и сэкономьте.
upsell|предложить подороже|Don't upsell too hard.|Не навязывай подороже слишком сильно.
traffic|посещаемость; пробки|Our website traffic doubled.|Посещаемость сайта удвоилась.
storytelling|умение рассказывать истории|Good storytelling sells.|Хорошая история продаёт.
influencer|инфлюенсер|We paid an influencer.|Мы заплатили инфлюенсеру.
authentic|настоящий, искренний|People like authentic content.|Людям нравится искренний контент.` },
{ id:"negotiate", level:"B2", art:"🤝", title:"Переговоры", words:`
offer|предложение; предлагать|That's my final offer.|Это моё окончательное предложение.
deal|сделка|We have a deal.|Договорились.
agreement|соглашение|We reached an agreement.|Мы пришли к соглашению.
compromise|компромисс|Let's find a compromise.|Давай найдём компромисс.
terms|условия|What are your terms?|Каковы ваши условия?
condition|условие; состояние|I agree on one condition.|Согласен (согласна) при одном условии.
propose|предлагать (план)|I propose a different plan.|Предлагаю другой план.
accept|принимать|I accept your offer.|Принимаю ваше предложение.
reject|отклонять|They may reject it.|Они могут это отклонить.
postpone|переносить|Can we postpone the call?|Можно перенести звонок?
confirm|подтверждать|Please confirm the date.|Подтвердите дату, пожалуйста.
quote|расценка; цитата|Can you send me a quote?|Пришлёте расчёт стоимости?
invoice|счёт на оплату|I sent the invoice.|Я отправил(а) счёт.
deposit|предоплата, залог|We require a deposit.|Нужна предоплата.
guarantee|гарантия|There is no guarantee.|Гарантий нет.
commit|брать обязательство|I can't commit yet.|Пока не могу обещать.
flexible|гибкий|I'm flexible about the time.|По времени я гибкий (гибкая).
reasonable|разумный|That's a reasonable price.|Это разумная цена.
follow up|напомнить, написать вдогонку|I'll follow up next week.|Напишу ещё раз на следующей неделе.
win-win|выгодно обеим сторонам|It's a win-win situation.|Выигрывают обе стороны.` },
{ id:"abstract", level:"B2", art:"🔭", title:"Большие идеи", words:`
freedom|свобода|Money can buy some freedom.|Деньги дают некоторую свободу.
growth|рост|Growth takes time.|Рост требует времени.
habit|привычка|Small habits change your life.|Маленькие привычки меняют жизнь.
discipline|дисциплина|Discipline beats motivation.|Дисциплина сильнее мотивации.
motivation|мотивация|Motivation comes and goes.|Мотивация приходит и уходит.
confidence|уверенность|Practice builds confidence.|Практика даёт уверенность.
patience|терпение|Learning needs patience.|Учёба требует терпения.
effort|усилие|Your effort matters.|Твои усилия важны.
progress|прогресс|I can see my progress.|Я вижу свой прогресс.
failure|неудача|Failure teaches a lot.|Неудача многому учит.
purpose in life|смысл жизни|She found her purpose in life.|Она нашла смысл жизни.
priority|приоритет|Health is my priority.|Здоровье — мой приоритет.
balance|равновесие|Find a balance.|Найди равновесие.
influence|влияние|Friends have a strong influence.|Друзья сильно влияют.
value|ценность|What value do you give people?|Какую ценность ты даёшь людям?
trust|доверие|Trust is hard to earn.|Доверие трудно заслужить.
respect|уважение|Show some respect.|Прояви уважение.
courage|смелость|It takes courage to start.|Чтобы начать, нужна смелость.
curiosity|любопытство|Curiosity helps you learn.|Любопытство помогает учиться.
legacy|наследие|What legacy will you leave?|Какой след ты оставишь?` },
{ id:"advanced", level:"C1", art:"🦉", title:"Для продвинутых", words:`
compelling|убедительный, захватывающий|She told a compelling story.|Она рассказала захватывающую историю.
meticulous|дотошный|He is meticulous about details.|Он дотошен в деталях.
relentless|неумолимый, упорный|Success needs relentless work.|Успех требует упорной работы.
pivotal|ключевой|It was a pivotal moment.|Это был переломный момент.
tangible|ощутимый|We need tangible results.|Нужны ощутимые результаты.
versatile|разносторонний|This tool is very versatile.|Этот инструмент очень универсален.
lucrative|прибыльный|It can be a lucrative niche.|Это может быть прибыльная ниша.
seamless|бесшовный, гладкий|The process was seamless.|Всё прошло гладко.
daunting|пугающе трудный|The task looks daunting.|Задача выглядит пугающей.
resilient|стойкий|Children are surprisingly resilient.|Дети на удивление стойкие.
candid|откровенный|Let me be candid with you.|Буду с тобой откровенен (откровенна).
nuance|нюанс|You missed a nuance.|Ты упустил(а) нюанс.
foster|взращивать, развивать|Games foster creativity.|Игры развивают творчество.
undermine|подрывать|Doubt can undermine your confidence.|Сомнения подрывают уверенность.
streamline|упрощать процесс|We need to streamline the work.|Нужно упростить работу.
foresee|предвидеть|Nobody could foresee this.|Никто не мог этого предвидеть.
endeavour|начинание, стремление|I wish you luck in your endeavour.|Удачи в твоём начинании.
inevitable|неизбежный|Change is inevitable.|Перемены неизбежны.
subtle|тонкий, едва заметный|There is a subtle difference.|Есть тонкая разница.
profound|глубокий|The book had a profound effect.|Книга произвела глубокое впечатление.` }
];

const taken = new Set();
for (const t of WORD_TOPICS) for (const l of t.words.trim().split("\n")) taken.add(l.split("|")[0].toLowerCase());
for (const t of MORE) {
  const rows = [];
  for (const line of t.words.trim().split("\n")) {
    const [en, ru, ex, exRu] = line.split("|");
    if (taken.has(en.toLowerCase())) continue; // слово уже есть в другой теме
    taken.add(en.toLowerCase());
    rows.push([en, ru, ex].join("|"));
    if (!RU[ex]) RU[ex] = exRu;
  }
  WORD_TOPICS.push({ id: t.id, level: t.level, title: t.title, art: t.art, words: rows.join("\n") });
}
const order = ["A1", "A2", "B1", "B2", "C1"];
WORD_TOPICS.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
})();
