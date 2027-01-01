// Курс-игра: уровни открываются по очереди, в конце каждого — обязательное закрепление.
window.Course = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, onEnter, render, esc, shuffle } = tools;

  /* ---------- Материал ---------- */
  const ITEMS = {};
  const add = (id, item) => { ITEMS[id] = Object.assign({ id }, item); return id; };
  const sentence = (en, ru) => add("s:" + en, { kind: "sent", en, ru });

  const chunks = [];
  for (const topic of WORD_TOPICS) {
    const rows = topic.words.trim().split("\n").map(line => line.split("|"));
    for (let k = 0; k * 5 < rows.length; k++) {
      const part = rows.slice(k * 5, k * 5 + 5);
      chunks.push({
        id: `${topic.id}-${k}`, topic, part: k + 1,
        words: part.map(([en, ru, ex]) => add("w:" + en, { kind: "word", en, ru, ex, exRu: RU[ex], cefr: topic.level })),
        sents: part.map(([, , ex]) => sentence(ex, RU[ex]))
      });
    }
  }
  const talk = [];
  for (const d of DIALOGS) for (const t of d.turns) talk.push(sentence(t.model, RU[t.model]), sentence(t.them, RU[t.them]));
  for (const l in DICTATION) for (const s of DICTATION[l]) talk.push(sentence(s, RU[s]));
  const reductions = REDUCTIONS.map(([short, full, ru], i) => add("r:" + i, { kind: "sent", en: short, ru, full }));
  const slang = [];
  SLANG.forEach((g, gi) => g.items.forEach(([en, ru, ex, exRu], n) => slang.push(add(`l:${gi}:${n}`, { kind: "word", en, ru, ex, exRu }))));
  GRAMMAR.forEach(g => g.ex.forEach((e, n) => add(`g:${g.id}:${n}`, { kind: "gram", lesson: g, e })));

  /* ---------- Уровни ---------- */
  const CIRCLES = [["Узнаю", "👀"], ["Вспоминаю", "🧠"], ["Говорю", "🗣️"]];
  const LEVELS = [];
  CIRCLES.forEach((_, c) => {
    let lesson = 0, live = 0;
    const grammar = () => { const g = GRAMMAR[lesson++]; LEVELS.push({ id: `g${c}-${g.id}`, c, kind: "gram", title: "Грамматика: " + g.title.split(":")[0], art: "✏️", lesson: g }); };
    const speech = () => {
      const all = [...reductions, ...slang], size = Math.ceil(all.length / 7);
      if (live * size < all.length) LEVELS.push({ id: `l${c}-${live}`, c, kind: "live", title: "Живая речь " + (live + 1), art: "😎", pool: all.slice(live * size, ++live * size) });
    };
    chunks.forEach((chunk, i) => {
      LEVELS.push({ id: `w${c}-${chunk.id}`, c, kind: "words", title: `${chunk.topic.title} ${chunk.part}`, art: "📘", chunk: i });
      if (c < 2 && i % 3 === 2 && lesson < GRAMMAR.length) grammar();
      if (i % 6 === 4) speech();
      if (i % 10 === 9 || i === chunks.length - 1) LEVELS.push({ id: `b${c}-${i}`, c, kind: "boss", title: "Босс-уровень", art: "👑", upto: i });
    });
    if (c < 2) while (lesson < GRAMMAR.length) grammar();
  });

  // Уровень языка каждого уровня курса: по словам, идущим перед ним.
  const CEFR = [["A1", "С нуля"], ["A2", "Знаю азы"], ["B1", "Средний"], ["B2", "Уверенный"]];
  const RANK = ["A1", "A2", "B1", "B2", "C1"];
  let band = RANK[0];
  for (const l of LEVELS) {
    if (l.kind === "words") band = chunks[l.chunk].topic.level;
    if (l.kind === "boss") band = chunks[l.upto].topic.level;
    l.cefr = band;
  }

  /* ---------- Задания ---------- */
  const tokens = s => s.replace(/[.!?,]+(?=\s|$)/g, "").split(/\s+/).filter(x => x && x !== "→");
  const esRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const gapRe = item => new RegExp(`(^|[^A-Za-z])(${esRe(item.en)})(?![A-Za-z])`, "i");
  const gramAnswer = e => Array.isArray(e[1]) ? e[1][e[2]] : e[1].split("|")[0];
  const canType = e => !Array.isArray(e[1]) || (e[0].split("___").length === 2 && !/[/—]/.test(e[1][e[2]]));

  // Если форма не подходит материалу, берём похожую.
  function fit(f, item) {
    if (item.kind === "gram") return f === "g-type" && canType(item.e) ? "g-type" : Array.isArray(item.e[1]) ? "g-choice" : "g-type";
    if (f === "gap" && !(item.ex && gapRe(item).test(item.ex))) return "type";
    if ((f === "build" || f === "listen-build") && tokens(item.en).length < 3) return item.kind === "word" ? "pick-en" : "hear";
    return f;
  }
  const task = (f, id) => ({ f: fit(f, ITEMS[id]), id });
  const some = (list, n) => shuffle(list).slice(0, n);

  function build(level) {
    const c = level.c;
    if (level.kind === "gram") {
      const ids = level.lesson.ex.map((_, n) => `g:${level.lesson.id}:${n}`);
      return shuffle(ids).map(id => task(c ? "g-type" : "g-choice", id));
    }
    if (level.kind === "live") return some(level.pool, 10).map((id, i) => task(c === 0 ? (i % 2 ? "hear" : "pick-ru") : c === 1 ? "pick-en" : ITEMS[id].kind === "sent" ? "say" : "gap", id));
    if (level.kind === "boss") {
      const seen = chunks.slice(0, level.upto + 1);
      const words = seen.flatMap(x => x.words), sents = seen.flatMap(x => x.sents);
      const forms = [["pick-en", "hear"], ["type", "build"], ["gap", "listen-type"]][c];
      return shuffle([...some(words, 8).map(id => task(forms[0], id)), ...some(c ? sents : words, 7).map(id => task(forms[1], id))]);
    }
    const chunk = chunks[level.chunk];
    const earlier = chunks.slice(0, level.chunk).flatMap(x => x.words);
    const phrases = some(talk, 1);
    let main;
    if (c === 0) main = [
      ...shuffle(chunk.words).map(id => task("pick-ru", id)),
      ...some(chunk.words, 3).map(id => task("hear", id)),
      ...some(chunk.words, 3).map(id => task("pick-en", id)),
      ...some(chunk.sents, 2).map(id => task("build", id))
    ];
    else if (c === 1) main = [
      ...shuffle(chunk.words).map(id => task("type", id)),
      ...some(chunk.words, 3).map(id => task("gap", id)),
      ...some(chunk.sents, 3).map(id => task("build", id)),
      ...some(chunk.sents, 1).map(id => task("listen-build", id)),
      ...phrases.map(id => task("listen-build", id))
    ];
    else main = [
      ...some(chunk.sents, 3).map(id => task("listen-type", id)),
      ...some(chunk.sents, 3).map(id => task("say", id)),
      ...some([...chunk.sents, ...phrases], 3).map(id => task("build", id)),
      ...some(chunk.words, 4).map(id => task("type", id))
    ];
    // повторение прошлых уровней в другой форме
    return [...main, ...some(earlier, 3).map(id => task(c === 0 ? "hear" : "type", id))];
  }

  const ALT = { "pick-ru": "pick-en", "pick-en": "hear", hear: "pick-ru", type: "pick-en", gap: "type", build: "listen-build", "listen-build": "build", "listen-type": "listen-build", say: "build", "g-choice": "g-type", "g-type": "g-choice" };
  const other = t => task(ALT[t.f], t.id);

  /* ---------- Прохождение ---------- */
  const state = () => C.state.course;
  // Ниже выбранного старта уровни открыты, но проходить их не обязательно.
  const from = () => state().from || "A1";
  const skipped = l => RANK.indexOf(l.cefr) < RANK.indexOf(from());
  const nextIndex = () => { const i = LEVELS.findIndex(l => !state().stars[l.id] && !skipped(l)); return i < 0 ? LEVELS.length - 1 : i; };

  function start(level) {
    const old = state().session;
    if (!old || old.id !== level.id || !old.tasks.every(t => ITEMS[t.id])) {
      state().session = { id: level.id, tasks: build(level), i: 0, phase: "main", missed: [], mistakes: 0, rules: level.kind === "gram" && level.c === 0 };
      C.save();
    }
    play(level);
  }

  // на третьей ошибке уровень начинается заново
  const HEARTS = 3, REFILL = 30, LEVEL_GEMS = 5;
  const heartsOf = s => s.hearts === undefined ? HEARTS : Math.min(HEARTS, s.hearts);

  // Жизни кончились: уровень не засчитан, начинать заново.
  function outOfHearts(level) {
    render(`<div class="card flash"><img class="mascot" src="${window.Shop.src()}" alt=""><h2>${HEARTS} из ${HEARTS} ошибок: уровень заново 💔</h2>
      <p class="muted">Ничего страшного: ошибки записаны в «Мои ошибки». Разбери их и пройди уровень заново.</p>
      <div class="row center"><button class="primary" id="refill" ${C.state.gems >= REFILL ? "" : "disabled"}>❤️ Вернуть 3 жизни за ${REFILL} 💎</button></div>
      <p class="muted small">У тебя ${C.state.gems} 💎</p>
      <div class="row center"><button id="again">↻ Пройти уровень заново</button><a class="btn" href="#course/errors">🛠️ Разобрать ошибки</a><a class="btn" href="#course">Карта</a></div></div>`);
    $("#again").onclick = () => { state().session = null; C.save(); start(level); };
    $("#refill").onclick = () => {
      if (C.state.gems < REFILL) return;
      C.state.gems -= REFILL;
      state().session.hearts = 3;
      C.save();
      play(level);
    };
  }

  const speed = level => level.c === 2 ? Math.max(C.state.rate, 1.1) : C.state.rate;

  function play(level) {
    const s = state().session;
    if (level.kind !== "errors" && heartsOf(s) <= 0) return outOfHearts(level);
    if (s.rules) {
      render(`<a class="back" href="#course">← Курс</a><h1>✏️ Сначала правило</h1>
        <div class="rules">${level.lesson.rules.map(([tag, formula, ex]) => `<div class="rule"><em>${esc(tag)}</em><b>${esc(formula)}</b><button data-say="${esc(ex)}">${esc(ex)} 🔊</button><span class="ru">${esc(RU[ex] || "")}</span></div>`).join("")}</div>
        <div class="row center"><button class="primary" id="go">Понял, играть →</button></div>`);
      on("[data-say]", b => C.speak(b.dataset.say.replace(/[→…]/g, ",")));
      $("#go").onclick = () => { s.rules = false; C.save(); play(level); };
      return;
    }
    if (s.i >= s.tasks.length) return s.phase === "main" ? reinforce(level) : finish(level);
    ask(level, s.tasks[s.i]);
  }

  // Перед зачётом: всё, где были ошибки, плюс несколько заданий уровня — в другой форме.
  function reinforce(level) {
    const s = state().session;
    const missed = s.missed.map(t => other(t));
    const used = new Set(s.missed.map(t => t.id));
    const extra = some(s.tasks.filter(t => !used.has(t.id)), 3).map(other);
    s.phase = "fix";
    s.tasks = [...shuffle(missed), ...extra];
    s.i = 0;
    C.save();
    render(`<div class="card flash"><div class="word">🔁</div><h2>Закрепляем</h2><p class="muted">${missed.length ? `Повторим ${missed.length}, где было трудно` : "Без ошибок! Ещё пара заданий"}</p>
      <div class="row center"><button class="primary" id="go">Давай →</button></div></div>`);
    $("#go").onclick = () => play(level);
    $("#go").focus();
  }

  function finish(level) {
    const s = state().session;
    if (level.kind === "errors") {
      state().session = null;
      C.save();
      G.party();
      G.award(20, "ошибки разобраны");
      render(`<div class="card flash"><div class="word">🛠️</div><h2>Ошибки разобраны!</h2><div class="row center"><a class="btn primary" href="#course">К карте →</a></div></div>`);
      return;
    }
    const stars = s.mistakes === 0 ? 3 : s.mistakes <= 3 ? 2 : 1;
    const first = !state().stars[level.id];
    state().stars[level.id] = Math.max(stars, state().stars[level.id] || 0);
    state().session = null;
    C.track(level.kind === "gram" ? "grammar" : "words", 1);
    if (first) C.track("levels", 1); // для внешнего отчёта: сколько новых уровней за день
    if (first) C.state.gems += LEVEL_GEMS;
    C.note("level", `Уровень ${LEVELS.indexOf(level) + 1}: ${level.title}`);
    if (level.kind !== "gram" && chunks[level.chunk]) for (const id of chunks[level.chunk].words) C.learn(ITEMS[id].en, ITEMS[id].ru);
    C.save();
    const grown = window.Shop.grow();
    G.award(first ? 30 + stars * 10 : 10, "уровень пройден");
    const n = LEVELS.indexOf(level);
    const next = skipped(level) ? LEVELS[n + 1] : LEVELS.slice(n + 1).find(l => !skipped(l));
    const after = next && LEVELS.indexOf(next) + 1;
    render(`<div class="card flash"><div class="stars">${[1, 2, 3].map(x => `<i class="${x <= stars ? "lit" : ""}">★</i>`).join("")}</div>
      <h2>Уровень ${n + 1} пройден!</h2><p class="muted">Ошибок: ${s.mistakes}</p>
      <div class="row center">${next ? `<a class="btn primary" href="#course/${next.id}">Уровень ${after} →</a>` : ""}<a class="btn" href="#course">Карта</a></div></div>`);
    G.done({
      title: `Уровень ${n + 1} пройден!`, sub: `Ошибок: ${s.mistakes}${first ? ` · +${LEVEL_GEMS} 💎` : ""}${grown ? ` · 🐧 Пингвин вырос: ${grown}!` : ""}`, stars, to: "#course", from: "#course/" + level.id,
      next: next && { href: "#course/" + next.id, label: `Уровень ${after} →` }
    });
  }

  function options(item, field) {
    const all = Object.values(ITEMS).filter(x => x.kind === item.kind && x[field] !== item[field]);
    // неверные варианты берём из слов того же уровня, чтобы ответ не угадывался сам
    const near = item.cefr ? all.filter(x => x.cefr === item.cefr) : [];
    const pool = shuffle(near.length > 8 ? near : all).map(x => x[field]);
    return shuffle([item[field], ...[...new Set(pool)].slice(0, 3)]);
  }

  function ask(level, t) {
    const s = state().session, item = ITEMS[t.id], f = t.f, n = LEVELS.indexOf(level);
    const say = () => C.speak(item.en, speed(level));
    const head = (title) => `<div class="game-top"><a class="back" href="#course">✕</a><div class="bar big"><i style="width:${s.i / s.tasks.length * 100}%"></i></div>${level.kind === "errors" ? "" : `<span class="hearts" aria-label="Жизни">❤️ ${heartsOf(s)}</span>`}<b>${n < 0 ? "🛠️" : n + 1}</b></div>
      <p class="eyebrow">${level.kind === "errors" ? "🛠️ Работа над ошибками" : s.phase === "fix" ? "🔁 Закрепление" : CIRCLES[level.c][1] + " " + CIRCLES[level.c][0]}</p><h2 class="ask">${title}</h2>`;
    const big = (text, sub = "") => `<div class="prompt"><b>${esc(text)}</b>${sub}</div>`;
    const listenButton = `<div class="row center"><button class="primary listen" id="play">🔊</button><button id="slow">🐢</button></div>`;
    let title, body, check = null, choices = null, answer = item.en, correct = null;

    if (f === "pick-ru") { title = "Что это значит?"; body = big(item.en, `<button id="play">🔊</button>`); choices = options(item, "ru"); correct = item.ru; answer = item.ru; }
    else if (f === "hear") { title = "Что ты слышишь?"; body = listenButton; choices = options(item, "ru"); correct = item.ru; answer = item.ru; }
    else if (f === "pick-en") { title = "Как это по-английски?"; body = big(item.ru); choices = options(item, "en"); correct = item.en; }
    else if (f === "type") { title = "Напиши по-английски"; body = big(item.ru); check = v => C.normalize(v) === C.normalize(item.en); }
    else if (f === "gap") { title = "Вставь слово"; body = big(item.ex.replace(gapRe(item), "$1___"), `<span class="ru">${esc(item.exRu || "")}</span><span class="ru">Слово: ${esc(item.ru)}</span>`); check = v => C.normalize(v) === C.normalize(item.en); }
    else if (f === "build" || f === "listen-build") { title = f === "build" ? "Собери фразу" : "Послушай и собери"; body = f === "build" ? big(item.ru) : listenButton; }
    else if (f === "listen-type") { title = "Напиши, что слышишь"; body = listenButton; check = v => C.compare(item.en, v).score >= 0.85; }
    else if (f === "say") { title = "Скажи вслух"; body = big(item.en, `<span class="ru">${esc(item.ru)}</span><button id="play">🔊</button>`); }
    else {
      const e = item.e;
      title = f === "g-type" && Array.isArray(e[1]) ? "Напиши пропущенное" : "Грамматика";
      body = big(e[0]);
      answer = gramAnswer(e);
      if (f === "g-choice") { choices = shuffle(e[1]); correct = answer; }
      else check = v => (Array.isArray(e[1]) ? [answer] : e[1].split("|")).some(a => C.normalize(a) === C.normalize(v));
    }

    const building = f === "build" || f === "listen-build";
    let area;
    if (choices) area = `<div class="options">${choices.map((o, i) => `<button data-c="${i}">${esc(o)}</button>`).join("")}</div>`;
    else if (building) area = `<div class="slots" id="slots"></div><div class="bank" id="bank"></div><div class="row center"><button class="primary" id="check">Проверить</button></div>`;
    else if (f === "say") area = `<div class="row center"><button class="primary" id="mic">🎙 Говорить</button><button id="said">✓ Уже сказал</button></div><p id="status" class="muted small center"></p>`;
    else area = `<input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Пиши тут"><div class="row center"><button class="primary" id="check">Проверить</button></div>`;

    render(`${head(title)}${body}<div id="area">${area}</div><div class="row center" id="skip-row"><button class="ghost" id="skip">🤷 Не знаю</button></div><div id="fb"></div>`);

    let done = false;
    const answered = (ok, gaveUp, your = "") => {
      if (done) return;
      done = true;
      const before = (state().errors || []).find(x => x.id === t.id);
      const errors = (state().errors || []).filter(x => x.id !== t.id);
      if (!ok) errors.push({ id: t.id, f: t.f, your: String(your).slice(0, 200), due: C.day(1) });
      // верный ответ в тот же день ошибку не стирает: она вернётся завтра
      else if (before && level.kind !== "errors" && before.due > C.day()) errors.push(before);
      state().errors = errors.slice(-60);
      // сохраняем сразу: если выйти сейчас, ответ не потеряется
      if (ok) { G.hit(5); s.i++; }
      else {
        G.miss();
        s.mistakes++;
        if (level.kind !== "errors") {
          s.hearts = Math.max(0, heartsOf(s) - 1);
          const hearts = $(".hearts");
          if (hearts) { hearts.textContent = "❤️ " + s.hearts; hearts.classList.add("lost"); }
          G.crack(HEARTS - s.hearts, HEARTS);
        }
        if (s.phase === "main") { s.missed.push(t); s.i++; }
        else { s.tasks.splice(s.i, 1); s.tasks.push(t); }
      }
      C.save();
      document.querySelectorAll("#area button, #area input").forEach(x => x.disabled = true);
      $("#skip-row").hidden = true;
      $("#fb").innerHTML = feedback(item, f, ok, gaveUp, answer, your);
      if ($("#fb [data-say]")) on("#fb [data-say]", b => C.speak(b.dataset.say));
      $("#next").onclick = () => play(level);
      $("#next").focus();
      $("#next").scrollIntoView({ block: "nearest" });
    };

    $("#skip").onclick = () => answered(false, true);
    if ($("#play")) $("#play").onclick = say;
    if ($("#slow")) $("#slow").onclick = () => C.speak(item.en, 0.6);
    if (f === "hear" || f.startsWith("listen")) say();

    if (choices) on("[data-c]", b => {
      const picked = choices[Number(b.dataset.c)];
      document.querySelectorAll("[data-c]").forEach(x => { if (choices[Number(x.dataset.c)] === correct) x.classList.add("right"); });
      if (picked !== correct) b.classList.add("wrong");
      answered(picked === correct, false, picked);
    });
    else if (building) {
      const words = tokens(item.en);
      const extra = level.c === 2 ? some(tokens(ITEMS[some(talk, 1)[0]].en), 2) : [];
      const bank = shuffle([...words, ...extra]);
      const chosen = [];
      const draw = () => {
        $("#slots").innerHTML = chosen.map((i, k) => `<button data-out="${k}">${esc(bank[i])}</button>`).join("");
        $("#bank").innerHTML = bank.map((w, i) => `<button data-in="${i}" ${chosen.includes(i) ? "disabled" : ""}>${esc(w)}</button>`).join("");
        on("[data-in]", b => { chosen.push(Number(b.dataset.in)); draw(); });
        on("[data-out]", b => { chosen.splice(Number(b.dataset.out), 1); draw(); });
      };
      draw();
      $("#check").onclick = () => {
        if (!chosen.length) return;
        const mine = chosen.map(i => bank[i]).join(" ");
        answered(C.normalize(mine) === C.normalize(words.join(" ")), false, mine);
      };
    } else if (f === "say") {
      const status = m => { const el = $("#status"); if (el) el.textContent = m; };
      $("#mic").onclick = () => C.listen(text => {
        const score = C.compare(item.en, text).score;
        if (score >= 0.6) answered(true); else status(`Слышу: «${text}». Ещё раз!`);
      }, status);
      $("#said").onclick = () => answered(true);
    } else {
      const input = $("#ans");
      const go = () => { if (input.value.trim()) answered(check(input.value), false, input.value); };
      $("#check").onclick = go;
      onEnter(input, go);
      input.focus();
    }
  }

  // Где именно ошибка: твой вариант рядом с правильным и причина по-русски.
  function mistake(item, f, answer, your) {
    // в выборе из вариантов верный и неверный уже видны по цвету
    if (!your || f === "g-choice") return "";
    const right = item.kind === "gram" ? answer : item.en;
    let notes = [], marked = esc(right);
    if (f === "pick-ru" || f === "hear" || f === "pick-en") {
      const field = f === "pick-en" ? "en" : "ru", back = field === "en" ? "ru" : "en";
      const wrong = Object.values(ITEMS).find(x => x.kind === item.kind && x[field] === your);
      if (wrong) notes = [`«${your}» — это «${wrong[back]}», а нужно было «${item[back]}».`];
      marked = esc(answer);
    } else if (item.kind === "word" || (item.kind === "gram" && !right.includes(" "))) {
      // буквы подсвечиваем только при опечатке: если слово совсем другое, это лишь путает
      const letters = C.letters(right, your);
      if (letters.filter(x => x.ok).length * 2 > letters.length) {
        marked = letters.map(x => x.ok ? esc(x.letter) : `<mark>${esc(x.letter)}</mark>`).join("").replace(/<\/mark><mark>/g, "");
        notes = [C.explain(right, your)[0] || "Проверь буквы."];
      }
    } else {
      marked = C.compare(right, your).marks.map(x => x.ok ? esc(x.word) : `<mark>${esc(x.word)}</mark>`).join(" ");
      notes = C.explain(right, your);
    }
    return `<div class="compare"><div><small>Твой ответ</small><s>${esc(your)}</s></div><div><small>Правильно</small><b>${marked}</b></div></div>
      ${notes.length ? `<ul class="why-list">${notes.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;
  }

  // Разбор: что правильно, что это значит и как это решается.
  // Разбор грамматики: готовое предложение, перевод, «почему» и нужная часть правила.
  function gramFeedback(item, f, ok, gaveUp, answer, your) {
    const e = item.e, lesson = item.lesson, rule = lesson.ruleFor[lesson.ex.indexOf(e)];
    const full = C.filled(e[0], answer);
    const spoken = full ? new DOMParser().parseFromString(full, "text/html").body.textContent : answer;
    return `<div class="verdict ${ok ? "good" : "bad"}"><strong>${ok ? "Верно! 🎉" : gaveUp ? "Смотри, как надо 👇" : "Почти! Вот так 👇"}</strong>
      <div class="filled">${full || `<mark>${esc(answer)}</mark>`} <button data-say="${esc(spoken)}">🔊</button></div>
      ${RU[e[0]] ? `<span class="ru">${esc(RU[e[0]])}</span>` : ""}
      ${ok ? "" : mistake(item, f, answer, your)}
      ${ok ? "" : `<div class="how"><b class="why-title">💡 Почему так</b><p>${esc(e[Array.isArray(e[1]) ? 3 : 2])}</p>
        <div class="chips">${lesson.rules.map((r, i) => `<span class="${i === rule ? "on" : ""}"><i>${esc(r[0])}</i> ${esc(r[1])}</span>`).join("")}</div></div>`}
      <button class="primary" id="next">Дальше →</button></div>`;
  }

  function feedback(item, f, ok, gaveUp, answer, your) {
    if (item.kind === "gram") return gramFeedback(item, f, ok, gaveUp, answer, your);
    let main = answer, translation = "", how = "";
    if (item.kind === "word") {
      main = `${item.en} = ${item.ru}`;
      how = item.ex ? `Пример: <button data-say="${esc(item.ex)}">${esc(item.ex)} 🔊</button><span class="ru">${esc(item.exRu || "")}</span>` : "";
    } else {
      main = item.en;
      translation = item.ru;
      how = item.full ? `Полностью: ${esc(item.full)}`
        : /\?$/.test(item.en) ? "Вопрос: сначала помощник (do, is, can…), потом кто, потом действие."
        : "Порядок: кто → что делает → остальное.";
    }
    return `<div class="verdict ${ok ? "good" : "bad"}"><strong>${ok ? "Верно! 🎉" : gaveUp ? "Смотри, как надо 👇" : "Почти! Вот так 👇"}</strong>
      ${ok ? `<div class="answer">${esc(main)}</div>` : `<div class="answer">${esc(main)} <button data-say="${esc(item.en)}">🔊</button></div>`}
      ${translation ? `<span class="ru">${esc(translation)}</span>` : ""}
      ${ok ? "" : mistake(item, f, answer, your)}
      ${ok || !how ? "" : `<div class="how">${how}</div>`}
      <button class="primary" id="next">Дальше →</button></div>`;
  }

  /* ---------- Карта ---------- */
  function map() {
    const next = nextIndex(), passed = Object.keys(state().stars).length;
    const stop = ([l, i]) => {
      const stars = state().stars[l.id], free = !stars && skipped(l), open = !!stars || i === next || free;
      return { href: open ? "#course/" + l.id : "", icon: l.art, title: `Уровень ${i + 1}`, sub: stars ? "★".repeat(Number(stars)) : l.title, state: stars ? "won" : i === next ? "now" : free ? "open" : "locked" };
    };
    const chapters = [];
    CIRCLES.forEach(([name, art], c) => {
      const mine = LEVELS.map((l, i) => [l, i]).filter(([l]) => l.c === c);
      for (let k = 0; k * 12 < mine.length; k++) chapters.push({ name: `${art} ${name} · глава ${k + 1}`, list: mine.slice(k * 12, k * 12 + 12) });
    });
    const errors = (state().errors || []).filter(x => ITEMS[x.id]).length;
    render(`<div class="course-hero"><div><p class="eyebrow">Курс</p><h1>Уровень ${next + 1}<i> / ${LEVELS.length}</i></h1>
        <p>${esc(LEVELS[next].title)}</p><div class="bar big"><i style="width:${passed / LEVELS.length * 100}%"></i></div></div>
        <a class="btn primary play" href="#course/${LEVELS[next].id}">▶ ${state().session && state().session.id === LEVELS[next].id ? "Продолжить" : "Играть"}</a></div>
      <div class="card start-pick"><b>🚩 С какого уровня начать?</b>
        <div class="start-row">${CEFR.map(([id, name]) => `<button data-from="${id}" class="${id === from() ? "primary" : ""}" aria-pressed="${id === from()}"><b>${id}</b><span>${name}</span></button>`).join("")}</div>
        <small class="muted">Уровни ниже остаются открытыми. ${C.state.level ? `По тесту у тебя ${esc(C.state.level)}.` : `Не знаешь свой? <a href="#test">Пройди тест</a>.`}</small></div>
      ${errors ? `<div class="action"><i>🛠️</i><div><b>Мои ошибки: ${errors}</b><span>Разбери и исправь</span></div><a class="btn primary" href="#course/errors">Исправить</a></div>` : ""}
      ${chapters.map(ch => {
        const here = ch.list.some(([, i]) => i === next), done = ch.list.filter(([l]) => state().stars[l.id]).length;
        return `<details class="card chapter" ${here ? "open" : ""}><summary>${ch.name} <span class="muted small">${done}/${ch.list.length}</span></summary>${G.road(ch.list.map(stop))}</details>`;
      }).join("")}`);
    on("[data-from]", b => { state().from = b.dataset.from; C.save(); map(); });
  }

  const isDue = x => !x.due || x.due <= C.day();
  const FIXER = { id: "errors", c: 1, kind: "errors", title: "Работа над ошибками" };

  function course(sub) {
    if (sub === "errors") {
      const list = (state().errors || []).filter(x => ITEMS[x.id]);
      if (!list.length) return map();
      // свежий набор из накопленных ошибок в другой форме
      if (!state().session || state().session.id !== "errors") {
        const ripe = list.filter(isDue);
        state().session = { id: "errors", tasks: (ripe.length ? ripe : list).slice(-12).map(x => other(x)), i: 0, phase: "fix", missed: [], mistakes: 0 };
        C.save();
      }
      return play(FIXER);
    }
    const i = LEVELS.findIndex(l => l.id === sub);
    if (i < 0 || (i > nextIndex() && !state().stars[sub])) return map();
    start(LEVELS[i]);
  }
  course.next = () => { const i = nextIndex(); return { n: i + 1, total: LEVELS.length, id: LEVELS[i].id, title: LEVELS[i].title, going: !!state().session && state().session.id === LEVELS[i].id }; };
  course.due = () => (state().errors || []).filter(x => ITEMS[x.id] && isDue(x)).length;
  // для самопроверки
  course.levels = LEVELS;
  // список уровней для внешнего отчёта, который читает это же хранилище браузера
  try { localStorage.setItem("my-english-levels", JSON.stringify(LEVELS.map(l => [l.id, l.title]))); } catch (e) { console.warn(e); }
  course.items = ITEMS;
  return course;
};
