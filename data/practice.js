// Тест уровня: [вопрос, [варианты], номер правильного с 0]
window.PLACEMENT = {
  A1: [
    ["She ___ a doctor.",["are","is","am"],1],
    ["I ___ coffee every morning.",["drink","drinks","drinking"],0],
    ["___ is your name?",["Who","What","Where"],1],
    ["There ___ two books on the table.",["is","are","be"],1],
    ["I have ___ apple.",["a","an","some"],1],
    ["Выбери перевод: «завтра»",["yesterday","today","tomorrow"],2]],
  A2: [
    ["We ___ to Kazan last year.",["go","went","have gone"],1],
    ["Look! It ___.",["snows","is snowing","snow"],1],
    ["This bag is ___ than that one.",["cheaper","more cheap","cheapest"],0],
    ["Is there ___ milk in the fridge?",["some","any","a"],1],
    ["I'm going ___ my friend tonight.",["visit","visiting","to visit"],2],
    ["How ___ money do you need?",["many","much","few"],1]],
  B1: [
    ["I have lived here ___ 2019.",["for","since","from"],1],
    ["If it rains, we ___ at home.",["will stay","would stay","stayed"],0],
    ["You ___ wear a uniform; it's optional.",["mustn't","don't have to","can't"],1],
    ["I enjoy ___ new people.",["to meet","meet","meeting"],2],
    ["When I arrived, they ___ dinner.",["were having","have had","are having"],0],
    ["Выбери перевод: «give up»",["дарить","сдаваться","вставать"],1]],
  B2: [
    ["The bridge ___ in 1890.",["built","was built","has built"],1],
    ["She asked me where ___.",["was I going","I was going","did I go"],1],
    ["If I had known, I ___ you.",["would tell","would have told","will have told"],1],
    ["I'm not used to ___ so early.",["get up","getting up","got up"],1],
    ["He ___ have forgotten; he never forgets.",["mustn't","can't","shouldn't"],1],
    ["___ the rain, we enjoyed the walk.",["Although","Despite","However"],1]],
  C1: [
    ["Hardly ___ sat down when the phone rang.",["I had","had I","I have"],1],
    ["It's high time we ___ something.",["do","did","will do"],1],
    ["She insisted that he ___ present.",["be","would be","is being"],0],
    ["Not only ___ late, but he also forgot the documents.",["he was","was he","he is"],1],
    ["The project fell ___ because of a lack of money.",["out","through","off"],1],
    ["Were it not for your help, I ___ failed.",["would have","will have","had"],0]]
};

window.DICTATION = {
  A1: ["My name is Anna.","I live in a small town.","She has two children.","What time is it?","I like green tea.","He is at work now.","Can you help me, please?","We go to school by bus.","There is a cat on the sofa.","I don't understand."],
  A2: ["Yesterday I went to the market.","How much does this ticket cost?","She is going to visit her parents.","Could you repeat that, please?","We have never been abroad.","The weather is better than last week.","I usually get up at half past six.","Turn left at the next corner.","I will call you tomorrow evening.","What were you doing at eight o'clock?"],
  B1: ["I have been learning English for two months.","If you practise every day, you will improve quickly.","She told me the meeting was cancelled.","You don't have to be perfect to start speaking.","I'm looking forward to hearing from you.","Let me give you an example of what I mean.","He works as a teacher, although he studied engineering.","We have run out of time, so let's finish here."],
  B2: ["Had I known about the delay, I would have taken a taxi.","The lesson was designed for people who have never tried it before.","It is not as difficult as it might seem at first.","What matters most is that you keep going.","I'd rather you asked me than stayed confused.","By the end of this course, you will be able to do it on your own."]
};

window.READINGS = [
  { id:"r1", level:"A1", title:"My day",
    text:"My name is Sam. I live in a small city with my family. I get up at seven o'clock. I have breakfast with my sister. Then I go to work by bus. I work in a shop. I like my job because I meet many people. In the evening I cook dinner and study English. I go to bed at eleven.",
    q:[["How does Sam go to work?",["By car","By bus","On foot"],1],["Where does Sam work?",["In a school","In a shop","At home"],1],["What does Sam do in the evening?",["Plays football","Cooks and studies","Watches TV"],1]]},
  { id:"r2", level:"A2", title:"A new hobby",
    text:"Last year Maria wanted to try something new, so she started to bake bread. Her first loaf was terrible: it was hard and flat. She didn't give up. She watched videos, asked questions and practised every weekend. After three months her bread was much better. Now her neighbours often ask her to bake for them, and she is thinking about teaching a small class.",
    q:[["What was wrong with the first loaf?",["It was too sweet","It was hard and flat","It was burnt"],1],["How often did she practise?",["Every day","Every weekend","Once a month"],1],["What is she thinking about now?",["Opening a shop","Teaching a class","Stopping"],1]]},
  { id:"r3", level:"B1", title:"Why mistakes help",
    text:"Many adults are afraid of speaking a foreign language because they do not want to make mistakes. However, mistakes are a normal part of learning. When you make a mistake and then notice it, you often remember the correct form much better. Good teachers know this. Instead of stopping a student after every error, they let the student finish and then point out one or two important things. This way the student stays confident and keeps talking.",
    q:[["Why are many adults afraid to speak?",["They have no time","They don't want to make mistakes","They dislike teachers"],1],["What do good teachers do?",["Stop students after every error","Let students finish first","Never correct"],1],["What happens when you notice a mistake?",["You often remember the right form better","You forget the word","You stop learning"],0]]},
  { id:"r4", level:"B2", title:"Teaching what you know",
    text:"Being good at something does not automatically make you good at teaching it. Experts often skip steps that seem obvious to them but are far from obvious to a beginner. To teach well, it helps to remember what you found confusing when you started. Break the skill into small parts, demonstrate each one, and give people a chance to try immediately. Feedback should be specific: saying \"keep your wrist straight\" is far more useful than saying \"do it better\". Finally, ask learners to explain the process back to you; if they can, they have probably understood it.",
    q:[["What do experts often do?",["Speak too slowly","Skip steps that seem obvious","Avoid beginners"],1],["Which feedback is better?",["Do it better","Keep your wrist straight","Not bad"],1],["How can you check understanding?",["Ask learners to explain it back","Give a long lecture","Wait a year"],0]]}
];

// keys — список групп: из каждой группы в ответе должно встретиться хотя бы одно слово или выражение.
window.DIALOGS = [
  { id:"meet", level:"A1", title:"Знакомство", turns:[
    {them:"Hi! I'm Kate. What's your name?",hint:"Назови своё имя.",model:"Hi Kate, my name is Alex.",keys:[["my name","i am","i'm"]]},
    {them:"Nice to meet you. Where are you from?",hint:"Скажи, откуда ты.",model:"I'm from Russia.",keys:[["from"]]},
    {them:"What do you like doing in your free time?",hint:"Расскажи, что любишь делать.",model:"I like reading and walking.",keys:[["like","love","enjoy"]]},
    {them:"That sounds great. See you later!",hint:"Попрощайся.",model:"See you! Goodbye.",keys:[["bye","goodbye","see you"]]}]},
  { id:"cafe", level:"A1", title:"В кафе", turns:[
    {them:"Good morning! What would you like?",hint:"Вежливо закажи кофе.",model:"Can I have a coffee, please?",keys:[["coffee"],["please"]]},
    {them:"Would you like anything to eat?",hint:"Откажись и поблагодари.",model:"No, thank you.",keys:[["no"],["thank","thanks"]]},
    {them:"That's three pounds fifty.",hint:"Спроси, можно ли картой.",model:"Can I pay by card?",keys:[["card"]]}]},
  { id:"street", level:"A2", title:"Как пройти", turns:[
    {them:"You look a bit lost. Can I help you?",hint:"Спроси, где вокзал.",model:"Yes, please. Where is the train station?",keys:[["station"],["where","how"]]},
    {them:"Go straight ahead and turn left at the bank.",hint:"Попроси повторить.",model:"Sorry, could you repeat that, please?",keys:[["repeat","again"]]},
    {them:"Straight ahead, then left at the bank. It's on your right.",hint:"Спроси, далеко ли это.",model:"Is it far from here?",keys:[["far","how long"]]},
    {them:"No, about five minutes on foot.",hint:"Поблагодари.",model:"Great, thank you very much!",keys:[["thank","thanks"]]}]},
  { id:"doctor", level:"A2", title:"У врача", turns:[
    {them:"Hello. What seems to be the problem?",hint:"Скажи, что у тебя болит голова.",model:"I have a headache.",keys:[["headache","head hurts"]]},
    {them:"How long have you had it?",hint:"Уже два дня.",model:"I've had it for two days.",keys:[["two days","2 days","since"]]},
    {them:"Do you have a temperature?",hint:"Скажи, что нет, но ты очень устаёшь.",model:"No, but I feel very tired.",keys:[["no"],["tired"]]}]},
  { id:"job", level:"B1", title:"Собеседование", turns:[
    {them:"Tell me a little about yourself.",hint:"Кто ты и какой у тебя опыт.",model:"I'm a designer and I have three years of experience.",keys:[["i am","i'm","i have","i've","i work"]]},
    {them:"Why are you interested in this position?",hint:"Объясни причину через because.",model:"Because I want to improve my skills and help people.",keys:[["because","want","would like","interested"]]},
    {them:"What is your greatest strength?",hint:"Назови сильную сторону.",model:"I'm good at explaining difficult things simply.",keys:[["good at","strength","i can","i am","i'm"]]},
    {them:"Do you have any questions for us?",hint:"Спроси о графике.",model:"Yes. What is the working schedule?",keys:[["schedule","hours"]]}]},
  { id:"lesson", level:"B1", title:"Твой первый урок", turns:[
    {them:"Hi, I'm your new student. I'm a bit nervous.",hint:"Подбодри ученика.",model:"Don't worry, we will go step by step.",keys:[["worry","fine","okay","ok","step"]]},
    {them:"What are we going to learn today?",hint:"Назови цель урока.",model:"Today you will learn how to make your first project.",keys:[["learn","will","going to"]]},
    {them:"Sorry, I didn't understand the last step.",hint:"Предложи объяснить ещё раз на примере.",model:"No problem. Let me explain it again with an example.",keys:[["explain","show"],["again","example"]]},
    {them:"I tried it, but it doesn't look right.",hint:"Похвали и дай совет.",model:"Good try! You should go a little more slowly.",keys:[["good","great","nice","well done"],["should","try","need"]]}]},
  { id:"opinion", level:"B2", title:"Обсуждаем мнение", turns:[
    {them:"Some people say you can't learn a language after thirty. What do you think?",hint:"Не согласись и объясни почему.",model:"I disagree, because adults can learn very well if they practise regularly.",keys:[["disagree","don't agree","not true","don't think"],["because","since","as"]]},
    {them:"But children pick it up so much faster, don't they?",hint:"Частично согласись: «Это правда, однако...»",model:"That's true. However, adults have better study strategies.",keys:[["true","agree","right"],["but","however","although"]]},
    {them:"So what would you advise a complete beginner?",hint:"Дай совет.",model:"I would advise them to speak from the very first day.",keys:[["would","should","advise","recommend"]]}]}
];
