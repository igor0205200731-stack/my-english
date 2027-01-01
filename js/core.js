// Общая логика: сохранение прогресса, интервальное повторение, озвучка и распознавание речи.
window.Core = (() => {
  const KEY = "my-english-v1";
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // дней до следующего повторения
  const NEW_PER_DAY = 10;

  const blank = () => ({ level: null, cards: {}, own: [], grammar: {}, reading: {}, dialogs: {}, days: {}, lesson: {}, rate: 0.9, look: "day", goal: "Зарабатывать по всему миру без языкового барьера", photos: [], xp: 0, badges: [], gems: 0, freezes: 0, frozen: {}, chest: "", seenReport: "", owned: [], worn: {}, petStage: 0, snow: "", skin: "", sound: true, songs: {}, videoTopic: "useful", watched: {}, watchedPaid: {}, phone: { done: {}, log: {} }, videos: [], notes: {}, videoLevel: "A1", games: {}, biz: { tasks: {}, quiz: {}, notes: {}, paid: {}, sale: "" }, course: { stars: {}, session: null }, resume: {}, liveRate: 1, chats: {}, tests: [], dictation: {}, can: {}, records: [] });
  let state = blank();
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch (e) { console.warn("Не удалось прочитать прогресс", e); }
  if (state.goal === "Зарабатывать на своём навыке по всему миру и убрать языковой барьер") state.goal = "Зарабатывать по всему миру без языкового барьера";

  function save() {
    // счётчики на экране обновляются после каждого сохранения
    try { localStorage.setItem(KEY, JSON.stringify(state)); window.dispatchEvent(new Event("saved")); return true; }
    catch (e) { alert("Не получилось сохранить прогресс: " + e.message); return false; }
  }

  // Всё сохраняется сразу после каждого действия; это дополнительная страховка при выходе.
  window.addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
  // Если открыты две вкладки, берём свежие данные, чтобы старая вкладка их не затёрла.
  window.addEventListener("storage", e => {
    if (e.key === KEY && e.newValue) state = Object.assign(blank(), JSON.parse(e.newValue));
  });

  // День считается по Москве (UTC+3, без перевода часов), какой бы пояс ни стоял на устройстве.
  const MSK = 3 * 3600e3;
  function day(offset = 0) {
    return new Date(Date.now() + MSK + offset * 864e5).toISOString().slice(0, 10);
  }
  // сколько миллисекунд осталось до 00:00 по Москве
  const untilMidnight = () => 864e5 - (Date.now() + MSK) % 864e5;

  function today() {
    return state.days[day()] || (state.days[day()] = { words: 0, grammar: 0, listening: 0, speaking: 0, newWords: 0 });
  }
  function track(kind, n = 1) { const t = today(); t[kind] = (t[kind] || 0) + n; save(); }
  // что именно сделано и выучено за день: из этого собирается отчёт
  function note(kind, text) {
    const t = today(), line = String(text).slice(0, 120);
    t.log = t.log || [];
    if (!t.log.some(x => x[0] === kind && x[1] === line)) t.log.push([kind, line]);
    t.log = t.log.slice(-60);
    save();
  }
  function learn(en, ru) {
    const t = today(), line = ru ? `${en} — ${ru}` : en;
    t.learned = t.learned || [];
    if (!t.learned.includes(line) && t.learned.length < 200) t.learned.push(line);
    save();
  }

  const active = d => d && (d.words + d.grammar + d.listening + d.speaking + (d.videos || 0) + (d.games || 0) + (d.phrases || 0) > 0);
  function streak() {
    let n = 0, i = active(state.days[day()]) ? 0 : -1;
    // замороженный день серию не рвёт, но и не прибавляет
    while (active(state.days[day(i)]) || state.frozen[day(i)]) { if (active(state.days[day(i)])) n++; i--; }
    return n;
  }
  const didStudy = key => !!active(state.days[key]);

  // Пропущенные дни закрываются заморозками, если серия была и заморозок хватает на весь пропуск.
  function useFreezes() {
    const gap = [];
    let i = -1;
    while (gap.length <= state.freezes && !active(state.days[day(i)]) && !state.frozen[day(i)]) gap.push(day(i--));
    if (!gap.length || gap.length > state.freezes) return 0;
    for (const key of gap) state.frozen[key] = true;
    state.freezes -= gap.length;
    save();
    return gap.length;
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
    if (isNew && g > 0) learn(word, (allWords().find(w => w.en === word) || {}).ru);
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

  // Словарь для проверки опечаток собирается из всех материалов платформы.
  let vocabulary;
  function known() {
    if (vocabulary) return vocabulary;
    vocabulary = new Map("a an the i am is are was were be been do does did have has had can could will would should may might must not no yes and or but if so to of in on at for with from about into over under after before up down out off my your his her our their its me you he she it we they them him us this that these those what where when who why how which there here very too also just really please thanks thank hello hi bye ok okay yeah nope sure sorry good great fine nice love like want need go goes went come get got make made take see saw know think say said tell let lets one two three four five six seven eight nine ten first last next new old some any all every more most much many little few other another again still already never always often sometimes today tomorrow yesterday now then soon later because than as by well let's don't doesn't didn't can't won't isn't aren't i'm i've i'll i'd you're it's that's what's there's he's she's we're they're".split(" ").map(w => [w, 20]));
    // чем чаще слово встречается в материалах, тем вероятнее, что имелось в виду оно
    const add = text => { for (const w of String(text).toLowerCase().match(/[a-z']+/g) || []) vocabulary.set(w, (vocabulary.get(w) || 0) + 1); };
    for (const w of allWords()) { add(w.en); add(w.ex); }
    for (const key in window.RU || {}) add(key);
    for (const chat of window.PHONE || []) for (const t of chat.turns) { add(t[0]); add(t[3]); for (const [keys, reply] of t[5]) { add(keys); add(reply); } }
    return vocabulary;
  }

  // слово само или его форма (-s, -ed, -ing) есть в словаре
  function exists(w) {
    const v = known();
    return v.has(w) || [w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/d$/, ""), w.replace(/ed$/, ""), w.replace(/ing$/, ""), w.replace(/ing$/, "e"), w.replace(/ies$/, "y"), w.replace(/ied$/, "y"), w.replace(/(.)\1(ing|ed)$/, "$1"), w.replace(/er$/, ""), w.replace(/est$/, ""), w.replace(/ly$/, ""), w.replace(/'s$/, "")].some(x => x !== w && x.length > 1 && v.has(x));
  }

  const RULES = [
    [/\b(he|she) (go|like|want|play|work|live|read|eat|get|make|know|think|say)\b(?!\w)/i, m => `${m[1]} ${m[2]}${m[2].toLowerCase() === "go" ? "es" : "s"}`, "После he / she глагол с -s."],
    [/\b(he|she|it) don't\b/i, m => `${m[1]} doesn't`, "С he / she / it нужно doesn't."],
    [/\bi (is|are)\b/i, () => "I am", "С I всегда am."],
    [/\b(you|we|they) (is|am)\b/i, m => `${m[1]} are`, "С you / we / they нужно are."],
    [/\b(he|she|it) (are|am)\b/i, m => `${m[1]} is`, "С he / she / it нужно is."],
    [/\bi am agree\b/i, () => "I agree", "agree — уже глагол, am не нужно."],
    [/\b(can|must|should|will) to\b/i, m => m[1], "После этого слова to не нужно."],
    [/\b(want|need|have|going) (go|play|learn|buy|sell|make|see|eat|teach|start|talk|book)\b/i, m => `${m[1]} to ${m[2]}`, "Между глаголами нужно to."],
    [/\bvery (like|love)\b/i, m => `really ${m[1]}`, "Не «very like», а «really like»."],
    [/\ba ([aeio]\w+)/i, m => `an ${m[1]}`, "Перед гласным звуком — an."],
    [/\b(do|does) you (likes|goes|wants|has)\b/i, m => `do you ${{ likes: "like", goes: "go", wants: "want", has: "have" }[m[2].toLowerCase()]}`, "После do глагол без -s."]
  ];

  // Находит опечатки и частые ошибки. Возвращает { right: исправленная фраза, notes: пояснения }.
  function check(text) {
    let right = String(text).trim();
    const notes = [];
    const vocab = known();
    right = right.replace(/[A-Za-z']+/g, (word, at) => {
      const low = word.toLowerCase();
      // имена и названия с большой буквы в середине фразы не трогаем
      if (low.length < 3 || exists(low) || (at > 0 && word[0] !== low[0])) return word;
      const limit = low.length > 6 ? 2 : 1;
      let best = null, top = 0;
      for (const [candidate, count] of vocab) {
        if (Math.abs(candidate.length - low.length) > limit) continue;
        // переставленные соседние буквы (nmae → name) — это одна ошибка
        const swapped = candidate.length === low.length && [...low].some((c, i) => i && low.slice(0, i - 1) + c + low[i - 1] + low.slice(i + 1) === candidate);
        const d = swapped ? 1 : distance(low, candidate);
        if (d > limit) continue;
        const weight = (swapped ? 5 : 0) - d * 10 + (candidate[0] === low[0] ? 3 : 0) + (candidate.at(-1) === low.at(-1) ? 3 : 0) + (candidate.length === low.length ? 1 : 0) + Math.log2(1 + count);
        if (!best || weight > top) { best = candidate; top = weight; }
      }
      if (!best) return word;
      notes.push(`Похоже на опечатку: «${word}» → «${best}».`);
      return word[0] !== low[0] ? best[0].toUpperCase() + best.slice(1) : best;
    });
    for (const [pattern, fixed, why] of RULES) {
      const m = right.match(pattern);
      // «does she like» — верный вопрос, не исправляем
      if (!m || /\b(does|did|can|will|would|should|could|let|make)\s$/i.test(right.slice(0, m.index))) continue;
      right = right.slice(0, m.index) + fixed(m) + right.slice(m.index + m[0].length);
      notes.push(why);
    }
    if (/(^|\s)i(\s|'|$)/.test(right)) { right = right.replace(/(^|\s)i(?=\s|'|$)/g, "$1I"); notes.push("«I» всегда с большой буквы."); }
    return { right, notes };
  }

  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bare = w => w.toLowerCase().replace(/[^a-z']/g, "");

  // Подсвечивает, где именно ошибка: в своём варианте красным, в правильном зелёным (слово и буквы).
  function highlight(original, corrected) {
    const a = String(original).trim().split(/\s+/), b = String(corrected).trim().split(/\s+/);
    // одинаковые слова находим по общей последовательности
    const same = (x, y) => bare(x) === bare(y) && (x === y || x.toLowerCase() !== x || bare(x) !== "i");
    const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        m[i][j] = same(a[i], b[j]) ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    const left = [], right = [];
    let gapA = [], gapB = [];
    const word = (text, other, cls) => {
      const marks = letters(text, other);
      const inner = marks.map(x => x.ok ? escapeHtml(x.letter) : `<u>${escapeHtml(x.letter)}</u>`).join("");
      return `<mark class="${cls}">${inner}</mark>`;
    };
    const flush = () => {
      for (let k = 0; k < Math.max(gapA.length, gapB.length); k++) {
        const x = gapA[k], y = gapB[k];
        if (x !== undefined) left.push(y !== undefined ? word(x, y, "bad") : `<mark class="bad extra">${escapeHtml(x)}</mark>`);
        if (y !== undefined) right.push(x !== undefined ? word(y, x, "good") : `<mark class="good added">${escapeHtml(y)}</mark>`);
      }
      gapA = []; gapB = [];
    };
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && same(a[i], b[j])) { flush(); left.push(escapeHtml(a[i++])); right.push(escapeHtml(b[j++])); }
      else if (j >= b.length || (i < a.length && m[i + 1][j] >= m[i][j + 1])) gapA.push(a[i++]);
      else gapB.push(b[j++]);
    }
    flush();
    return { yours: left.join(" "), right: right.join(" ") };
  }

  // Готовый блок разбора для экранов, где проверяется своя фраза.
  function fixHtml(original, review) {
    const marked = highlight(original, review.right);
    return `<div class="fixline"><small>Твой вариант</small>${marked.yours}</div><div class="fixline ok"><small>Правильно</small>${marked.right}</div>
      <span class="ru">${escapeHtml(review.notes.join(" "))}</span>`;
  }

  // Настоящие английские слова без повторов: выдуманные наборы букв не считаются.
  function realWords(text) {
    const found = (String(text || "").toLowerCase().match(/[a-z']+/g) || []).map(w => {
      if (known().has(w) || (w.length > 2 && exists(w))) return w;
      const fixed = w.length >= 5 ? check(w).right.toLowerCase() : w;
      return fixed !== w ? fixed : "";
    });
    return [...new Set(found.filter(Boolean))];
  }

  // Отчёт по написанному: балл и разбор. Незнакомые слова честно не считаются ни верными, ни ошибкой.
  function report(parts, goal) {
    let total = 0, wrong = 0;
    const unknown = [];
    const blocks = parts.filter(([, text]) => /[A-Za-zА-Яа-яЁё]/.test(text || "")).map(([label, text]) => {
      const review = check(text), marked = highlight(text, review.right);
      const words = String(text).trim().split(/\s+/).filter(w => /[A-Za-zА-Яа-яЁё]/.test(w));
      const bad = (marked.yours.match(/<mark/g) || []).length, added = (marked.right.match(/good added/g) || []).length;
      total += words.length + added;
      wrong += bad + added;
      const fixed = review.right.toLowerCase().split(/\s+/);
      for (const w of words) {
        const low = bare(w);
        // слово не исправлено и его нет в словаре сайта
        if (/[а-яё]/i.test(w) || (low.length > 2 && !exists(low) && fixed.some(f => bare(f) === low))) unknown.push(w.replace(/[^A-Za-zА-Яа-яЁё']/g, ""));
      }
      return `<h3>${label}</h3>${review.notes.length ? fixHtml(text, review) : `<div class="fixline ok"><small>Ты написал(а)</small>${escapeHtml(text)}</div>`}`;
    });
    if (!blocks.length) return `<p class="muted">Ты ничего не написал(а), поэтому проверять нечего. В следующий раз напиши хотя бы пару слов.</p>`;
    const checked = total - unknown.length, right = Math.max(0, checked - wrong);
    // балл: насколько грамотно и насколько много понято
    const literacy = checked > 0 ? right / checked : null;
    const amount = realWords(parts.map(p => p[1]).join(" ")).length;
    const score = literacy === null ? null : Math.round(literacy * (goal ? Math.min(1, amount / goal) : 1) * 100);
    return `<div class="report-score ${score === null ? "" : score >= 80 ? "high" : score >= 50 ? "mid" : "low"}">
        <b>${score === null ? "—" : score}</b><span>${score === null ? "не смог проверить" : "баллов из 100"}</span>
        <small>${score === null ? "" : `Грамотность: без ошибок ${right} из ${checked} слов`}</small>${goal && score !== null ? `<small>Объём: ${amount} разных слов (на 100 баллов нужно ${goal})</small>` : ""}</div>
      ${blocks.join("")}
      ${unknown.length ? `<p class="muted small">Не смог проверить (нет в словаре сайта): ${escapeHtml(unknown.join(", "))}</p>` : ""}
      <p class="muted small">Проверяю опечатки и частые ошибки. Смысл и совпадение с тем, что звучало, сайт не проверяет.</p>`;
  }

  const canSpeak = "speechSynthesis" in window;
  // current держит ссылку на фразу: иначе браузер может удалить её на полуслове.
  let current = null, later = 0, cutAt = 0;
  function hush() {
    if (!canSpeak) return;
    current = null;
    clearTimeout(later);
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); cutAt = Date.now(); }
  }
  function speak(text, rate) {
    if (!canSpeak) { alert("Этот браузер не умеет озвучивать текст. Открой платформу в Chrome или Edge."); return; }
    hush();
    const english = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    const us = v => /US$/i.test(v.lang);
    // голос, установленный на устройстве, не зависит от интернета
    const voice = english.find(v => v.localService && us(v)) || english.find(v => v.localService) || english.find(us) || english[0];
    const say = retry => {
      const u = current = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      if (retry && voice) u.voice = voice;
      u.rate = rate || state.rate;
      let heard = false;
      // фраза не зазвучала: пробуем ещё раз голосом по умолчанию
      const again = () => {
        if (!retry || heard || current !== u) return;
        speechSynthesis.cancel();
        later = setTimeout(say, 150, false);
      };
      u.onstart = u.onend = () => { heard = true; };
      u.onerror = e => { if (!["interrupted", "canceled", "not-allowed"].includes(e.error)) again(); };
      speechSynthesis.resume(); // после простоя браузер иногда остаётся «на паузе»
      speechSynthesis.speak(u);
      setTimeout(again, 2500);
    };
    // сразу после отмены Chrome может молча потерять новую фразу, поэтому ждём
    if (Date.now() - cutAt < 250) later = setTimeout(say, 150, true);
    else say(true);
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

  // Предложение с подставленным ответом: сразу видно, что и куда встаёт.
  function filled(question, answer) {
    if (!question.includes("___")) return "";
    const safe = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const parts = answer.split(" / ");
    const text = question.replace(/___\s*\([a-z]+\)/gi, "___").replace(/\s*\([а-яё]+\)/gi, "");
    return text.split("___").reduce((out, segment, i) => {
      const word = parts[i - 1] || parts[parts.length - 1];
      if (!i) return safe(segment);
      if (word === "—") return out.replace(/ $/, "") + safe(segment);
      return (word.startsWith("'") ? out.replace(/ $/, "") : out) + `<mark>${safe(word)}</mark>` + safe(segment);
    }, "");
  }

  return { get state() { return state; }, filled, note, learn, save, day, untilMidnight, today, track, streak, didStudy, useFreezes, allWords, dueWords, freshWords, newLeft,
           active, check, highlight, fixHtml, report, realWords, grade, normalize, hasPhrase, compare, explain, letters, speak, hush, listen, replace, reset };
})();
