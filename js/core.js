// Общая логика: сохранение прогресса, интервальное повторение, озвучка и распознавание речи.
window.Core = (() => {
  const KEY = "my-english-v1";
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // дней до следующего повторения
  const NEW_PER_DAY = 10;

  const blank = () => ({ level: null, cards: {}, own: [], grammar: {}, reading: {}, dialogs: {}, days: {}, lesson: {}, rate: 0.9, look: "day", goal: "Зарабатывать по всему миру без языкового барьера", photos: [], xp: 0, badges: [], sound: true, watched: {}, watchedPaid: {}, phone: { done: {}, log: {} }, videos: [], notes: {}, videoLevel: "A1", games: {}, biz: { tasks: {}, quiz: {}, notes: {}, paid: {}, sale: "" }, course: { stars: {}, session: null }, resume: {}, liveRate: 1, chats: {}, tests: [], dictation: {}, can: {}, records: [] });
  let state = blank();
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch (e) { console.warn("Не удалось прочитать прогресс", e); }
  if (state.goal === "Зарабатывать на своём навыке по всему миру и убрать языковой барьер") state.goal = "Зарабатывать по всему миру без языкового барьера";

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { alert("Не получилось сохранить прогресс: " + e.message); return false; }
  }

  // Всё сохраняется сразу после каждого действия; это дополнительная страховка при выходе.
  window.addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
  // Если открыты две вкладки, берём свежие данные, чтобы старая вкладка их не затёрла.
  window.addEventListener("storage", e => {
    if (e.key === KEY && e.newValue) state = Object.assign(blank(), JSON.parse(e.newValue));
  });

  // Дата по местному времени, а не по UTC.
  function day(offset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function today() {
    return state.days[day()] || (state.days[day()] = { words: 0, grammar: 0, listening: 0, speaking: 0, newWords: 0 });
  }
  function track(kind, n = 1) { const t = today(); t[kind] = (t[kind] || 0) + n; save(); }

  const active = d => d && (d.words + d.grammar + d.listening + d.speaking + (d.videos || 0) + (d.games || 0) > 0);
  function streak() {
    let n = 0, i = active(state.days[day()]) ? 0 : -1;
    while (active(state.days[day(i)])) { n++; i--; }
    return n;
  }

  function allWords() {
    const list = [];
    for (const t of window.WORD_TOPICS) {
      for (const line of t.words.trim().split("\n")) {
        const [en, ru, ex] = line.split("|");
        list.push({ en, ru, ex, topic: t.id });
      }
    }
    for (const w of state.own) list.push({ en: w.en, ru: w.ru, ex: w.ex || "", topic: "own" });
    return list;
  }

  const dueWords = () => allWords().filter(w => state.cards[w.en] && state.cards[w.en].due <= day());
  const newLeft = () => Math.max(0, NEW_PER_DAY - (today().newWords || 0));
  const freshWords = topic => allWords().filter(w => !state.cards[w.en] && (!topic || w.topic === topic));

  // grade: 0 — не помню, 1 — с трудом, 2 — знаю
  function grade(word, g) {
    const isNew = !state.cards[word];
    const c = state.cards[word] || { box: 0, due: day() };
    if (g === 0) { c.box = 0; c.due = day(); }
    else if (g === 1) { c.box = Math.max(1, c.box); c.due = day(1); }
    else { c.box = Math.min(c.box + 1, INTERVALS.length - 1); c.due = day(INTERVALS[c.box]); }
    state.cards[word] = c;
    if (isNew) today().newWords = (today().newWords || 0) + 1;
    track("words");
  }

  // Приводит фразы к одному виду, чтобы "I'm" и "I am" считались одинаковыми.
  function normalize(s) {
    return String(s).toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot")
      .replace(/\bwon't\b/g, "will not")
      .replace(/n't\b/g, " not")
      .replace(/\bi'm\b/g, "i am")
      .replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will")
      .replace(/\b(it|he|she|that|what|where|there)'s\b/g, "$1 is")
      .replace(/\blet's\b/g, "let us")
      .replace(/[^a-z0-9' ]+/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  const hasPhrase = (text, phrase) => (" " + normalize(text) + " ").includes(" " + normalize(phrase) + " ");

  // Какие слова эталона услышаны/написаны верно (по наибольшей общей подпоследовательности).
  function compare(expected, got) {
    const a = normalize(expected).split(" "), b = normalize(got).split(" ");
    const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    const marks = [];
    for (let i = 0, j = 0; i < a.length;) {
      if (j < b.length && a[i] === b[j]) { marks.push({ word: a[i], ok: true }); i++; j++; }
      else if (j < b.length && m[i][j + 1] >= m[i + 1][j]) j++;
      else { marks.push({ word: a[i], ok: false }); i++; }
    }
    return { marks, exact: a.join(" ") === b.join(" "), score: marks.filter(x => x.ok).length / a.length };
  }

  // Расстояние между словами: сколько букв надо поменять, добавить или убрать.
  function distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  }

  // Объясняет по-русски, чем ответ отличается от правильного.
  function explain(expected, got) {
    const a = normalize(expected).split(" "), b = normalize(got).split(" ").filter(Boolean);
    if (!b.length) return [];
    if (a.join(" ") === b.join(" ")) return [];
    if ([...a].sort().join(" ") === [...b].sort().join(" ")) return ["Слова верные, а порядок другой. В английском: кто → что делает → остальное."];
    const extra = [...b], missing = [];
    for (const w of a) { const k = extra.indexOf(w); if (k < 0) missing.push(w); else extra.splice(k, 1); }
    const out = [];
    for (const m of missing) {
      const k = extra.findIndex(e => distance(e, m) <= (m.length > 4 ? 2 : 1) && m.length > 2);
      if (k >= 0) {
        const e = extra.splice(k, 1)[0];
        if (m === e + "s" || m === e + "es") out.push(`«${e}» → «${m}»: нужно окончание -s (he, she, it или много предметов).`);
        else if (e === m + "s") out.push(`«${e}» → «${m}»: здесь -s лишняя.`);
        else if (m === e + "ed" || m === e + "d") out.push(`«${e}» → «${m}»: это прошлое, нужно -ed.`);
        else out.push(`«${e}» → «${m}»: проверь буквы.`);
      }
      else if (["a", "an", "the"].includes(m)) out.push(`Пропущен артикль «${m}».`);
      else if (["am", "is", "are", "was", "were"].includes(m)) out.push(`Не хватает «${m}»: в английском предложении всегда есть глагол.`);
      else if (["do", "does", "did"].includes(m)) out.push(`Не хватает помощника «${m}» (вопрос или отрицание).`);
      else out.push(`Пропущено слово «${m}».`);
    }
    for (const e of extra) out.push(`Лишнее слово «${e}».`);
    return out.slice(0, 4);
  }

  // Какие буквы правильного слова не совпали с написанным.
  function letters(expected, got) {
    const a = [...expected], b = [...got.toLowerCase().trim()];
    const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        m[i][j] = a[i].toLowerCase() === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    const marks = [];
    for (let i = 0, j = 0; i < a.length;) {
      if (j < b.length && a[i].toLowerCase() === b[j]) { marks.push({ letter: a[i], ok: true }); i++; j++; }
      else if (j < b.length && m[i][j + 1] >= m[i + 1][j]) j++;
      else { marks.push({ letter: a[i], ok: false }); i++; }
    }
    return marks;
  }

  const canSpeak = "speechSynthesis" in window;
  function speak(text, rate) {
    if (!canSpeak) { alert("Этот браузер не умеет озвучивать текст. Открой платформу в Chrome или Edge."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    u.rate = rate || state.rate;
    speechSynthesis.speak(u);
  }
  if (canSpeak) speechSynthesis.getVoices();

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(onText, onStatus) {
    if (!Recognition) { onStatus("Распознавание речи в этом браузере недоступно. Открой в Chrome или Edge, либо напиши ответ текстом."); return; }
    const r = new Recognition();
    r.lang = "en-US";
    r.interimResults = false;
    let heard = false, failed = false;
    r.onresult = e => { heard = true; onStatus(""); onText(e.results[0][0].transcript); };
    r.onerror = e => {
      failed = true;
      const msg = {
        "not-allowed": "Нет доступа к микрофону. Разреши его в браузере.",
        "no-speech": "Тишина. Нажми ещё раз и говори громче.",
        "network": "Распознаванию нужен интернет. Можно написать ответ текстом.",
        "audio-capture": "Микрофон не найден."
      }[e.error] || "Ошибка распознавания: " + e.error;
      onStatus(msg);
    };
    r.onend = () => { if (!heard && !failed) onStatus("Тишина. Попробуй ещё раз."); };
    onStatus("🎙 Слушаю, говори...");
    r.start();
  }

  function replace(data) { state = Object.assign(blank(), data); save(); }
  function reset() { replace({}); }

  return { get state() { return state; }, save, day, today, track, streak, allWords, dueWords, freshWords, newLeft,
           active, grade, normalize, hasPhrase, compare, explain, letters, speak, listen, replace, reset };
})();
