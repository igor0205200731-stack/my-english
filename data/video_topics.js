// Темы роликов. Развлечения не удалены, а убраны в отдельную вкладку.
(() => {
window.VIDEO_TOPICS = [
  { id: "useful", title: "✨ Полезное" },
  { id: "money", title: "💰 Финансы" },
  { id: "growth", title: "🌱 Саморазвитие" },
  { id: "business", title: "💼 Бизнес" },
  { id: "lang", title: "🔤 Язык" },
  { id: "fun", title: "🎈 Отдых" }
];
const byChannel = {
  money: ["Cha-Ching", "Biz Kid$", "Junior Achievement Africa", "Two Cents", "The Plain Bagel", "CNBC Make It"],
  growth: ["Sprouts", "Better Than Yesterday", "Improvement Pill", "Thomas Frank", "Matt D'Avella", "Ali Abdaal", "Dan Martell", "007 Method", "TED", "TEDx Talks", "TED-Ed", "Kurzgesagt"],
  business: ["Y Combinator", "Alex Hormozi", "Jordan Welch", "Iman Gadzhi", "Ac Hampton", "Metics Media", "Massimo Seq", "Mani", "Mikey Again", "Baxter Persse", "Nathan Nazareth", "Alice Liu", "Baddie In Business", "Andy Stauring", "Rayston Heem", "Ecom with Simo", "Davie Fogarty Mentors", "Ruben Onuha", "Kostify Raw", "Romas Ecom", "DiMaggio Voss", "Brayden Zaroff", "Ryan Mikols"],
  lang: ["VOA Learning English", "BBC Learning English", "English with Lucy", "mmmEnglish", "EnglishClass101", "Easy English"]
};
const topicOf = {};
for (const topic in byChannel) for (const name of byChannel[topic]) topicOf[name] = topic;
// роскошь, поездки и «мой день» — это отдых, даже у бизнес-авторов
const flex = /\b(jet|car|cars|supercar|lambo|ferrari|porsche|gt3|mansion|apartment|penthouse|dubai|miami|luxury|trip|vlog|day in|pov|mcdonald'?s?|weekend|shopping|resort|moving|millionaire spends|crashed)\b/i;
// на первых уровнях оставляем в «Полезном» немного мультиков: проще английского нет
const starters = { A1: ["Peppa Pig", 8], A2: ["Bluey", 6] };
const taken = {};
for (const v of VIDEOS) {
  v.topic = topicOf[v.channel] || "fun";
  if (v.topic === "business" && flex.test(v.title)) v.topic = "fun";
  const starter = starters[v.level];
  v.useful = v.level === "C1" || v.topic !== "fun";
  if (starter && v.channel === starter[0]) {
    taken[v.level] = (taken[v.level] || 0) + 1;
    if (taken[v.level] <= starter[1]) v.useful = true;
  }
}
// убрано по просьбе: финансы на B2 и обзоры программ (ролики, присланные по ссылкам, остаются)
const keep = ["jZ5t_xYm_nQ", "snErQUyqwCU"];
// из лекций TED на B2 оставлены только про саморазвитие, общение и своё дело
const lectures = ["eHJnEHyyN1Y", "DdlTvyQl5ws", "Z1-LPzMpElU", "ybZp0Fi-Hws", "oTupgrHS4GU", "1YlG1FeOqoQ", "bw5tzcoEG88", "1uTRlM6MbMo", "G3hXvByzLHs", "N2uQWfV6Jr4", "EMbZ72cCAzI", "a_4eFB8pPwI", "av3zdxYvCp8"];
for (let i = VIDEOS.length - 1; i >= 0; i--) {
  const v = VIDEOS[i];
  if (keep.includes(v.id)) continue;
  if (v.level === "B2" && /^(TED|TED-Ed|TEDx Talks)$/.test(v.channel) && !lectures.includes(v.id)) { VIDEOS.splice(i, 1); continue; }
  if ((["A2", "B2"].includes(v.level) && v.topic === "money") || v.channel === "Metics Media" || v.channel === "Two Cents" || v.channel === "Kurzgesagt" || (v.level === "B1" && v.topic !== "growth")) VIDEOS.splice(i, 1);
}
})();
