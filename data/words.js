// Формат строки: слово | перевод | пример. Новые слова можно дописывать в любую тему.
window.WORD_TOPICS = [
  { id: "basics", level: "A1", title: "Самое необходимое", words: `
hello|привет, здравствуйте|Hello, how are you?
goodbye|до свидания|Goodbye, see you tomorrow.
please|пожалуйста (просьба)|Can you help me, please?
thank you|спасибо|Thank you for your help.
sorry|извините|Sorry, I am late.
yes|да|Yes, I understand.
name|имя|My name is Alex.
friend|друг|He is my best friend.
help|помощь, помогать|I need help.
want|хотеть|I want to learn English.
need|нуждаться, нужно|I need more time.
like|нравиться, любить|I like music.
know|знать|I don't know.
think|думать|I think you are right.
go|идти, ехать|I go to work by bus.
come|приходить|Come with me.
speak|говорить (на языке)|Do you speak English?
understand|понимать|I don't understand this word.
good|хороший|That is a good idea.
bad|плохой|The weather is bad today.
today|сегодня|I am busy today.
tomorrow|завтра|See you tomorrow.
yesterday|вчера|I worked yesterday.
always|всегда|She always smiles.
never|никогда|I never give up.
` },
  { id: "family", level: "A1", title: "Люди и семья", words: `
family|семья|I love my family.
parents|родители|My parents live in a village.
mother|мать|My mother is a teacher.
father|отец|My father likes fishing.
brother|брат|I have one brother.
sister|сестра|My sister is older than me.
son|сын|Their son is five.
daughter|дочь|Her daughter goes to school.
husband|муж|Her husband is a driver.
wife|жена|His wife is very kind.
child|ребёнок|The child is sleeping.
children|дети|The children are playing.
grandmother|бабушка|My grandmother cooks well.
grandfather|дедушка|My grandfather tells great stories.
relative|родственник|We visit our relatives in summer.
neighbour|сосед|Our neighbour is friendly.
guest|гость|We have guests tonight.
young|молодой|He is too young to drive.
old|старый|This is an old photo.
married|женатый, замужняя|Are you married?
` },
  { id: "daily", level: "A1", title: "Мой день", words: `
wake up|просыпаться|I wake up at seven.
get up|вставать|I get up early.
breakfast|завтрак|I have breakfast at eight.
lunch|обед|Let's have lunch together.
dinner|ужин|Dinner is ready.
work|работа, работать|I work from home.
study|учиться, изучать|I study English every day.
rest|отдых, отдыхать|You need some rest.
sleep|спать, сон|I sleep eight hours.
cook|готовить|I cook on weekends.
clean|убирать, чистый|I clean my room on Sunday.
wash|мыть, стирать|Wash your hands.
walk|гулять, идти пешком|We walk in the park.
read|читать|I read before bed.
watch|смотреть|We watch films in English.
listen|слушать|Listen to me carefully.
early|рано|She arrived early.
late|поздно|It is too late.
usually|обычно|I usually drink tea.
sometimes|иногда|Sometimes I work at night.
` },
  { id: "food", level: "A1", title: "Еда и покупки", words: `
bread|хлеб|I bought fresh bread.
water|вода|Can I have some water?
milk|молоко|There is no milk left.
meat|мясо|He doesn't eat meat.
fish|рыба|The fish is very tasty.
vegetable|овощ|Eat more vegetables.
fruit|фрукт, фрукты|Fruit is good for you.
egg|яйцо|I had two eggs.
cheese|сыр|Would you like some cheese?
coffee|кофе|A cup of coffee, please.
tea|чай|Do you want tea?
shop|магазин|The shop is closed.
price|цена|What is the price?
cheap|дешёвый|This bag is cheap.
expensive|дорогой|That phone is too expensive.
money|деньги|I don't have enough money.
buy|покупать|I want to buy a ticket.
pay|платить|Can I pay by card?
bill|счёт (в кафе)|Could we have the bill?
delicious|очень вкусный|The soup was delicious.
` },
  { id: "travel", level: "A2", title: "Город и путешествия", words: `
street|улица|I live on this street.
station|станция, вокзал|Where is the train station?
airport|аэропорт|We got to the airport on time.
ticket|билет|I need a return ticket.
luggage|багаж|Where can I leave my luggage?
passport|паспорт|Show me your passport, please.
hotel|гостиница|Our hotel is near the sea.
book|бронировать; книга|I want to book a room.
map|карта|Look at the map.
turn|поворачивать|Turn left at the corner.
straight|прямо|Go straight ahead.
near|рядом|Is there a bank near here?
far|далеко|Is it far from here?
arrive|прибывать|The train arrives at six.
leave|уезжать, уходить|We leave on Friday.
miss|опоздать (на транспорт); скучать|I missed my bus.
delay|задержка|There is a two-hour delay.
abroad|за границей|I have never been abroad.
trip|поездка|Have a nice trip!
directions|указания, как пройти|Can you give me directions?
` },
  { id: "work", level: "A2", title: "Работа и дела", words: `
job|работа (должность)|I am looking for a job.
company|компания|She works for a big company.
meeting|встреча, собрание|The meeting starts at ten.
boss|начальник|My boss is on holiday.
colleague|коллега|My colleagues are helpful.
salary|зарплата|The salary is paid monthly.
skill|навык|Cooking is a useful skill.
experience|опыт|I have five years of experience.
task|задача|This task is not easy.
deadline|крайний срок|The deadline is Monday.
schedule|расписание|What is your schedule?
customer|клиент, покупатель|The customer is waiting.
business|дело, бизнес|He started a small business.
earn|зарабатывать|I want to earn more.
hire|нанимать|They want to hire a designer.
apply|подавать заявку|I will apply for this job.
interview|собеседование|I have an interview tomorrow.
improve|улучшать|I want to improve my English.
achieve|достигать|You can achieve your goal.
success|успех|Hard work brings success.
` },
  { id: "talk", level: "A2", title: "Общение и чувства", words: `
conversation|разговор|We had a long conversation.
question|вопрос|May I ask a question?
answer|ответ, отвечать|I don't know the answer.
explain|объяснять|Can you explain it again?
repeat|повторять|Could you repeat that, please?
mean|значить, иметь в виду|What does this word mean?
agree|соглашаться|I agree with you.
disagree|не соглашаться|I'm afraid I disagree.
happy|счастливый|I am happy to meet you.
sad|грустный|Why are you sad?
angry|сердитый|He was angry with me.
tired|уставший|I am very tired.
nervous|нервничающий|I feel nervous before lessons.
confident|уверенный|She sounds confident.
shy|застенчивый|Don't be shy, just speak.
proud|гордый|I am proud of you.
worried|обеспокоенный|I am worried about the exam.
excited|радостно взволнованный|We are excited about the trip.
polite|вежливый|Be polite to people.
advice|совет (неисчисляемое)|Let me give you some advice.
` },
  { id: "teaching", level: "B1", title: "Преподавание и обучение", words: `
lesson|урок|Today's lesson is short.
student|ученик, студент|My students ask good questions.
audience|аудитория, слушатели|Know your audience.
goal|цель|What is the goal of this lesson?
step|шаг|Let's go step by step.
example|пример|Let me give you an example.
demonstrate|демонстрировать|I will demonstrate the technique.
practise|тренироваться, упражняться|Now practise on your own.
feedback|обратная связь|I will give you feedback.
mistake|ошибка|Mistakes help us learn.
tool|инструмент|What tools do we need?
material|материал|The materials are on the table.
result|результат|Look at the result.
attention|внимание|Pay attention to this detail.
encourage|поощрять, подбадривать|Good teachers encourage students.
summarize|подводить итог|Let me summarize the main points.
homework|домашнее задание|Your homework is to practise.
beginner|новичок|This course is for beginners.
advanced|продвинутый|She teaches advanced students.
knowledge|знания|Share your knowledge with others.
` },
  { id: "phrasal", level: "B1", title: "Фразовые глаголы", words: `
give up|сдаваться, бросать|Don't give up.
find out|выяснять, узнавать|I need to find out the truth.
look for|искать|I am looking for my keys.
look after|присматривать, заботиться|She looks after her brother.
look forward to|ждать с нетерпением|I look forward to seeing you.
carry on|продолжать|Carry on, you are doing well.
figure out|разобраться, понять|I can't figure out this problem.
get along with|ладить с|I get along with my neighbours.
put off|откладывать|Don't put off your lessons.
turn on|включать|Turn on the light.
turn off|выключать|Turn off your phone.
set up|настраивать, основать|Let me set up the camera.
point out|указывать на, отмечать|She pointed out my mistake.
come up with|придумать|He came up with a great idea.
run out of|заканчиваться (о запасе)|We have run out of time.
go over|повторить, разобрать|Let's go over the rules.
try out|опробовать|Try out this method.
take up|начать заниматься|I want to take up painting.
work out|тренироваться; получиться|Everything will work out.
keep up with|поспевать за|It is hard to keep up with the class.
` },
  { id: "connect", level: "B2", title: "Связки и умные слова", words: `
however|однако|It is hard. However, it is possible.
although|хотя|Although I was tired, I studied.
therefore|поэтому, следовательно|It rained; therefore, we stayed in.
moreover|более того|It is cheap. Moreover, it is reliable.
instead|вместо этого|I stayed home instead.
unless|если не|You won't improve unless you practise.
meanwhile|тем временем|Meanwhile, I made some tea.
actually|на самом деле|Actually, I changed my mind.
eventually|в конце концов|Eventually, she succeeded.
especially|особенно|I love fruit, especially apples.
apparently|по-видимому|Apparently, the shop is closed.
obviously|очевидно|Obviously, this takes time.
essential|необходимый, важнейший|Sleep is essential.
obvious|очевидный|The reason is obvious.
reliable|надёжный|He is a reliable person.
challenge|трудная задача, вызов|Speaking is a real challenge.
approach|подход|Try a different approach.
purpose|цель, назначение|What is the purpose of this?
behaviour|поведение|His behaviour was strange.
opportunity|возможность|This is a great opportunity.
` }
];
