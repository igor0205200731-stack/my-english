(() => {
  const C = window.Core;
  const G = window.Game;
  const app = document.getElementById("app");
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const $ = (sel, root = app) => root.querySelector(sel);
  const badge = l => `<span class="badge">${l}</span>`;
  const on = (sel, fn) => app.querySelectorAll(sel).forEach(el => el.addEventListener("click", () => fn(el)));
  const onEnter = (el, fn) => el.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); fn(); } });
  const render = html => { app.innerHTML = html; window.scrollTo(0, 0); };
  const diffHtml = marks => `<div class="diff">${marks.map(m => `<span class="${m.ok ? "ok" : "no"}">${esc(m.word)}</span>`).join("")}</div>`;

  const ART = {
    basics: "👋", family: "👨‍👩‍👧", daily: "⏰", food: "🍔", travel: "✈️", work: "💼", talk: "💬", teaching: "🎓", phrasal: "🧩", connect: "🔗", own: "⭐",
    be: "🙋", articles: "🔤", ps: "🔁", there: "📍", pc: "⏳", past: "⏪", future: "🔮", compare: "⚖️", modals: "💪", pp: "🏅", cond1: "🌧️", gerund: "🎨", passive: "🏗️", reported: "📣", cond3: "💭",
    A1: "🐣", A2: "🚶", B1: "🏃", B2: "🚀",
    meet: "🤝", cafe: "☕", street: "🗺️", doctor: "🩺", job: "👔", lesson: "📚", opinion: "💡",
    r1: "🌅", r2: "🍞", r3: "🎯", r4: "🎓"
  };
  const SHORT = { be: "am · is · are", articles: "a · an · the", ps: "Привычки", there: "There is", pc: "Прямо сейчас", past: "Прошлое", future: "Будущее", compare: "Сравнения", modals: "can · must", pp: "Мой опыт", cond1: "Если…", gerund: "-ing или to", passive: "Пассив", reported: "Он сказал…", cond3: "Если бы…" };

  const tr = s => RU[s] ? `<span class="ru">${esc(RU[s])}</span>` : "";

  // Крупная плитка выбора: картинка, пара слов, прогресс.
  const pick = ({ href, art, level, title, note = "", part, won }) =>
    `<a class="pick ${won ? "won" : ""}" href="${href}"><em>${level}</em><i>${won ? "🏆" : art}</i><h3>${title}</h3>${part === undefined ? "" : `<div class="bar"><i style="width:${part}%"></i></div>`}<span>${note}</span></a>`;

  // Кнопки с вариантами ответа (используются в тесте, грамматике и чтении).
  function choices(box, options, correct, done) {
    const order = shuffle(options.map((_, i) => i));
    box.innerHTML = order.map(i => `<button data-i="${i}">${esc(options[i])}</button>`).join("");
    box.querySelectorAll("button").forEach(b => b.onclick = () => {
      const picked = Number(b.dataset.i);
      box.querySelectorAll("button").forEach(x => { x.disabled = true; if (Number(x.dataset.i) === correct) x.classList.add("right"); });
      if (picked !== correct) b.classList.add("wrong");
      done(picked === correct);
    });
  }

  /* ---------- Главная ---------- */
  // ближайшая круглая цель, чтобы кольцо было видно с первых шагов
  const goalFor = (value, total) => Math.min(total, [5, 10, 25, 50, 100, 200, 350, 500, 750, 1000, 2000, 5000].find(x => x > value) || total);

  function progressHtml() {
    const s = C.state;
    const learned = Object.values(s.cards).filter(c => c.box >= 3).length;
    const items = [
      ["#course", "🏆", "Курс", Object.keys(s.course.stars).length, course.next().total, "amber"],
      ["#games", "🎮", "Игры", Object.values(s.games.levels || {}).reduce((n, g) => n + Object.keys(g).length, 0), 10000, "violet"],
      ["#words", "🔤", "Слова", learned, C.allWords().length, "cyan"],
      ["#video", "🎬", "Видео", VIDEOS.filter(v => s.watched[v.id] || (s.notes[v.id] && s.notes[v.id].done)).length, VIDEOS.length, "pink"],
      ["#phone", "📱", "Переписка", Object.keys(s.phone.done).length, PHONE.length, "coral"],
      ["#business", "💰", "Квест", QUEST.filter(q => q.tasks.every((_, i) => s.biz.tasks[q.id + i]) && s.biz.quiz[q.id]).length, QUEST.length, "green"]
    ];
    const days = Array.from({ length: 14 }, (_, k) => {
      const offset = k - 13;
      return { xp: (s.days[C.day(offset)] || {}).xp || 0, label: Number(C.day(offset).slice(8)), today: !offset };
    });
    const top = Math.max(100, ...days.map(d => d.xp));
    const active = days.filter(d => d.xp).length;
    return `<section class="progress">
      <h2>📊 Мой прогресс</h2>
      <div class="totals">
        <div style="--c:var(--amber)"><i>🔥</i><b>${C.streak()}</b>дней подряд</div>
        <div style="--c:var(--violet)"><i>⭐</i><b>${s.xp || 0}</b>всего XP</div>
        <div style="--c:var(--cyan)"><i>🧠</i><b>${learned}</b>слов в памяти</div>
        <a href="#test" style="--c:var(--green)"><i>🎯</i><b>${s.level || "?"}</b>${s.level ? "уровень по тесту" : "пройти тест"}</a>
      </div>
      <div class="areas">${items.map(([href, art, name, done, total, color]) => {
        const goal = goalFor(done, total);
        return `<a href="${href}" style="--tint:var(--${color})"><span class="orbit" style="--p:${Math.min(100, done / goal * 100)}"><span>${art}</span></span><b>${name}</b><em>${done}<small> / ${goal}</small></em><span class="muted">всего ${total}</span></a>`;
      }).join("")}</div>
      <div class="card activity"><h3>Занятия за 2 недели</h3>
        <div class="columns">${days.map(d => `<div class="${d.today ? "today" : ""}" title="${d.xp} XP"><span>${d.xp || ""}</span><i style="height:${d.xp ? Math.max(8, d.xp / top * 100) : 3}%" class="${d.xp >= 100 ? "full" : d.xp ? "some" : ""}"></i><small>${d.label}</small></div>`).join("")}</div>
        <p class="muted small center">${active ? `Дней с занятиями: ${active} из 14. ${days[13].xp ? "Сегодня уже в деле 💪" : "Сегодня ещё не поздно!"}` : "Здесь появятся столбики. Первый — сегодня!"}</p></div>
    </section>`;
  }

  const icon = page => document.querySelector(`#nav a[href="#${page}"] svg`).outerHTML;

  // Мои 15 минут: три коротких шага по порядку.
  function todaySteps() {
    const t = C.today();
    return [
      ["🔤", "Слова", "5 минут: повтори и выучи новые", "#words", (t.words || 0) > 0],
      ["🎬", "Видео или песня", "5 минут: посмотри и отметь", "#video", (t.videos || 0) > 0],
      ["✍️", "Пара своих фраз", "5 минут: напиши про свой день", "#today", (t.phrases || 0) > 0]
    ];
  }
  function todayHtml() {
    const done = todaySteps().filter(s => s[4]).length;
    const due = course.due();
    return `<a class="today-btn" href="#today"><i>⏱</i><span><b>Мои 15 минут сегодня</b><small>${done === 3 ? "Всё сделано. Ты красавчик!" : `Сделано ${done} из 3 шагов`}</small></span><em>${done === 3 ? "✅" : "▶"}</em></a>
      ${due ? `<a class="today-btn repeat" href="#course/errors"><i>🔁</i><span><b>Пора повторить ошибки: ${due}</b><small>Через день они запоминаются крепче</small></span><em>▶</em></a>` : ""}`;
  }
  function today() {
    const steps = todaySteps(), next = steps.findIndex(s => !s[4]);
    render(`<a class="back" href="#home">← Сегодня</a><h1>⏱ Мои 15 минут</h1>
      ${next < 0 ? `<div class="card center"><img class="mascot" src="${window.Shop.src()}" alt=""><h2>Всё на сегодня! 🎉</h2><p class="muted">Завтра приходи снова: серия любит постоянство.</p></div>` : ""}
      ${steps.map(([art, name, about, href, ok], i) => `<div class="card today-step ${ok ? "ok" : i === next ? "next" : ""}"><i>${ok ? "✅" : art}</i><div><b>${i + 1}. ${name}</b><span>${about}</span></div>${href === "#today" ? "" : `<a class="btn ${i === next ? "primary" : ""}" href="${href}">${ok ? "Ещё" : "Начать"}</a>`}</div>`).join("")}
      <div class="card"><h3>✍️ Напиши 2–3 фразы про свой день</h3>
        <textarea id="mine" rows="3" placeholder="Today I … I want to …"></textarea>
        <div class="row"><button class="primary" id="mine-check">Проверить и засчитать</button></div><div id="mine-report"></div></div>`);
    $("#mine-check").onclick = () => {
      const text = $("#mine").value, words = C.realWords(text).length;
      if (words < 6) return void ($("#mine-report").innerHTML = `<div class="note wrong-box">Мало слов — напиши хотя бы две фразы. Разных английских слов: ${words} из 6.</div>`);
      if (!C.today().phrases) { C.track("phrases"); G.award(20, "свои фразы"); }
      C.note("phrase", text);
      $("#mine-report").innerHTML = C.report([["Твои фразы", text]], 12);
    };
  }

  function report() {
    render(window.Report.html());
  }

  function shop() {
    render(`<h1>🐧 Мой пингвин</h1>${window.Shop.html()}`);
  }

  function home() {
    const s = C.state, t = C.today();
    const due = C.dueWords().length;
    const learned = Object.values(s.cards).filter(c => c.box >= 3).length;
    const lessons = GRAMMAR.filter(g => s.grammar[g.id] >= 80).length;
    const nextLesson = nextGrammar();
    const wordGoal = due === 0 && (C.newLeft() === 0 || C.freshWords().length === 0);
    const plan = [
      ["words", "Слова", due ? "#words/review" : "#words", due ? `Повторить: ${due}` : `Новых на сегодня: ${C.newLeft()}`, wordGoal],
      ["grammar", "Грамматика", nextLesson ? "#grammar/" + nextLesson.id : "#grammar", nextLesson ? nextLesson.title : "Все уроки пройдены", t.grammar >= 1],
      ["listening", "Аудирование", "#listening", `Диктант: ${Math.min(t.listening, 5)} из 5 фраз`, t.listening >= 5],
      ["speaking", "Разговор", "#speaking", "Пройти один диалог вслух", t.speaking >= 1]
    ];
    const todo = plan.find(p => !p[4]);
    const doneCount = plan.filter(p => p[4]).length;

    const level = currentLevel();
    const list = checks(level);
    const pct = Math.floor(list.reduce((n, c) => n + Math.min(1, c.done / c.total), 0) / list.length * 100);

    render(`
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow">${new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Moscow" })}</p>
          <h1>${doneCount === plan.length ? "План выполнен!" : "Английский без границ"}</h1>
          <p class="goal">${esc(s.goal)}</p>
          <a class="btn primary play" href="#course/${course.next().id}">▶ ${course.next().going ? "Продолжить" : "Играть"} · уровень ${course.next().n}</a>
          ${s.level ? "" : `<a class="btn glass" href="#test">Тест уровня</a>`}
        </div>
        <div class="ring">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="val" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${pct} 100" ${pct ? "" : `style="display:none"`}/></svg>
          <div><b>${pct}%</b>ступени ${level}</div>
        </div>
      </section>
      <div class="trail">${LEVELS.map(l => `<a href="#path/${l}" class="${passed(l) ? "passed" : l === level ? "now" : ""}"><i>${passed(l) ? "✓" : l}</i>${l === level ? "ты здесь" : { A1: "основы", A2: "общение", B1: "разговор", B2: "уроки", C1: "свобода" }[l]}</a>`).join("")}</div>
      ${window.Report.card()}
      ${window.Shop.card()}
      ${todayHtml()}
      ${G.weekHtml()}
      ${progressHtml()}
      <div class="doors"><a href="#video"><i>🎬</i><b>Видео</b><span>смотри и пиши</span></a><a href="#games"><i>🎮</i><b>Игры</b><span>11 штук</span></a></div>
      ${G.dailyHtml()}
      <h2>Задания на сегодня · ${doneCount} из ${plan.length}</h2>
      <div class="quests">${plan.map(([page, name, href, text, ok]) => `<a class="card" href="${href}" style="--tint:var(--${{ words: "violet", grammar: "amber", listening: "cyan", speaking: "coral" }[page]})"><span class="ico">${icon(page)}</span><span><h3>${name}</h3><span class="${ok ? "done" : "muted"}">${esc(text)}</span></span>${ok ? `<span class="tick">✓</span>` : ""}</a>`).join("")}</div>
      <h2>✈️ Ради чего</h2>
      <div class="card">
        <div class="dream"><img src="img/window.svg" alt="Окно самолёта с облаками">
          <div><blockquote>${esc(s.goal)}</blockquote>
            <p class="muted">Навык приносит деньги. Английский открывает мир.</p>
            <a class="btn" href="#settings">📷 Мои фото мечты</a></div></div>
        ${photos().length ? `<div class="photos">${photos().map(p => `<figure><img src="${p}" alt="Моё фото мечты"></figure>`).join("")}</div>` : ""}
      </div>
      ${G.badgesHtml()}
      <div class="tips">
        <div><i>⏱️</i><b>30 мин</b>каждый день</div>
        <div><i>🗣️</i><b>Вслух</b>всегда</div>
        <div><i>🎬</i><b>20 мин</b>видео в день</div>
        <div><i>🤝</i><b>Живое</b>общение с A2</div>
      </div>
      <p class="muted small center">До уверенного B2 обычно 1,5–3 года. Главное — не бросать.</p>`);
  }

  /* ---------- Маршрут ---------- */
  // Измеримые условия перехода: считаются по тому, что реально сделано на платформе.
  function checks(level) {
    const s = C.state, list = [];
    const add = (icon, title, name, done, total, href) => { if (total) list.push({ icon, title, name, done, total, href, ok: done >= total }); };
    const lessons = GRAMMAR.filter(g => g.level === level);
    add("grammar", "Грамматика", "уроки на 80%", lessons.filter(g => s.grammar[g.id] >= 80).length, lessons.length, "#grammar");
    const topics = WORD_TOPICS.filter(t => t.level === level).map(t => t.id);
    const words = C.allWords().filter(w => topics.includes(w.topic));
    add("words", "Слова", "закрепи в памяти", words.filter(w => s.cards[w.en] && s.cards[w.en].box >= 3).length, Math.ceil(words.length * 0.8), "#words");
    if (DICTATION[level]) {
      const scores = s.dictation[level] || [];
      add("listening", "Уши", "фраз без ошибок", scores.filter(x => x >= 0.8).length, 8, "#listening/" + level);
    }
    const dialogs = DIALOGS.filter(d => d.level === level);
    add("speaking", "Диалоги", "поговори вслух", dialogs.filter(d => s.dialogs[d.id]).length, dialogs.length, "#speaking");
    const texts = READINGS.filter(r => r.level === level);
    add("reading", "Чтение", "прочитай тексты", texts.filter(r => s.reading[r.id]).length, texts.length, "#reading");
    const can = PATH.find(p => p.level === level).can;
    add("power", "Суперсилы", "отметь ниже", can.filter((_, i) => s.can[level + i]).length, can.length);
    return list;
  }
  const passed = level => checks(level).every(c => c.ok);
  const currentLevel = () => LEVELS.find(l => !passed(l)) || "C1";

  const COLORS = { words: "violet", grammar: "amber", listening: "cyan", speaking: "coral", reading: "green", teach: "pink", video: "coral", talk: "green", power: "amber" };
  const EMOJI = { video: "🎬", talk: "🗣️", power: "⚡" };
  const picture = key => EMOJI[key] ? `<span class="emoji">${EMOJI[key]}</span>` : icon(key);
  const tint = key => `style="--tint:var(--${COLORS[key]})"`;

  function path(sub) {
    const s = C.state, t = C.today();
    const level = LEVELS.includes(sub) ? sub : currentLevel();
    const p = PATH.find(x => x.level === level);
    const list = checks(level);
    const pct = Math.floor(list.reduce((n, c) => n + Math.min(1, c.done / c.total), 0) / list.length * 100);
    const left = list.filter(c => !c.ok).length;
    const next = LEVELS[LEVELS.indexOf(level) + 1];
    const last = s.tests[s.tests.length - 1];
    const retest = !last || last.date <= C.day(-30);
    const topic = MONTHLY_TOPICS[s.records.length % MONTHLY_TOPICS.length];
    const recordDue = !s.records.length || s.records[s.records.length - 1] <= C.day(-30);

    // задания, которые платформа засчитывает сама
    const auto = { words: t.words >= 10, grammar: t.grammar >= 1, listening: t.listening >= 5, speaking: t.speaking >= 1 };
    const daily = p.day.map(([key, num, text], i) => {
      const inside = key in auto;
      const done = inside ? auto[key] : !!t[`x${level}${i}`];
      const body = `<span class="ico">${picture(key)}</span><b>${num}</b><span>${text}</span><em>${done ? "✓ сделано" : inside ? "начать →" : "отметить"}</em>`;
      return inside ? `<a class="tile ${done ? "done-tile" : ""}" href="#${key}" ${tint(key)}>${body}</a>`
        : `<button class="tile ${done ? "done-tile" : ""}" data-mark="x${level}${i}" ${tint(key)}>${body}</button>`;
    }).join("");

    const quests = list.map(c => {
      const part = Math.min(100, c.done / c.total * 100);
      const body = `<span class="orbit" style="--p:${part}"><span>${c.ok ? "🏆" : picture(c.icon)}</span></span>
        <h3>${c.title}</h3><span class="muted small">${c.name}</span><b class="count">${Math.min(c.done, c.total)}<i>/${c.total}</i></b>`;
      return `<a class="quest ${c.ok ? "won" : ""}" href="${c.href || "#path/" + level}" ${tint(c.icon)} ${c.href ? "" : "data-powers"}>${body}</a>`;
    }).join("");

    render(`
      <section class="summit">
        <svg viewBox="0 0 600 240" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
          <path d="M150 240 L330 96 L370 128 L455 34 L600 176 V240Z" fill="#cfe6fb"/>
          <path d="M455 34 L421 72 L440 66 L455 80 L472 64 L492 71Z M330 96 L307 115 L328 110 L340 120 L352 113Z" fill="#fff"/>
          <path d="M0 240 C150 190 300 236 600 196 V240Z" fill="#fff"/>
          <path id="trail" d="M190 224 C300 206 260 166 350 158 C430 150 370 98 455 34" pathLength="100" fill="none" stroke="#0a4a9e" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 4"/>
          <path d="M455 34 V4 L488 13 L455 23" fill="#ffab2b" stroke="#ffab2b" stroke-width="3" stroke-linejoin="round"/>
          <g id="climber"><circle r="15" fill="#ffd84d" stroke="#fff" stroke-width="5"/></g>
        </svg>
        <div>
          <p class="eyebrow">${level} · ${p.title}</p>
          <h1>${left ? (next ? "Покори " + next : "Вершина") : "Покорено! 🏆"}</h1>
          <p class="big">${pct}<i>%</i></p>
          <p>${left ? `Осталось испытаний: <b>${left}</b>` : "Иди на следующую вершину"}</p>
        </div>
      </section>
      <div class="levels">${LEVELS.map(l => `<a class="${l === level ? "on" : ""} ${passed(l) ? "passed" : ""}" href="#path/${l}">${passed(l) ? "✓ " : ""}${l}</a>`).join("")}</div>
      <h2>🔥 Сегодня</h2>
      <div class="tiles">${daily}</div>
      <h2>🏔️ Испытания</h2>
      <div class="challenges">${quests}</div>
      ${level === "C1" ? `<p class="muted small">Для C1 одной платформы мало: нужны материалы для носителей и живые ученики.</p>` : ""}
      <h2 id="powers">⚡ Я уже могу</h2>
      <div class="powers">${p.can.map((c, i) => `<button class="${s.can[level + i] ? "got" : ""}" data-can="${level + i}" aria-pressed="${!!s.can[level + i]}"><i>${s.can[level + i] ? "⭐" : "☆"}</i>${esc(c)}</button>`).join("")}</div>
      <h2>📈 Мой рост</h2>
      <div class="grid">
        <a class="card growth" href="#test" style="--tint:var(--violet)"><span class="giant">🎯</span><h3>Тест уровня</h3>
          ${s.tests.length ? `<div class="chart">${s.tests.slice(-6).map(x => `<span><i style="height:${Number(x.score) / Number(x.total) * 100}%"></i>${Number(x.score)}</span>`).join("")}</div>` : ""}
          <b class="${retest ? "due" : "muted"}">${retest ? "Пора пройти!" : "Следующий через месяц"}</b></a>
        <div class="card growth" style="--tint:var(--coral)"><span class="giant">🎙️</span><h3>Голос за месяц</h3>
          <p class="topic">${esc(topic)}</p><p class="ru">${esc(MONTHLY_RU[MONTHLY_TOPICS.indexOf(topic)])}</p><p class="muted small">Скажи 1 минуту на телефон и сравни с прошлой записью.</p>
          <button class="${recordDue ? "primary" : ""}" id="rec">Записано · ${s.records.length}</button></div>
      </div>`);

    // ставим метку на тропе
    const trail = $("#trail"), at = trail.getPointAtLength(trail.getTotalLength() * pct / 100);
    $("#climber").setAttribute("transform", `translate(${at.x} ${at.y})`);
    // перерисовываем без прыжка в начало страницы
    const again = () => { const y = scrollY; path(level); scrollTo({ top: y, behavior: "instant" }); G.refresh(); };
    on("[data-can]", el => {
      const key = el.dataset.can;
      s.can[key] = !s.can[key];
      C.save();
      if (s.can[key]) G.sound([659, 988]);
      again();
    });
    on("[data-mark]", el => {
      const key = el.dataset.mark;
      if (t[key]) return;
      G.daily(key, 10, "задание дня");
      again();
    });
    app.querySelectorAll("[data-powers]").forEach(el => el.onclick = e => { e.preventDefault(); $("#powers").scrollIntoView(); });
    $("#rec").onclick = () => { s.records.push(C.day()); C.save(); G.daily("recordXp", 30, "запись сделана"); again(); };
  }

  /* ---------- Тест уровня ---------- */
  function test() {
    const items = LEVELS.flatMap(l => PLACEMENT[l].map(q => ({ level: l, q })));
    const score = Object.fromEntries(LEVELS.map(l => [l, 0]));
    const saved = C.state.resume.test;
    let i = saved ? saved.i : 0;
    if (saved) Object.assign(score, saved.score);
    const keep = () => { C.state.resume.test = { i, score }; C.save(); };
    const step = () => {
      if (i >= items.length) return result();
      const { level, q } = items[i];
      render(`<h1>Тест уровня</h1><p class="muted">${i + 1} / ${items.length} · не угадывай ${i ? `<button id="restart">↺ Сначала</button>` : ""}</p>
        <div class="bar"><i style="width:${i / items.length * 100}%"></i></div>
        <div class="card"><h3>${esc(q[0])}</h3><div class="options"></div><div class="row"><button id="skip">Не знаю</button></div></div>`);
      choices($(".options"), q[1], q[2], ok => {
        if (ok) score[level]++;
        $("#skip").disabled = true;
        const at = ++i;
        keep();
        setTimeout(() => { if (location.hash === "#test" && i === at) step(); }, 350);
      });
      $("#skip").onclick = () => { i++; keep(); step(); };
      if ($("#restart")) $("#restart").onclick = () => { delete C.state.resume.test; C.save(); test(); };
    };
    const result = () => {
      let level = "A0";
      for (const l of LEVELS) { if (score[l] >= 4) level = l; else break; }
      C.state.level = level;
      delete C.state.resume.test;
      G.party();
      G.daily("testXp", 20, "тест пройден");
      C.state.tests.push({ date: C.day(), level, score: LEVELS.reduce((n, l) => n + score[l], 0), total: items.length });
      C.save();
      render(`<div class="card flash"><p class="muted">Твой уровень</p><div class="word">${level}</div></div>
        <div class="card levels-score">${LEVELS.map(l => `<div><b>${l}</b><div class="bar"><i style="width:${score[l] / 6 * 100}%"></i></div><span>${score[l]}/6</span></div>`).join("")}</div>
        <p class="muted small center">Это только грамматика и слова, без речи и слуха.</p>
        <div class="row center"><a class="btn primary" href="#home">Начать заниматься →</a></div>`);
    };
    step();
  }

  /* ---------- Слова ---------- */
  function words(sub) {
    if (sub === "review") return study(C.dueWords(), "Повторение");
    if (sub) return study(C.freshWords(sub).slice(0, C.newLeft()), "Новые слова", sub);
    const due = C.dueWords().length, all = C.allWords();
    const topics = [...WORD_TOPICS, { id: "own", level: "Моё", title: "Мои слова" }];
    render(`<h1>Слова</h1>
      <div class="action"><i>🔁</i><div><b>${due ? due + " слов ждут" : "Всё повторено"}</b><span>Новых сегодня: ${C.newLeft()}</span></div>${due ? `<a class="btn primary" href="#words/review">Повторить</a>` : ""}</div>
      <div class="picks">${topics.map(t => {
        const list = all.filter(w => w.topic === t.id), started = list.filter(w => C.state.cards[w.en]).length;
        return pick({ href: "#words/" + t.id, art: ART[t.id] || t.art || "⭐", level: t.level, title: t.title, note: `${started}/${list.length}`, part: list.length ? started / list.length * 100 : 0, won: list.length && started === list.length });
      }).join("")}</div>
      <details class="card"><summary>➕ Своё слово</summary>
        <input id="en" placeholder="По-английски" aria-label="По-английски">
        <input id="ru" placeholder="Перевод" aria-label="Перевод">
        <input id="ex" placeholder="Пример (не обязательно)" aria-label="Пример">
        <div class="row"><button class="primary" id="add">Добавить</button><span id="msg" class="muted"></span></div>
      </details>`);
    $("#add").onclick = () => {
      const msg = addWord($("#en").value, $("#ru").value, $("#ex").value);
      if (msg) $("#msg").textContent = msg; else route();
    };
  }

  function addWord(en, ru, ex = "") {
    en = en.trim(); ru = ru.trim();
    if (!en || !ru) return "Заполни слово и перевод.";
    if (C.allWords().some(w => w.en.toLowerCase() === en.toLowerCase())) return "Такое слово уже есть.";
    C.state.own.push({ en, ru, ex: ex.trim() }); C.save();
    return "";
  }

  function study(list, title, topic) {
    const queue = shuffle(list);
    const hash = location.hash;
    if (!queue.length) {
      const why = topic && !C.newLeft() ? "На сегодня всё. Возвращайся завтра!"
        : topic === "own" && !C.state.own.length ? "Сначала добавь свои слова."
        : "Здесь сейчас нечего учить.";
      return render(`<h1>${title}</h1><div class="card"><p>${why}</p><a class="btn" href="#words">К темам</a></div>`);
    }
    let count = 0;
    const next = () => {
      if (location.hash !== hash) return;
      const w = queue.shift();
      if (!w) G.party();
      if (!w) return render(`<h1>Готово 🎉</h1><div class="card"><p>Карточек пройдено: ${count}.</p><a class="btn primary" href="#words">К темам</a> <a class="btn" href="#home">К плану</a></div>`);
      const card = C.state.cards[w.en];
      const reverse = card && card.box >= 2; // знакомые слова спрашиваем с русского на английский
      render(`<h1>${title}</h1><p class="muted">Осталось: ${queue.length + 1}</p>
        <div class="card flash"><div class="word">${esc(reverse ? w.ru : w.en)}</div>
          <p class="muted">${reverse ? "Скажи по-английски" : card ? "Вспомни перевод" : "Новое слово: прочитай вслух"}</p>
          ${reverse ? "" : `<button id="say">🔊 Прослушать</button>`}
          <div class="row" style="justify-content:center"><button class="primary" id="show">Показать ответ</button></div>
          <div id="back" hidden></div></div>`);
      if (!reverse) $("#say").onclick = () => C.speak(w.en);
      $("#show").onclick = () => {
        $("#show").parentElement.hidden = true;
        const back = $("#back");
        back.hidden = false;
        back.innerHTML = `<h2>${esc(reverse ? w.en : w.ru)}</h2>
          ${w.ex ? `<p><i>${esc(w.ex)}</i> <button id="sayEx">🔊</button>${tr(w.ex)}</p>` : ""}
          ${reverse ? `<button id="say">🔊 Прослушать</button>` : ""}
          <div class="row" style="justify-content:center"><button data-g="0">Не помню</button><button data-g="1">С трудом</button><button data-g="2" class="primary">Знаю</button></div>`;
        if (w.ex) $("#sayEx").onclick = () => C.speak(w.ex);
        if (reverse) $("#say").onclick = () => C.speak(w.en);
        on("[data-g]", b => {
          const g = Number(b.dataset.g);
          C.grade(w.en, g);
          if (g) G.hit(g === 2 ? 5 : 3); else G.miss();
          count++;
          if (g === 0) queue.push(w);
          next();
        });
      };
    };
    next();
  }

  /* ---------- Грамматика ---------- */
  function nextGrammar() {
    const level = C.state.level;
    const open = GRAMMAR.filter(g => !(C.state.grammar[g.id] >= 80));
    return open.find(g => LEVELS.indexOf(g.level) >= LEVELS.indexOf(level)) || open[0];
  }

  function grammar(id) {
    const lesson = GRAMMAR.find(g => g.id === id);
    if (!lesson) {
      return render(`<h1>Грамматика</h1><div class="picks">${GRAMMAR.map(g => {
        const r = C.state.grammar[g.id];
        return pick({ href: "#grammar/" + g.id, art: ART[g.id] || g.art, level: g.level, title: SHORT[g.id] || g.title, note: r === undefined ? "начать" : r + "%", part: r || 0, won: r >= 80 });
      }).join("")}</div>`);
    }
    render(`<a class="back" href="#grammar">← Уроки</a><h1>${ART[lesson.id] || lesson.art} ${SHORT[lesson.id] || lesson.title}</h1>
      <div class="rules">${lesson.rules.map(([tag, formula, ex]) => `<div class="rule"><em>${esc(tag)}</em><b>${esc(formula)}</b><button data-say="${esc(ex)}">${esc(ex)} 🔊</button>${tr(ex)}</div>`).join("")}</div>
      <h2>🎮 Проверь себя</h2><div id="ex"></div><div id="total"></div>`);
    on("[data-say]", b => C.speak(b.dataset.say.replace(/[→…]/g, ",")));
    let answered = 0, correct = 0;
    const finish = () => {
      if (answered < lesson.ex.length) return;
      const pct = Math.round(correct / lesson.ex.length * 100);
      C.state.grammar[lesson.id] = Math.max(pct, C.state.grammar[lesson.id] || 0);
      C.track("grammar");
      C.note("grammar", `${SHORT[lesson.id] || lesson.title}: ${pct}%`);
      if (pct >= 80) { G.party(); G.award(20, "урок сдан"); }
      $("#total").innerHTML = `<div class="card ${pct >= 80 ? "right-box" : "wrong-box"}"><h3>Результат: ${correct} из ${lesson.ex.length} (${pct}%)</h3>
        <p>${pct >= 80 ? "Скажи вслух 3 своих предложения." : "Глянь правило и ещё раз!"}</p>
        <div class="row"><button id="again">Пройти ещё раз</button><a class="btn primary" href="#grammar">К урокам</a></div></div>`;
      $("#again").onclick = route;
    };
    lesson.ex.forEach((e, n) => {
      const div = document.createElement("div");
      div.className = "card";
      const isChoice = Array.isArray(e[1]);
      div.innerHTML = `<h3>${n + 1}. ${esc(e[0])}</h3>` + (isChoice ? `<div class="options"></div>` : `<input autocomplete="off" spellcheck="false" placeholder="Напиши ответ"><div class="row"><button>Проверить</button></div>`) + `<div class="fb"></div>`;
      $("#ex").append(div);
      const done = ok => {
        answered++; if (ok) { correct++; G.hit(5); } else G.miss();
        const right = isChoice ? "" : ` Ответ: <b>${esc(e[1].split("|")[0])}</b>.`;
        const full = C.filled(e[0], isChoice ? e[1][e[2]] : e[1].split("|")[0]);
        $(".fb", div).innerHTML = `<div class="note ${ok ? "right-box" : "wrong-box"}">${ok ? "Верно!" : "Не совсем." + right}${full ? `<div class="filled">${full}</div>` : " "}${tr(e[0])}<p>💡 ${esc(e[isChoice ? 3 : 2])}</p></div>`;
        finish();
      };
      if (isChoice) return choices($(".options", div), e[1], e[2], done);
      const input = $("input", div), btn = $("button", div);
      const check = () => {
        if (btn.disabled || !input.value.trim()) return;
        btn.disabled = input.disabled = true;
        done(e[1].split("|").some(a => C.normalize(a) === C.normalize(input.value)));
      };
      btn.onclick = check;
      onEnter(input, check);
    });
  }

  /* ---------- Аудирование ---------- */
  function listening(level) {
    if (!DICTATION[level]) {
      return render(`<h1>Слушай и пиши</h1>
        <div class="picks">${Object.keys(DICTATION).map(l => pick({ href: "#listening/" + l, art: ART[l] || "🦅", level: l, title: "Диктант", note: DICTATION[l].length + " фраз" })).join("")}</div>`);
    }
    const key = "l:" + level, saved = C.state.resume[key];
    const queue = saved ? saved.queue : shuffle(DICTATION[level]).slice(0, 10);
    let i = saved ? saved.i : 0;
    const next = () => {
      const phrase = queue[i];
      if (!phrase) { delete C.state.resume[key]; C.save(); }
      else { C.state.resume[key] = { queue, i }; C.save(); }
      if (!phrase) G.party();
      if (!phrase) return render(`<h1>Готово 🎉</h1><div class="card"><a class="btn primary" href="#listening">К уровням</a> <a class="btn" href="#home">К плану</a></div>`);
      render(`<a class="back" href="#listening">← Уровни</a><h1>Диктант ${level}</h1><p class="muted">Фраза ${i + 1} из ${queue.length}</p>
        <div class="card"><div class="row"><button class="primary" id="play">🔊 Слушать</button><button id="slow">🐢 Медленно</button><button id="fast">⚡ Быстро</button></div>
          <label for="ans">Напиши, что слышишь</label><input id="ans" autocomplete="off" spellcheck="false">
          <div class="row"><button id="check">Проверить</button><button class="ghost" id="idk">🤷 Не знаю</button></div><div id="fb"></div></div>`);
      $("#play").onclick = () => C.speak(phrase);
      $("#slow").onclick = () => C.speak(phrase, 0.6);
      $("#fast").onclick = () => C.speak(phrase, 1.25);
      let checked = false;
      const check = () => {
        const v = $("#ans").value;
        if (checked) { i++; return next(); }
        if (!v.trim()) return;
        checked = true;
        $("#idk").hidden = true;
        C.state.resume[key] = { queue, i: i + 1 };
        const r = C.compare(phrase, v);
        C.state.dictation[level] = [...(C.state.dictation[level] || []), r.score].slice(-10);
        C.track("listening");
        const xp = Math.round(r.score * 10);
        if (r.score >= 0.8) G.hit(xp); else { G.miss(); G.award(xp); }
        const pct = Math.round(r.score * 100);
        $("#fb").innerHTML = `<div class="result ${r.score >= 0.8 ? "good" : "bad"}">
          <div class="score" style="--p:${pct}"><span>${pct}%</span></div>
          <h3>${r.exact ? "Идеально! 🎉" : r.score >= 0.8 ? "Отлично! 👍" : "Ещё чуть-чуть 💪"}</h3>
          ${diffHtml(r.marks)}
          ${r.exact ? "" : `<div class="yours">Твой вариант: <s>${esc(v)}</s></div><ul class="why-list">${C.explain(phrase, v).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`}
          <div class="phrase"><b>${esc(phrase)}</b>${tr(phrase)}<button id="again-say">🔊 Ещё раз</button></div>
          <p class="muted small">🗣️ Повтори вслух 3 раза</p></div>`;
        $("#again-say").onclick = () => C.speak(phrase);
        $("#check").textContent = "Дальше →";
        $("#ans").focus();
      };
      // не получилось разобрать: показываем фразу, написание и перевод
      $("#idk").onclick = () => {
        if (checked) return;
        checked = true;
        C.state.resume[key] = { queue, i: i + 1 };
        C.state.dictation[level] = [...(C.state.dictation[level] || []), 0].slice(-10);
        C.save();
        G.miss();
        const words = phrase.split(" ");
        $("#idk").hidden = true;
        $("#check").textContent = "Дальше →";
        $("#fb").innerHTML = `<div class="result bad">
          <h3>Вот что там было 👇</h3>
          <div class="phrase"><b>${esc(phrase)}</b>${tr(phrase)}<div class="row center"><button id="again-say">🔊 Ещё раз</button><button id="slow-say">🐢 Медленно</button></div></div>
          <p class="muted small">Как пишется: нажми на слово, чтобы услышать его отдельно.</p>
          <div class="spell">${words.map(w => `<button data-word="${esc(w.replace(/[.,!?]/g, ""))}">${esc(w)}</button>`).join("")}</div>
          <p class="muted small">✍️ Перепиши фразу в поле выше и скажи вслух — так запомнится.</p></div>`;
        $("#again-say").onclick = () => C.speak(phrase);
        $("#slow-say").onclick = () => C.speak(phrase, 0.6);
        on("[data-word]", b => C.speak(b.dataset.word, 0.8));
        $("#ans").value = "";
        $("#ans").focus();
      };
      $("#check").onclick = check;
      onEnter($("#ans"), check);
    };
    next();
  }

  /* ---------- Разговор ---------- */
  function speaking(id) {
    const d = DIALOGS.find(x => x.id === id);
    if (!d) {
      return render(`<h1>Говори вслух</h1>
        <div class="picks">${DIALOGS.map(x => pick({ href: "#speaking/" + x.id, art: ART[x.id] || x.art, level: x.level, title: x.title, note: C.state.dialogs[x.id] ? "пройден" : "🎙 начать", won: C.state.dialogs[x.id] })).join("")}</div>`);
    }
    render(`<a class="back" href="#speaking">← Диалоги</a><h1>${badge(d.level)}${d.title}</h1>
      <p class="muted small">Проверяются только ключевые слова, не грамматика.</p>
      <div id="chat"></div><div id="panel"></div>`);
    const key = "d:" + d.id;
    let i = 0;
    const bubble = (html, me) => {
      const b = document.createElement("div");
      b.className = "bubble" + (me ? " me" : "");
      b.innerHTML = html;
      $("#chat").append(b);
    };
    const turn = () => {
      const t = d.turns[i];
      if (!t) {
        delete C.state.resume[key];
        C.state.dialogs[d.id] = true; C.track("speaking"); C.note("talk", "Диалог: " + d.title); G.party(); G.award(30, "диалог пройден");
        $("#panel").innerHTML = `<div class="card right-box"><h3>Диалог пройден 🎉</h3><p>Теперь без подсказок!</p><div class="row"><button id="again">Ещё раз</button><a class="btn primary" href="#speaking">К диалогам</a></div></div>`;
        $("#again").onclick = route;
        return;
      }
      bubble(`${esc(t.them)} <button data-say>🔊</button>${tr(t.them)}`);
      $("#chat").lastChild.querySelector("button").onclick = () => C.speak(t.them);
      C.speak(t.them);
      $("#panel").innerHTML = `<div class="card"><p>🎯 ${esc(t.hint)}</p>
        <input id="ans" autocomplete="off" placeholder="Скажи в микрофон или напиши">
        <div class="row"><button class="primary" id="mic">🎙 Сказать</button><button id="send">Ответить</button><button id="help">Образец</button></div>
        <p id="status" class="muted small"></p><div id="fb"></div></div>`;
      const status = m => { const s = $("#status"); if (s) s.textContent = m; const mic = $("#mic"); if (mic) mic.classList.toggle("live", m.startsWith("🎙")); };
      $("#mic").onclick = () => C.listen(text => { const a = $("#ans"); if (a) { a.value = text; send(); } }, status);
      $("#help").onclick = () => {
        $("#fb").innerHTML = `<div class="note"><b>${esc(t.model)}</b> <button id="sayModel">🔊</button>${tr(t.model)}</div>`;
        $("#sayModel").onclick = () => C.speak(t.model);
      };
      const send = () => {
        const v = $("#ans").value.trim();
        if (!v) return;
        if (!t.keys.every(group => group.some(k => C.hasPhrase(v, k)))) {
          $("#fb").innerHTML = `<div class="note wrong-box">Почти! Попробуй ещё или глянь образец.</div>`;
          return;
        }
        bubble(`${esc(v)}<div class="muted small">Образец: ${esc(t.model)}</div>${tr(t.model)}`, true);
        G.hit(10);
        i++;
        C.state.resume[key] = i;
        C.save();
        turn();
      };
      $("#send").onclick = send;
      onEnter($("#ans"), send);
    };
    // продолжаем с реплики, на которой остановились
    for (const t of d.turns.slice(0, C.state.resume[key] || 0)) {
      bubble(`${esc(t.them)}${tr(t.them)}`);
      bubble(`${esc(t.model)}${tr(t.model)}`, true);
      i++;
    }
    turn();
  }

  /* ---------- Чтение ---------- */
  function reading(id) {
    const r = READINGS.find(x => x.id === id);
    if (!r) {
      return render(`<h1>Читай</h1><div class="picks">${READINGS.map(x => pick({ href: "#reading/" + x.id, art: ART[x.id] || x.art, level: x.level, title: x.title, note: C.state.reading[x.id] ? "прочитано" : "читать", won: C.state.reading[x.id] })).join("")}</div>`);
    }
    const html = r.text.split(/([A-Za-z']+)/).map((p, i) => i % 2 ? `<span class="w">${esc(p)}</span>` : esc(p)).join("");
    render(`<a class="back" href="#reading">← Тексты</a><h1>${badge(r.level)}${r.title}</h1>
      <p class="muted small">👆 Нажми на любое слово</p>
      <div class="card reading"><p>${html}</p><div class="row"><button id="all">🔊 Прослушать текст</button><button id="stop">⏹ Стоп</button><button id="translate">🇷🇺 Перевод</button></div><div class="note" id="ru-text" hidden>${esc(RU_TEXTS[r.id])}</div></div>
      <div id="word"></div><h2>Вопросы</h2><div id="q"></div>`);
    $("#all").onclick = () => C.speak(r.text);
    $("#translate").onclick = () => { $("#ru-text").hidden = !$("#ru-text").hidden; };
    $("#stop").onclick = () => C.hush();
    on("span.w", el => {
      const w = el.textContent.toLowerCase();
      C.speak(w);
      const known = C.allWords().find(x => x.en.toLowerCase() === w) || (RU_WORDS[w] && { en: w, ru: RU_WORDS[w] });
      $("#word").innerHTML = known
        ? `<div class="card word-card"><b>${esc(known.en)}</b> — ${esc(known.ru)} <button id="add">＋ учить</button> <span id="msg" class="muted"></span></div>`
        : `<div class="card"><b>${esc(w)}</b><label for="tr">Перевод из словаря</label><input id="tr"><div class="row"><button id="add">В мои слова</button><span id="msg" class="muted"></span></div></div>`;
      $("#add").onclick = () => { $("#msg").textContent = addWord(w, known ? known.ru : $("#tr").value) || "Добавлено ✅"; };
    });
    let answered = 0, correct = 0;
    r.q.forEach(q => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `<h3>${esc(q[0])}</h3>${tr(q[0])}<div class="options"></div>`;
      $("#q").append(div);
      choices($(".options", div), q[1], q[2], ok => {
        answered++; if (ok) { correct++; G.hit(5); } else G.miss();
        if (answered < r.q.length) return;
        C.state.reading[r.id] = true; C.save();
        $("#q").insertAdjacentHTML("beforeend", `<div class="card"><h3>Верно ${correct} из ${r.q.length}</h3><p>🗣️ Перескажи вслух в 3 фразах</p></div>`);
      });
    });
  }

  /* ---------- Преподавание ---------- */
  const FIELDS = [
    ["skill", "🛠️ Навык", "baking bread"],
    ["who", "👥 Для кого", "beginners"],
    ["goal", "🎯 Результат урока", "bake a simple loaf at home"],
    ["tools", "🎒 Что нужно", "flour, water, salt and yeast"],
    ["steps", "👣 Шаги (по одному в строке)", "mix the ingredients\nknead the dough\nlet it rise\nbake it"],
    ["mistake", "⚠️ Частая ошибка", "add too much flour"]
  ];

  function script(v) {
    const steps = v.steps.split("\n").map(s => s.trim()).filter(Boolean);
    const out = [["Hello everyone, and welcome!", "Всем привет, добро пожаловать!"]];
    if (v.skill) out.push([`Today we're going to talk about ${v.skill}.`, `Сегодня говорим про: ${v.skill}`]);
    if (v.who) out.push([`This lesson is for ${v.who}.`, `Этот урок для: ${v.who}`]);
    if (v.goal) out.push([`By the end of the lesson, you'll be able to ${v.goal}.`, "К концу урока вы это сможете"]);
    if (v.tools) out.push([`You will need ${v.tools}.`, "Вам понадобится"]);
    steps.forEach((s, i) => {
      const [en, ru] = i === 0 ? ["First", "Сначала"] : i === steps.length - 1 ? ["Finally", "В конце"] : i === 1 ? ["Next", "Дальше"] : ["After that", "После этого"];
      out.push([`${en}, ${s}.`, ru]);
    });
    if (v.mistake) out.push([`A common mistake is to ${v.mistake}.`, "Частая ошибка"]);
    out.push(["Now it's your turn. Take your time.", "Теперь вы. Не торопитесь."], ["Do you have any questions?", "Есть вопросы?"], ["Thank you, and well done!", "Спасибо, отличная работа!"]);
    return out.map(([en, ru]) => [en.replace(/([.!?])\.$/, "$1"), ru]);
  }

  function teach() {
    const saved = C.state.lesson;
    const stage = ["👋", "🔍", "🤲", "⭐", "❓", "🏁", "🛠️", "🎉"];
    render(`<h1>Учи других</h1>
      <h2>💬 Фразы учителя</h2>
      ${TEACH_PHRASES.map((g, i) => `<details class="card phrases" ${i ? "" : "open"}><summary>${stage[i]} ${g.title}</summary><div>${g.items.map(([en, ru]) => `<button data-say="${esc(en)}"><b>${esc(en)}</b><span>${esc(ru)}</span></button>`).join("")}</div></details>`).join("")}
      <h2>🧩 Собери свой урок</h2>
      <div class="card"><p class="muted small">Пиши по-английски, шаги начинай с глагола.</p>
        ${FIELDS.map(([k, label, ph]) => `<label for="f-${k}">${label}</label>${k === "steps" ? `<textarea id="f-${k}" placeholder="${esc(ph)}">${esc(saved[k])}</textarea>` : `<input id="f-${k}" placeholder="${esc(ph)}" value="${esc(saved[k])}">`}`).join("")}
        <div class="row"><button class="primary" id="make">✨ Собрать урок</button></div><div id="out"></div></div>`);
    const read = () => Object.fromEntries(FIELDS.map(([k]) => [k, $("#f-" + k).value.trim()]));
    FIELDS.forEach(([k]) => $("#f-" + k).addEventListener("input", () => { C.state.lesson = read(); C.save(); }));
    on("[data-say]", b => C.speak(b.dataset.say.replace(/\.\.\./g, "")));
    $("#make").onclick = () => {
      const v = read();
      if (!v.skill || !v.steps) { $("#out").innerHTML = `<div class="note wrong-box">Заполни хотя бы навык и шаги.</div>`; return; }
      const lines = script(v);
      G.daily("lessonXp", 20, "урок готов");
      $("#out").innerHTML = `<ol class="script">${lines.map(([en, ru]) => `<li><div>${esc(en)}<span class="ru">${esc(ru)}</span></div></li>`).join("")}</ol>
        <div class="row"><button id="hear">🔊 Прослушать</button><button id="copy">Скопировать</button><span id="copied" class="muted"></span></div>
        <p class="muted small">Фразы не проверяются — пришли урок Claude или преподавателю.</p>`;
      const english = lines.map(l => l[0]);
      $("#hear").onclick = () => C.speak(english.join(" "));
      $("#copy").onclick = () => navigator.clipboard.writeText(english.join("\n"))
        .then(() => $("#copied").textContent = "Скопировано")
        .catch(() => $("#copied").textContent = "Не вышло, выдели текст вручную");
    };
  }

  /* ---------- Настройки ---------- */
  function settings() {
    const rank = G.rank();
    const speeds = [[0.7, "🐢", "Медленно"], [0.9, "🙂", "Обычно"], [1, "🗣️", "Как есть"], [1.15, "⚡", "Быстро"]];
    const goals = ["Зарабатывать по всему миру без языкового барьера", "Свободно общаться с людьми из разных стран", "Учить людей своему навыку на английском"];
    render(`<h1>⚙️ Настройки</h1>
      <section class="profile"><div class="medal">${rank.n}</div>
        <div><p class="eyebrow">Твой ранг</p><h2>${rank.name}</h2><div class="bar big"><i style="width:${rank.rest / rank.need * 100}%"></i></div><p>${C.state.xp || 0} XP · 🔥 ${C.streak()} дн. · 🏅 ${C.state.badges.length} наград</p></div></section>

      <div class="card set" style="--tint:var(--coral)"><h3><i>🎯</i>Моя цель</h3>
        <textarea id="goal" maxlength="200">${esc(C.state.goal)}</textarea>
        <div class="chips-row">${goals.map(g => `<button data-goal="${esc(g)}">${esc(g)}</button>`).join("")}</div></div>

      <div class="card set" style="--tint:var(--violet)"><h3><i>📷</i>Фото мечты</h3><p class="muted small">До 6 фото. Остаются только на этом устройстве.</p>
        <div class="photos">${photos().map((p, i) => `<figure><img src="${p}" alt="Фото ${i + 1}"><button data-del="${i}" title="Убрать">✕</button></figure>`).join("")}
          ${photos().length < 6 ? `<label class="drop"><b>＋</b>Добавить фото<input type="file" id="photo" accept="image/*" multiple></label>` : ""}</div>
        <p id="photo-msg" class="muted"></p></div>

      <div class="card set" style="--tint:var(--cyan)"><h3><i>🔊</i>Голос и звуки</h3>
        <div class="seg">${speeds.map(([v, art, name]) => `<button data-rate="${v}" class="${C.state.rate === v ? "on" : ""}" aria-pressed="${C.state.rate === v}"><i>${art}</i>${name}</button>`).join("")}</div>
        <label class="switch"><input type="checkbox" id="sound" ${C.state.sound ? "checked" : ""}><span></span>Игровые звуки</label>
        <div class="row center"><button class="primary" id="tryVoice">▶ Проверить голос</button></div></div>

      <div class="actions">
        <a href="#test" style="--tint:var(--amber)"><i>🎯</i><b>Тест уровня</b><span>пройти заново</span></a>
        <button id="exp" style="--tint:var(--green)"><i>💾</i><b>Сохранить</b><span>копию прогресса</span></button>
        <label style="--tint:var(--violet)"><i>📂</i><b>Восстановить</b><span>из копии</span><input type="file" id="imp" accept=".json"></label>
      </div>
      <p class="muted small center">Прогресс живёт только в этом браузере. Сохраняй копию раз в неделю.</p>
      <p id="msg" class="muted center"></p>
      <div class="row center"><button class="ghost" id="reset">🗑 Стереть весь прогресс</button></div>`);
    $("#goal").oninput = e => { C.state.goal = e.target.value; C.save(); document.getElementById("why-goal").textContent = e.target.value ? "Моя цель: " + e.target.value : ""; };
    if ($("#photo")) $("#photo").onchange = async e => {
      try {
        for (const file of e.target.files) {
          if (photos().length >= 6) throw new Error("можно не больше 6 фото");
          await addPhoto(file);
        }
        settings();
      } catch (err) { $("#photo-msg").textContent = "Не получилось: " + err.message; }
    };
    on("[data-del]", b => { C.state.photos = photos().filter((_, i) => i !== Number(b.dataset.del)); C.save(); settings(); });
    $("#sound").onchange = e => { C.state.sound = e.target.checked; C.save(); };
    on("[data-rate]", b => {
      C.state.rate = Number(b.dataset.rate);
      C.save();
      app.querySelectorAll("[data-rate]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      C.speak("This is my speed.");
    });
    on("[data-goal]", b => { const g = $("#goal"); g.value = b.dataset.goal; g.dispatchEvent(new Event("input")); });
    $("#tryVoice").onclick = () => C.speak("Hello! Nice to meet you. Let's learn English together.");
    $("#exp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(C.state, null, 2)], { type: "application/json" }));
      a.download = `english-progress-${C.day()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
    $("#imp").onchange = async e => {
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!data || typeof data.cards !== "object" || !Array.isArray(data.own)) throw new Error("это не файл прогресса");
        if (!confirm("Заменить текущий прогресс данными из файла?")) return;
        C.replace(data);
        applyTheme();
        $("#msg").textContent = "Прогресс восстановлен ✅";
      } catch (err) { $("#msg").textContent = "Не получилось: " + err.message; }
    };
    $("#reset").onclick = () => { if (confirm("Точно стереть весь прогресс? Отменить это нельзя.")) { C.reset(); applyTheme(); location.hash = "#home"; } };
  }

  /* ---------- Напоминание о цели ---------- */
  const PHRASES = [
    ["No language barrier, no limits.", "Нет языкового барьера — нет границ."],
    ["Teach the world what you know.", "Научи мир тому, что умеешь."],
    ["One more lesson, one step closer.", "Ещё один урок — на шаг ближе."],
    ["Study now, fly later.", "Сейчас учёба, потом полёты."],
    ["Your skill can travel further in English.", "На английском твой навык уедет дальше."],
    ["Small steps every day, big opportunities later.", "Маленькие шаги каждый день — большие возможности потом."],
    ["Don't just wish for it. Work for it.", "Не просто мечтай — действуй."],
    ["Every new word opens another door.", "Каждое новое слово открывает ещё одну дверь."]
  ];
  let phrase = new Date().getDate() % PHRASES.length;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 28; i++) {
      const flake = document.createElement("i"), size = 3 + Math.random() * 5;
      flake.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:-${Math.random() * 20}s`;
      document.getElementById("snow").append(flake);
    }
  }

  // фото хранятся только в этом браузере; берём лишь картинки, чтобы из чужой копии не пришло что-то другое
  const photos = () => (C.state.photos || []).filter(p => /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p));

  async function addPhoto(file) {
    const bitmap = await createImageBitmap(file);
    const k = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * k);
    canvas.height = Math.round(bitmap.height * k);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    C.state.photos = [...photos(), canvas.toDataURL("image/jpeg", 0.8)];
    if (!C.save()) { C.state.photos.pop(); throw new Error("не хватило места, удали одно из фото"); }
  }

  /* ---------- Правая панель на широком экране ---------- */
  window.Rail = () => {
    const box = document.getElementById("rail"), next = course.next(), xp = C.today().xp || 0;
    const seed = Math.floor(Date.parse(C.day()) / 864e5); // меняется раз в день
    const words = C.allWords(), word = words[seed % words.length];
    const slang = SLANG.flatMap(g => g.items), [term, meaning, example, exampleRu] = slang[seed % slang.length];
    const motto = PHRASES[phrase++ % PHRASES.length];
    box.innerHTML = `
      <a class="rail-card play-card" href="#course/${next.id}"><em>${next.going ? "Продолжить" : "Дальше по курсу"}</em><b>▶ Уровень ${next.n}</b><span>${esc(next.title)}</span></a>
      <div class="rail-card center"><div class="score" style="--p:${Math.min(100, xp)}"><span>${xp}</span></div><b>XP сегодня</b><span>цель 100 · 🔥 ${C.streak()} дн.</span></div>
      <div class="rail-card center"><em>📌 Слово дня</em><b class="big-word">${esc(word.en)}</b><span>${esc(word.ru)}</span><button data-rail="${esc(word.en)}">🔊</button></div>
      <div class="rail-card center"><em>😎 Сленг дня</em><b class="big-word">${esc(term)}</b><span>${esc(meaning)}</span><button data-rail="${esc(example)}">🔊 ${esc(example)}</button><span>${esc(exampleRu)}</span></div>
      <div class="rail-card motto"><b>${esc(motto[0])}</b><span>${esc(motto[1])}</span></div>`;
    box.querySelectorAll("[data-rail]").forEach(b => b.onclick = () => C.speak(b.dataset.rail));
  };

  /* ---------- Переходы между разделами ---------- */
  const live = window.Live({ $, on, render, esc, shuffle, pick, addWord });
  const course = window.Course({ $, on, onEnter, render, esc, shuffle });
  const business = window.Business({ $, on, render, esc, shuffle });
  const video = window.Video({ $, on, render, esc, addWord });
  const games = window.Games({ $, on, render, esc, shuffle, pick });
  const phone = window.Phone({ $, on, onEnter, render, esc });
  const songs = window.Songs({ $, on, render, esc });
  const pages = { report, pet: shop, shop, today, songs, phone, video, games, business, course, live, home, path, test, words, grammar, listening, speaking, reading, teach, settings };
  function route() {
    const [page, sub] = location.hash.slice(1).split("/");
    C.hush();
    document.body.dataset.page = pages[page] ? page : "home";
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + (page === "phone" ? "games" : pages[page] ? page : "home")));
    (pages[page] || home)(sub);
    G.refresh();
    // на узком экране прокручиваем меню к открытому разделу
    const nav = document.getElementById("nav"), active = nav.querySelector("a.on");
    if (active) nav.scrollLeft = active.offsetLeft - nav.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }
  const themeButton = document.getElementById("theme");
  function applyTheme() {
    document.documentElement.dataset.look = C.state.look;
    themeButton.textContent = C.state.look === "night" ? "☀️ День" : "🌙 Ночь";
  }
  themeButton.onclick = () => { C.state.look = C.state.look === "night" ? "day" : "night"; C.save(); applyTheme(); };
  applyTheme();
  window.addEventListener("hashchange", route);
  route();
  window.Report.morning();
})();
